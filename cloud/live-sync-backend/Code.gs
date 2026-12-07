/**
 * SFW 2.0 Step 62 — authenticated cross-device Google Sheets sync backend.
 * Deploy as a NEW standalone/bound Apps Script web app; keep your old cloud script unchanged.
 * REQUIRED Script Properties:
 *   SPREADSHEET_ID = Google Spreadsheet ID, or leave empty if script is bound to that sheet
 *   FIREBASE_WEB_API_KEY = same Firebase project as SFW Email Login
 *   ALLOWED_EMAILS = comma-separated Firebase Auth email(s) allowed to sync
 *   ALLOWED_ORIGIN = https://shehanifiberworks.github.io
 * Deploy: Execute as Me, Access Anyone. No unauthenticated data actions are allowed.
 * Authentication: Firebase ID token is checked with Google's accounts:lookup API on every RPC.
 * Server-side CAS versions + Script Lock prevent silent overwrites; old chunks retained for recovery.
 */
const SYNC_VERSION = 62;
const META_SHEET = '_SFW_SYNC_META_V62';
const DATA_SHEET = '_SFW_SYNC_CHUNKS_V62';
const AUDIT_SHEET = '_SFW_SYNC_AUDIT_V62';
const CHUNK_SIZE = 24000;
const MAX_JSON_CHARS = 4000000;

function doGet() {
  const t=HtmlService.createTemplateFromFile('Bridge');
  t.allowedOrigin=PropertiesService.getScriptProperties().getProperty('ALLOWED_ORIGIN')||'';
  return t.evaluate().setTitle('SFW secure sync bridge').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function syncRpc(input) {
  try {
    if (!input || typeof input!=='object') throw Error('Invalid request');
    const who = authorize_(input.token);
    const action = String(input.action||'');
    if (action==='ping') return {ok:true, version:SYNC_VERSION, email:who.email};
    if (action==='manifest') return {ok:true, records:manifest_()};
    if (action==='get') return readRecord_(input.key);
    if (action==='put') return putRecord_(input,who);
    throw Error('Unsupported action');
  } catch(e) {return {ok:false,error:String(e.message||e).slice(0,350)};}
}
function props_(){return PropertiesService.getScriptProperties();}
function authorize_(token){
  const p=props_(),apiKey=p.getProperty('FIREBASE_WEB_API_KEY');
  const allowed=String(p.getProperty('ALLOWED_EMAILS')||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
  if(!apiKey||!allowed.length)throw Error('Server setup incomplete: Firebase API key or allowed emails missing');
  if(typeof token!=='string'||token.length<300||token.length>12000)throw Error('Firebase Email Login is required');
  const res=UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='+encodeURIComponent(apiKey), {
    method:'post',contentType:'application/json',payload:JSON.stringify({idToken:token}),muteHttpExceptions:true
  });
  if(res.getResponseCode()!==200)throw Error('Firebase session invalid or expired');
  const data=JSON.parse(res.getContentText()),user=Array.isArray(data.users)?data.users[0]:null;
  if(!user||!user.localId||!allowed.includes(String(user.email||'').toLowerCase()))throw Error('Firebase account is not authorized for SFW sync');
  return {email:String(user.email).toLowerCase(),uid:String(user.localId)};
}
function sheet_(){
  const id=props_().getProperty('SPREADSHEET_ID');
  const ss=id?SpreadsheetApp.openById(id):SpreadsheetApp.getActiveSpreadsheet();
  if(!ss)throw Error('Spreadsheet not configured; set SPREADSHEET_ID in Script Properties');
  return ss;
}
function table_(name,header){
  const ss=sheet_();let sh=ss.getSheetByName(name);
  if(!sh){sh=ss.insertSheet(name);sh.appendRow(header);sh.setFrozenRows(1);}
  return sh;
}
function meta_(){return table_(META_SHEET,['key','revision','sha256','deleted','updatedAt','parts','requestId','actor']);}
function chunks_(){return table_(DATA_SHEET,['key','revision','part','jsonChunk']);}
function audit_(){return table_(AUDIT_SHEET,['time','actor','action','key','revision','requestId']);}
function rowByKey_(sh,key){
  const last=sh.getLastRow();if(last<2)return 0;
  const values=sh.getRange(2,1,last-1,1).getValues();
  for(let i=0;i<values.length;i++)if(String(values[i][0])===key)return i+2;
  return 0;
}
function recordMeta_(key){
  const sh=meta_(),r=rowByKey_(sh,key);
  if(!r)return {row:0,revision:0,sha:'',deleted:true,parts:0,requestId:''};
  const a=sh.getRange(r,1,1,8).getValues()[0];
  return {row:r,revision:Number(a[1])||0,sha:String(a[2]||''),deleted:String(a[3])==='true',updatedAt:String(a[4]||''),parts:Number(a[5])||0,requestId:String(a[6]||'')};
}
function manifest_(){
  const sh=meta_(),last=sh.getLastRow();if(last<2)return [];
  const rows=sh.getRange(2,1,last-1,8).getValues();
  return rows.filter(a=>a[0]).map(a=>({key:String(a[0]),revision:Number(a[1]),sha:String(a[2]),deleted:String(a[3])==='true',updatedAt:String(a[4]||'')}));
}
function digest_(s){
  const bits=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,s,Utilities.Charset.UTF_8);
  return bits.map(x=>(x<0?x+256:x).toString(16).padStart(2,'0')).join('');
}
function validKey_(key){return typeof key==='string'&&key.length<=300&&/^(savedDrafts|autoDrafts|jobTracker|doLedger|paymentMetadata|hidden|workerPayments|settings|stampLibrary)\/[A-Za-z0-9_.!~*'()%\-]+$/.test(key);}
function readRecord_(key){
  if(!validKey_(key))throw Error('Invalid record key');
  const m=recordMeta_(key);
  if(!m.revision)return {ok:true,key,revision:0,deleted:true,sha:''};
  if(m.deleted)return {ok:true,key,revision:m.revision,deleted:true,sha:m.sha};
  const sh=chunks_(),last=sh.getLastRow();
  if(last<2)throw Error('Stored data missing: '+key);
  const rows=sh.getRange(2,1,last-1,4).getValues();
  const fragments=rows.filter(a=>String(a[0])===key&&Number(a[1])===m.revision)
    .sort((a,b)=>Number(a[2])-Number(b[2]));
  if(fragments.length!==m.parts)throw Error('Incomplete stored data for '+key);
  const encoded=fragments.map((a,i)=>{if(Number(a[2])!==i)throw Error('Corrupt chunk order');return String(a[3]);}).join('');
  const json=Utilities.newBlob(Utilities.base64DecodeWebSafe(encoded)).getDataAsString('UTF-8');
  if(digest_(json)!==m.sha)throw Error('Stored checksum mismatch for '+key);
  return {ok:true,key,revision:m.revision,deleted:false,sha:m.sha,json};
}
function putRecord_(input,who){
  const key=input.key,expected=Number(input.expectedRevision),deleted=input.deleted===true;
  if(!validKey_(key)||!Number.isSafeInteger(expected)||expected<0)throw Error('Invalid record key or expected revision');
  const requestId=String(input.requestId||'');
  if(!/^[A-Za-z0-9_-]{10,100}$/.test(requestId))throw Error('Invalid request ID');
  let json='';
  if(!deleted){
    if(typeof input.json!=='string'||input.json.length>MAX_JSON_CHARS)throw Error('Record is too large for Google Sheets; use a separate backup for oversized assets');
    json=input.json;
    let value;try{value=JSON.parse(json);}catch(e){throw Error('Record is not valid JSON')}
    // Map entries may legitimately be ISO dates or other JSON primitives.
    // Only malformed JSON is rejected; records are typed by their trusted key namespace.
  }
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try {
    const existing=recordMeta_(key);
    if(existing.requestId===requestId && existing.revision>0)return {ok:true,key,revision:existing.revision,sha:existing.sha,deleted:existing.deleted,idempotent:true};
    if(existing.revision!==expected)return {ok:false,conflict:true,key,currentRevision:existing.revision,error:'Another device changed this record. Your local data was not overwritten.'};
    const revision=existing.revision+1,now=new Date().toISOString(),sha=deleted?'':digest_(json);
    // Store UTF-8 as base64url. This prevents spreadsheet formula injection,
    // broken Unicode surrogate pairs, and numeric cell auto-conversion.
    const encoded=deleted?'':Utilities.base64EncodeWebSafe(json,Utilities.Charset.UTF_8);
    const count=deleted?0:Math.ceil(encoded.length/CHUNK_SIZE);
    if(count>0){
      const rows=[];for(let i=0;i<count;i++)rows.push([key,revision,i,encoded.slice(i*CHUNK_SIZE,(i+1)*CHUNK_SIZE)]);
      const sh=chunks_();sh.getRange(sh.getLastRow()+1,1,rows.length,4).setValues(rows);
      SpreadsheetApp.flush();
    }
    const sh=meta_(),row=[key,revision,sha,String(deleted),now,count,requestId,who.email];
    if(existing.row)sh.getRange(existing.row,1,1,8).setValues([row]);
    else sh.getRange(sh.getLastRow()+1,1,1,8).setValues([row]);
    audit_().appendRow([now,who.email,deleted?'delete':'put',key,revision,requestId]);
    SpreadsheetApp.flush();
    return {ok:true,key,revision,sha,deleted,updatedAt:now};
  }finally{lock.releaseLock();}
}

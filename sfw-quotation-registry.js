/* SFW Step 55 — read-only unified quotation/document index. Preserves legacy drafts. */
(()=>{
'use strict';
const read=(name)=>{try{const v=JSON.parse(localStorage.getItem(name)||'{}');return v && typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}};
const valid=d=>d&&typeof d==='object'&&!Array.isArray(d)&& (
  String(d.qno||d.rdno||d.subject||d.address||'').trim() ||
  (Array.isArray(d.items)&&d.items.some(i=>String(i?.desc||'').trim())) ||
  (Array.isArray(d.mouldItems)&&d.mouldItems.some(i=>String(i?.desc||'').trim()))
);
const norm=x=>String(x||'').trim().replace(/\s+/g,' ').toUpperCase();
function records(){
 const merged=new Map();
 // One logical document in every view; the manually saved revision wins over
 // an auto draft for the same type / RD / number even if keys differ.
 for(const [store,isAuto] of [['sfg_auto_drafts_v1',true],['sfg_all_drafts',false]]){
   for(const [key,data] of Object.entries(read(store))){
     if(!valid(data))continue;
     const rd=norm(data.rdno),q=norm(data.qno);
     const docType=String(data.docType||'QUOTATION').toUpperCase()==='INVOICE'?'INVOICE':'QUOTATION';
     const unique=q ? docType+'|Q:'+q+(rd?'|RD:'+rd:'') : docType+'|KEY:'+key;
     const next={key,data,isAuto};
     const previous=merged.get(unique);
     if(!previous || (!isAuto && previous.isAuto) || (isAuto===previous.isAuto && String(data.savedAt||'')>String(previous.data.savedAt||'')))merged.set(unique,next);
   }
 }
 return [...merged.values()];
}
function delivered(item){return !!item && /^\d{4}-\d{2}-\d{2}$/.test(String(item.delDate||'')) && !!String(item.doNo||'').trim() && Number(item.qty)>0 && !!String(item.desc||'').trim();}
function isComplete(data){
 const items=(Array.isArray(data?.items)?data.items:[]).filter(i=>String(i?.desc||'').trim() && Number(i.qty)>0);
 return items.length>0 ? (items.every(delivered) || (!!data?.completeDateManualOverride && !!String(data?.cdate||'').trim())) : !!String(data?.cdate||'').trim();
}
function highestSavedNumber(){
 // Numeric quotation/invoice numbers already present in either saved register.
 let high=0;
 for(const {data:d} of records()){
   const raw=String(d.qno||'').trim();
   if(/^\d+$/.test(raw)){
     const n=Number(raw); if(Number.isSafeInteger(n))high=Math.max(high,n);
   }
 }
 return high;
}
function invoicesForRD(rd, all=records()){
 const wanted=norm(rd);if(!wanted)return [];
 return all.filter(r=>norm(r.data.rdno)===wanted && String(r.data.docType||'').toUpperCase()==='INVOICE');
}
window.SFWQuotationRegistry=Object.freeze({records,read,valid,delivered,isComplete,highestSavedNumber,invoicesForRD});
})();

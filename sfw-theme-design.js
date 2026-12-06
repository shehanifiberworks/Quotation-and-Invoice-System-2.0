/* SFW Step 41 — focused live document styling and independent seal assets. */
(()=>{
'use strict';
const KEY='sfw_theme_design_v41';
const prevKeys=['sfw_theme_design_v40','sfw_theme_design_v38'];
const DEFAULT=()=>({
  colors:{body:'#172c46',accent:'#004085',table:'#004085',total:'#004085',line:'#d9e2ec'},
  typography:{description:{size:14,color:'#172c46',bold:false,italic:false,underline:false},notes:{size:12.5,color:'#172c46',bold:false,italic:false,underline:false}},
  logoQuotation:'',logoInvoice:'',signature:'',companySeal:'',statusSeal:'',companySizeCm:4.5,statusSizeCm:4.5,companyPosition:0,statusPosition:0,enabled:false
});
const $=id=>document.getElementById(id);
const hex=x=>/^#[0-9a-f]{6}$/i.test(String(x))?String(x):null;
const clamp=(n,a,b,f=a)=>Number.isFinite(Number(n))?Math.max(a,Math.min(b,Number(n))):f;
const safeAsset=src=>(/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(src||'')&&src.length<1500000)?src:'';
let state=DEFAULT();
function normalize(raw){
  const def=DEFAULT(),t=raw?.typography||{};
  const result={...def,...raw,colors:{...def.colors,...raw?.colors},typography:{description:{...def.typography.description,...t.description},notes:{...def.typography.notes,...t.notes}}};
  if(!raw?.companySeal && raw?.seal) result.companySeal=safeAsset(raw.seal); // Migrate Step 40 seal without losing it.
  result.companySizeCm=clamp(result.companySizeCm,3,6,4.5);
  result.statusSizeCm=clamp(result.statusSizeCm,2.1,5.5,4.5);
  return result;
}
try{
  let stored=localStorage.getItem(KEY);if(!stored)for(const k of prevKeys){stored=localStorage.getItem(k);if(stored)break;}
  if(stored){
    const existing=JSON.parse(stored);
    state=normalize(existing);
    // Migrate Step 40 colour selections that were saved while its extra
    // Enable checkbox was off. Step 41 always previews those choices.
    if(!localStorage.getItem(KEY) && !existing.enabled){
      const def=DEFAULT();
      const paletteChanged=Object.keys(def.colors).some(k=>hex(existing.colors?.[k])&&existing.colors[k].toLowerCase()!==def.colors[k]);
      const textChanged=['description','notes'].some(k=>JSON.stringify(existing.typography?.[k]||{})!==JSON.stringify(def.typography[k])&&existing.typography?.[k]);
      if(paletteChanged||textChanged)state.enabled=true;
    }
  }
}catch(e){}
const POSITIONS=[0,8,-7,4,-4];
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch(e){msg('Device storage is full. Reduce image sizes or export your backups.',true);return false;}}
function msg(s,error=false){const inSeals=$('sfw-settings-seals')&&!$('sfw-settings-seals').hidden;const el=(inSeals?$('sfw-seal-status'):null)||$('sfw-design-status');if(el){el.textContent=s;el.classList.toggle('sfw-error',error);}}
function setCss(el,key,val){el.style.setProperty('--sfw-design-'+key,val);}
function apply(){
  const sheet=document.querySelector('.preview-container');if(!sheet)return;
  sheet.classList.toggle('sfw-design-custom',!!state.enabled);
  for(const [k,v] of Object.entries(state.colors)){const h=hex(v);if(h)setCss(sheet,k,h);}
  for(const key of ['description','notes']){
    const t=state.typography[key],short=key==='description'?'desc':'notes';
    setCss(sheet,short+'-color',hex(t.color)||'#172c46');
    setCss(sheet,short+'-size',clamp(t.size,key==='description'?10:9,key==='description'?24:18)+'px');
    setCss(sheet,short+'-weight',t.bold?'700':'400');
    setCss(sheet,short+'-style',t.italic?'italic':'normal');
    setCss(sheet,short+'-decoration',t.underline?'underline':'none');
  }
  const logo=$('out-logo'),sign=document.querySelector('.sign-block .sign-img');
  if(logo){const original=document.body.classList.contains('invoice-design')?'image/Logo02.png':'image/Logo01.png',selected=document.body.classList.contains('invoice-design')?state.logoInvoice:state.logoQuotation;const wanted=safeAsset(selected)||original;if(logo.getAttribute('src')!==wanted)logo.src=wanted;}
  if(sign){const wanted=safeAsset(state.signature)||'image/sign.png';if(sign.getAttribute('src')!==wanted)sign.src=wanted;}
  const zone=$('sfw-seal-middle'),main=$('sfw-company-seal'),status=$('sfw-status-seal');
  if(zone&&main&&status){
    const company=safeAsset(state.companySeal),sub=safeAsset(state.statusSeal);
    zone.hidden=!company&&!sub;main.hidden=!company;status.hidden=!sub;
    if(company){if(main.getAttribute('src')!==company)main.src=company;main.style.width=clamp(state.companySizeCm,3,6,4.5)+'cm';main.style.left=`calc(50% + ${POSITIONS[state.companyPosition%POSITIONS.length]||0}px)`;}
    if(sub){if(status.getAttribute('src')!==sub)status.src=sub;status.style.width=clamp(state.statusSizeCm,2.1,5.5,4.5)+'cm';status.style.left=`calc(50% + ${POSITIONS[state.statusPosition%POSITIONS.length]||0}px)`;}
    zone.classList.toggle('sfw-two-seals',!!company&&!!sub);
  }
}
function snapshot(){return JSON.parse(JSON.stringify(state));}
function clearStatus(){state.statusSeal='';apply();persist();}
function restore(raw){
 if(!raw||typeof raw!=='object'){apply();return;}
 // Company seal is an office-wide default, including when loading a legacy
 // quotation that was saved before main/status seals became separate assets.
 const officeDefault=state.companySeal;
 state=normalize(raw);
 if(!raw.companySeal&&!raw.seal&&officeDefault)state.companySeal=officeDefault;
 populate();apply();persist();
}
function changed(){state.enabled=true;const ck=$('sfw-design-enabled');if(ck)ck.checked=true;apply();persist();}
function setAsset(which,data){if(!['logoQuotation','logoInvoice','signature','companySeal','statusSeal'].includes(which))return;state[which]=safeAsset(data);apply();persist();msg(which+' saved on this device.');}
function imageData(file,kind){return new Promise((resolve,reject)=>{
  if(!file||!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>4*1024*1024)return reject(new Error('Choose a PNG, JPG or WebP image under 4MB.'));
  const url=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{try{const lim=kind.startsWith('logo')?[1600,550]:[720,600],k=Math.min(1,lim[0]/im.width,lim[1]/im.height);const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const ctx=c.getContext('2d');ctx.drawImage(im,0,0,c.width,c.height);const data=c.toDataURL(kind.startsWith('logo')?'image/jpeg':'image/png',.9);if(data.length>1350000)throw Error('Image too large after resizing.');resolve(data);}catch(e){reject(e);}finally{URL.revokeObjectURL(url);}};
  im.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Could not read image.'));};im.src=url;
});}
function pick(which,event){const file=event.target.files?.[0];if(file)imageData(file,which).then(s=>{setAsset(which,s);event.target.value='';}).catch(e=>msg(e.message,true));}
function genStatus(label,color){
  const c=document.createElement('canvas');c.width=1024;c.height=500;const ctx=c.getContext('2d');
  ctx.save();ctx.translate(512,250);ctx.rotate(-.095);ctx.strokeStyle=color;ctx.fillStyle=color;
  ctx.lineWidth=18;ctx.strokeRect(-462,-174,924,348);ctx.lineWidth=7;ctx.strokeRect(-434,-146,868,292);
  let size=170;ctx.font=`900 ${size}px Arial, sans-serif`;while(ctx.measureText(label).width>780&&size>72){size-=4;ctx.font=`900 ${size}px Arial, sans-serif`;}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,0,9,790);
  ctx.restore();return c.toDataURL('image/png');
}
const presets={COMPLETE:'#278044',REJECT:'#bb2532',PENDING:'#d47a08','IN PROGRESS':'#1669ae',HOLD:'#c18018',PAID:'#278044'};
function preset(label){const color=presets[label];if(!color)return;state.statusSeal=genStatus(label,color);apply();persist();msg(label+' status seal saved.');}
function randomPosition(which){const key=which==='company'?'companyPosition':'statusPosition';state[key]=(state[key]+1+Math.floor(Math.random()*(POSITIONS.length-1)))%POSITIONS.length;apply();persist();}
function saveDesign(){
 for(const k of Object.keys(state.colors)){const e=$('sfw-design-'+k);if(e)state.colors[k]=hex(e.value)||state.colors[k];}
 for(const [k,short,min,max] of [['description','desc',10,24],['notes','notes',9,18]]){
  const v=state.typography[k];v.size=clamp($('sfw-design-'+short+'-size')?.value,min,max);v.color=hex($('sfw-design-'+short+'-color')?.value)||v.color;
  for(const z of ['bold','italic','underline'])v[z]=!!$('sfw-design-'+short+'-'+z)?.checked;
 }
 state.enabled=!!$('sfw-design-enabled')?.checked;
 apply();persist();msg('Theme styles applied to live sheet preview.');
}
function resetColors(){const d=DEFAULT();state.colors=d.colors;state.typography=d.typography;state.enabled=false;populate();apply();persist();msg('Original theme colors and text styling restored. Seals and images remain saved.');}
function populate(){
 for(const [k,v] of Object.entries(state.colors)){const el=$('sfw-design-'+k);if(el)el.value=hex(v)||'#004085';}
 const en=$('sfw-design-enabled');if(en)en.checked=state.enabled;
 for(const [k,s] of [['description','desc'],['notes','notes']]){const t=state.typography[k];for(const prop of ['color','size']){const el=$('sfw-design-'+s+'-'+prop);if(el)el.value=t[prop];}for(const z of ['bold','italic','underline']){const el=$('sfw-design-'+s+'-'+z);if(el)el.checked=!!t[z];}}
 for(const [id,v] of [['sfw-company-size',state.companySizeCm],['sfw-status-size',state.statusSizeCm]]){const e=$(id);if(e)e.value=v;}
 for(const [id,value] of [['sfw-company-size-output',state.companySizeCm],['sfw-status-size-output',state.statusSizeCm]]){const e=$(id);if(e)e.textContent=Number(value).toFixed(1)+' cm';}
}
function typeControls(key,title,min,max){return `<div class="sfw-v41-type-card"><strong>${title}</strong><div class="sfw-v41-two"><label>Text colour<input id="sfw-design-${key}-color" type="color"></label><label>Font size<input id="sfw-design-${key}-size" type="number" min="${min}" max="${max}" step=".5"></label></div><div class="sfw-v41-checks"><label><input id="sfw-design-${key}-bold" type="checkbox"> Bold</label><label><input id="sfw-design-${key}-italic" type="checkbox"> Italic</label><label><input id="sfw-design-${key}-underline" type="checkbox"> Underline</label></div></div>`;}
function renderSettings(){
 const el=$('sfw-design-settings');if(!el)return;
 el.innerHTML=`<div class="sfw-v41-menu" id="sfw-theme-mini"><button data-mini="colors" class="active">Colours</button><button data-mini="text">Text Style</button><button data-mini="branding">Branding</button></div>
 <section data-mini-pane="colors"><p>Click a colour to update the A4 sheet immediately. Original template remains available through Restore.</p><label class="sfw-design-check"><input type="checkbox" id="sfw-design-enabled"> Custom colours</label><div class="sfw-design-colors">${Object.entries({body:'Body text',accent:'Accent',table:'Table header',total:'Total bar',line:'Borders'}).map(([k,v])=>`<label>${v}<input type="color" id="sfw-design-${k}"></label>`).join('')}</div><div class="sfw-v41-buttons"><button id="sfw-design-save">Apply Theme</button><button id="sfw-design-reset">Restore Original</button></div></section>
 <section data-mini-pane="text" hidden><p>Only item Description and TERMS / NOTICE typography changes. Customer and reference details stay unchanged.</p>${typeControls('desc','Description text',10,24)}${typeControls('notes','TERMS & CONDITIONS / NOTICE / NOTES',9,18)}<div class="sfw-v41-buttons"><button id="sfw-typography-save">Apply Text Style</button></div></section>
 <section data-mini-pane="branding" hidden><p>Saved logos and signature are reused until you replace them.</p>${[['logoQuotation','Quotation header logo'],['logoInvoice','Invoice header logo'],['signature','Signature']].map(([k,label])=>`<label class="sfw-v41-file">${label}<input type="file" id="sfw-design-${k}-file" accept="image/png,image/jpeg,image/webp"></label><button type="button" class="sfw-v41-light" id="sfw-design-reset-${k}">Use Original</button>`).join('')}</section>
 <p id="sfw-design-status" role="status" aria-live="polite"></p>`;
 populate();
 for(const btn of el.querySelectorAll('[data-mini]'))btn.addEventListener('click',()=>{for(const e of el.querySelectorAll('[data-mini]'))e.classList.toggle('active',e===btn);for(const sec of el.querySelectorAll('[data-mini-pane]'))sec.hidden=sec.dataset.miniPane!==btn.dataset.mini;});
 const onStyle=event=>{
  // Any colour/size/format edit immediately enables styling; users need not
  // hunt for a separate checkbox to see the change on the A4 sheet.
  if(event.target.id!=='sfw-design-enabled'){
    const ck=$('sfw-design-enabled');if(ck)ck.checked=true;
  }
  saveDesign();
 };
 for(const input of el.querySelectorAll('input[type=color],input[type=number],input[type=checkbox]'))input.addEventListener('input',onStyle);
 $('sfw-design-save').addEventListener('click',saveDesign);$('sfw-typography-save').addEventListener('click',saveDesign);$('sfw-design-reset').addEventListener('click',resetColors);
 for(const k of ['logoQuotation','logoInvoice','signature']){$('sfw-design-'+k+'-file').addEventListener('change',ev=>pick(k,ev));$('sfw-design-reset-'+k).addEventListener('click',()=>setAsset(k,''));}
}
function renderSeals(){
 const el=$('sfw-seal-settings');if(!el)return;
 el.innerHTML=`<p>Company Seal and Status Seal are separate images, saved on this device independently. They appear between the QR code and signature.</p>
 <div class="sfw-v41-seal-section"><strong>Main Company Seal</strong><label class="sfw-v41-file">Upload company seal<input id="sfw-company-file" type="file" accept="image/png,image/jpeg,image/webp"></label><label class="sfw-v41-slider">Width (3.0–6.0 cm)<input id="sfw-company-size" type="range" min="3" max="6" step=".1"><output id="sfw-company-size-output"></output></label><div class="sfw-v41-buttons"><button id="sfw-company-random">Change Position</button><button id="sfw-company-remove" class="sfw-v41-red">Remove</button></div></div>
 <div class="sfw-v41-seal-section"><strong>Sub / Status Seal (+40% larger)</strong><div class="sfw-v41-presets">${Object.keys(presets).map(label=>`<button data-status="${label}" type="button" style="--status-color:${presets[label]}">${label}</button>`).join('')}</div><label class="sfw-v41-file">Or upload a status seal<input id="sfw-status-file" type="file" accept="image/png,image/jpeg,image/webp"></label><label class="sfw-v41-slider">Width<input id="sfw-status-size" type="range" min="2.1" max="5.5" step=".1"><output id="sfw-status-size-output"></output></label><div class="sfw-v41-buttons"><button id="sfw-status-random">Change Position</button><button id="sfw-status-remove" class="sfw-v41-red">Remove</button></div></div><p id="sfw-seal-status" aria-live="polite"></p>`;
 populate();
 $('sfw-company-file').addEventListener('change',ev=>pick('companySeal',ev));$('sfw-status-file').addEventListener('change',ev=>pick('statusSeal',ev));
 $('sfw-company-remove').addEventListener('click',()=>setAsset('companySeal',''));
 $('sfw-status-remove').addEventListener('click',()=>setAsset('statusSeal',''));
 $('sfw-company-random').addEventListener('click',()=>randomPosition('company'));
 $('sfw-status-random').addEventListener('click',()=>randomPosition('status'));
 for(const b of el.querySelectorAll('[data-status]'))b.addEventListener('click',()=>preset(b.dataset.status));
 for(const [id,key,out,min,max] of [['sfw-company-size','companySizeCm','sfw-company-size-output',3,6],['sfw-status-size','statusSizeCm','sfw-status-size-output',2.1,5.5]]){
  $(id).addEventListener('input',ev=>{state[key]=clamp(ev.target.value,min,max);$(out).textContent=state[key].toFixed(1)+' cm';apply();persist();});
 }
}
function buildSettingsTabs(){
 const body=document.querySelector('#settings-modal .settings-body');if(!body||$('sfw-settings-tabs'))return;
 const footer=body.querySelector('.settings-footer'),general=document.createElement('section');general.className='sfw-settings-pane';general.id='sfw-settings-standard';
 for(const node of [...body.children])if(node!==footer)general.append(node);
 const tabs=document.createElement('nav');tabs.id='sfw-settings-tabs';tabs.className='sfw-settings-tabs';tabs.setAttribute('aria-label','Settings categories');
 for(const [id,label] of [['standard','General'],['design','Theme'],['seals','Seals'],['stamps','Stamps'],['security','Security']]){
  const b=document.createElement('button');b.type='button';b.dataset.tab=id;b.textContent=label;b.addEventListener('click',()=>showTab(id));tabs.append(b);
 }
 body.insertBefore(tabs,footer);body.insertBefore(general,footer);
 for(const [id,markup] of [['design','<div id="sfw-design-settings"></div>'],['seals','<div id="sfw-seal-settings"></div>'],['stamps','<div id="sfw-stamp-library-settings"></div>'],['security','<div id="sfw-security-settings"></div>']]){
  const pane=document.createElement('section');pane.className='sfw-settings-pane';pane.id='sfw-settings-'+id;pane.innerHTML=markup;body.insertBefore(pane,footer);
 }
 renderSettings();renderSeals();window.SFWAuth?.renderSecuritySettings();window.SFWStampLibrary?.render?.();
 const sections=[...general.querySelectorAll(':scope > .settings-section')],names=['Numbers','Customers','Terms','Notes','Cloud'];
 const menu=document.createElement('div');menu.className='sfw-v41-menu sfw-v41-general-menu';menu.id='sfw-general-menu';
 sections.forEach((sec,i)=>{sec.dataset.generalSection=String(i);const b=document.createElement('button');b.type='button';b.textContent=names[i]||`Part ${i+1}`;b.addEventListener('click',()=>selectGeneral(i));menu.append(b);});
 general.insertBefore(menu,general.firstChild);
 function selectGeneral(i){sections.forEach((sec,j)=>sec.hidden=i!==j);menu.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('active',i===j));}
 selectGeneral(0);showTab('standard');
}
function showTab(tab){
 for(const id of ['standard','design','seals','stamps','security']){
  const el=$('sfw-settings-'+id);if(el)el.hidden=id!==tab;
  document.querySelector(`#sfw-settings-tabs [data-tab="${id}"]`)?.classList.toggle('active',id===tab);
 }
 const footer=document.querySelector('#settings-modal .settings-footer');if(footer)footer.hidden=tab!=='standard';
 if(tab==='stamps')window.SFWStampLibrary?.render?.();
}
const api=Object.freeze({apply,snapshot,restore,buildSettingsTabs,showTab,saveDesign,clearStatus});window.SFWDesign=api;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{buildSettingsTabs();apply();},{once:true});else{buildSettingsTabs();apply();}
})();

/* SFW Step 62.2 — printable annual order register on MAIN Workspace only.
   Read-only: does not modify original saved quotations, invoices, payment or cloud records. */
(()=>{'use strict';
const ROOT_ID='sfw-os-overlay', PAGE_SIZE=35;
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=x=>String(x??'').normalize('NFKC').trim().replace(/\s+/g,' ');
const num=x=>{const n=Number(x);return Number.isFinite(n)&&n>0?n:0};
const currency=x=>new Intl.NumberFormat('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.round(num(x)*100)/100);
const read=k=>{try{const x=JSON.parse(localStorage.getItem(k)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}};
function canonRD(x){let s=norm(x).toUpperCase().replace(/^RD\s*[:#-]?\s*/,'');if(/^\d+$/.test(s))s=String(Number(s));return s?`RD ${s}`:''}
function iso(v){const t=norm(v).slice(0,10);if(/^\d{4}-\d{2}-\d{2}$/.test(t)){const d=new Date(t+'T12:00:00Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===t?t:''}const m=t.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!m)return '';return iso(`${m[3]}-${m[2]}-${m[1]}`)}
function dateDisplay(v){const d=iso(v);return d?`${d.slice(8)}/${d.slice(5,7)}/${d.slice(0,4)}`:'—'}
function yearOf(v){const d=iso(v);return d?d.slice(0,4):'Undated'}
function dateSort(a,b){return (a.date||'9999').localeCompare(b.date||'9999')||a.rd.localeCompare(b.rd,undefined,{numeric:true})}
function isFormerDone(i){return !!iso(i?.delDate)&&!!norm(i?.doNo)}
function sides(i){return i.l&&i.r?'L/R':i.l?'L':i.r?'R':'—'}
const signatures=p=>[norm(p?.name).toUpperCase(),norm(p?.size).toUpperCase(),norm(p?.side).toUpperCase(),canonRD(p?.rd)].join('|');
function getWorkerMouldDone(rd, i){
 const paymentData=read('sfw_worker_payments_main_v1');const parts=Array.isArray(paymentData.parts)?paymentData.parts:[];
 const key=signatures({rd,name:i.desc,size:i.size,side:sides(i)});
 const found=parts.filter(p=>!p.archived&&p.kind==='Mould'&&signatures(p)===key);
 return found.length===1&&found[0].mouldDone===true;
}
function getPrice(d){return [...(Array.isArray(d.items)?d.items:[]),...(Array.isArray(d.mouldItems)?d.mouldItems:[])].reduce((s,i)=>s+num(i.qty)*num(i.price),0)+(d.fields?.['chk-show-tax']?.checked?num(d.tax):0)}
function allRows(){
 const registry=window.SFWQuotationRegistry;
 if(!registry?.records)return [];
 const buckets=new Map();
 // registry.records() deduplicates saved/autosaved and Quotation/Invoice variants.
 for(const rec of registry.records()){
  const d=rec.data||{};const rd=canonRD(d.rdno);if(!rd)continue;
  if(!buckets.has(rd))buckets.set(rd,[]);buckets.get(rd).push(rec);
 }
 const tracker=read('sfw_quotation_job_tracker_v1'),payMeta=read('sfg_document_payment_metadata_v1');
 const output=[];
 for(const [rd,records] of buckets){
  // An RD is one order: select its most recently saved document rather than
  // double-counting former/mould amounts from older revisions or invoice copies.
  records.sort((a,b)=>String(b.data?.savedAt||'').localeCompare(String(a.data?.savedAt||''))||Number(!!b.variants?.QUOTATION)-Number(!!a.variants?.QUOTATION));
  const source=records[0];let selected=source.variants?.QUOTATION||source.variants?.INVOICE||source;
  // If another record of the same RD has been updated more recently, use its latest document.
  const latest=records[0];selected=latest.variants?.QUOTATION||latest.variants?.INVOICE||latest;
  const d=selected.data||{};
  const items=[...(Array.isArray(d.items)?d.items:[]).filter(i=>norm(i.desc)),...(Array.isArray(d.mouldItems)?d.mouldItems:[]).filter(i=>norm(i.desc))];
  const formers=(Array.isArray(d.items)?d.items:[]).filter(i=>norm(i.desc));
  const moulds=(Array.isArray(d.mouldItems)?d.mouldItems:[]).filter(i=>norm(i.desc));
  const completeList=formers.map(isFormerDone).concat(moulds.map(i=>getWorkerMouldDone(rd,i)));
  const done=completeList.length>0&&completeList.every(Boolean);
  const date=iso(d.date) || iso(source.data?.date);
  const relatedKeys=new Set(records.flatMap(r=>[r.key,...Object.values(r.variants||{}).map(v=>v.key)]));
  const override=Array.from(relatedKeys).map(k=>tracker[k]).find(o=>o&&Object.prototype.hasOwnProperty.call(o,'paid'))||{};
  const pay=Array.from(relatedKeys).map(k=>payMeta[k]).find(o=>o&&Object.prototype.hasOwnProperty.call(o,'paid'))||{};
  const paidFlag=Object.prototype.hasOwnProperty.call(override,'paid')?!!override.paid:Object.prototype.hasOwnProperty.call(pay,'paid')?!!pay.paid:!!d.paid;
  const field=d.fields||{};
  const adv=Math.max(num(field['in-advance-received']?.value),num(field['inv-advance-amount']?.value));
  const price=getPrice(d),received=paidFlag?price:Math.min(price,adv);
  const paidDate=paidFlag?(iso(pay.paidDate)||iso(d.paidDate)||''):'';
  const sizeData=items.map((i,index)=>({value:norm(i.size)||'—',done:index<formers.length?isFormerDone(i):getWorkerMouldDone(rd,i)}));
  const doValues=[...new Set(formers.map(i=>norm(i.doNo)).filter(Boolean))];
  const doDates=formers.map(i=>iso(i.delDate)).filter(Boolean).sort();
  const latestQuote=records.flatMap(r=>Object.values(r.variants||{}).filter(x=>x.type==='QUOTATION')).sort((a,b)=>String(b.data?.savedAt||'').localeCompare(String(a.data?.savedAt||'')))[0];
  const latestInvoice=records.flatMap(r=>Object.values(r.variants||{}).filter(x=>x.type==='INVOICE')).sort((a,b)=>String(b.data?.savedAt||'').localeCompare(String(a.data?.savedAt||'')))[0];
  const status=paidFlag?'paid':done?'complete':'pending';
  output.push({id:rd,rd,date,year:yearOf(date),po:norm(d.pono)||'—',quote:latestQuote?norm(latestQuote.data?.qno)||'—':(norm(d.docType).toUpperCase()==='INVOICE'?'—':norm(d.qno)||'—'),invoice:latestInvoice?norm(latestInvoice.data?.qno)||'—':(norm(d.docType).toUpperCase()==='INVOICE'?norm(d.qno):'—'),
   description:[...new Set(items.map(i=>norm(i.desc)))].join(' / ')||norm(d.subject)||'—',side:[...new Set(items.map(sides))].join(','),
   sizeData,doNo:doValues.join('/')||'—',qty:items.reduce((s,i)=>s+num(i.qty),0),completedDate:done?(iso(d.cdate)||doDates.at(-1)||''):'',
   price,received,paidDate,status,sourceCount:records.length,files:records.map(r=>r.data?.qno||'').join(', '),
   itemCount:items.length,raw:source});
 }
 return output.sort(dateSort);
}
let rows=[], selected=new Set(),filtered=[], previewMarkup='',printMarkup='',pageno=0,working=false;
function stateText(){return `${selected.size} of ${rows.length} RD orders selected`}
function filteredRows(){
 const q=norm($('sfw-os-search')?.value).toLowerCase(),year=$('sfw-os-year')?.value||'all',status=$('sfw-os-status')?.value||'all';
 return rows.filter(r=>(year==='all'||r.year===year)&&(status==='all'||r.status===status)&&(!q||[r.rd,r.po,r.quote,r.invoice,r.description,r.doNo].join(' ').toLowerCase().includes(q)));
}
function renderList(){
 filtered=filteredRows();$('sfw-os-count').textContent=stateText()+' · '+filtered.length+' visible';
 $('sfw-os-list').innerHTML=filtered.length?filtered.map(r=>`<label class="os-choice"><input type="checkbox" data-id="${esc(r.id)}" ${selected.has(r.id)?'checked':''}><span><strong>${esc(r.rd)} · ${esc(dateDisplay(r.date))}</strong><small>${esc(r.description)} · ${esc(r.po)}</small></span><i class="os-dot ${r.status}"></i></label>`).join(''):'<div class="os-empty">No RD orders match this filter.</div>';
 $('sfw-os-list').querySelectorAll('input[data-id]').forEach(input=>input.addEventListener('change',()=>{if(input.checked)selected.add(input.dataset.id);else selected.delete(input.dataset.id);renderPreview();$('sfw-os-count').textContent=stateText()+' · '+filtered.length+' visible';}));
}
const SHEET_CSS=`
@page{size:A4 landscape;margin:0}
*,*:before,*:after{box-sizing:border-box}
body.sfw-os-print-document{margin:0;background:#fff;font-family:'Arial Narrow','Segoe UI',Arial,sans-serif;color:#182c3d}
.os-sheet{width:297mm;height:210mm;max-height:210mm;overflow:hidden;background:#fff;padding:5.2mm 5.4mm 4mm;display:flex;flex-direction:column;break-after:page;page-break-after:always;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.os-sheet:last-child{break-after:auto;page-break-after:auto}
.os-sheet h2{font-family:'Segoe UI',Arial,sans-serif;text-align:center;font-size:13pt;margin:0;padding:1.2mm 0;border:1px solid #324e60;color:#112e49;line-height:1.12;letter-spacing:.015em;font-weight:850}
.os-sheet .os-meta{display:flex;justify-content:space-between;gap:6mm;padding:1.5mm .6mm 1mm;font-size:6.8pt;color:#385369;font-weight:600}
.os-sheet table{border-collapse:collapse;table-layout:fixed;width:100%;font-variant-numeric:tabular-nums}
.os-sheet th,.os-sheet td{border:0.26mm solid #64788a;text-align:left;vertical-align:middle;padding:0.3mm .65mm;font-size:6.35pt;line-height:1.12;height:4.48mm;max-height:4.48mm;overflow:hidden;white-space:nowrap;text-overflow:clip}
.os-sheet th{height:6.3mm;max-height:6.3mm;background:#e6eef4;text-align:center;font-size:6.4pt;font-weight:800;color:#162f46;white-space:normal}
.os-sheet .num{text-align:right}.os-sheet .center{text-align:center}.os-sheet .desc{font-weight:700}
.os-sheet tr.paid td{background:#def4df}.os-sheet tr.complete td{background:#dcecfb}.os-sheet tr.pending td{background:#fff1d8}
.os-sheet .s-done{color:#096e36;font-weight:800}.os-sheet .s-pending{color:#ac202e;font-weight:800}
.os-sheet .os-summary{font-size:6.4pt;line-height:1.35;margin-top:1.1mm;display:flex;justify-content:space-between;gap:5mm;color:#29485f}
.os-sheet .os-legend{display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;gap:2mm 4mm;font-size:6.2pt;margin-top:1.4mm;color:#29485f}
.os-sheet .os-swatch{display:inline-block;width:3.3mm;height:2.7mm;border:1px solid #9db1c0;vertical-align:middle;margin-right:1mm}
.os-sheet .os-foot{margin-top:auto;display:flex;justify-content:space-between;gap:6mm;padding-top:1mm;font-size:5.8pt;color:#5b7181;border-top:.2mm solid #bacbd6}
@media print{.os-sheet{box-shadow:none!important;margin:0!important}}
`;
function tableRow(r,number){
 if(!r)return '<tr class="blank"><td>&nbsp;</td>'+Array(15).fill('<td>&nbsp;</td>').join('')+'</tr>';
 const sizes=r.sizeData.map(x=>`<span class="${x.done?'s-done':'s-pending'}">${esc(x.value)}</span>`).join('<span style="color:#566b7a"> / </span>');
 const amt=r.paidDate||'—';
 return `<tr class="${r.status}"><td class="center">${number}</td><td>${esc(dateDisplay(r.date))}</td><td>${esc(r.po)}</td><td><b>${esc(r.rd)}</b></td><td>${esc(r.quote||'—')}</td><td>${esc(r.invoice)}</td><td class="desc" title="${esc(r.description)}">${esc(r.description)}</td><td class="center">${esc(r.side)}</td><td title="${esc(r.sizeData.map(s=>s.value).join(' / '))}">${sizes||'—'}</td><td>${esc(r.doNo)}</td><td class="center">${r.qty}</td><td>${esc(dateDisplay(r.completedDate))}</td><td class="num">${currency(r.price)}</td><td class="num">${r.received?currency(r.received):'—'}</td><td>${esc(dateDisplay(amt))}</td><td class="center">${r.status==='paid'?'Paid':r.status==='complete'?'Complete':'Pending'}</td></tr>`;
}
function makePages(chosen){
 const byYear=new Map();for(const r of chosen){if(!byYear.has(r.year))byYear.set(r.year,[]);byYear.get(r.year).push(r)}
 const groups=[...byYear.entries()].sort((a,b)=>a[0].localeCompare(b[0]));
 const pages=[];
 for(const [year,data] of groups){data.sort(dateSort);for(let i=0;i<data.length;i+=PAGE_SIZE)pages.push({year,offset:i,items:data.slice(i,i+PAGE_SIZE)});}
 return pages.map((page,idx)=>{
  const {year,items}=page;const company=items.every(r=>String(r.raw?.data?.address||'').toUpperCase().includes('ATG'))?'ATG CEYLON':'SFW';
  const title=company==='ATG CEYLON'?'ATG CEYLON ORDER SHEET':'SFW ORDER SHEET';
  const headers=['#','Order Date','PO / PR No','Ref No','Quotation No','Invoice No','Sample Description','L/R','Size','D.O. No','Qty','Job done','Price (Rs)','Paid (Rs)','Paid Date','Status'];
  const widths=[2.1,6.4,7.7,5.2,6.2,5,17.8,3,9.0,8.3,2.6,6.6,7.3,6.7,6.7,3.5];
  const sum=widths.reduce((a,b)=>a+b,0);
  const cols=widths.map(n=>`<col style="width:${(100*n/sum).toFixed(3)}%">`).join('');
  const body=Array.from({length:PAGE_SIZE},(_,n)=>tableRow(items[n],page.offset+n+1)).join('');
  const price=items.reduce((s,x)=>s+x.price,0),paid=items.reduce((s,x)=>s+x.received,0);
  return `<section class="os-sheet"><h2>${esc(title)} - ${esc(year==='Undated'?'YEAR NOT SET':year)}</h2><div class="os-meta"><span>Selected RD orders · ${items.length} / ${PAGE_SIZE} rows</span><span>Page ${idx+1} of ${pages.length} · SFW 2.0</span></div><table><colgroup>${cols}</colgroup><thead><tr>${headers.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table><div class="os-summary"><span><b>Total:</b> Rs ${currency(price)}</span><span><b>Paid / recorded advance:</b> Rs ${currency(paid)}</span><span><b>Outstanding:</b> Rs ${currency(Math.max(0,price-paid))}</span></div><div class="os-legend"><span><i class="os-swatch" style="background:#def4df"></i>Paid</span><span><i class="os-swatch" style="background:#dcecfb"></i>Job Complete (not fully paid)</span><span><i class="os-swatch" style="background:#fff1d8"></i>Job Pending</span><span><b class="s-done">Green size</b> · item confirmed delivered</span><span><b class="s-pending">Red size</b> · not confirmed</span></div><div class="os-foot"><span>One RD per row · Size colors are per item, not independent size verification · Paid amount uses job paid flag / recorded advance</span><span>Generated ${esc(new Date().toLocaleDateString('en-GB'))}</span></div></section>`;
 }).join('');
}
function renderPreview(){
 const chosen=rows.filter(r=>selected.has(r.id));$('sfw-os-print').disabled=!chosen.length;
 const host=$('sfw-os-preview');host.innerHTML='';
 if(!chosen.length){host.innerHTML='<div class="os-empty">Select at least one RD order to see the A4 print preview.</div>';$('sfw-os-pages').textContent='No pages selected';return}
 previewMarkup=makePages(chosen);printMarkup=previewMarkup;
 const pages=(previewMarkup.match(/<section class="os-sheet">/g)||[]).length;
 $('sfw-os-pages').textContent=`${pages} A4 Landscape page${pages>1?'s':''} · 35 RD rows per page`;
 const doc=document.createElement('div');doc.innerHTML=previewMarkup;
 const style=document.createElement('style');style.textContent=SHEET_CSS;host.append(style);
 for(const page of [...doc.children]){
  const holder=document.createElement('div');holder.className='os-page-holder';holder.append(page);host.append(holder);
 }
 resizePages();
}
function resizePages(){const host=$('sfw-os-preview');if(!host)return;const s=Math.min(1,(host.clientWidth-32)/1123);const scale=Number.isFinite(s)?Math.max(.18,s):.55;for(const h of host.querySelectorAll('.os-page-holder')){const sheet=h.firstElementChild;sheet.style.transformOrigin='top left';sheet.style.transform=`scale(${scale})`;h.style.width=`${1123*scale}px`;h.style.height=`${794*scale}px`;h.style.margin='0 auto 14px';}}
function print(){if(!printMarkup)return;
 const frame=document.createElement('iframe');frame.setAttribute('aria-hidden','true');Object.assign(frame.style,{position:'fixed',left:'-10000px',top:'0',width:'1123px',height:'794px',border:'0'});document.body.append(frame);
 const html='<!doctype html><html><head><meta charset="utf-8"><title>SFW Order Sheet</title><style>'+SHEET_CSS+'</style></head><body class="sfw-os-print-document">'+printMarkup+'</body></html>';
 frame.onload=()=>{try{frame.contentWindow.focus();frame.contentWindow.print()}catch(e){console.warn('Order Sheet print error',e);alert('Print could not start. Please retry.')}setTimeout(()=>frame.remove(),65000)};
 frame.srcdoc=html;
}
function onOpen(){
 rows=allRows();selected=new Set(rows.map(x=>x.id));
 let root=$(ROOT_ID);if(root)root.remove();
 root=document.createElement('section');root.id=ROOT_ID;root.innerHTML=`<div class="os-window" role="dialog" aria-modal="true" aria-label="SFW Order Sheet Print Preview"><header class="os-title"><div><h2>▤ Order Sheet Print</h2><small>Main SFW Workspace · 1 RD = 1 row · A4 Landscape · 35 rows per page</small></div><div class="os-actions"><button type="button" class="os-btn primary" id="sfw-os-print">▤ Print A4 / Save PDF</button><button type="button" class="os-btn" id="sfw-os-close">× Close</button></div></header><div class="os-content"><aside class="os-side"><div class="os-filters"><h3>Select orders to print</h3><input id="sfw-os-search" placeholder="Search RD, PO, quotation, invoice, item" aria-label="Search orders"><div class="os-filtergrid"><select id="sfw-os-year" aria-label="Order year"><option value="all">All years</option></select><select id="sfw-os-status" aria-label="Payment and job status"><option value="all">All statuses</option><option value="paid">Paid</option><option value="complete">Complete</option><option value="pending">Pending</option></select></div><div class="os-select-tools"><button type="button" class="os-btn" id="sfw-os-only">Only filtered</button><button type="button" class="os-btn" id="sfw-os-all">Add filtered</button><button type="button" class="os-btn" id="sfw-os-none">Clear all</button><button type="button" class="os-btn" id="sfw-os-reset">Select all</button></div></div><div id="sfw-os-count" class="os-count"></div><div class="os-record-list" id="sfw-os-list"></div></aside><div class="os-view"><div class="os-toolbar"><span id="sfw-os-pages">Preparing preview…</span><span>Print: A4 · Landscape · Color</span></div><div class="os-preview-scroll" id="sfw-os-preview"></div><div class="os-hint">Tip: Use Only filtered to print just the year/status shown. This preview uses your current SFW documents, not sample Excel data. For a repeated RD, the latest saved document is used. Printed size colors reflect each item's delivery status; individual size completion is not recorded separately.</div></div></div></div>`;
 document.body.append(root);
 const years=[...new Set(rows.map(r=>r.year))].sort();$('sfw-os-year').innerHTML='<option value="all">All years</option>'+years.map(y=>`<option value="${esc(y)}">${esc(y)}</option>`).join('');
 $('sfw-os-close').onclick=close;
 $('sfw-os-print').onclick=print;
 ['sfw-os-search','sfw-os-year','sfw-os-status'].forEach(id=>$(id).addEventListener(id==='sfw-os-search'?'input':'change',renderList));
 $('sfw-os-only').onclick=()=>{selected=new Set(filteredRows().map(r=>r.id));renderList();renderPreview()};
 $('sfw-os-all').onclick=()=>{filteredRows().forEach(r=>selected.add(r.id));renderList();renderPreview()};
 $('sfw-os-none').onclick=()=>{selected.clear();renderList();renderPreview()};
 $('sfw-os-reset').onclick=()=>{selected=new Set(rows.map(r=>r.id));renderList();renderPreview()};
 root.addEventListener('click',e=>{if(e.target===root)close()});
 document.addEventListener('keydown',onKeyDown);
 renderList();renderPreview();
}
function onKeyDown(e){if(e.key==='Escape')close()}
function close(){document.removeEventListener('keydown',onKeyDown);$(ROOT_ID)?.remove()}
window.SFWOrderSheet=Object.freeze({open:onOpen,close,collect:allRows,makePages});
})();

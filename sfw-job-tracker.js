/* SFW Step 50 — quick quotation job tracker (separate, local-only metadata). */
(()=>{
  'use strict';
  const DRAFT_KEY='sfg_all_drafts';
  const TRACK_KEY='sfw_quotation_job_tracker_v1';
  const PAYMENT_KEY='sfg_document_payment_metadata_v1';
  const UI_KEY='sfw_job_tracker_closed_v1';
  const $=id=>document.getElementById(id);
  const panel=$('sfw-job-tracker');
  if(!panel)return;
  const list=$('sfw-jt-list');
  const filterRoot=$('sfw-jt-filters');
  const search=$('sfw-jt-search');
  const mobile=()=>matchMedia('(max-width:900px)').matches;
  let currentFilter='all';
  let previousDraftJSON=null;
  let closed=true;
  let queuedRefresh=0;
  let formerView='';
  const formerPanel=$('sfw-jt-former-panel');
  const formerRows=$('sfw-jt-former-rows');
  const money=new Intl.NumberFormat('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2});
  const safeRead=key=>{try{const data=JSON.parse(localStorage.getItem(key)||'{}');return data && typeof data==='object' && !Array.isArray(data)?data:{}}catch(_){return {}}};
  const round2=n=>Math.round((Number(n)+Number.EPSILON)*100)/100;
  const num=v=>{const n=Number(v);return Number.isFinite(n)?Math.max(0,n):0};
  const amount=n=>'Rs '+money.format(round2(n));
  const niceDate=v=>String(v||'').slice(0,10);
  const cleanDate=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)?v:'';
  const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const rawPrice=d=>{
    let total=0;
    for(const i of Array.isArray(d.items)?d.items:[]) total+=num(i.qty)*num(i.price);
    if(d.fields?.['chk-show-tax']?.checked)total+=num(d.tax);
    return round2(total);
  };
  const rawQty=d=>round2((Array.isArray(d.items)?d.items:[]).reduce((s,i)=>s+num(i.qty),0));
  const itemDeliverySignature=item=>JSON.stringify([
    String(item.desc||'').trim(),String(item.size||'').trim(),!!item.l,!!item.r,
    String(item.qty||'').trim(),String(item.delDate||'').trim(),String(item.doNo||'').trim()
  ]);
  const isDelivered=item=>!!item.deliveryConfirmed && item.deliverySignature===itemDeliverySignature(item)
    && !!cleanDate(niceDate(item.delDate)) && !!String(item.doNo||'').trim() && !!String(item.desc||'').trim() && num(item.qty)>0;
  const completedDOQty=d=>round2((Array.isArray(d.items)?d.items:[]).reduce((sum,item)=>sum+(isDelivered(item)?num(item.qty):0),0));
  function formerRecords(){
    return Object.entries(safeRead(DRAFT_KEY)).filter(([key,d])=>validRecord(d) && !['0','1','2','3','4','5'].includes(key)).flatMap(([key,d])=>
      (Array.isArray(d.items)?d.items:[]).filter(item=>String(item.desc||'').trim()).map((item,index)=>({
        key,quote:String(d.qno||key),rd:String(d.rdno||''),name:String(item.desc||''),
        side:item.l&&item.r?'Pair':item.l?'L':item.r?'R':'—',size:String(item.size||''),
        date:cleanDate(niceDate(item.delDate)),doNo:String(item.doNo||''),delivered:isDelivered(item),index
      }))
    );
  }

  const validRecord=d=>!!d && typeof d==='object' && String(d.docType||'QUOTATION').toUpperCase()!=='INVOICE';
  function records(){
    const drafts=safeRead(DRAFT_KEY),overrides=safeRead(TRACK_KEY),payments=safeRead(PAYMENT_KEY);
    return Object.entries(drafts).filter(([key,d])=>validRecord(d) && !['0','1','2','3','4','5'].includes(key)).map(([key,d])=>{
      const o=overrides[key]||{};
      const p=payments[key]||{};
      const baseDate=cleanDate(niceDate(d.cdate));
      const date=own(o,'completeDate')?cleanDate(o.completeDate):baseDate;
      return {key,quote:String(d.qno||key),customer:String(d.address||''),
        jobDate:own(o,'jobDate')?cleanDate(o.jobDate):cleanDate(niceDate(d.date)),
        po:own(o,'po')?String(o.po):String(d.pono||d.poNo||d.prNo||''),
        rd:own(o,'rd')?String(o.rd):String(d.rdno||''),
        orderQty:own(o,'orderQty')?num(o.orderQty):rawQty(d),
        deliveryQty:completedDOQty(d),
        completeDate:date,
        price:own(o,'price')?round2(num(o.price)):rawPrice(d),
        complete:own(o,'complete')?!!o.complete:!!baseDate,
        paid:own(o,'paid')?!!o.paid:(own(p,'paid')?!!p.paid:!!d.paid),
        savedAt:String(d.savedAt||'')};
    }).sort((a,b)=>String(b.jobDate||b.savedAt||'').localeCompare(String(a.jobDate||a.savedAt||'')) || String(b.quote).localeCompare(String(a.quote),undefined,{numeric:true}));
  }
  function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
  function fmtDate(v){
    const date=cleanDate(niceDate(v));
    return date ? `${date.slice(8,10)}/${date.slice(5,7)}/${date.slice(2,4)}` : '—';
  }
  function detail(grid,label,value,title=''){
    const node=make('div','sfw-jt-detail');
    const caption=make('span','sfw-jt-detail-label',label);
    const val=make('strong','sfw-jt-detail-value',value===undefined||value===null||value===''?'—':String(value));
    val.title=title || val.textContent;
    node.append(caption,val);
    grid.append(node);
  }
  function drawCard(row){
    const card=make('article','sfw-jt-card '+(row.complete?'is-complete':'is-pending'));
    const head=make('div','sfw-jt-card-head');
    const quote=make('span','sfw-jt-id','#'+row.quote);quote.title='Quotation Number';
    const customer=make('span','sfw-jt-customer',row.customer||'Saved quotation');customer.title=row.customer;
    const open=make('button','sfw-jt-open','Open');open.type='button';open.title='Open original saved quotation in editor';
    open.addEventListener('click',()=>{if(typeof window.openDraftFromDashboard==='function') {window.openDraftFromDashboard(row.key);closeMobile();}else window.alert('Open saved quotation from Dashboard.');});
    head.append(quote,customer,open);card.append(head);
    const fields=make('div','sfw-jt-fields');
    detail(fields,'Job Date',fmtDate(row.jobDate),row.jobDate);
    detail(fields,'PO / PR',row.po);
    detail(fields,'RD No',row.rd);
    detail(fields,'Order Qty',row.orderQty);
    detail(fields,'Delivery Qty',row.deliveryQty,'Sum of valid completed Delivery Order line quantities');
    detail(fields,'Complete Date',fmtDate(row.completeDate),row.completeDate);
    detail(fields,'Price (Rs)',money.format(row.price));
    card.append(fields);
    const flags=make('div','sfw-jt-flags');
    for(const [field,label] of [['complete','Job complete'],['paid','Paid']]){
      const wrap=make('label','sfw-jt-flag '+field);
      const input=make('input');input.type='checkbox';input.checked=!!row[field];input.dataset.key=row.key;input.dataset.field=field;
      input.setAttribute('aria-label',`${label} – Quotation ${row.quote}`);
      wrap.append(input,document.createTextNode(label));flags.append(wrap);
    }
    const state=make('span','sfw-jt-state',row.complete?'✓ Complete':'● Pending');flags.append(state);
    card.append(flags);
    return card;
  }
  function write(key,field,value){
    if(!safeRead(DRAFT_KEY)[key] || !['paid','complete'].includes(field))return;
    const data=safeRead(TRACK_KEY);
    const before=data[key]||{};
    const after={...before,[field]:value,updatedAt:new Date().toISOString()};
    if(field==='complete' && value && !after.completeDate) after.completeDate=new Date().toISOString().slice(0,10);
    if(field==='complete' && !value && !safeRead(DRAFT_KEY)[key]?.cdate) after.completeDate='';
    data[key]=after;
    try{
      localStorage.setItem(TRACK_KEY,JSON.stringify(data));
      if(field==='paid'){
        const pay=safeRead(PAYMENT_KEY);
        pay[key]={...(pay[key]||{}),paid:!!value,paidDate:value?(pay[key]?.paidDate||new Date().toISOString().slice(0,10)):''};
        localStorage.setItem(PAYMENT_KEY,JSON.stringify(pay));
      }
    }catch(e){window.alert('Tracker changes could not be saved. Browser storage may be full. Export a backup.');return}
    // Updating the DOM during an input blur/change event can trigger re-entrant events.
    // Render on the next frame after the original change event has completed.
    if(queuedRefresh)cancelAnimationFrame(queuedRefresh);
    queuedRefresh=requestAnimationFrame(()=>{queuedRefresh=0;refresh(true)});
  }
  function renderFormerList(){
    if(!formerPanel)return;
    const all=formerRecords();
    $('sfw-jt-delivered-count').textContent=String(all.filter(x=>x.delivered).length);
    $('sfw-jt-former-pending-count').textContent=String(all.filter(x=>!x.delivered).length);
    if(!formerView){formerPanel.hidden=true;return;}
    formerPanel.hidden=false;
    const delivered=formerView==='delivered';
    const rows=all.filter(x=>x.delivered===delivered);
    $('sfw-jt-former-title').textContent=(delivered?'Delivered':'Pending')+' Formers ('+rows.length+')';
    const fragment=document.createDocumentFragment();
    if(!rows.length){const tr=make('tr');const td=make('td','sfw-jt-former-empty','No matching formers');td.colSpan=6;tr.append(td);fragment.append(tr);}
    rows.forEach(r=>{
      const tr=make('tr');
      [r.rd,r.name,r.side,r.size,fmtDate(r.date),r.doNo||'—'].forEach((value,index)=>{
        const td=make('td',index===1?'sfw-jt-former-name':'',value||'—');td.title=String(value||'—');tr.append(td);
      });
      fragment.append(tr);
    });
    formerRows.replaceChildren(fragment);
  }
  function setFormerView(next){formerView=formerView===next?'':next;renderFormerList();}
  $('sfw-jt-delivered-btn').addEventListener('click',()=>setFormerView('delivered'));
  $('sfw-jt-pending-btn').addEventListener('click',()=>setFormerView('pending'));
  $('sfw-jt-former-close').addEventListener('click',()=>{formerView='';renderFormerList()});

  function refresh(preserveScroll=false){
    if(document.body.classList.contains('sheet-view'))return;
    const scrollTop=preserveScroll?list.scrollTop:0;
    const all=records();
    const q=String(search.value||'').trim().toLowerCase();
    const matches=row=>(!q||[row.quote,row.po,row.rd,row.customer,row.jobDate].some(x=>String(x).toLowerCase().includes(q)))
      &&(currentFilter==='all'||(currentFilter==='incomplete'&&!row.complete)||(currentFilter==='complete'&&row.complete)||(currentFilter==='unpaid'&&!row.paid)||(currentFilter==='paid'&&row.paid));
    const visible=all.filter(matches);
    const fragment=document.createDocumentFragment();
    if(!visible.length){
      const empty=make('div','sfw-jt-empty');
      empty.append(make('strong',null,all.length?'No matching quotations':'No saved quotations yet'),document.createTextNode(all.length?'Try another search or filter.':'Save a quotation first; the tracker will automatically list it here.'));
      fragment.append(empty);
    } else visible.forEach(row=>fragment.append(drawCard(row)));
    list.replaceChildren(fragment);
    if(preserveScroll)list.scrollTop=scrollTop;
    const totalCents=all.reduce((s,x)=>s+Math.round(x.price*100),0);
    const paidCents=all.reduce((s,x)=>s+(x.paid?Math.round(x.price*100):0),0);
    $('sfw-jt-total').textContent=amount(totalCents/100);
    $('sfw-jt-total-jobs').textContent=String(all.length);
    $('sfw-jt-complete-jobs').textContent=String(all.filter(r=>r.complete).length);
    $('sfw-jt-pending-jobs').textContent=String(all.filter(r=>!r.complete).length);
    $('sfw-jt-paid').textContent=amount(paidCents/100);
    $('sfw-jt-pending').textContent=amount(Math.max(0,totalCents-paidCents)/100);
    $('sfw-jt-count').textContent=`Showing ${visible.length} / ${all.length} saved quotation${all.length===1?'':'s'}`;
    $('sfw-jt-summary-caption').textContent=`Totals across all ${all.length} saved quotations (not just filtered results)`;
    renderFormerList();
    previousDraftJSON=localStorage.getItem(DRAFT_KEY);
  }
  function syncLayout(){
    const open=!closed;
    panel.classList.toggle('sfw-jt-closed',closed);
    document.body.classList.toggle('sfw-jt-expanded',open && !mobile());
    const fold=$('sfw-jt-fold');fold.textContent=closed?'◀':'▶';fold.setAttribute('aria-expanded',String(open));fold.title=closed?'Expand quotation tracker':'Collapse quotation tracker';
    requestAnimationFrame(()=>window.SFWWorkspace37?.resize?.());
    setTimeout(()=>window.SFWWorkspace37?.resize?.(),240);
  }
  function closeMobile(){formerView='';renderFormerList();panel.classList.remove('sfw-jt-mobile-visible');$('sfw-jt-overlay').classList.remove('sfw-jt-overlay-visible');$('sfw-jt-mobile-open').setAttribute('aria-expanded','false');}
  function openMobile(){refresh(true);window.SFWWorkspace37?.close?.();panel.classList.add('sfw-jt-mobile-visible');$('sfw-jt-overlay').classList.add('sfw-jt-overlay-visible');$('sfw-jt-mobile-open').setAttribute('aria-expanded','true');}
  $('sfw-jt-fold').addEventListener('click',()=>{closed=!closed;syncLayout();if(!closed)refresh(true)});
  $('sfw-jt-mobile-open').addEventListener('click',openMobile);
  $('sfw-jt-dismiss').addEventListener('click',closeMobile);
  $('sfw-jt-overlay').addEventListener('click',closeMobile);
  window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMobile()});
  search.addEventListener('input',()=>refresh());
  filterRoot.addEventListener('click',e=>{
    const b=e.target.closest('button[data-filter]');if(!b)return;
    currentFilter=b.dataset.filter;
    filterRoot.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    refresh();
  });
  $('sfw-jt-refresh').addEventListener('click',()=>refresh(true));
  list.addEventListener('change',e=>{
    const input=e.target.closest('input[type="checkbox"][data-field][data-key]');
    if(!input || !['complete','paid'].includes(input.dataset.field))return;
    write(input.dataset.key,input.dataset.field,!!input.checked);
  });
  function csv(){
    const rows=records();
    const head=['Quotation No','Job date','PO / PR No','RD No','Order qty','Delivery qty','Complete date','Price (Rs)','Job complete','Paid'];
    const esc=v=>{let s=String(v??'');if(/^[=+@\-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
    const body=rows.map(r=>[r.quote,r.jobDate,r.po,r.rd,r.orderQty,r.deliveryQty,r.completeDate,r.price,r.complete?'Yes':'No',r.paid?'Yes':'No']);
    const text='\ufeff'+[head,...body].map(r=>r.map(esc).join(',')).join('\r\n');
    const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
    a.href=url;a.download='SFW_Quotation_Job_Tracker_'+new Date().toISOString().slice(0,10)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
  }
  $('sfw-jt-export').addEventListener('click',csv);
  window.SFWJobTracker=Object.freeze({refresh,openMobile,closeMobile});
  window.addEventListener('storage',e=>{if([DRAFT_KEY,TRACK_KEY,PAYMENT_KEY].includes(e.key))refresh(true)});
  window.addEventListener('focus',()=>refresh(true));
  window.addEventListener('resize',()=>{if(mobile())closeMobile();syncLayout()});
  setInterval(()=>{if(!closed||panel.classList.contains('sfw-jt-mobile-visible')){const now=localStorage.getItem(DRAFT_KEY);if(now!==previousDraftJSON)refresh(true)}},1800);
  closed=true; // Always start collapsed when the page loads, regardless of old UI storage.
  syncLayout();refresh();
})();

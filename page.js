// Injected only on explicit request, in the isolated world. No storage or network access.
function pageScan(focusedOnly=false,settle=false){
 if(settle)return new Promise(resolve=>{let last=0,start=Date.now();const pendingEmail=()=>[...document.querySelectorAll('input[disabled],input[aria-disabled="true"]')].some(e=>/confirm\s*email|repeat\s*email|email\s*confirmation|تأكيد.*(?:البريد|الايميل)/i.test([e.name,e.id,e.placeholder,e.getAttribute("aria-label")].join(" ")))&&[...document.querySelectorAll('input[type=email]')].some(e=>!e.disabled&&e.value.trim());const obs=new MutationObserver(()=>{last=Date.now()});obs.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["disabled","aria-disabled","hidden","aria-hidden","aria-expanded"]});last=start;const timer=setInterval(()=>{let now=Date.now();if((now-start>=650&&now-last>=350&&!pendingEmail())||now-start>= (pendingEmail()?6500:2500)){clearInterval(timer);obs.disconnect();resolve(scanNow());}},100);});return scanNow();
 function scanNow(){
 const old=globalThis.__tammScan;const map=new Map();const seen=new Set();let count=0;
 const visible=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[hidden],[inert],[aria-hidden="true"]');
 const text=e=>String(e?.innerText||e?.textContent||'').replace(/[\u200B-\u200D\uFEFF]/g,'').trim();
 const label=e=>{let root=e.getRootNode();let aria=(e.getAttribute('aria-labelledby')||'').split(/\s+/).filter(id=>id&&id!==e.id).map(id=>text(root.getElementById?.(id))).join(' ').trim();return [...(e.labels||[])].map(text).join(' ').trim()||aria||e.getAttribute('aria-label')||text(e.closest('label'))||text(e.closest('fieldset:not([aria-hidden=true])')?.querySelector('legend:not([aria-hidden=true])'))||'';};
 const cleanLabel=x=>String(x||'').split(/\n/)[0].replace(/\s*\*\s*$/,'').trim();
 const nearby=e=>{let n=e;for(let i=0;i<5&&n?.parentElement;i++,n=n.parentElement){let p=n.parentElement;if(p.matches('form,body,html'))break;let controls=[...p.querySelectorAll('input:not([type=hidden]),select,textarea,[role=combobox],button[aria-haspopup=listbox]')].filter(x=>x.getAttribute('aria-hidden')!=='true');if(controls.length>1)break;let labels=[...p.querySelectorAll('label,legend,[data-label],.label,.form-label')].filter(l=>!l.closest('[aria-hidden=true]')&&(!l.contains(e)||controls.length===1));let l=labels.find(l=>!l.htmlFor||l.htmlFor===e.id);if(l&&cleanLabel(text(l)))return cleanLabel(text(l));let prev=n.previousElementSibling;if(prev&&!prev.matches('input,select,textarea,button')&&!prev.querySelector('input,select,textarea,button')){let v=cleanLabel(text(prev));if(v&&v.length<100)return v;}}return '';};
 let focused=document.activeElement;while(focused?.shadowRoot?.activeElement)focused=focused.shadowRoot.activeElement;const results=[];function scan(root){for(const e of root.querySelectorAll('input,textarea,select,[role="combobox"],button[aria-haspopup="listbox"],[contenteditable="true"]')){if((focusedOnly&&e!==focused)||seen.has(e)||!visible(e)||e.disabled||e.readOnly||e.getAttribute('aria-disabled')==='true')continue;let type=e.tagName==='SELECT'?'select':(e.getAttribute('role')==='combobox'||e.matches('button[aria-haspopup=listbox]'))?'combo':e.tagName==='TEXTAREA'?'textarea':e.isContentEditable?'editable':e.type||'text';if(['hidden','password','file','submit','reset','button','image','range','color','checkbox'].includes(type)||e.autocomplete==='one-time-code'||(e.autocomplete||'').startsWith('cc-'))continue;let rawLabel=label(e),near=nearby(e),ph=e.getAttribute('placeholder')|| (type==='combo'?e.parentElement?.querySelector('input[aria-hidden=true]')?.getAttribute('placeholder')||'':'');let part=/^(dd|day|يوم|اليوم)$/i.test(ph.trim())?'day':/^(mm|month|شهر|الشهر)$/i.test(ph.trim())?'month':/^(yyyy|yy|year|سنة|السنة|العام)$/i.test(ph.trim())?'year':'';let group=part?cleanLabel(near||rawLabel):'';if(part){for(let n=e.parentElement,i=0;n&&i<5;n=n.parentElement,i++){let ins=[...n.querySelectorAll('input,select')];if(ins.length>4)break;if(ins.length<2)continue;let lab=[...n.querySelectorAll('label,legend,.form-label,[data-label]')].map(x=>cleanLabel(text(x))).find(x=>/تاريخ|date|birth|expiry|expiration/i.test(x));if(lab){group=lab;break;}let prev=n.previousElementSibling;let v=cleanLabel(text(prev));if(v.length<100&&/تاريخ|date|birth|expiry|expiration/i.test(v)){group=v;break;}}}let hints=[cleanLabel(rawLabel)||near||ph,near,part&&group?group+' '+part:'',ph,e.name||'',e.id||'',e.getAttribute('aria-label')||'',...(e.getAttribute('aria-describedby')||'').split(/\s+/).map(id=>text(e.getRootNode().getElementById?.(id)))];if(part&&group)hints.unshift(group+' '+part);if(type==='radio'){let group=[...root.querySelectorAll('input[type=radio]')].filter(x=>x.name===e.name&&x.form===e.form&&visible(x)&&!x.disabled);if(!e.name)group=[e];group.forEach(x=>seen.add(x));let id=String(++count);let legend=text(e.closest('fieldset:not([aria-hidden=true])')?.querySelector('legend:not([aria-hidden=true])'))||e.closest('[role=radiogroup]')?.getAttribute('aria-label')||'';if(!legend){for(let n=e.parentElement,i=0;n&&i<5;n=n.parentElement,i++){let radios=[...n.querySelectorAll('input[type=radio]')];if(radios.some(x=>x.name!==e.name))break;if(radios.length<group.length)continue;let lab=[...n.querySelectorAll('label,legend,.form-label,[data-label],p,span')].filter(x=>!x.querySelector('input')&&!group.some(r=>r.labels&&[...r.labels].includes(x))).map(x=>cleanLabel(text(x))).find(x=>/^(هل |are you |is your |was your |do you )/i.test(x));if(lab){legend=lab;break;}let prev=cleanLabel(text(n.previousElementSibling));if(/^(هل |are you |is your |was your |do you )/i.test(prev)&&prev.length<150){legend=prev;break;}}}map.set(id,{e,group,type});results.push({id,type,hints:[legend,e.name||'',e.id||''],auto:'',occupied:group.some(x=>x.checked),options:group.map(x=>({label:label(x),value:x.value}))});continue;}
 seen.add(e);let id=String(++count);let options=type==='select'?[...e.options].filter(o=>!o.disabled&&o.value&& !/^\s*(choose|select|اختر|اختار|--)/i.test(o.text)).map(o=>({label:o.text.trim(),value:o.value})):[];let occupied=type==='select'?options.some(o=>o.value===e.value):type==='editable'?!!text(e):!!String(e.value||'').trim();if(type==='combo'&&e.tagName!=='INPUT'){let shown=text(e).replace(/[\u200B-\u200D\uFEFF]/g,'').trim();occupied=!!e.getAttribute('aria-valuetext')||!!(shown&&!/^(choose|select|اختر|اختار|حدد|gender$|marital status$|region$|city$|--)/i.test(shown));}map.set(id,{e,type});results.push({id,type,hints,auto:e.autocomplete||'',occupied,options,part,group,maxLength:e.maxLength});}for(const e of root.querySelectorAll('*'))if(e.shadowRoot)scan(e.shadowRoot);}
 scan(document);
 // Discover exclusively binary toggle groups, not arbitrary buttons or consent controls.
 if(!focusedOnly)for(const g of document.querySelectorAll('[role=group]')){
  if(!visible(g))continue;const buttons=[...g.querySelectorAll('button[aria-pressed]')];
  if(buttons.length!==2||buttons.some(b=>!visible(b)||b.disabled||b.type!=='button'||b.getAttribute('aria-disabled')==='true'))continue;
  const binary=x=>/^(yes|no|نعم|لا)$/i.test(x.trim());
  if(!buttons.every(b=>binary(text(b)))||new Set(buttons.map(b=>text(b).toLowerCase())).size!==2)continue;
  const title=cleanLabel(g.getAttribute('aria-label')||text(g.previousElementSibling));
  if(!title||title.length>180||/consent|agree|declaration|acknowledg|موافق|تعهد|اقرار|إقرار/i.test(title))continue;
  const active=buttons.filter(b=>b.getAttribute('aria-pressed')==='true');if(active.length>1)continue;
  const id=String(++count),current=active[0]?(active[0].value||text(active[0])):'';
  map.set(id,{e:g,type:'toggle',group:buttons,current,title});
  results.push({id,type:'toggle',hints:[title],auto:'',occupied:!!active.length,current,options:buttons.map(b=>({label:text(b),value:b.value||text(b)}))});
 }

 // Determine the nearest coherent academic block before considering broader ancestors.
 const secondaryMarker=/high school|secondary school|الثانوي|الثانوية/i;
 const higherMarker=/^degree$|^gpa scale$|^qualification$|other degree gpa|otherDegreeGpa|university|college|الجامعة|الكلية|الدرجة العلمية|مقياس المعدل/i;
 for(const item of results){if(!item.hints.some(h=>/^(graduation year|year of graduation|سنة التخرج|عام التخرج)\s*\*?$/i.test(h.trim())))continue;let e=map.get(item.id)?.e;
  for(let n=e?.parentElement,i=0;n&&i<9;n=n.parentElement,i++){if(n.matches('body,html'))break;const peers=results.filter(r=>r.type!=='toggle'&&n.contains(map.get(r.id)?.e));const markers=peers.filter(r=>r.hints.some(h=>secondaryMarker.test(h)));const higher=peers.some(r=>r.hints.some(h=>higherMarker.test(h)));if(higher){if(!markers.length)item.academicScope='higher';else {const preceding=peers.filter(r=>map.get(r.id).e.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING);const priorSecondary=preceding.some(r=>r.hints.some(h=>secondaryMarker.test(h)));const priorHigher=preceding.some(r=>r.hints.some(h=>higherMarker.test(h)));if(priorSecondary&&!priorHigher)item.academicScope='secondary';else item.academicScope='ambiguous';}break;}if(markers.length>=2){item.academicScope='secondary';break;}}
 }
 // Temporary, element-bound fallback state; never stored in the profile.
 const offer=globalThis.__tammOtherOffer;
 if(offer&&offer.url===location.href&&Date.now()<offer.expires&&offer.e.isConnected){for(const item of results)if(map.get(item.id)?.e===offer.e)item.otherOffer=true;}
 const follow=globalThis.__tammOtherFollow;
 if(follow&&follow.url===location.href&&Date.now()<follow.expires&&follow.e.isConnected){
  const choice=String(follow.e.value||'').trim().toLowerCase();
  const generic=[];if(choice===follow.label.toLowerCase())for(const item of results){const e=map.get(item.id)?.e;if(!e||follow.before.has(e)||!follow.scope?.contains(e)||!['text','textarea'].includes(item.type))continue;
   const h=item.hints[0]||'';if(/^(please specify|specify|other|other specialization|يرجى التحديد|حدد|أخرى|اخرى)(?:\s*\((?:ar|en)\))?\s*\*?$/i.test(h))generic.push(item);
  }
  if(generic.length===1)generic[0].otherMajorInput=true;
 }
 const token=Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-");globalThis.__tammScan={token,map,url:location.href};return {token,url:location.href,items:results};
 }
}
async function pageFill(token,plans){const s=globalThis.__tammScan;if(!s||s.token!==token||s.url!==location.href)return {stale:true,results:[]};delete globalThis.__tammScan;const results=[];const sleep=ms=>new Promise(r=>setTimeout(r,ms));const norm=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[\u064B-\u065Fـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim();const fire=e=>{e.dispatchEvent(new Event('input',{bubbles:true,composed:true}));e.dispatchEvent(new Event('change',{bubbles:true}));};function set(e,v){const proto=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:e.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(e,v);fire(e);}
for(const p of plans){let entry=s.map.get(p.id);let ok=false,reason='unsupported';try{if(!entry)throw Error('changed');let {e,type,group}=entry;if(!e.isConnected||e.disabled||e.readOnly||!e.getClientRects().length)throw Error('changed');if(type==='toggle'){const title=(e.getAttribute('aria-label')||e.previousElementSibling?.textContent||'').split(/\n/)[0].replace(/\s*\*\s*$/,'').trim();if(title!==entry.title||group.some(x=>!e.contains(x)||!x.isConnected||x.disabled||x.getAttribute('aria-disabled')==='true'))throw Error('changed');const active=group.filter(x=>x.isConnected&&x.getAttribute('aria-pressed')==='true');if(active.length>1||(active[0]?(active[0].value||active[0].innerText.trim()):'')!==entry.current)throw Error('changed');if(active.length&&!p.replace)throw Error('occupied');const x=group.find(x=>x.isConnected&&!x.disabled&&(x.value||x.innerText.trim())===p.value&&x.innerText.trim()===p.display);if(x){if(x.getAttribute('aria-pressed')!=='true')x.click();await sleep(150);ok=x.isConnected&&x.getAttribute('aria-pressed')==='true';}}else if(type==='radio'){if(group.some(x=>x.checked))throw Error('occupied');let x=group.find(x=>x.value===p.value&&x.isConnected&&!x.disabled);if(x){x.click();ok=x.checked;}}else if(type==='select'){let current=e.selectedOptions[0];if(current?.value&&!/^\s*(choose|select|اختر|اختار|--)/i.test(current.text))throw Error('occupied');let o=[...e.options].find(o=>o.value===p.value&&!o.disabled&&o.text.trim()===p.display);if(o){set(e,o.value);await sleep(100);ok=e.isConnected&&e.value===o.value;}else reason='option_changed';}else if(type==='combo'){
 const root=e.getRootNode();const editable=e.tagName==='INPUT';
 const visible=x=>x?.isConnected&&x.getClientRects().length>0&&getComputedStyle(x).visibility!=='hidden'&&!x.closest('[aria-hidden=true],[hidden]');
 const allLists=()=>[...root.querySelectorAll('[role=listbox]')].filter(visible);
 const linkedLists=()=>{const ids=(e.getAttribute('aria-controls')||e.getAttribute('aria-owns')||'').split(/\s+/).filter(Boolean);return allLists().filter(x=>ids.includes(x.id)||(e.id&&(x.getAttribute('aria-labelledby')||'').split(/\s+/).includes(e.id)));};
 const hiddenValue=()=>e.parentElement?.querySelector('input[aria-hidden=true]')?.value||'';
 const shown=()=>String(editable?e.value:e.innerText||'').replace(/[\u200B-\u200D\uFEFF]/g,'').trim();
 if(e.value||e.getAttribute('aria-valuetext')||hiddenValue()||(!editable&&shown()&&!/^(choose|select|اختر|اختار|حدد|gender$|marital status$|region$|city$|--)/i.test(shown())))throw Error('occupied');
 const otherLabels=new Set(['other','others','other specify','other please specify','اخرى','اخر','غير ذلك','غير ذالك'].map(norm));
 const otherMatch=x=>otherLabels.has(norm(x.innerText||x.textContent));
 const offer=globalThis.__tammOtherOffer;
 if(p.otherFallback&&(!editable||!offer||offer.e!==e||offer.url!==location.href||Date.now()>=offer.expires))throw Error('changed');
 const preexisting=new Set(allLists().filter(x=>!linkedLists().includes(x)));
 const equivalents=new Set((p.equivalents||[p.value]).map(norm));
 let owned=[],chosen=null,chosenValue='',ambiguous=false,otherAvailable=false,closed=true,selectionEvidence=false,before,scope;
 const attempted=new Set();
 const lists=()=>{const linked=linkedLists();if(linked.length)return linked;const fresh=allLists().filter(x=>!preexisting.has(x));return fresh.length===1?fresh:[];};
 const open=()=>{if(e.getAttribute('aria-expanded')==='true'||lists().length)return;e.focus();if(e.matches('.MuiSelect-select'))e.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true,button:0}));else e.click();};
 const isOpen=()=>e.getAttribute('aria-expanded')==='true'||lists().length>0;
 const waitClose=async(ms=900)=>{for(let i=0;i<ms/75;i++){if(!isOpen())return true;await sleep(75);}return !isOpen();};
 const close=async()=>{
  if(!isOpen())return true;
  const menu=lists()[0]||owned.find(visible);const active=root.activeElement||document.activeElement;
  const target=menu?.contains(active)?active:menu?.querySelector('[role=option][tabindex="0"]')||menu||e;
  target.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',keyCode:27,which:27,bubbles:true,cancelable:true}));
  if(await waitClose(300))return true;
  if(target!==e)e.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',keyCode:27,which:27,bubbles:true,cancelable:true}));
  if(await waitClose(300))return true;
  // Only an overlay belonging to this control may be dismissed.
  const backdrop=menu?.closest('.MuiModal-root')?.querySelector('.MuiBackdrop-root');
  if(backdrop?.isConnected&&backdrop.getClientRects().length&&getComputedStyle(backdrop).visibility!=='hidden'){for(const event of ['mousedown','mouseup','click'])backdrop.dispatchEvent(new MouseEvent(event,{bubbles:true,cancelable:true,button:0}));}
  else if(editable)e.blur();
  if(await waitClose(900))return true;
  return !isOpen();
 };
 const search=async(queries,match)=>{
  for(const q of queries){open();if(editable){attempted.add(q);set(e,q);await sleep(250);}
   for(let i=0;i<20;i++){owned=lists();const opts=owned.flatMap(x=>[...x.querySelectorAll('[role=option]')]).filter(x=>visible(x)&&x.getAttribute('aria-disabled')!=='true'&&!x.disabled);const hits=opts.filter(match);
    if(hits.length===1)return hits[0];if(hits.length>1){ambiguous=true;return null;}await sleep(125);
   }
  }return null;
 };
 try{
  const queries=editable?[...new Set([p.value,...(p.searchValues||[])].filter(Boolean))]:[''];
  if(p.otherFallback){globalThis.__tammOtherOffer=null;chosen=await search(['Other','أخرى','اخرى'],otherMatch);}
  else chosen=await search(queries,x=>equivalents.has(norm(x.innerText||x.textContent))||equivalents.has(norm(x.getAttribute('data-value')||'')));
  if(chosen){
   chosenValue=norm(chosen.getAttribute('data-value')||'');
   // Snapshot before choosing Other so generic dependent fields can be recognized conservatively.
   if(p.otherFallback){before=new Set(root.querySelectorAll('input,textarea'));scope=e.parentElement;for(let i=0;i<6&&scope?.parentElement&&!scope.parentElement.matches('body,html,form');i++){scope=scope.parentElement;if(scope.querySelectorAll('input:not([aria-hidden=true]),textarea,[role=combobox]').length>=3)break;}}
   chosen.click();await waitClose(700);
   selectionEvidence=!editable||!isOpen()||chosen.getAttribute('aria-selected')==='true'||!chosen.isConnected;
   closed=await close();await sleep(100);
   const actual=norm(shown()),hidden=norm(hiddenValue());
   ok=e.isConnected&&selectionEvidence&&closed&&(p.otherFallback?otherLabels.has(actual):equivalents.has(actual)||(!editable&&hidden&&(equivalents.has(hidden)||(chosenValue&&hidden===chosenValue))));
  }else if(!p.otherFallback&&p.allowOther&&editable&&!ambiguous){
   // Probe only; never select the fallback in the original fill transaction.
   otherAvailable=!!(await search(['Other','أخرى','اخرى'],otherMatch));
  }
 }finally{
  if(!ok&&editable&&e.isConnected&&attempted.has(e.value)&&(!chosen||!selectionEvidence))set(e,'');
  closed=await close();
  if(closed&&editable){e.blur();await sleep(100);closed=await close();}
 }
 if(ok){const actual=norm(shown()),hidden=norm(hiddenValue());ok=e.isConnected&&closed&&(p.otherFallback?otherLabels.has(actual):equivalents.has(actual)||(!editable&&hidden&&(equivalents.has(hidden)||(chosenValue&&hidden===chosenValue))));if(ok&&p.otherFallback)globalThis.__tammOtherFollow={e,url:location.href,label:shown(),before,scope,expires:Date.now()+180000};}
 if(!closed){ok=false;reason='menu_open';}
 else if(!ok){reason=ambiguous?'ambiguous_option':otherAvailable?'other_available':'no_verified_option';if(otherAvailable&&!ambiguous&&!chosen&&e.isConnected&&!e.value)globalThis.__tammOtherOffer={e,url:location.href,expires:Date.now()+120000};}
 }else if(type==='editable'){if(e.textContent.trim())throw Error('occupied');e.textContent=p.value;fire(e);ok=e.textContent===p.value;}else{if(e.value)throw Error('occupied');let value=p.value;const confirmHint=x=>/confirm\s*email|repeat\s*email|email\s*confirmation|re.?enter\s*email|تأكيد.*(?:البريد|الايميل)/i.test([x.name,x.id,x.placeholder,x.getAttribute('aria-label'),...Array.from(x.labels||[]).map(l=>l.textContent)].join(' '));if(confirmHint(e)){const primary=[...(e.form||document).querySelectorAll('input[type=email]')].filter(x=>x!==e&&!confirmHint(x)&&x.getClientRects().length>0&&getComputedStyle(x).visibility!=="hidden");if(primary.length===1&&primary[0].value.trim()!==String(value).trim())throw Error('email_mismatch');}if(type==='month'&&/^\d{4}-\d{2}-\d{2}$/.test(value))value=value.slice(0,7);if(type==='text'&&/^\d{4}-\d{2}-\d{2}$/.test(value)){let hint=(e.placeholder||'').toLowerCase();let [y,m,d]=value.split('-');if(/dd[/.\-]mm[/.\-]yyyy/.test(hint))value=[d,m,y].join(hint.includes('/')?'/':hint.includes('.')?'.':'-');else if(/mm[/.\-]dd[/.\-]yyyy/.test(hint))value=[m,d,y].join(hint.includes('/')?'/':hint.includes('.')?'.':'-');}if(e.maxLength>=0&&value.length>e.maxLength)throw Error('length');set(e,value);await sleep(50);ok=e.value===value&&(!e.validity||e.validity.valid);if(!ok){reason=e.validity&&!e.validity.valid?'validation':'changed';if(e.value===value)set(e,'');}}}catch(err){reason=err.message;}if(ok)reason='filled';results.push({id:p.id,ok,reason});if(reason==='menu_open'){for(const remaining of plans.slice(results.length))results.push({id:remaining.id,ok:false,reason:'menu_open'});break;}}return {results};}


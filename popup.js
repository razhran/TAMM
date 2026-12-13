let state,tab,scan,plans=[],showingAbout=false;
const $=id=>document.getElementById(id);
const t=(a,b)=>state.language==='ar'?a:b;
function el(tag,txt,cls){let e=document.createElement(tag);
if(txt!==undefined)e.textContent=txt;
if(cls)e.className=cls;
return e;
}
function button(txt,fn,cls=''){let b=el('button',txt,cls);
b.onclick=fn;
return b;
}
function base(){document.documentElement.lang=state.language;
document.documentElement.dir=t('rtl','ltr');
applyTheme(state);
$('lang').textContent=t('EN','عربي');
$('tag').textContent=t('بياناتك جاهزة، متى ما احتجتها.','Your details. Ready when you are.');
$('footer').textContent='TAMM V1.5 By Raed AlZahrani';
}
function home(){showingAbout=false;base();
let m=$('main');
m.replaceChildren();
let count=Object.values(state.values).filter(x=>x.trim()).length+state.custom.filter(x=>x.value.trim()).length;
let c=el('section',undefined,'card hero');
c.append(el('span',t('تعبئة عند الطلب','On-demand autofill'),'badge'),el('h1',count?t('بياناتك جاهزة','Your details are ready'):t('ابدأ بإضافة بياناتك','Set up your details')),el('p',t(`${count} معلومة محفوظة محلياً. افتح نموذج التقديم ثم افحصه.`,`${count} details saved locally. Open an application form and scan it.`),'muted'));
let b=button(t('فحص النموذج','Scan form'),runScan,'full');
b.disabled=!count;
c.append(b);
m.append(c,button(t('بياناتي والإعدادات','My details & settings'),()=>chrome.runtime.openOptionsPage(),'secondary full'),button(t('عن الأداة','About TAMM'),showAbout,'ghost full'),el('p',t('راجع الموقع قبل مشاركة الهوية أو العنوان.','Verify the website before sharing your ID or address.'),'muted'));
}
function showAbout(){showingAbout=true;base();$('main').replaceChildren(renderAboutCard(state,home));}
function message(title,body){let m=$('main');
m.replaceChildren();
let c=el('div',undefined,'card stack');
c.append(el('h2',title),el('p',body,'muted'),button(t('رجوع','Back'),home,'secondary'));
m.append(c);
}
async function runScan(mode){const fallback=mode===true;const priorTab=tab?.id,priorUrl=scan?.url;let m=$('main');
m.replaceChildren(el('div',t('جاري فحص الصفحة…','Scanning page…'),'card'));
try{[tab]=await chrome.tabs.query({active:true,currentWindow:true});
if(!/^https?:/.test(tab.url||''))throw Error('page');
let r=await chrome.scripting.executeScript({target:{tabId:tab.id},func:pageScan,args:[false, true]});
scan=r[0].result;
plans=matchFields(scan.items,state);
if(fallback){const offers=plans.filter(p=>p.otherOffer&&p.allowOther);if(tab.id!==priorTab||scan.url!==priorUrl||offers.length!==1){message(t('انتهت صلاحية الخيار','Fallback expired'),t('أعد الفحص وحاول مرة أخرى.','Scan again and retry.'));return;}plans=[{...offers[0],value:'Other',display:t('أخرى — Other','Other'),equivalents:[],searchValues:[],allowOther:false,otherFallback:true,confidence:'review'}];}
review();
}catch{message(t('تعذر فحص الصفحة','Unable to scan page'),t('افتح صفحة ويب عادية تحتوي على النموذج.','Open a regular website containing the form.'));
}}
function review(){let m=$('main');
m.replaceChildren();
let c=el('section',undefined,'card stack');
c.append(el('h2',t('راجع قبل التعبئة','Review before filling')),el('small',new URL(scan.url).host),Object.assign(el('div',`${plans.length} / ${scan.items.length}`,'stat'),{dir:'ltr'}),el('p',t('اختر الحقول التي تبي تعبّيها. لن نغير الحقول المكتملة.', 'Select fields to fill. Existing values are preserved.'),'muted'));
let list=el('div',undefined,'review');
for(const p of plans){let l=el('label');
let check=el('input');
check.type='checkbox';
check.checked=p.confidence!=='review';
p.selected=check.checked;
let box=el('div');
let f=fields.find(f=>f[0]===p.key);
box.append(el('strong',p.hints.find(h=>h.replace(/[\u200B-\u200D\uFEFF]/g,'').trim())|| (f?t(f[1],f[2]):p.key)),el('span',p.display,'val'));
if(p.otherFallback)box.append(el('small',t('اختيار أخرى بدلاً من التخصص المحفوظ؛ سيُراجع الحقل الجديد لاحقاً.','Select Other instead of the saved major; review the new field separately.'),'warning'));else if(p.replace)box.append(el('small',t('تغيير اختيار موجود — يحتاج موافقتك','Change existing selection — approval required'),'warning'));else if(p.confidence==='review')box.append(el('small',t('مطابقة تحتاج مراجعة','Match needs review'),'muted'));l.append(check,box);
check.onchange=()=>{p.selected=check.checked;
update();
};
list.append(l);
}if(!plans.length)list.append(el('p',t('لا توجد مطابقات مؤكدة. تأكد من إضافة بياناتك أو أكمل الحقول يدوياً.','No confident matches. Add details or complete fields manually.'),'muted'));
c.append(list);
const skipped=scan.items.filter(x=>!plans.some(p=>p.id===x.id));
if(skipped.length){const details=el('details');details.append(el('summary',t(`حقول متروكة (${skipped.length})`,`Skipped fields (${skipped.length})`)));for(const item of skipped){details.append(el('p',(item.hints.find(Boolean)||item.type)+' — '+(item.occupied?t('معبأ مسبقاً','Already filled'):t('لا توجد مطابقة مؤكدة أو بيانات محفوظة أو خيار مناسب','No confident match, saved value or matching option')),'muted'));}c.append(details);}
let confirm=button('',fill,'full');
function update(){let n=plans.filter(x=>x.selected).length;
confirm.textContent=t(`تعبئة ${n} ${n===1?'حقل':'حقول'}`,`Fill ${n} ${n===1?'field':'fields'}`);
confirm.disabled=!n;
}update();
c.append(confirm,button(t('إلغاء','Cancel'),home,'secondary'));
m.append(c);
}
async function fill(){let selected=plans.filter(p=>p.selected).map(({id,value,display,equivalents,replace,searchValues,allowOther,otherFallback})=>({id,value,display,equivalents,replace,searchValues,allowOther,otherFallback}));
$('main').replaceChildren(el('div',t('جاري التعبئة…','Filling…'),'card'));
try{let r=await chrome.scripting.executeScript({target:{tabId:tab.id},func:pageFill,args:[scan.token,selected]});
let result=r[0].result;
if(result.stale)throw Error('stale');
let good=result.results.filter(x=>x.ok).length;
let c=el('section',undefined,'card stack');
c.append(el('span',good===selected.length?t('تمت العملية','Complete'):t('انتهت المحاولة','Finished'),good===selected.length?'badge':'badge neutral'),Object.assign(el('div',`${good} / ${selected.length}`,'stat'),{dir:'ltr'}),el('h2',good===0?t('لم تتم تعبئة أي حقل','No fields filled'):good===selected.length?t('تمت تعبئة الحقول','Fields filled'):t('تمت التعبئة جزئياً','Partially filled')),el('p',t('راجع البيانات قبل إرسال الطلب.','Review the data before submitting.'),'muted'));
for(const x of result.results.filter(x=>!x.ok)){let p=plans.find(p=>p.id===x.id);
c.append(el('div',t('تعذر: ','Not filled: ')+(p.hints.find(Boolean)||p.key)+' — '+(x.reason==='email_mismatch'?t('البريد الأساسي لا يطابق البريد المحفوظ','Primary email differs from saved email'):x.reason==='validation'?t('رفض الموقع القيمة','Site validation rejected value'):x.reason==='occupied'?t('الحقل معبأ','Already filled'):x.reason==='other_available'?t('لم نجد تخصصاً مطابقاً؛ خيار أخرى متاح','No matching major found; Other is available'):x.reason==='menu_open'?t('القائمة لم تُغلق؛ أغلقها وأعد الفحص','Menu did not close; close it and rescan'):x.reason==='ambiguous_option'?t('أكثر من خيار مطابق','Multiple matching options'):x.reason==='no_verified_option'||x.reason==='option_changed'?t('تعذر التحقق من الخيار','Option could not be verified'):t('تعذر تأكيد القيمة','Value could not be confirmed')),'warning'));
if(p&&['major','majorEn'].includes(p.key)){c.append(button(t('نسخ التخصص المحفوظ','Copy saved major'),async()=>{try{await navigator.clipboard.writeText(state.values.majorEn||state.values.major||p.display);}catch{const input=el('textarea');input.value=state.values.majorEn||state.values.major||p.display;c.append(input);input.select();}},'secondary'));}}if(result.results.some(x=>x.reason==='other_available'))c.append(button(t('مراجعة اختيار أخرى','Review Other option'),()=>runScan(true),'full'));c.append(el('p',t('إذا ظهرت حقول جديدة بعد اختيار المنطقة أو أي قائمة، أعد الفحص ووافق على تعبئتها.','If selecting a region or another option reveals new fields, scan again and approve them.'),'muted'));try{const fresh=(await chrome.scripting.executeScript({target:{tabId:tab.id},func:pageScan,args:[false,true]}))[0].result;const remaining=matchFields(fresh.items,state);if(remaining.length){c.append(el('p',t(`توجد ${remaining.length} حقول متبقية للمراجعة`,`${remaining.length} remaining fields to review`),'note'),button(t('مراجعة الحقول الجديدة','Review new fields'),runScan,'full'));}}catch{}c.append(button(t('إعادة فحص النموذج','Scan again'),runScan),button(t('رجوع','Back'),home,'secondary'));
$('main').replaceChildren(c);
}catch{message(t('تغيرت الصفحة','Page changed'),t('أعد الفحص قبل التعبئة.','Scan again before filling.'));
}}(async()=>{state=await loadState();
$('lang').onclick=async()=>{state.language=t('en','ar');
await saveState(state);
if(showingAbout)showAbout();else home();
};
home();
})();


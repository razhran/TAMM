// View-only grouping. Original schema keys and storage callbacks are preserved.
const personalSections=[
 ['names','الاسم','Names',['fullName','fullNameEn','firstName','firstNameEn','fatherName','fatherNameEn','grandfatherName','grandfatherNameEn','lastName','lastNameEn']],
 ['basic','المعلومات الأساسية','Basic information',['birthDate','birthDateHijri','birthPlace','nationality','gender','maritalStatus']],
 ['identity','الهوية الوطنية','National ID',['idNumber','idIssuePlace','idIssueDate','idIssueHijri','idExpiryDate','idExpiryHijri']],
 ['passport','جواز السفر','Passport',['passport','passportIssue','passportExpiry']],
 ['physical','المعلومات الجسدية','Physical information',['bloodType','height','weight']]
];
let personalOpen='names';const groupOpenState={};
try{const saved=sessionStorage.getItem('tamm.personal.open');if(saved!==null)personalOpen=saved;}catch{}
function refreshPersonalCounts(){for(const node of document.querySelectorAll('[data-personal-count]')){const keys=node.dataset.personalCount.split(',');const count=keys.filter(k=>String(state.values[k]??'').trim()).length;node.textContent=t(`${count} من ${keys.length} محفوظة`,`${count} of ${keys.length} saved`);}}
function renderPersonalGroups(container,metadata,sectionsConfig=personalSections,scope="personal"){
 const storageKey="tamm."+scope+".open";let opened=scope==="personal"?personalOpen:(groupOpenState[scope]??sectionsConfig[0][0]);try{const saved=sessionStorage.getItem(storageKey);if(saved!==null)opened=saved;}catch{}
 const root=el('div',undefined,'personal-groups');const byKey=new Map(metadata.map(f=>[f[0],f]));const assigned=new Set(sectionsConfig.flatMap(s=>s[3]));
 const extras=metadata.filter(f=>!assigned.has(f[0])).map(f=>f[0]);const sections=extras.length?[...sectionsConfig,['additional','معلومات إضافية','Additional information',extras]]:sectionsConfig;
 for(const [id,ar,en,keys] of sections){const actual=keys.filter(k=>byKey.has(k));if(!actual.length)continue;
  const block=el('details',undefined,'personal-group');block.dataset.personalGroup=id;block.open=opened===id;
  const summary=el('summary',undefined,'personal-summary');const heading=el('div',undefined,'personal-heading');heading.append(el('strong',t(ar,en)));const count=el('small');count.dataset.personalCount=actual.join(',');heading.append(count);summary.append(heading,el('span','⌄','personal-chevron'));
  summary.addEventListener('click',e=>{e.preventDefault();const next=!block.open;for(const other of root.querySelectorAll('details'))other.open=false;block.open=next;opened=next?id:'';groupOpenState[scope]=opened;if(scope==="personal")personalOpen=opened;try{sessionStorage.setItem(storageKey,opened);}catch{}});
  const grid=el('div',undefined,'grid personal-fields');for(const key of actual){const f=byKey.get(key);const control=scope==='contact'?profileControl(f):field(t(f[1],f[2]),key==='gpaScale'?'gpaScale':f[3],state.values[key],v=>{state.values[key]=v;changed();},key.includes('Hijri')?'YYYY-MM-DD':'');if(!control)continue;control.dataset.fieldKey=key;grid.append(control);}
  block.append(summary,grid);root.append(block);
 }
 container.append(root);
 // The container is not mounted yet; count locally as well.
 for(const node of root.querySelectorAll('[data-personal-count]')){const keys=node.dataset.personalCount.split(',');const count=keys.filter(k=>String(state.values[k]??'').trim()).length;node.textContent=t(`${count} من ${keys.length} محفوظة`,`${count} of ${keys.length} saved`);}
}

const educationSections=[
 ['secondary','التعليم الثانوي','Secondary education',['highSchool','highSchoolEn','highSchoolTrack','highSchoolYear','highSchoolGpa','gat','saat']],
 ['qualification','المؤهلات بعد الثانوية','Post-secondary qualifications',['additionalDegree','degree','college','collegeEn','major','majorEn','specialMajor','specialMajorEn','gpa','gpaScale','grade','educationStart','graduationDate','graduationYear','educationCountry','educationCity']],
 ['language','اللغة والاختبارات','Language & tests',['languages','englishLevel','englishTest','englishTestScore']]
];
const workSections=[
 ['employment','الحالة الوظيفية والخبرة','Employment & experience',['employmentStatus','jobTitle','employer','workStart','workEnd','experience']],
 ['preferences','التفضيلات الوظيفية','Job preferences',['desiredJob','salary','notice','availability','relocation']],
 ['professional','المهارات والنبذة المهنية','Skills & summary',['skills','summary']],
 ['licenses','الرخص والعضويات','Licenses & memberships',['hasLicense','license','sce']]
];
const languageKeys=new Set(['languages','englishLevel']);
function educationMetadata(){return groups.filter(g=>['education','secondaryEducation','languageTests'].includes(g[0])).flatMap(g=>g[3]).concat(groups.find(g=>g[0]==='work')[3].filter(f=>languageKeys.has(f[0])));}

const emergencyKeys=new Set(['emergencyName','emergencyNameEn','emergencyPhone','emergencyRelation']);
const contactSections=[
 ['communication','التواصل الشخصي','Personal contact',['email','phone','phoneAlt']],
 ['residence','مقر السكن','Residence',['country','region','regionEn','city','cityEn','district','districtEn']],
 ['national','العنوان الوطني','National address',['shortAddress','street','building','unit','postal','additional','address','poBox']],
 ['emergency','جهة اتصال الطوارئ','Emergency contact',['emergencyName','emergencyNameEn','emergencyPhone','emergencyRelation']],
 ['links','الروابط الشخصية','Personal links',['linkedin','website']]
];
function contactMetadata(){return groups.find(g=>g[0]==='contact')[3].concat(groups.find(g=>g[0]==='extra')[3].filter(f=>emergencyKeys.has(f[0]))).filter(f=>!(f[0]==='regionEn'&&state.values.country==='SA'&&regionEntry(state.values.region)));}

// Shared presentation only; no profile or autofill changes.
function renderAboutCard(state, onBack) {
  const ar=state.language==='ar', t=(a,b)=>ar?a:b;
  const card=document.createElement('section');
  card.className='card about-card stack';
  card.innerHTML=`<img class="about-logo" src="icons/128.png" alt=""><h1>تَمّ · TAMM</h1><p class="muted" data-about="tag"></p><div class="row about-center"><span class="badge" data-about="version"></span><span class="badge">MIT</span></div><p data-about="description"></p><p class="muted" data-about="privacy"></p><div class="divider stack"><small data-about="developer"></small><h2 dir="ltr">Raed AlZahrani</h2><div class="about-social" dir="ltr">
          <a href="mailto:Rudyzhrani@gmail.com" aria-label="Email" title="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>
          </a>
          <a href="https://github.com/razhran" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 .99 1.72 2.61 1.22 3.25.93.1-.73.39-1.22.71-1.5-2.5-.29-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg>
          </a>
          <a href="https://x.com/razhran" target="_blank" rel="noopener noreferrer" aria-label="X" title="X">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.3 3h3.1l-6.8 7.8L21.6 21h-6.3l-5-6.5L4.6 21H1.5l7.3-8.4L1.2 3h6.5l4.5 5.9L17.3 3Zm-1.1 16.2H18L6.8 4.7H4.9l11.3 14.5Z"/></svg>
          </a>
        </div></div>`;
  const set=(key,value)=>card.querySelector('[data-about="'+key+'"]').textContent=value;
  set('tag',t('بياناتك جاهزة، متى ما احتجتها.','Your details. Ready when you are.'));
  const manifest=chrome.runtime?.getManifest?.()||{};
  set('version',t('الإصدار ','Version ')+(manifest.version_name||manifest.version||'1.5'));
  set('description',t('تَمّ إضافة مجانية ومفتوحة المصدر تساعدك على تعبئة النماذج المتكررة وطلبات التوظيف بسرعة باستخدام بياناتك المحفوظة محلياً وبموافقتك.','TAMM is a free, open-source extension that helps fill repetitive forms and job applications using locally saved details with your approval.'));
  set('privacy',t('بدون حسابات أو خوادم. لا تُرسل النماذج تلقائياً.','No accounts or servers. Forms are never submitted automatically.'));
  set('developer',t('تطوير وتصميم','Designed & developed by'));
  const email=card.querySelector('a[href^="mailto:"]');email.title=t('البريد الإلكتروني','Email');email.setAttribute('aria-label',email.title);
  if(onBack){const back=document.createElement('button');back.type='button';back.className='secondary full about-return';back.textContent=t('رجوع','Back');back.onclick=onBack;card.append(back);}
  return card;
}

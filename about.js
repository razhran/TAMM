(async () => {
  const state = await loadState();
  const $ = id => document.getElementById(id);
  let language = state.language;
  const version = chrome.runtime.getManifest().version;
  const themeQuery = matchMedia('(prefers-color-scheme: dark)');
  function render() {
    const t = (ar, en) => language === 'ar' ? ar : en;
    document.documentElement.lang = language;
    document.documentElement.dir = t('rtl', 'ltr');
    document.documentElement.dataset.theme = state.theme === 'system' ? (themeQuery.matches ? 'dark' : 'light') : state.theme;
    document.title = t('عن الأداة · تَمّ', 'About TAMM');
    $('lang').textContent = t('EN', 'عربي');
    $('back').textContent = t('العودة إلى بياناتي', 'Back to my details');
    $('tag').textContent = t('بياناتك جاهزة، متى ما احتجتها.', 'Your details. Ready when you are.');
    $('version').textContent = t(`الإصدار ${version}`, `Version ${version}`);
    $('description').textContent = t('تَمّ إضافة مجانية ومفتوحة المصدر تساعدك على تعبئة النماذج المتكررة وطلبات التوظيف بسرعة، باستخدام بياناتك المحفوظة محلياً وبموافقتك.', 'TAMM is a free, open-source browser extension that helps you fill repetitive forms and job applications faster, using locally saved details with your approval.');
    $('privacy').textContent = t('بدون حسابات أو خوادم. لا تُرسل النماذج تلقائياً.', 'No accounts or servers. Forms are never submitted automatically.');
    $('developer').textContent = t('تطوير وتصميم', 'Designed & developed by');
    $('footer').textContent = t('مجاني ومفتوح المصدر · رخصة MIT', 'Free & open source · MIT License');
    const email = document.querySelector('a[href^="mailto:"]');
    email.title = t('البريد الإلكتروني', 'Email');
    email.setAttribute('aria-label', email.title);
  }
  $('lang').addEventListener('click', () => { language = language === 'ar' ? 'en' : 'ar'; render(); });
  themeQuery.addEventListener('change', render);
  render();
})();

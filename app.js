const sections = Array.from(document.querySelectorAll('.nav button'));
const allSections = document.querySelectorAll('.section');
sections.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelector('.nav button.active').classList.remove('active');
    btn.classList.add('active');
    const target = btn.dataset.section;
    allSections.forEach(s=> s.id===target ? s.classList.remove('hide') : s.classList.add('hide'));
  });
});

// language toggle
const langToggle = document.getElementById('langToggle');
let isEnglish = true;
langToggle.addEventListener('click', ()=>{
  isEnglish = !isEnglish;
  if(!isEnglish){
    // switch to Arabic content
    document.documentElement.lang = 'ar';
    document.getElementById('name').textContent = 'مختار محمد عبده سعيد';
    document.getElementById('title').textContent = 'مهندس تقنية معلومات';
    document.getElementById('summary').textContent = 'أسعى للحصول على وظيفة في مجال تقنية المعلومات لتطبيق مهاراتي في تطوير الأنظمة وتصميم التطبيقات وتحسين الأداء التقني للمؤسسات.';
    document.getElementById('downloadPdf').textContent = '📄 تحميل السيرة (PDF)';
    langToggle.textContent = 'EN';
    // adjust layout dir
    document.documentElement.dir='rtl';
  } else {
    document.documentElement.lang = 'en';
    document.getElementById('name').textContent = 'Mkhtar Mohammed Abdu Saeed';
    document.getElementById('title').textContent = 'Information Technology Engineer';
    document.getElementById('summary').textContent = 'Seeking a position in the field of Information Technology where I can apply my skills in system development, mobile application design, and software maintenance to enhance digital performance and contribute to modern technological solutions.';
    document.getElementById('downloadPdf').textContent = '📄 Download CV (PDF)';
    langToggle.textContent = 'AR';
    document.documentElement.dir='ltr';
  }
});

// Register service worker for PWA (optional)
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js').catch(()=>{});
}

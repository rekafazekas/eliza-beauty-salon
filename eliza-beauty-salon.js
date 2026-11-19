const contactConsent = document.getElementById('contact-consent');
if (contactConsent) {
const contactSubmit = contactConsent.form.querySelector('button[type="submit"]');
function syncContactSubmit(){ contactSubmit.disabled = !contactConsent.checked; }
contactConsent.addEventListener('change', syncContactSubmit);
addEventListener('pageshow', syncContactSubmit);
syncContactSubmit();
}
const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menü megnyitása')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menü bezárása':'Menü megnyitása')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(nav.classList.contains('open')){menu.focus();closeMenu()}}});const header=document.querySelector('.header');const syncHeader=()=>header.classList.toggle('scrolled',scrollY>32);addEventListener('scroll',syncHeader,{passive:true});addEventListener('pageshow',syncHeader);syncHeader();document.querySelectorAll('form[data-preview]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();
  window.location.assign(form.dataset.preview === 'contact'
    ? 'idopontkeres-visszajelzes.html'
    : 'kisokos-visszajelzes.html');}));document.querySelectorAll('a[href="#adatkezeles"]').forEach(a=>a.addEventListener('click',()=>document.getElementById('adatkezeles').open=true));if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');observer.unobserve(entry.target)}}),{threshold:.07});document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('pending');observer.observe(el)})}

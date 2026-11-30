const contactConsent = document.getElementById('contact-consent');
if (contactConsent) {
  const form = contactConsent.form;
  const button = form.querySelector('button[type="submit"]');
  const originalLabel = button.textContent;
  const error = document.createElement('p');
  error.className = 'contact-error';
  error.setAttribute('role', 'alert');
  button.before(error);
  let sending = false;

  function updateButton() {
    button.disabled = sending || !contactConsent.checked;
    button.textContent = sending ? 'Küldés folyamatban…' : originalLabel;
  }

  contactConsent.addEventListener('change', updateButton);
  addEventListener('pageshow', updateButton);
  updateButton();

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    sending = true;
    updateButton();
    error.textContent = '';
    try {
      const fields = new URLSearchParams(new FormData(form));
      fields.set('form-name', form.name);
      const response = await fetch(form.action, { method: 'POST', body: fields });
      if (!response.ok) throw new Error('Submission failed');
      window.location.assign(form.action);
    } catch {
      error.textContent = 'Az üzenet küldését nem sikerült visszaigazolni. A beírt adataid itt maradtak. Ellenőrizd az internetkapcsolatot, majd próbáld újra.';
    } finally {
      sending = false;
      updateButton();
    }
  });
}
const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menü megnyitása')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menü bezárása':'Menü megnyitása')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(nav.classList.contains('open')){menu.focus();closeMenu()}}});const header=document.querySelector('.header');const syncHeader=()=>header.classList.toggle('scrolled',scrollY>32);addEventListener('scroll',syncHeader,{passive:true});addEventListener('pageshow',syncHeader);syncHeader();document.querySelectorAll('form[data-preview="newsletter"]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();
  window.location.assign('kisokos-visszajelzes.html');}));document.querySelectorAll('a[href="#adatkezeles"]').forEach(a=>a.addEventListener('click',()=>document.getElementById('adatkezeles').open=true));if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');observer.unobserve(entry.target)}}),{threshold:.07});document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('pending');observer.observe(el)})}

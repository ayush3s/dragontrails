// script.js — nav, reveal on scroll, forms, year
document.addEventListener('DOMContentLoaded', function() {
  // set year
  document.querySelectorAll("[id='year']").forEach(el => el.textContent = new Date().getFullYear());

  // nav toggle (mobile)
  document.querySelectorAll('.nav-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const nav = document.querySelector('.main-nav');
      if(!nav) return;
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
    });
  });

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const height = window.innerHeight;
    revealEls.forEach(el => {
      const pos = el.getBoundingClientRect().top;
      if(pos < height - 80) el.classList.add('visible');
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);
  revealOnScroll();

  // form handling (contact)
  const form = document.getElementById('inquiryForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const service = form.service.value;
      const message = form.message.value.trim();
      const msgEl = document.getElementById('formMsg');
      msgEl.style.color = 'crimson';

      if(!name || !email || !phone || !service || !message){
        msgEl.textContent = 'Please complete all fields before sending.';
        return;
      }
      // very simple email format check
      const emailRe = /\S+@\S+\.\S+/;
      if(!emailRe.test(email)){ msgEl.textContent = 'Please enter a valid email.'; return; }

      msgEl.style.color = 'green';
      msgEl.textContent = 'Thanks — your inquiry has been captured. We will contact you shortly.';
      form.reset();
    });
  }
});

document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.nav ul').classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('year')&&(document.getElementById('year').textContent=new Date().getFullYear());
const f=document.getElementById('contact-form');
f?.addEventListener('submit',e=>{e.preventDefault();document.querySelector('.form-note').style.display='block';f.reset();});

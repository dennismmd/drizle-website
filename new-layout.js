(function(){'use strict';
const slides=[...document.querySelectorAll('.hero-slide')],dots=document.getElementById('hero-dots');let current=0,timer;
slides.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show hero slide '+(i+1));b.addEventListener('click',()=>show(i));dots.appendChild(b)});
const dotButtons=[...dots.querySelectorAll('button')];
function show(n){current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===current));dotButtons.forEach((b,i)=>{b.classList.toggle('active',i===current);b.setAttribute('aria-current',i===current?'true':'false')});restart()}
function restart(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show(current+1),6000)}
document.getElementById('hero-prev')?.addEventListener('click',()=>show(current-1));document.getElementById('hero-next')?.addEventListener('click',()=>show(current+1));show(0);
document.querySelectorAll('.category-card').forEach(card=>{const imgs=[...card.querySelectorAll('img')];let i=0;setInterval(()=>{imgs[i].classList.remove('active');i=(i+1)%imgs.length;imgs[i].classList.add('active')},3400+Math.random()*500)});

document.documentElement.dataset.theme='dark';
const search=document.getElementById('site-search'),input=document.getElementById('destination-search');search.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim().toLowerCase();if(!q){location.href='destination-guides.html';return}const cards=[...document.querySelectorAll('.category-card,.featured-grid>a')];const hit=cards.find(c=>c.textContent.toLowerCase().includes(q)||c.querySelector('img')?.alt.toLowerCase().includes(q));if(hit){location.href=hit.href}else{location.href='destination-guides.html?search='+encodeURIComponent(q)}});
})();
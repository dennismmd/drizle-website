document.addEventListener('DOMContentLoaded',()=>{
  const homeButton=document.getElementById('menu-toggle');
  const homePanel=document.getElementById('main-nav');
  const pageButton=document.querySelector('.menu-toggle');
  const pagePanel=document.getElementById('drizle-menu');

  function wire(button,panel){
    if(!button||!panel)return;
    const close=()=>{
      button.setAttribute('aria-expanded','false');
      button.setAttribute('aria-label','Open navigation menu');
      if(panel.id==='drizle-menu') panel.hidden=true;
      else panel.classList.remove('open');
    };
    button.addEventListener('click',()=>{
      const opening=button.getAttribute('aria-expanded')!=='true';
      button.setAttribute('aria-expanded',String(opening));
      button.setAttribute('aria-label',opening?'Close navigation menu':'Open navigation menu');
      if(panel.id==='drizle-menu') panel.hidden=!opening;
      else panel.classList.toggle('open',opening);
    });
    panel.addEventListener('click',e=>{if(e.target.closest('a'))close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
    document.addEventListener('click',e=>{
      const isOpen=panel.id==='drizle-menu'?!panel.hidden:panel.classList.contains('open');
      if(isOpen&&!panel.contains(e.target)&&!button.contains(e.target))close();
    });
  }
  wire(homeButton,homePanel);
  wire(pageButton,pagePanel);
});

/* Auto-advancing photo slideshows on About and Events. */
document.addEventListener('DOMContentLoaded',()=>{
 function setup(rootSelector,buttonSelector){
  const root=document.querySelector(rootSelector);if(!root)return;
  const slides=[...root.querySelectorAll('img')],buttons=[...root.querySelectorAll(buttonSelector)];
  if(slides.length<2)return;
  let current=0,timer;
  function show(next){
   current=(next+slides.length)%slides.length;
   slides.forEach((img,i)=>img.classList.toggle('active',i===current));
   buttons.forEach((btn,i)=>{btn.classList.toggle('active',i===current);btn.setAttribute('aria-pressed',String(i===current));});
  }
  function restart(){clearInterval(timer);timer=setInterval(()=>show(current+1),5200);}
  buttons.forEach((btn,i)=>btn.addEventListener('click',()=>{show(i);restart();}));
  restart();
 }
 setup('#about-hero','.about-hero-dots button');
 setup('#events-hero','.events-hero-dots button');
});

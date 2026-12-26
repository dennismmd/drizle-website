// Use the current circular Drizle emblem as the favicon across all pages.
(function(){
 const href='/favicon.ico?v=7';
 let icon=document.querySelector('link[rel~="icon"]');
 if(!icon){icon=document.createElement('link');icon.rel='icon';document.head.appendChild(icon);}
 icon.type='image/x-icon';icon.href=href;
 let shortcut=document.querySelector('link[rel="shortcut icon"]');
 if(!shortcut){shortcut=document.createElement('link');shortcut.rel='shortcut icon';document.head.appendChild(shortcut);}
 shortcut.type='image/x-icon';shortcut.href=href;
})();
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

/* Homepage-style slideshows for About and Events */
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('.inner-page-hero').forEach(root=>{
  const slides=[...root.querySelectorAll('.inner-hero-slide')],dots=root.querySelector('.inner-hero-dots');
  if(slides.length<2||!dots)return;
  let current=0,timer;
  slides.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show slide '+(i+1));b.addEventListener('click',()=>show(i));dots.appendChild(b)});
  const buttons=[...dots.querySelectorAll('button')];
  function show(n){current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===current));buttons.forEach((b,i)=>{b.classList.toggle('active',i===current);b.setAttribute('aria-current',i===current?'true':'false')});restart()}
  function restart(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show(current+1),6000)}
  show(0);
 });
});


/* Load the floating contact shortcut across pages that share the site menu.
   The homepage already includes this script directly. */
(function(){
  var already=Array.prototype.some.call(document.scripts,function(s){
    return /(?:^|\/)drizle-addons\.js(?:\?|$)/.test(s.getAttribute('src')||'');
  });
  if(!document.querySelector('link[href*="drizle-addons.css"]')){
    var style=document.createElement('link');style.rel='stylesheet';style.href='/drizle-addons.css';document.head.appendChild(style);
  }
  if(!already){
    var script=document.createElement('script');
    script.src='/drizle-addons.js';
    script.defer=true;
    document.body.appendChild(script);
  }
})();


/* DRIZLE global brand layer and persistent theme control. */
(function(){
  const root=document.documentElement;
  const saved=(()=>{try{return localStorage.getItem('drizle-theme')}catch(e){return null}})();
  root.dataset.theme=(saved==='light'||saved==='dark')?saved:(root.dataset.theme||'dark');
  const head=document.head;
  if(!document.querySelector('link[data-drizle-brand-system]')){
    const css=document.createElement('link');
    css.rel='stylesheet';css.href='/brand-system.css';css.dataset.drizleBrandSystem='true';
    head.appendChild(css);
  }
  /* Keep the approved PNG brand assets; do not replace them with legacy SVG files. */
  document.querySelectorAll('link[rel~="icon"],link[rel="shortcut icon"]').forEach(el=>el.remove());
  const icon=document.createElement('link');
  [
    {rel:'icon',type:'image/x-icon',sizes:'any',href:'/favicon.ico?v=7'},
    {rel:'icon',type:'image/png',sizes:'32x32',href:'/favicon-32.png?v=7'},
    {rel:'icon',type:'image/png',sizes:'192x192',href:'/favicon-192.png?v=7'},
    {rel:'icon',type:'image/png',sizes:'512x512',href:'/favicon-512.png?v=7'},
    {rel:'apple-touch-icon',type:'image/png',sizes:'180x180',href:'/apple-touch-icon.png?v=7'}
  ].forEach(item=>{const link=document.createElement('link');Object.assign(link,item);head.appendChild(link);});
  document.querySelectorAll('.brand img,.site-brand img,.who-brand img,.exp-brand img').forEach(img=>{
    img.src='/logo-ocean.png?v=7';
    img.alt='Drizle Travels — Discover, Connect, Create';
  });

  if(!document.querySelector('[data-drizle-logo-style]')){
    const style=document.createElement('style');
    style.dataset.drizleLogoStyle='true';
    style.textContent='.brand img,.site-brand img,.who-brand img,.exp-brand img{display:block;max-width:100%;height:auto;object-fit:contain;filter:none;opacity:1;mix-blend-mode:normal}.who-brand img{width:100%;max-width:540px;margin:16px auto}';
    head.appendChild(style);
  }
  /* Give every interior page its own photographic opening. */
  const page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  document.body.classList.add('dz-page-'+page);
  const pagePhotos={
    journal:'/images/travel-with-us-sunset.webp',
    'journal-archive':'/images/lamu-dhow.webp',
    partnerships:'/images/community-walk.webp',
    'partnership-enquiry':'/images/book-with-us-planning.webp',
    'become-a-partner':'/images/community-walk.webp',
    advertise:'/images/lamu-old-town.webp',
    'our-partners':'/images/travel-with-us-sunset.webp',
    'supplier-registration':'/images/book-with-us.webp',
    tours:'/images/book-with-us-planning.webp',
    'corporate-partnerships':'/images/community-walk.webp'
  };
  const pageCopy={
    journal:['The world of travel, one story at a time.','Fresh perspectives on destinations, hospitality, events and the ideas shaping tourism.'],
    'journal-archive':['A journal of journeys and ideas.','Explore earlier travel headlines, destination stories and inspiration.'],
    partnerships:['Let’s make meaningful journeys possible.','Connect with Drizle on destination storytelling, supplier connections and tourism collaborations.'],
    'partnership-enquiry':['Good journeys begin with good connections.','Tell us how you would like to collaborate with Drizle Travels.'],
    'become-a-partner':['Build something worth discovering.','Bring your tourism experience, local knowledge or destination story into the conversation.'],
    advertise:['Be part of the stories that move people.','Explore thoughtful visibility for tourism, hospitality and destination brands.'],
    'our-partners':['Partnerships built on trust, not logos.','We feature organisations only when a genuine working relationship is confirmed.'],
    'supplier-registration':['Bring your experience to more explorers.','Introduce your tourism business and let us learn what you offer.'],
    tours:['Your next Kenyan story starts here.','Tell us what kind of journey you are imagining, and we will explore suitable options.'],
    'corporate-partnerships':['Travel, tourism and shared impact.','Let’s explore thoughtful ways to connect people, places and responsible tourism.']
  };
  const pageHero=document.querySelector('.page-hero');
  if(pageHero&&pageCopy[page]){
    const heading=pageHero.querySelector('h1');
    const paragraphs=[...pageHero.querySelectorAll('p:not(.eyebrow)')];
    if(heading)heading.textContent=pageCopy[page][0];
    if(paragraphs[0])paragraphs[0].textContent=pageCopy[page][1];
  }
  if(pageHero&&pagePhotos[page]){
    pageHero.classList.add('dz-wallpaper-hero');
    pageHero.style.backgroundImage='linear-gradient(90deg,rgba(5,17,29,.88),rgba(5,17,29,.42) 58%,rgba(5,17,29,.18)),url("'+pagePhotos[page]+'")';
  }
  if(page==='journal'&&pageHero){
    pageHero.classList.add('dz-wallpaper-hero');
    pageHero.style.backgroundImage='linear-gradient(90deg,rgba(5,17,29,.88),rgba(5,17,29,.42) 58%,rgba(5,17,29,.18)),url("/images/travel-with-us-sunset.webp")';
  }
  function updateButton(button){
    const light=root.dataset.theme==='light';
    button.innerHTML=light?'☾ <span>Dark</span>':'☀ <span>Light</span>';
    button.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');
    button.setAttribute('aria-pressed',String(light));
    button.title=light?'Switch to dark mode':'Switch to light mode';
  }
  function setTheme(theme){
    root.dataset.theme=theme;
    try{localStorage.setItem('drizle-theme',theme)}catch(e){}
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=theme==='dark'?'#0D1B2A':'#F2EFE7';
    document.querySelectorAll('.dz-theme-toggle').forEach(updateButton);
  }
  function addToggle(){
    const host=document.querySelector('.header-actions')||document.querySelector('.site-head .inner')||document.querySelector('.exp-actions');
    if(!host||host.querySelector('.dz-theme-toggle'))return;
    const button=document.createElement('button');
    button.type='button';button.className='dz-theme-toggle';button.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
    const menu=host.querySelector('#menu-toggle,.menu-toggle,#exp-menu');
    if(menu)host.insertBefore(button,menu);else host.appendChild(button);
    updateButton(button);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addToggle,{once:true});else addToggle();
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=root.dataset.theme==='dark'?'#0D1B2A':'#F2EFE7';
})();

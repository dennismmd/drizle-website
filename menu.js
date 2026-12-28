/* Load the first-party manual language system on every page using the shared menu. */
(function(){
  if(document.querySelector('script[data-drizle-language-system]'))return;
  var script=document.createElement('script');
  script.src='/language-system.js?v=1';
  script.dataset.drizleLanguageSystem='true';
  script.defer=true;
  document.head.appendChild(script);
})();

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
  document.querySelectorAll('.site-head .inner').forEach(inner=>{
    if(inner.querySelector('.discover-switch'))return;
    const details=document.createElement('details');
    details.className='discover-switch';
    details.innerHTML='<summary aria-label="Open Drizle Discover"><span class="discover-compass" aria-hidden="true">⌖</span><span>Discover</span><span class="discover-chevron" aria-hidden="true">⌄</span></summary><div class="discover-options"><a href="/discover.html">Discover hub<small>Explore everything</small></a><a href="/destination-guides.html">Destinations<small>Places and guides</small></a><a href="/events.html">Events<small>What\'s happening</small></a><a href="/journal.html">Travel stories<small>News and inspiration</small></a><a href="/tours.html">Plan a journey<small>Tours and experiences</small></a></div>';
    const toggle=inner.querySelector('.menu-toggle');
    if(toggle)inner.insertBefore(details,toggle);else inner.appendChild(details);
  });
  if(!document.getElementById('drizle-discover-menu')){
    const style=document.createElement('style');style.id='drizle-discover-menu';style.textContent="\n.discover-switch{position:relative;color:#fff;font-size:12px;font-weight:700;z-index:1400;flex:0 0 auto}\n.discover-switch summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:7px;border:1px solid #ffffff55;border-radius:999px;padding:9px 13px;min-height:40px;background:#24543B;color:#fff}\n.discover-switch summary::-webkit-details-marker{display:none}\n.discover-switch summary:hover,.discover-switch[open] summary{border-color:#D8C18A;background:#2c6244}\n.discover-compass{font-size:20px;line-height:1;color:#E5D2A5}\n.discover-chevron{color:#D6E4D7}\n.discover-options{position:absolute;right:0;top:calc(100% + 9px);display:grid;gap:3px;width:min(270px,calc(100vw - 28px));padding:8px;background:#10291F;border:1px solid #ffffff35;border-radius:14px;box-shadow:0 16px 38px #0008}\n.discover-options a{display:block;padding:10px 11px;border-radius:9px;color:#F3F5EF!important;text-decoration:none;font-size:13px}\n.discover-options a:hover,.discover-options a:focus-visible{background:#24543B}\n.discover-options small{display:block;color:#C2D0C5;font-size:10px;font-weight:500;margin-top:1px}\n.site-head .discover-switch{margin-left:auto}\n@media(max-width:700px){.discover-switch summary{padding:8px 10px;min-height:38px}.discover-options{right:-48px}}\n";document.head.appendChild(style);
  }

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
  root.dataset.theme='dark';
  const head=document.head;
  if(!document.querySelector('link[data-drizle-brand-system]')){
    const css=document.createElement('link');
    css.rel='stylesheet';css.href='/brand-system.css';css.dataset.drizleBrandSystem='true';
    head.appendChild(css);
  }
  if(!document.querySelector('link[data-drizle-redesign]')){
    const redesign=document.createElement('link');
    redesign.rel='stylesheet';redesign.href='/drizle-redesign.css';redesign.dataset.drizleRedesign='true';
    head.appendChild(redesign);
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
    "journal-archive":"/images/flamingos-dusk.webp",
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
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content='#0B1B18';
})();

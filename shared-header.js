(function(){'use strict';
const path=location.pathname;
const isMenu=path.endsWith('/menu.html')||path==='/menu.html';
const requestedReturn=new URLSearchParams(location.search).get('return')||'/index.html';
const returnTo=requestedReturn.startsWith('/')&&!requestedReturn.startsWith('//')?requestedReturn:'/index.html';
const header=document.createElement('header');
header.className='site-header drizle-global-header';
header.innerHTML='<div class="header-main"><a class="brand" href="/index.html" aria-label="Drizle Travels home"><img src="/images/drizle-emblem.svg?v=20261228d" alt="" aria-hidden="true"><span class="brand-copy"><span class="brand-name"><span class="brand-drizle">Drizle</span><span class="brand-travels">Travels</span></span><span class="brand-motto">Discover · Connect · Create</span></span></a><div class="header-actions"><a class="discover-link" href="/discover.html"><span>Discover</span><span class="discover-arrow" aria-hidden="true">→</span></a>'+(isMenu?'<a class="hamburger menu-close-control" href="'+returnTo+'" aria-label="Back to previous page" title="Back to previous page"><span class="close-mark">×</span></a>':'<button class="hamburger" id="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation"><i></i><i></i><i></i></button>')+'</div></div>'+(isMenu?'':'<nav class="main-nav" id="main-nav" aria-label="Main navigation"><a href="/index.html">Home</a><a href="/destination-guides.html">Destinations</a><a href="/destination-experience.html">Experiences</a><a href="/events.html">Events</a><a href="/journal.html">Stories</a><a href="/our-partners.html">Partners</a><a href="/index.html#contact">Contact</a></nav>');
/* Site-wide image delivery: decode asynchronously, load the first in-view
   editorial image promptly, and defer off-screen photography until needed. */
(function(){
  const seen=new WeakSet();
  function prepare(img){
    if(!img||seen.has(img))return;
    seen.add(img);
    img.decoding='async';
    const rect=img.getBoundingClientRect();
    const inactive=!!img.closest('.hero-slide:not(.active),.inner-hero-slide:not(.active),.category-slides img:not(.active),.guide-gallery img:not(.is-active)');
    const near=!inactive&&rect.top<(window.innerHeight||800)*1.25&&rect.bottom>0;
    img.loading=near?'eager':'lazy';
    const brand=img.closest('.brand,.site-brand,.footer-brand,.who-brand');
    if(near&&!brand&&!document.querySelector('img[fetchpriority="high"]'))img.fetchPriority='high';
  }
  function scan(root){
    if(root&&root.tagName==='IMG')prepare(root);
    if(root&&root.querySelectorAll)root.querySelectorAll('img').forEach(prepare);
  }
  scan(document);
  if('MutationObserver' in window){
    const observer=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(scan)));
    observer.observe(document.documentElement,{childList:true,subtree:true});
  }
})();
const old=document.querySelector('body > header');
if(old) old.replaceWith(header); else document.body.prepend(header);

/* Full-width search strip: positioned below the header without adding to its height. */
const searchStrip=document.createElement('div');
searchStrip.className='drizle-header-search';
searchStrip.innerHTML='<form class="drizle-header-search-form" action="/search.html" method="get" role="search"><span class="drizle-search-icon" aria-hidden="true">⌕</span><input type="search" name="q" aria-label="Search all of Drizle Travels" placeholder="Search destinations, events, shop, currency and more..." autocomplete="off"><button type="submit" aria-label="Search">Search <span aria-hidden="true">→</span></button></form>';
header.appendChild(searchStrip);

/* One working navigation trigger on every page using the shared header. */
const menuToggle=header.querySelector('#menu-toggle');
if(menuToggle){
  menuToggle.addEventListener('click',function(){
    const current=location.pathname+location.search+location.hash;
    location.href='/menu.html?return='+encodeURIComponent(current);
  });
}

/* Current approved elephant emblem favicon + installable Drizle web app. */
(function(){
  if(!document.head) return;
  document.querySelectorAll('link[rel~="icon"],link[rel="manifest"]').forEach(function(n){n.remove();});
  var icon=document.createElement('link');icon.rel='icon';icon.type='image/svg+xml';icon.sizes='128x128';icon.href='/images/drizle-favicon.svg?v=20261230a';document.head.appendChild(icon);
  var apple=document.createElement('link');apple.rel='apple-touch-icon';apple.href='/images/drizle-favicon.svg?v=20261230a';document.head.appendChild(apple);
  var manifest=document.createElement('link');manifest.rel='manifest';manifest.href='/manifest.webmanifest?v=20261230a';document.head.appendChild(manifest);
  var theme=document.querySelector('meta[name="theme-color"]')||document.createElement('meta');theme.name='theme-color';theme.content='#0D2419';if(!theme.parentNode)document.head.appendChild(theme);
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/service-worker.js').catch(function(){});});}
  var deferred=null,shown=false;
  function addInstallPrompt(){
    if(shown||document.getElementById('drizle-install-prompt'))return;
    if(window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone)return;
    shown=true;
    var wrap=document.createElement('div');wrap.id='drizle-install-prompt';wrap.className='drizle-install-prompt';
    var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
    var helper=isIOS?'Tap Share, then “Add to Home Screen”.':/android/i.test(navigator.userAgent)?'Open the browser menu and choose “Install app” or “Add to Home screen”.':'Open your browser menu and choose “Install Drizle Travels” or “Install page as app”.';
    wrap.innerHTML='<div class="drizle-install-copy"><img class="drizle-install-mark" src="/images/drizle-app-icon.svg?v=20261230a" alt=""><span><strong>Install Drizle Travels</strong><small>Keep Kenya\'s destinations one tap away.</small></span></div><button type="button" class="drizle-install-action">'+(deferred?'Install':'How to install')+'</button><button type="button" class="drizle-install-dismiss" aria-label="Dismiss">×</button>';
    document.body.appendChild(wrap);
    wrap.querySelector('.drizle-install-dismiss').addEventListener('click',function(){wrap.remove();});
    wrap.querySelector('.drizle-install-action').addEventListener('click',async function(){
      if(!deferred){wrap.querySelector('small').textContent=helper;return;}
      deferred.prompt();await deferred.userChoice;deferred=null;wrap.remove();
    });
  }
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    var action=document.querySelector('#drizle-install-prompt .drizle-install-action');
    if(action)action.textContent='Install';
    window.setTimeout(addInstallPrompt,12000);
  });
  /* Show a helpful fallback even when the browser does not expose beforeinstallprompt (for example Safari). */
  window.setTimeout(addInstallPrompt,10000);
  window.addEventListener('appinstalled',function(){var p=document.getElementById('drizle-install-prompt');if(p)p.remove();});
})();
})();
document.addEventListener('DOMContentLoaded',()=>{
  const button=document.querySelector('.menu-toggle');
  const panel=document.getElementById('drizle-menu');
  if(!button||!panel)return;
  const close=()=>{button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation menu');panel.hidden=true;};
  button.addEventListener('click',()=>{const opening=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(opening));button.setAttribute('aria-label',opening?'Close navigation menu':'Open navigation menu');panel.hidden=!opening;});
  panel.addEventListener('click',e=>{if(e.target.closest('a'))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))close();});
});

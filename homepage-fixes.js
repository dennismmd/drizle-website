/* Homepage presentation layer. This is deliberately the last style layer on index.html. */
(function(){
 'use strict';
 const css = `
 /* HERO: small transparent editorial signature, over the photograph at bottom-right. */
 .hero-stage{position:relative!important;overflow:hidden!important;isolation:isolate!important}
 .hero-stage>.hero-welcome-panel{
  position:absolute!important;z-index:12!important;top:auto!important;left:auto!important;
  right:clamp(14px,3vw,38px)!important;bottom:46px!important;transform:none!important;
  display:flex!important;flex-direction:column!important;align-items:flex-end!important;
  justify-content:flex-end!important;gap:3px!important;
  width:max-content!important;max-width:calc(100% - 28px)!important;min-height:0!important;
  margin:0!important;padding:0!important;
  background:transparent!important;background-image:none!important;
  border:0!important;border-radius:0!important;box-shadow:none!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  text-align:right!important;overflow:visible!important;pointer-events:none!important;
 }
 .hero-stage>.hero-welcome-panel:before{display:none!important;content:none!important}
 .hero-stage>.hero-welcome-panel h2{
  display:block!important;max-width:100%!important;margin:0!important;padding:0!important;
  color:#fff!important;font:600 clamp(12px,1.15vw,15px)/1.2 'Montserrat',Arial,sans-serif!important;
  letter-spacing:.015em!important;text-shadow:0 1px 9px rgba(0,0,0,.72)!important;
  white-space:normal!important;
 }
 .hero-stage>.hero-welcome-panel p{
  display:inline-block!important;position:relative!important;width:auto!important;max-width:100%!important;
  margin:0!important;padding:0 0 7px!important;
  color:#f7f1e5!important;font:500 clamp(9px,.9vw,11px)/1.35 'Montserrat',Arial,sans-serif!important;
  letter-spacing:.055em!important;text-shadow:0 1px 8px rgba(0,0,0,.78)!important;
 }
 .hero-stage>.hero-welcome-panel p:after{
  content:""!important;display:block!important;position:absolute!important;left:0!important;right:0!important;
  bottom:0!important;height:1px!important;border:0!important;border-radius:0!important;transform:none!important;
  background:linear-gradient(90deg,rgba(231,196,111,0),rgba(231,196,111,.9),rgba(231,196,111,0))!important;
 }
 .hero-stage>.hero-dots{
  position:absolute!important;top:auto!important;left:auto!important;right:clamp(14px,3vw,38px)!important;
  bottom:17px!important;z-index:13!important;transform:none!important;justify-content:flex-end!important;
 }
 @media(max-width:700px){
  .hero-stage>.hero-welcome-panel{right:14px!important;bottom:43px!important;max-width:calc(100% - 28px)!important;gap:2px!important}
  .hero-stage>.hero-welcome-panel h2{font-size:12px!important}
  .hero-stage>.hero-welcome-panel p{font-size:9px!important;padding-bottom:6px!important}
  .hero-stage>.hero-dots{right:14px!important;bottom:14px!important}
 }
 /* WHO WE ARE: restore the two paragraphs hidden by the shared brand stylesheet. */
 .who-section>.who-brand{display:flex!important;visibility:visible!important;opacity:1!important}
 .who-section>.who-brand>p.who-brand-motto,
 .who-section>.who-brand>p.who-brand-tagline{display:block!important;visibility:visible!important;opacity:1!important}
 /* Remove the real source of the large hand-off gap: section-wrap's generous
    vertical padding plus the tall mobile image/grid row. Keep the image, but compact it. */
 .who-section{height:auto!important;min-height:0!important;margin-bottom:0!important;padding-bottom:0!important}
 .who-section+.featured{margin-top:0!important;padding-top:12px!important}
 .who-section+.featured>.section-heading{margin-top:0!important;padding-top:0!important}
 @media(max-width:700px){
  .who-section{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto auto auto!important;row-gap:9px!important;padding:14px 16px 0!important}
  .who-section>.who-brand{padding:14px 10px!important;gap:5px!important}
  .who-section>.who-copy{margin:0!important;padding:0!important}
  .who-section>.who-copy h2{margin:0 0 8px!important}
  .who-section>.who-copy>p:not(.eyebrow){margin:0 0 8px!important}
  .who-section>.who-copy .values{margin:10px 0!important}
  .who-section>.who-image{height:116px!important;min-height:116px!important;margin:0!important}
  .who-section>.who-image img{height:116px!important;min-height:116px!important}
  .who-section+.featured{padding:10px 16px 0!important;margin:0!important}
  .who-section+.featured .section-heading{margin-bottom:14px!important}
 }
 /* HEADER WORDMARK: editorial typography, not a new logo asset. */
 .site-header .brand{display:flex!important;align-items:center!important;min-width:0!important;text-decoration:none!important}
 .site-header .brand-copy{display:flex!important;flex-direction:column!important;gap:2px!important}
 .site-header .brand-name{display:flex!important;align-items:baseline!important;gap:5px!important;white-space:nowrap!important;
  font-family:'Playfair Display',Georgia,serif!important;font-size:clamp(21px,2.1vw,27px)!important;
  font-weight:700!important;line-height:1!important;letter-spacing:-.035em!important;color:#f5f2e9!important}
 .site-header .brand-name .brand-drizle{color:#f5f2e9!important}
 .site-header .brand-name .brand-travels{color:#e7c46f!important;font-style:italic!important;font-weight:600!important}
 .site-header .brand-motto{display:block!important;margin-top:3px!important;padding:0!important;border:0!important;
  color:#d6e4d7!important;font:600 8px/1.2 'Poppins',Arial,sans-serif!important;
  letter-spacing:.16em!important;text-transform:uppercase!important;white-space:nowrap!important}
 @media(max-width:700px){
  .site-header .brand-name{font-size:20px!important;gap:4px!important}
  .site-header .brand-motto{font-size:7px!important;letter-spacing:.13em!important}
 }
 /* HAMBURGER: one refined pop-out panel, with plain links rather than pills or tiles.
    Four primary links share the first row; Partners and Events sit together beneath. */
 .site-header .main-nav{
  position:absolute!important;top:100%!important;left:auto!important;right:clamp(12px,3vw,38px)!important;
  width:min(640px,calc(100vw - 28px))!important;max-width:640px!important;
  margin:0!important;padding:9px 14px 10px!important;
  display:none!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;
  grid-template-rows:auto auto!important;gap:0!important;
  background:rgba(15,36,20,.97)!important;color:#f3f5ef!important;
  border:1px solid rgba(246,227,176,.2)!important;border-top:2px solid rgba(231,196,111,.72)!important;
  border-radius:0 0 10px 10px!important;box-shadow:0 16px 34px rgba(0,0,0,.28)!important;
  backdrop-filter:blur(14px)!important;-webkit-backdrop-filter:blur(14px)!important;
  overflow:hidden!important;z-index:1250!important
 }
 .site-header .main-nav.open{display:grid!important}
 .site-header .main-nav>a{
  display:flex!important;align-items:center!important;justify-content:center!important;
  min-width:0!important;min-height:42px!important;margin:0!important;padding:9px 8px!important;
  border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;
  color:#edf3e9!important;font:600 11px/1.25 'Poppins',Arial,sans-serif!important;
  text-align:center!important;white-space:nowrap!important;
  transition:color .18s ease,background-color .18s ease!important
 }
 .site-header .main-nav>a:nth-child(2),
 .site-header .main-nav>a:nth-child(3),
 .site-header .main-nav>a:nth-child(4){border-left:1px solid rgba(246,227,176,.13)!important}
 .site-header .main-nav>a:nth-child(5),
 .site-header .main-nav>a:nth-child(6){
  grid-row:2!important;min-height:36px!important;color:#e7c46f!important;
  font-size:10px!important;letter-spacing:.04em!important
 }
 .site-header .main-nav>a:nth-child(5){grid-column:2!important}
 .site-header .main-nav>a:nth-child(6){grid-column:3!important;border-left:1px solid rgba(246,227,176,.13)!important}
 .site-header .main-nav>a:hover,
 .site-header .main-nav>a:focus-visible,
 .site-header .main-nav>a.active{background:rgba(246,227,176,.08)!important;color:#f6e3b0!important;outline:none!important}
 @media(max-width:700px){
  .site-header .main-nav{left:12px!important;right:12px!important;width:auto!important;max-width:none!important;
   grid-template-columns:repeat(2,minmax(0,1fr))!important;padding:7px 9px 9px!important}
  .site-header .main-nav>a{min-height:40px!important;padding:8px 5px!important;font-size:11px!important;white-space:normal!important}
  .site-header .main-nav>a:nth-child(2),
  .site-header .main-nav>a:nth-child(4),
  .site-header .main-nav>a:nth-child(6){border-left:1px solid rgba(246,227,176,.13)!important}
  .site-header .main-nav>a:nth-child(3){border-left:0!important}
  .site-header .main-nav>a:nth-child(n+5){grid-row:3!important;min-height:36px!important}
  .site-header .main-nav>a:nth-child(5){grid-column:1!important}
  .site-header .main-nav>a:nth-child(6){grid-column:2!important}
 }
 `;
 function apply(){
  let style=document.getElementById('drizle-homepage-final-layer');
  if(!style){style=document.createElement('style');style.id='drizle-homepage-final-layer';document.head.appendChild(style);}
  style.textContent=css;
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});
 else apply();
})();
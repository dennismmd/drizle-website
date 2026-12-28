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
 /* HAMBURGER: one cohesive rectangular panel with connected navigation cells.
    No circular pills, no gaps between links, no scattered button appearance. */
 .site-header .main-nav.open{
  display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;
  grid-auto-rows:minmax(40px,auto)!important;gap:0!important;
  justify-content:stretch!important;justify-items:stretch!important;align-items:stretch!important;
  max-width:760px!important;margin:0 auto 10px!important;padding:0!important;
  overflow:hidden!important;border:1px solid rgba(225,235,224,.32)!important;
  border-radius:7px!important;background:rgba(12,39,27,.97)!important;
  box-shadow:0 12px 28px rgba(0,0,0,.22)!important;
 }
 .site-header .main-nav.open>a{
  display:flex!important;align-items:center!important;justify-content:center!important;
  min-width:0!important;min-height:40px!important;margin:0!important;padding:8px 6px!important;
  border:0!important;border-radius:0!important;background:transparent!important;
  color:#f3f5ef!important;font:600 11px/1.2 'Montserrat',Arial,sans-serif!important;
  text-align:center!important;white-space:normal!important;
  box-shadow:none!important;transition:background .18s ease,color .18s ease!important;
 }
 .site-header .main-nav.open>a:nth-child(2),
 .site-header .main-nav.open>a:nth-child(3),
 .site-header .main-nav.open>a:nth-child(4),
 .site-header .main-nav.open>a:nth-child(6){border-left:1px solid rgba(225,235,224,.2)!important}
 .site-header .main-nav.open>a:nth-child(n+5){border-top:1px solid rgba(225,235,224,.2)!important}
 .site-header .main-nav.open>a:nth-child(5){grid-column:2!important;grid-row:2!important}
 .site-header .main-nav.open>a:nth-child(6){grid-column:3!important;grid-row:2!important}
 .site-header .main-nav.open>a:hover,
 .site-header .main-nav.open>a:focus-visible,
 .site-header .main-nav.open>a.active{background:rgba(220,193,107,.16)!important;color:#f4d58e!important}
 @media(max-width:700px){
  .site-header .main-nav.open{grid-template-columns:repeat(4,minmax(0,1fr))!important;max-width:100%!important;margin:0 12px 9px!important}
  .site-header .main-nav.open>a{min-height:38px!important;padding:7px 3px!important;font-size:10px!important}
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
/* Final homepage-only presentation layer.
   Loaded after the shared scripts so their legacy CSS cannot undo these layouts. */
(function(){
 'use strict';
 const css = `
 /* HERO: compact message card at the lower-right, never a large headline. */
 .hero-stage{position:relative!important;overflow:hidden!important;isolation:isolate!important}
 .hero-stage>.hero-welcome-panel{
  position:absolute!important;z-index:12!important;top:auto!important;left:auto!important;
  right:16px!important;bottom:42px!important;transform:none!important;
  display:flex!important;flex-direction:column!important;align-items:flex-end!important;
  justify-content:center!important;gap:2px!important;
  width:max-content!important;max-width:calc(100% - 32px)!important;min-height:0!important;
  margin:0!important;padding:7px 10px!important;
  background:rgba(15,43,31,.82)!important;border:1px solid rgba(231,196,111,.65)!important;
  border-radius:4px!important;box-shadow:0 3px 12px rgba(0,0,0,.2)!important;
  backdrop-filter:blur(4px)!important;text-align:right!important;
 }
 .hero-stage>.hero-welcome-panel h2{
  display:block!important;max-width:none!important;margin:0!important;padding:0!important;
  color:#fff!important;font:600 14px/1.2 'Montserrat',Arial,sans-serif!important;
  letter-spacing:0!important;text-shadow:none!important;white-space:normal!important;
 }
 .hero-stage>.hero-welcome-panel p{
  display:block!important;width:auto!important;max-width:100%!important;margin:0!important;padding:0!important;
  color:#f0d69b!important;font:500 9px/1.3 'Montserrat',Arial,sans-serif!important;
  letter-spacing:.035em!important;text-shadow:none!important;
 }
 .hero-stage>.hero-welcome-panel p:after{display:none!important}
 .hero-stage>.hero-dots{
  position:absolute!important;top:auto!important;left:auto!important;right:16px!important;
  bottom:13px!important;z-index:13!important;transform:none!important;justify-content:flex-end!important;
 }
 @media(max-width:700px){
  .hero-stage>.hero-welcome-panel{right:12px!important;bottom:37px!important;max-width:calc(100% - 24px)!important;padding:6px 8px!important}
  .hero-stage>.hero-welcome-panel h2{font-size:13px!important}
  .hero-stage>.hero-welcome-panel p{font-size:8px!important}
  .hero-stage>.hero-dots{right:12px!important;bottom:11px!important}
 }
 /* WHO WE ARE: one visible box contains all three signature lines. */
 .who-section{
  display:grid!important;grid-template-columns:minmax(0,1.1fr) minmax(240px,.9fr)!important;
  grid-template-rows:auto auto!important;gap:20px 28px!important;
  height:auto!important;min-height:0!important;margin:0 auto!important;
  padding-top:20px!important;padding-bottom:0!important;align-items:stretch!important;
 }
 .who-section>.who-brand{
  grid-column:1/-1!important;grid-row:1!important;display:flex!important;visibility:visible!important;opacity:1!important;
  flex-direction:column!important;align-items:center!important;justify-content:center!important;
  gap:7px!important;width:100%!important;height:auto!important;min-height:0!important;
  margin:0!important;padding:18px 14px!important;overflow:visible!important;
  background:linear-gradient(135deg,#173d2c,#10291f)!important;
  border:1px solid rgba(231,196,111,.68)!important;border-radius:5px!important;
  box-shadow:0 8px 20px rgba(0,0,0,.16)!important;text-align:center!important;
 }
 .who-section>.who-brand .who-brand-name{
  display:flex!important;align-items:baseline!important;justify-content:center!important;gap:8px!important;
  width:auto!important;max-width:100%!important;margin:0!important;padding:0!important;
  background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;
 }
 .who-section>.who-brand .who-brand-name span:first-child{
  color:#c8e0ce!important;font:italic 600 clamp(34px,7vw,46px)/1 'Cormorant Garamond',Georgia,serif!important;
 }
 .who-section>.who-brand .who-brand-name span:last-child{
  color:#e7bd69!important;font:600 clamp(23px,4.5vw,30px)/1 'Cinzel',Georgia,serif!important;
 }
 .who-section>.who-brand>p.who-brand-motto,
 .who-section>.who-brand>p.who-brand-tagline{
  display:block!important;visibility:visible!important;opacity:1!important;
  width:auto!important;height:auto!important;max-width:100%!important;margin:0!important;padding:0!important;
 }
 .who-section>.who-brand>p.who-brand-motto{
  color:#f0d69b!important;font:600 9px/1.5 'Montserrat',Arial,sans-serif!important;
  letter-spacing:.13em!important;text-transform:uppercase!important;
 }
 .who-section>.who-brand>p.who-brand-tagline{
  color:#f5f3ed!important;font:italic 500 16px/1.3 'Cormorant Garamond',Georgia,serif!important;
 }
 .who-section>.who-copy{grid-column:1!important;grid-row:2!important;display:flex!important;visibility:visible!important;opacity:1!important;flex-direction:column!important;justify-content:flex-start!important;min-height:0!important;margin:0!important}
 .who-section>.who-image{grid-column:2!important;grid-row:2!important;display:block!important;min-height:220px!important;height:auto!important;margin:0!important;overflow:hidden!important}
 .who-section>.who-image img{display:block!important;width:100%!important;height:100%!important;min-height:220px!important;object-fit:cover!important}
 .who-section+.featured{margin-top:0!important;padding-top:16px!important}
 .who-section+.featured>.section-heading{margin-top:0!important;padding-top:0!important}
 @media(max-width:700px){
  .who-section{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto auto auto!important;gap:14px!important;padding:16px 16px 0!important}
  .who-section>.who-brand{grid-column:1!important;grid-row:1!important;padding:16px 10px!important;gap:6px!important}
  .who-section>.who-brand .who-brand-name{flex-wrap:nowrap!important;gap:7px!important}
  .who-section>.who-brand .who-brand-name span:first-child{font-size:36px!important}
  .who-section>.who-brand .who-brand-name span:last-child{font-size:23px!important}
  .who-section>.who-brand>p.who-brand-motto{font-size:8px!important;letter-spacing:.09em!important}
  .who-section>.who-brand>p.who-brand-tagline{font-size:15px!important}
  .who-section>.who-copy{grid-column:1!important;grid-row:2!important}
  .who-section>.who-image{grid-column:1!important;grid-row:3!important;min-height:180px!important}
  .who-section>.who-image img{min-height:180px!important}
  .who-section+.featured{padding:14px 16px 0!important;margin:0!important}
 }
 /* HAMBURGER: six connected square-corner navigation cells, no pills. */
 .site-header .main-nav.open{
  display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;
  gap:0!important;justify-content:stretch!important;justify-items:stretch!important;align-items:stretch!important;
  padding:10px 14px 12px!important;
 }
 .site-header .main-nav.open>a{
  display:flex!important;align-items:center!important;justify-content:center!important;
  min-width:0!important;min-height:40px!important;margin:0!important;padding:8px 5px!important;
  border:1px solid rgba(255,255,255,.25)!important;border-radius:0!important;
  background:#173d2c!important;color:#f3f5ef!important;
  font:600 11px/1.2 'Montserrat',Arial,sans-serif!important;text-align:center!important;white-space:normal!important;
 }
 .site-header .main-nav.open>a:nth-child(2),
 .site-header .main-nav.open>a:nth-child(3),
 .site-header .main-nav.open>a:nth-child(4){border-left:0!important}
 .site-header .main-nav.open>a:nth-child(5){grid-column:2!important;grid-row:2!important;border-top:0!important}
 .site-header .main-nav.open>a:nth-child(6){grid-column:3!important;grid-row:2!important;border-top:0!important;border-left:0!important}
 .site-header .main-nav.open>a:hover,
 .site-header .main-nav.open>a.active{background:#24543b!important;color:#fff!important;border-color:#d8c18a!important}
 @media(max-width:700px){
  .site-header .main-nav.open{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:0!important;padding:10px 12px 12px!important}
  .site-header .main-nav.open>a{min-height:39px!important;padding:7px 3px!important;font-size:10px!important}
 }
 `;
 function apply(){
  if(document.getElementById('drizle-homepage-final-layer'))return;
  const style=document.createElement('style');
  style.id='drizle-homepage-final-layer';
  style.textContent=css;
  document.head.appendChild(style);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});
 else apply();
})();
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
 
/* Brand refresh: the logo artwork leads; navigation controls share one identity. */
.site-header .brand{flex:0 0 auto;min-width:0}
.site-header .brand img{display:block;width:clamp(174px,21vw,248px)!important;height:auto!important;max-height:66px!important;object-fit:contain!important}
.site-header .header-main{min-height:88px!important;padding-top:10px!important;padding-bottom:10px!important;gap:clamp(12px,2vw,28px)!important}
.site-header .header-actions{margin-left:auto!important;gap:12px!important}
.site-header .discover-link{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:9px!important;min-height:44px!important;padding:0 17px!important;border:1px solid rgba(231,196,111,.55)!important;border-radius:3px!important;background:rgba(231,196,111,.08)!important;color:#f6e3b0!important;font:600 12px/1 'Poppins',Arial,sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase!important;text-decoration:none!important}
.site-header .discover-link:hover{background:rgba(231,196,111,.16)!important;border-color:#e7c46f!important}
.site-header .discover-compass{font-size:18px!important;color:#e7c46f!important}
.site-header .hamburger{width:48px!important;height:44px!important;border:1px solid #e7c46f!important;border-radius:3px!important;background:#e7c46f!important;display:grid!important;align-content:center!important;justify-items:center!important;gap:5px!important}
.site-header .hamburger i{width:21px!important;height:2px!important;background:#10291f!important}
.site-header .main-nav{display:none!important}
@media(max-width:700px){
 .site-header .header-main{min-height:76px!important;padding:8px 13px!important;gap:8px!important}
 .site-header .brand img{width:clamp(132px,42vw,180px)!important;max-height:54px!important}
 .site-header .header-actions{gap:7px!important}
 .site-header .discover-link{min-height:40px!important;padding:0 10px!important;gap:5px!important;font-size:10px!important;letter-spacing:.04em!important}
 .site-header .discover-compass{font-size:16px!important}
 .site-header .hamburger{width:42px!important;height:40px!important}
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
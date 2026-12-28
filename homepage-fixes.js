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

/* DRIZLE IDENTITY REFRESH — forest, ivory and restrained brass. */
:root{
 --drizle-forest:#10291F;
 --drizle-forest-deep:#091C15;
 --drizle-forest-mid:#1C4933;
 --drizle-ivory:#F5F1E7;
 --drizle-gold:#D8B979;
 --drizle-muted:#C4D0C5;
}
html body{background:var(--drizle-forest)!important;color:var(--drizle-ivory)!important}
.site-header{
 background:linear-gradient(105deg,#091c15 0%,#173d2b 52%,#10291f 100%)!important;
 border-bottom:1px solid rgba(216,185,121,.48)!important;
 box-shadow:0 8px 28px rgba(2,14,9,.32)!important;
}
.site-header .header-main{
 max-width:1440px!important;min-height:88px!important;
 padding:12px clamp(18px,4vw,58px)!important;
 gap:clamp(12px,2vw,30px)!important;
}
.site-header .brand{flex:0 0 auto!important}
.site-header .brand img{
 width:clamp(170px,20vw,238px)!important;max-height:66px!important;
 object-fit:contain!important;filter:none!important;
}
.site-header .search{
 flex:1 1 300px!important;width:auto!important;max-width:390px!important;
 height:44px!important;margin:0 auto!important;
 border:1px solid rgba(245,241,231,.3)!important;border-radius:4px!important;
 background:rgba(4,22,14,.3)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.04)!important;
}
.site-header .search input{color:#F5F1E7!important;font-size:13px!important}
.site-header .search input::placeholder{color:#C4D0C5!important}
.site-header .search button{color:#D8B979!important}
.site-header .header-actions{margin-left:0!important;gap:10px!important}
.site-header .discover-link{
 min-height:44px!important;padding:0 17px!important;border-radius:4px!important;
 background:#D8B979!important;border:1px solid #D8B979!important;color:#10291F!important;
 font:700 11px/1 'Montserrat',Arial,sans-serif!important;letter-spacing:.09em!important;
}
.site-header .discover-link .discover-compass{color:#10291F!important}
.site-header .discover-link:hover{background:#E7CEA0!important;border-color:#E7CEA0!important}
.site-header .hamburger{
 width:46px!important;height:44px!important;border-radius:4px!important;
 background:transparent!important;border:1px solid rgba(245,241,231,.65)!important;
}
.site-header .hamburger i{background:#F5F1E7!important;width:20px!important}
.site-header .main-nav{display:none!important}
.hero-stage{
 height:clamp(510px,61vw,690px)!important;min-height:510px!important;
 border-bottom:3px solid #D8B979!important;
}
.hero-slide>img{filter:saturate(.92) contrast(1.04)!important}
.hero-shade{
 background:linear-gradient(90deg,rgba(5,22,14,.88) 0%,rgba(7,29,18,.62) 43%,rgba(7,29,18,.08) 100%),
 linear-gradient(0deg,rgba(5,20,13,.52),transparent 48%)!important;
}
.hero-copy{max-width:720px!important;padding-top:clamp(115px,13vw,178px)!important}
.hero-copy .eyebrow{color:#E4C88D!important;letter-spacing:.22em!important}
.hero-copy h1,.hero-copy h2{
 color:#F5F1E7!important;font-family:'Libre Baskerville',Georgia,serif!important;
 font-weight:400!important;letter-spacing:-.045em!important;
 text-shadow:0 3px 24px rgba(0,0,0,.25)!important;
}
.hero-copy h1 em,.hero-copy h2 em{color:#E4C88D!important}
.hero-copy>p:not(.eyebrow){color:#F0EEE5!important;line-height:1.75!important}
.hero-copy .gold-btn{
 border-radius:4px!important;background:#D8B979!important;color:#10291F!important;
 text-transform:uppercase!important;letter-spacing:.07em!important;
 box-shadow:0 8px 24px rgba(0,0,0,.18)!important;
}
.hero-copy .gold-btn:hover{background:#E7CEA0!important}
.hero-stage>.hero-dots button.active{background:#D8B979!important}
.brand-promise{
 position:relative;z-index:2;background:#F3EFE4!important;color:#193426!important;
 border-bottom:1px solid #D8CDB7!important;
}
.brand-promise-inner{
 max-width:1320px;margin:0 auto;padding:21px clamp(18px,4vw,54px);
 display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;
}
.brand-promise-inner>div{display:flex;align-items:center;gap:13px;min-width:0}
.brand-promise-inner>div>span{
 width:38px;height:38px;flex:0 0 38px;display:grid;place-items:center;
 border:1px solid rgba(132,103,51,.45);border-radius:50%;
 color:#8B6D35;font-size:18px;
}
.brand-promise-inner p{display:grid;gap:2px;margin:0}
.brand-promise-inner strong{font:700 12px/1.35 'Montserrat',Arial,sans-serif;color:#193426}
.brand-promise-inner small{font:500 10px/1.4 'Montserrat',Arial,sans-serif;color:#647365}
.destination-ticker{background:#10291F!important;border-block:1px solid rgba(216,185,121,.24)!important}
.ticker-label,.ticker-group span{color:#D8B979!important}
.ticker-group a{color:#F5F1E7!important}
.section-heading h2,.who-copy h2,.book-copy h2{
 color:#F5F1E7!important;font-family:'Libre Baskerville',Georgia,serif!important;
}
.section-heading h2 em,.who-copy h2 em,.book-copy h2 em{color:#D8B979!important}
.section-heading .eyebrow,.eyebrow{color:#D8B979!important}
.section-heading p:not(.eyebrow),.who-copy>p:not(.eyebrow){color:#C4D0C5!important}
.category-card,.featured-grid>a,.beyond-card{border-radius:5px!important}
.category-card:after{background:linear-gradient(0deg,rgba(5,22,14,.92),rgba(5,22,14,.05) 72%)!important}
.category-label>span,.category-icon,.featured-grid small{color:#E4C88D!important}
.quick-access{background:#132F22!important;border-block:1px solid rgba(216,185,121,.24)!important}
.quick-grid a{background:#1A3B2A!important;border:1px solid rgba(216,185,121,.24)!important;color:#F5F1E7!important;border-radius:5px!important}
.quick-grid small,.values span{color:#C4D0C5!important}
.quick-grid a>span,.values b{color:#D8B979!important}
.who-brand{background:#F3EFE4!important;color:#193426!important;border:1px solid #D8B979!important;border-radius:5px!important}
.who-brand .who-brand-name{color:#193426!important}
.who-brand .who-brand-motto,.who-brand .who-brand-tagline{color:#526452!important}
.book-banner .book-shade{background:linear-gradient(90deg,rgba(5,22,14,.91),rgba(5,22,14,.64) 58%,rgba(5,22,14,.2))!important}
.site-footer{background:#091C15!important;border-top:1px solid rgba(216,185,121,.4)!important}
@media(max-width:760px){
 .site-header .header-main{min-height:74px!important;padding:8px 13px!important;gap:8px!important}
 .site-header .brand img{width:clamp(125px,39vw,165px)!important;max-height:50px!important}
 .site-header .search{display:none!important}
 .site-header .header-actions{margin-left:auto!important;gap:7px!important}
 .site-header .discover-link{min-height:39px!important;padding:0 10px!important;font-size:9px!important;letter-spacing:.04em!important}
 .site-header .hamburger{width:40px!important;height:39px!important}
 .hero-stage{height:590px!important;min-height:590px!important}
 .hero-copy{padding:145px 25px 0!important}
 .hero-copy h1,.hero-copy h2{font-size:clamp(38px,10vw,48px)!important}
 .brand-promise-inner{grid-template-columns:repeat(2,minmax(0,1fr));gap:15px 12px;padding:17px 15px}
 .brand-promise-inner>div{gap:9px}
 .brand-promise-inner>div>span{width:32px;height:32px;flex-basis:32px;font-size:15px}
 .brand-promise-inner strong{font-size:10px}
 .brand-promise-inner small{font-size:9px}
}
@media(max-width:370px){
 .site-header .brand img{width:116px!important}
 .site-header .discover-link{padding:0 8px!important}
 .brand-promise-inner{grid-template-columns:1fr}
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
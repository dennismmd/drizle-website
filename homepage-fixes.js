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

/* APPROVED DRIZLE BRAND CONCEPT — curved forest header + editorial Who We Are panel */
.site-header{background:#d9edc9!important;border:0!important;border-radius:0!important;box-shadow:0 8px 26px rgba(5,37,24,.12)!important;overflow:visible!important}
.site-header .header-main{position:relative!important;isolation:isolate!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:clamp(8px,2vw,26px)!important;min-height:154px!important;padding:18px clamp(18px,4.5vw,64px)!important;max-width:none!important;background:#d9edc9!important;overflow:hidden!important}
.site-header .header-main:before{content:"";position:absolute;z-index:-2;inset:0 auto 0 0;width:75%;background:linear-gradient(112deg,#06452f 0%,#07583b 72%,#0a6743 100%);clip-path:ellipse(92% 180% at 0% 0%)}
.site-header .header-main:after{content:"";position:absolute;z-index:-1;right:0;top:-30%;width:35%;height:165%;background:url("/images/drizle-emblem.svg?v=20261228d") center/contain no-repeat;opacity:.105;pointer-events:none}
.site-header .brand{position:relative!important;z-index:1!important;display:flex!important;align-items:center!important;gap:clamp(10px,1.7vw,22px)!important;flex:0 1 auto!important;min-width:0!important;max-width:68%!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important}
.site-header .brand img{display:block!important;width:clamp(64px,8vw,112px)!important;height:clamp(68px,9vw,116px)!important;max-height:none!important;flex:0 0 auto!important;object-fit:contain!important;filter:none!important}
.site-header .brand-copy{display:flex!important;flex-direction:column!important;gap:5px!important;min-width:0!important}
.site-header .brand-name{display:flex!important;align-items:baseline!important;gap:5px!important;white-space:nowrap!important;font:italic 600 clamp(29px,3.65vw,52px)/.95 "Cormorant Garamond",Georgia,serif!important;letter-spacing:-.045em!important}
.site-header .brand-name .brand-drizle{color:#f18a16!important}
.site-header .brand-name .brand-travels{color:#fff5df!important;font-style:normal!important;font-weight:500!important}
.site-header .brand-motto{display:block!important;margin:2px 0 0!important;padding:0!important;border:0!important;color:#f3a43a!important;font:600 clamp(8px,.92vw,12px)/1.5 "Montserrat",Arial,sans-serif!important;letter-spacing:.19em!important;text-transform:uppercase!important;white-space:nowrap!important}
.site-header .search{display:none!important}
.site-header .header-actions{position:relative!important;z-index:3!important;display:flex!important;align-items:center!important;gap:clamp(14px,3vw,42px)!important;margin:0 0 0 auto!important;flex:0 0 auto!important}
.site-header .discover-link{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:10px!important;min-height:58px!important;padding:0 clamp(22px,3vw,42px)!important;border:0!important;border-radius:999px!important;background:#f28b12!important;color:#fff8e9!important;box-shadow:0 8px 20px rgba(118,64,8,.2)!important;font:600 clamp(16px,1.8vw,22px)/1 "Montserrat",Arial,sans-serif!important;letter-spacing:0!important;text-transform:none!important;text-decoration:none!important}
.site-header .discover-link:after{content:"→";font-size:1.2em;line-height:1}
.site-header .discover-link:hover{background:#df7909!important;transform:translateY(-1px)}
.site-header .discover-compass{display:none!important}
.site-header .hamburger{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:7px!important;width:48px!important;height:48px!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important}
.site-header .hamburger i{display:block!important;width:35px!important;height:4px!important;border:0!important;border-radius:5px!important;background:#07583b!important}
.site-header .main-nav{display:none!important}
.who-section>.who-brand{position:relative!important;isolation:isolate!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:0!important;min-height:610px!important;margin:46px 0 34px!important;padding:115px clamp(32px,7vw,100px) 42px!important;overflow:visible!important;text-align:left!important;color:#f8efd9!important;background:linear-gradient(115deg,#06432f 0%,#075039 62%,#03432f 100%)!important;border:1px solid rgba(232,190,101,.68)!important;border-radius:38px!important;box-shadow:0 20px 48px rgba(2,28,18,.22)!important}
.who-section>.who-brand:before{content:"";position:absolute;z-index:-1;right:-1px;top:0;width:54%;height:100%;border-radius:0 38px 38px 0;background:url("/images/drizle-emblem.svg?v=20261228d") 78% 48%/contain no-repeat;opacity:.16;pointer-events:none}
.who-section>.who-brand:after{content:"";position:absolute;z-index:-1;left:0;bottom:0;width:55%;height:23%;background:radial-gradient(ellipse at 20% 100%,rgba(224,166,58,.12),transparent 68%);pointer-events:none}
.who-section .who-brand-badge{position:absolute!important;z-index:3!important;left:clamp(22px,4vw,54px)!important;top:-64px!important;width:clamp(126px,16vw,190px)!important;height:clamp(126px,16vw,190px)!important;max-width:none!important;margin:0!important;padding:8px!important;object-fit:contain!important;border:3px solid #e7c47a!important;border-radius:50%!important;background:#075039!important;box-shadow:0 9px 24px rgba(0,0,0,.28)!important}
.who-section .who-brand-name{display:block!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;color:#fff1d3!important;font:italic 500 clamp(58px,7vw,92px)/.95 "Cormorant Garamond",Georgia,serif!important;letter-spacing:-.04em!important}
.who-section .who-brand-name span{color:#fff1d3!important;font:inherit!important}
.who-section .who-brand-flourish{margin:22px 0 16px!important;color:#e7bf68!important;font:500 clamp(16px,2vw,24px)/1 Georgia,serif!important;letter-spacing:.12em!important}
.who-section .who-brand-tagline{margin:0 0 28px!important;color:#e9c77d!important;font:500 clamp(20px,2.4vw,30px)/1.35 "Montserrat",Arial,sans-serif!important;letter-spacing:.015em!important}
.who-section .who-brand-features{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;width:min(850px,76%)!important;margin:0!important;padding:0!important;gap:0!important}
.who-section .who-brand-features>div{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;min-width:0!important;padding:4px clamp(10px,2vw,28px)!important;text-align:center!important;border-right:1px solid rgba(231,196,111,.52)!important}
.who-section .who-brand-features>div:last-child{border-right:0!important}
.who-section .who-feature-icon{display:grid!important;place-items:center!important;width:62px!important;height:62px!important;margin:0 0 12px!important;border:1px solid rgba(231,196,111,.6)!important;border-radius:50%!important;color:#e9b84f!important;font:400 34px/1 Georgia,serif!important}
.who-section .who-brand-features strong{display:block!important;margin:0 0 7px!important;color:#fff1d3!important;font:500 clamp(15px,1.6vw,19px)/1.25 "Cormorant Garamond",Georgia,serif!important}
.who-section .who-brand-features small{display:block!important;max-width:220px!important;color:#dfd4b5!important;font:400 clamp(10px,1vw,12px)/1.55 "Montserrat",Arial,sans-serif!important}
.who-section .who-brand-motto{display:block!important;align-self:center!important;margin:30px 0 0!important;padding:0!important;border:0!important;color:#ef941d!important;font:700 clamp(13px,1.6vw,20px)/1.4 "Montserrat",Arial,sans-serif!important;letter-spacing:.2em!important;text-transform:uppercase!important}
.who-section .who-brand-motto i{font-style:normal!important;padding:0 .45em!important}
.who-section .who-copy h2{font-family:"Cormorant Garamond",Georgia,serif!important}
@media(max-width:760px){
 .site-header .header-main{min-height:94px!important;padding:10px 13px!important;gap:6px!important}
 .site-header .header-main:before{width:82%;clip-path:ellipse(98% 180% at 0% 0%)}
 .site-header .header-main:after{right:-5%;width:32%;opacity:.08}
 .site-header .brand{gap:7px!important;max-width:70%!important}
 .site-header .brand img{width:clamp(46px,13vw,68px)!important;height:clamp(50px,14vw,72px)!important}
 .site-header .brand-copy{gap:3px!important}
 .site-header .brand-name{font-size:clamp(21px,5.7vw,31px)!important;gap:3px!important}
 .site-header .brand-motto{font-size:clamp(6px,1.65vw,8px)!important;letter-spacing:.1em!important}
 .site-header .header-actions{gap:7px!important}
 .site-header .discover-link{min-height:39px!important;padding:0 11px!important;gap:5px!important;font-size:clamp(10px,2.8vw,13px)!important}
 .site-header .hamburger{width:33px!important;height:38px!important;gap:5px!important}
 .site-header .hamburger i{width:26px!important;height:3px!important}
 .who-section>.who-brand{min-height:0!important;margin:58px 0 28px!important;padding:100px 18px 27px!important;border-radius:24px!important}
 .who-section>.who-brand:before{width:65%!important;opacity:.12!important;background-position:82% 46%!important}
 .who-section .who-brand-badge{left:20px!important;top:-48px!important;width:112px!important;height:112px!important;padding:6px!important}
 .who-section .who-brand-name{font-size:clamp(48px,12vw,68px)!important}
 .who-section .who-brand-flourish{margin:15px 0 11px!important;font-size:16px!important}
 .who-section .who-brand-tagline{font-size:clamp(16px,4.4vw,21px)!important;margin-bottom:20px!important}
 .who-section .who-brand-features{width:100%!important;grid-template-columns:repeat(3,minmax(0,1fr))!important}
 .who-section .who-brand-features>div{padding:3px 6px!important}
 .who-section .who-feature-icon{width:42px!important;height:42px!important;font-size:24px!important;margin-bottom:8px!important}
 .who-section .who-brand-features strong{font-size:clamp(11px,2.9vw,14px)!important}
 .who-section .who-brand-features small{font-size:clamp(8px,2.1vw,10px)!important;line-height:1.4!important}
 .who-section .who-brand-motto{font-size:clamp(10px,2.9vw,13px)!important;letter-spacing:.12em!important;margin-top:22px!important}
}
@media(max-width:380px){
 .site-header .brand img{width:43px!important;height:47px!important}
 .site-header .brand-name{font-size:20px!important}
 .site-header .brand-motto{letter-spacing:.07em!important}
 .site-header .discover-link{padding:0 8px!important}
 .who-section>.who-brand{padding-inline:13px!important}
 .who-section .who-brand-features>div{padding-inline:3px!important}
}


 /* FINAL HEADER DETAIL: make the elephant watermark readable on the pale panel,
    and use three transparent dots for the navigation control. */
 .site-header .header-main:after{
  right:1%!important;top:-22%!important;width:39%!important;height:145%!important;
  background-image:url("/images/drizle-emblem.svg?v=20261228e")!important;
  background-position:center!important;background-size:contain!important;background-repeat:no-repeat!important;
  opacity:.24!important;mix-blend-mode:multiply!important;pointer-events:none!important;
 }
 .site-header .hamburger,
 .site-header .hamburger:hover,
 .site-header .hamburger:active{
  display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;
  gap:5px!important;width:42px!important;height:46px!important;padding:0!important;
  border:0!important;border-radius:0!important;background:transparent!important;
  box-shadow:none!important;
 }
 .site-header .hamburger i{
  display:block!important;width:7px!important;height:7px!important;min-width:7px!important;min-height:7px!important;
  border:0!important;border-radius:50%!important;background:#07583b!important;box-shadow:none!important;
 }
 @media(max-width:760px){
  .site-header .header-main:after{right:0!important;top:-14%!important;width:39%!important;height:130%!important;opacity:.25!important}
  .site-header .hamburger,.site-header .hamburger:hover,.site-header .hamburger:active{width:30px!important;height:38px!important;gap:4px!important}
  .site-header .hamburger i{width:6px!important;height:6px!important;min-width:6px!important;min-height:6px!important}
 }


 /* Final header polish: translucent amber Discover and a truly unboxed
    three-dot navigation control across every interaction state. */
 .site-header .discover-link,
 .site-header .discover-link:visited{
  background:rgba(255,171,72,.76)!important;
  background-color:rgba(255,171,72,.76)!important;
  box-shadow:0 5px 14px rgba(118,64,8,.10)!important;
 }
 .site-header .discover-link:hover,
 .site-header .discover-link:focus-visible{
  background:rgba(255,178,86,.84)!important;
  background-color:rgba(255,178,86,.84)!important;
  box-shadow:0 5px 14px rgba(118,64,8,.08)!important;
 }
 .site-header button.hamburger,
 .site-header button.hamburger:hover,
 .site-header button.hamburger:focus,
 .site-header button.hamburger:focus-visible,
 .site-header button.hamburger:active,
 .site-header button.hamburger[aria-expanded="true"]{
  appearance:none!important;-webkit-appearance:none!important;
  background:transparent!important;background-color:transparent!important;background-image:none!important;
  border:0!important;outline:0!important;border-radius:0!important;
  box-shadow:none!important;filter:none!important;
 }
 .site-header button.hamburger:before,
 .site-header button.hamburger:after{
  content:none!important;display:none!important;background:none!important;box-shadow:none!important;
 }
 .site-header button.hamburger i,
 .site-header button.hamburger:hover i,
 .site-header button.hamburger:focus i,
 .site-header button.hamburger:active i{
  background:#07583b!important;box-shadow:none!important;border:0!important;
 }

 /* User-approved final icon: three horizontal green lines, no button fill. */
 .site-header button.hamburger,
 .site-header button.hamburger:hover,
 .site-header button.hamburger:focus,
 .site-header button.hamburger:focus-visible,
 .site-header button.hamburger:active,
 .site-header button.hamburger[aria-expanded="true"]{
  display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;
  gap:5px!important;width:42px!important;height:46px!important;padding:0!important;
  appearance:none!important;-webkit-appearance:none!important;
  background:transparent!important;background-color:transparent!important;background-image:none!important;
  border:0!important;outline:0!important;border-radius:0!important;box-shadow:none!important;
 }
 .site-header button.hamburger i,
 .site-header button.hamburger:hover i,
 .site-header button.hamburger:focus i,
 .site-header button.hamburger:focus-visible i,
 .site-header button.hamburger:active i{
  display:block!important;width:29px!important;min-width:29px!important;height:3px!important;min-height:3px!important;
  border:0!important;border-radius:3px!important;background:#07583b!important;box-shadow:none!important;
 }
 @media(max-width:760px){
  .site-header button.hamburger{width:30px!important;height:38px!important;gap:5px!important}
  .site-header button.hamburger i{width:25px!important;min-width:25px!important;height:3px!important;min-height:3px!important}
 }


 /* Target the actual homepage control by ID as well as class: no filled box. */
 #menu-toggle,
 #menu-toggle:hover,
 #menu-toggle:focus,
 #menu-toggle:focus-visible,
 #menu-toggle:active,
 #menu-toggle[aria-expanded="true"]{
  display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;
  gap:5px!important;width:42px!important;height:46px!important;padding:0!important;margin:0!important;
  appearance:none!important;-webkit-appearance:none!important;
  background:transparent!important;background-color:transparent!important;background-image:none!important;
  border:0!important;border-color:transparent!important;border-radius:0!important;
  outline:0!important;box-shadow:none!important;filter:none!important;
 }
 #menu-toggle:before,#menu-toggle:after{
  content:none!important;display:none!important;background:transparent!important;border:0!important;box-shadow:none!important;
 }
 #menu-toggle i,
 #menu-toggle:hover i,
 #menu-toggle:focus i,
 #menu-toggle:focus-visible i,
 #menu-toggle:active i{
  display:block!important;flex:0 0 3px!important;width:29px!important;min-width:29px!important;
  height:3px!important;min-height:3px!important;padding:0!important;margin:0!important;
  background:#07583b!important;background-color:#07583b!important;
  border:0!important;border-radius:3px!important;box-shadow:none!important;transform:none!important;
 }
 @media(max-width:760px){
  #menu-toggle{width:30px!important;height:38px!important;gap:5px!important}
  #menu-toggle i{width:25px!important;min-width:25px!important;height:3px!important;min-height:3px!important}
 }



 /* Keep the homepage's injected search strip identical to the shared hamburger-page strip.
    The homepage presentation layer loads late, so explicitly restate the shared component
    styles here to prevent legacy homepage form rules from changing its appearance. */
 html body header.site-header.drizle-global-header .drizle-header-search{
  position:absolute!important;z-index:5!important;top:100%!important;left:0!important;right:0!important;
  width:100%!important;box-sizing:border-box!important;padding:11px clamp(14px,3.2vw,48px)!important;
  margin:0!important;background:rgba(244,223,189,.96)!important;
  border-top:1px solid rgba(7,75,49,.12)!important;box-shadow:0 8px 18px rgba(5,35,23,.12)!important;
  backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form{
  display:flex!important;position:relative!important;align-items:center!important;gap:12px!important;
  width:100%!important;max-width:none!important;min-height:44px!important;height:auto!important;
  margin:0!important;padding:0 8px 0 16px!important;box-sizing:border-box!important;
  border:1px solid rgba(7,75,49,.24)!important;border-radius:999px!important;
  background:#fffaf1!important;box-shadow:0 3px 10px rgba(13,45,30,.07)!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form .drizle-search-icon{
  display:block!important;flex:0 0 auto!important;color:#176044!important;
  font:400 27px/1 Arial,sans-serif!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form input{
  display:block!important;flex:1 1 auto!important;min-width:0!important;width:100%!important;
  max-width:none!important;height:42px!important;min-height:0!important;margin:0!important;padding:0!important;
  border:0!important;border-radius:0!important;outline:0!important;box-shadow:none!important;
  background:transparent!important;color:#173D2C!important;
  font:500 13px/1.3 "Montserrat",Arial,sans-serif!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form input::placeholder{
  color:#65796B!important;opacity:1!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form button{
  display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;justify-content:center!important;
  gap:8px!important;min-width:0!important;min-height:36px!important;height:auto!important;
  margin:0!important;padding:0 17px!important;border:0!important;border-radius:999px!important;
  background:#0B573B!important;background-color:#0B573B!important;color:#FFF8E9!important;
  font:600 12px/1 "Montserrat",Arial,sans-serif!important;box-shadow:none!important;cursor:pointer!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form button:hover{
  background:#0E6A48!important;background-color:#0E6A48!important;
 }
 @media(max-width:700px){
  html body header.site-header.drizle-global-header .drizle-header-search{padding:8px 10px!important}
  html body header.site-header.drizle-global-header .drizle-header-search-form{
   min-height:42px!important;gap:8px!important;padding-left:12px!important;
  }
  html body header.site-header.drizle-global-header .drizle-header-search-form input{
   height:40px!important;font-size:11px!important;
  }
  html body header.site-header.drizle-global-header .drizle-header-search-form button{
   min-height:34px!important;padding:0 12px!important;font-size:11px!important;
  }
 }


 /* Final responsive homepage hero tuning. Preserve editorial slide content while
    giving each photograph a predictable, full-bleed frame on desktop and mobile. */
 .hero-stage{position:relative!important;min-height:clamp(470px,66vh,720px)!important;height:clamp(470px,66vh,720px)!important;overflow:hidden!important}
 .hero-stage>.hero-slides{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}
 .hero-stage .hero-slide{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important}
 .hero-stage .hero-slide>img{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important;object-fit:cover!important;object-position:center 48%!important}
 @media(max-width:700px){
  .hero-stage{height:clamp(500px,76svh,650px)!important;min-height:500px!important}
  .hero-stage .hero-slide>img{object-position:center center!important}
  .hero-stage .hero-copy{max-width:min(86%,420px)!important;left:18px!important;right:18px!important;bottom:76px!important}
  .hero-stage .hero-copy h1,.hero-stage .hero-copy h2{font-size:clamp(34px,9vw,48px)!important;line-height:1.02!important}
  .hero-stage .hero-copy>p:not(.eyebrow){font-size:13px!important;line-height:1.5!important;max-width:32ch!important}
  .hero-stage .hero-copy .gold-btn{min-height:40px!important;padding:10px 17px!important;font-size:12px!important}
 }
 @media(max-width:390px){
  .hero-stage{height:540px!important;min-height:540px!important}
  .hero-stage .hero-copy{bottom:72px!important}
 }

 `;
 function apply(){
  let style=document.getElementById('drizle-homepage-final-layer');
  if(!style){style=document.createElement('style');style.id='drizle-homepage-final-layer';document.head.appendChild(style);}
  style.textContent=css;
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});
 else apply();

 /* Final homepage override for the integrated header search. This must remain
    after legacy homepage presentation rules so no old full-width strip can win. */
 html body header.site-header.drizle-global-header .header-main{
  display:grid!important;grid-template-columns:minmax(0,1fr) minmax(300px,43%)!important;
  align-items:center!important;gap:clamp(12px,2.4vw,34px)!important;
  min-height:104px!important;padding:8px clamp(16px,3.2vw,48px)!important;
 }
 html body header.site-header.drizle-global-header .header-actions{
  display:grid!important;grid-template-columns:minmax(0,1fr) 42px!important;
  grid-template-rows:38px 36px!important;gap:5px 8px!important;
  width:100%!important;max-width:560px!important;padding:0!important;margin-left:auto!important;
  position:relative!important;align-items:center!important;justify-items:stretch!important;
 }
 html body header.site-header.drizle-global-header .header-actions>.discover-link{
  grid-column:1!important;grid-row:1!important;justify-self:end!important;
 }
 html body header.site-header.drizle-global-header .header-actions>.hamburger{
  grid-column:2!important;grid-row:1!important;position:relative!important;right:auto!important;top:auto!important;
 }
 html body header.site-header.drizle-global-header .header-actions>.drizle-header-search{
  grid-column:1 / -1!important;grid-row:2!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search{
  position:relative!important;inset:auto!important;display:block!important;width:100%!important;height:36px!important;
  margin:0!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form{
  display:flex!important;align-items:center!important;gap:9px!important;width:100%!important;height:36px!important;
  min-height:36px!important;margin:0!important;padding:0 10px!important;box-sizing:border-box!important;
  border:1px solid rgba(196,104,24,.55)!important;border-radius:999px!important;
  background:rgba(255,171,72,.28)!important;box-shadow:none!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form .drizle-search-icon{
  position:relative!important;display:block!important;flex:0 0 15px!important;width:15px!important;height:15px!important;font-size:0!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form .drizle-search-icon:before{
  content:""!important;position:absolute!important;left:0!important;top:0!important;width:9px!important;height:9px!important;
  border:1.7px solid #9b5312!important;border-radius:50%!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form .drizle-search-icon:after{
  content:""!important;position:absolute!important;left:9px!important;top:9px!important;width:6px!important;height:1.7px!important;
  background:#9b5312!important;transform:rotate(45deg)!important;transform-origin:left center!important;border-radius:2px!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form input{
  display:block!important;flex:1 1 auto!important;min-width:0!important;width:100%!important;height:32px!important;
  margin:0!important;padding:0!important;border:0!important;outline:0!important;background:transparent!important;
  color:#173d2c!important;font:600 12px/1.2 "Montserrat",Arial,sans-serif!important;box-shadow:none!important;
 }
 html body header.site-header.drizle-global-header .drizle-header-search-form input::placeholder{color:#415d4e!important;opacity:1!important}
 html body header.site-header.drizle-global-header .drizle-header-search-form button{
  display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;
  height:28px!important;min-height:28px!important;padding:0 5px!important;margin:0!important;border:0!important;
  border-radius:999px!important;background:transparent!important;color:#a85b13!important;
  font:800 11px/1 "Montserrat",Arial,sans-serif!important;box-shadow:none!important;
 }
 @media(max-width:700px){
  html body header.site-header.drizle-global-header .header-main{
   grid-template-columns:minmax(0,1fr) minmax(0,47%)!important;min-height:96px!important;padding:7px 10px!important;gap:7px!important;
  }
  html body header.site-header.drizle-global-header .header-actions{
   grid-template-columns:minmax(0,1fr) 30px!important;grid-template-rows:30px 30px!important;gap:3px 4px!important;
  }
  html body header.site-header.drizle-global-header .drizle-header-search{height:30px!important}
  html body header.site-header.drizle-global-header .drizle-header-search-form{height:30px!important;min-height:30px!important;gap:6px!important;padding:0 8px!important}
  html body header.site-header.drizle-global-header .drizle-header-search-form input{height:26px!important;font-size:10px!important}
  html body header.site-header.drizle-global-header .drizle-header-search-form button{height:24px!important;min-height:24px!important;font-size:10px!important}
 }

})();
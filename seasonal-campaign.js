/* Evergreen homepage campaign message. The hero copy stays consistent throughout the year. */
(function(){
 'use strict';
 const panel=document.getElementById('seasonal-campaign');
 if(!panel)return;
 const title=panel.querySelector('[data-campaign-title]');
 const description=panel.querySelector('[data-campaign-description]');
 if(title)title.textContent='Discover Kenya, beautifully.';
 if(description)description.textContent='Explore. Experience. Connect.';
 panel.dataset.campaign='evergreen';
})();
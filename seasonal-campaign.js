/* Date-aware homepage campaign copy. No server job or manual date rollover is required. */
(function(){
 'use strict';
 const panel=document.getElementById('seasonal-campaign');
 if(!panel)return;
 const title=panel.querySelector('[data-campaign-title]');
 const description=panel.querySelector('[data-campaign-description]');
 const label=panel.querySelector('[data-campaign-label]');
 const month=new Date().getMonth();
 const campaigns={
  festive:{title:'Celebrate Kenya’s festive season.',description:'Coast, safari and New Year escapes.',label:'Explore festive Kenya'},
  coast:{title:'Find your Indian Ocean escape.',description:'Ocean days, island culture and easy coastal stays.',label:'Explore the coast'},
  green:{title:'Discover Kenya at a gentler pace.',description:'Green landscapes, local culture and quieter escapes.',label:'Discover Kenya'},
  safari:{title:'Follow the rhythm of the wild.',description:'Wildlife encounters and wide-open safari country.',label:'Explore safari'},
  culture:{title:'Make room for a new adventure.',description:'Local celebrations, fresh stories and new places.',label:'Explore experiences'}
 };
 let campaign;
 if(month===11)campaign=campaigns.festive;
 else if(month===0||month===1||month===2)campaign=campaigns.coast;
 else if(month===3||month===4)campaign=campaigns.green;
 else if(month>=5&&month<=9)campaign=campaigns.safari;
 else campaign=campaigns.culture;
 title.textContent=campaign.title;
 description.textContent=campaign.description;
 label.textContent=campaign.label;
 panel.dataset.campaign=month===11?'festive':month<=2?'coast':month<=4?'green':month<=9?'safari':'culture';
})();
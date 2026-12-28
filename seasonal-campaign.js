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
  festive:{title:'Celebrate Kenya’s festive season.',description:'Coastal escapes, safari stays and New Year experiences await.',label:'Explore festive Kenya'},
  coast:{title:'Find your Indian Ocean escape.',description:'Discover warm coastlines, marine experiences and relaxed coastal stays.',label:'Explore the coast'},
  green:{title:'Discover Kenya at a gentler pace.',description:'Explore green landscapes, living culture and thoughtful off-season journeys.',label:'Discover Kenya'},
  safari:{title:'Follow the rhythm of the wild.',description:'Plan a safari around Kenya’s remarkable wildlife and migration season.',label:'Explore safari'},
  culture:{title:'Make room for a new adventure.',description:'Discover cultural celebrations, coastlines and fresh travel stories.',label:'Explore experiences'}
 };
 let campaign;
 if(month===11||month===0)campaign=campaigns.festive;
 else if(month===1||month===2)campaign=campaigns.coast;
 else if(month===3||month===4)campaign=campaigns.green;
 else if(month>=5&&month<=9)campaign=campaigns.safari;
 else campaign=campaigns.culture;
 title.textContent=campaign.title;
 description.textContent=campaign.description;
 label.textContent=campaign.label;
 panel.dataset.campaign=month===11||month===0?'festive':month<=2?'coast':month<=4?'green':month<=9?'safari':'culture';
})();
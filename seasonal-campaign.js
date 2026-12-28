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
  festive:{title:'Celebrate Kenya’s festive season.',description:'',label:'Explore festive Kenya'},
  coast:{title:'Find your Indian Ocean escape.',description:'',label:'Explore the coast'},
  green:{title:'Discover Kenya at a gentler pace.',description:'',label:'Discover Kenya'},
  safari:{title:'Follow the rhythm of the wild.',description:'',label:'Explore safari'},
  culture:{title:'Make room for a new adventure.',description:'',label:'Explore experiences'}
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
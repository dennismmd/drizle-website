/* Drizle Travels — first-party manual language system.
   English is the source language. Translations are maintained in this file;
   untranslated editorial content safely remains in English until reviewed. */
(function(){
  'use strict';
  const translations={
    sw:{
      'Home':'Mwanzo','Destinations':'Maeneo','Services':'Huduma','Events':'Matukio','About Us':'Kuhusu Sisi','Partners':'Washirika','Journal':'Makala','Contact':'Wasiliana',
      'Search destinations...':'Tafuta maeneo...','Search':'Tafuta','Skip to content':'Ruka hadi kwenye maudhui',
      'Explore destinations':'Gundua maeneo','Explore safari':'Gundua safari','Explore experiences':'Gundua matukio','Discover wildlife':'Gundua wanyamapori','Explore the coast':'Gundua pwani','Explore Diani':'Gundua Diani','Discover Watamu':'Gundua Watamu','Explore Lamu':'Gundua Lamu','Explore adventure':'Gundua matukio ya kusisimua','Explore landscapes':'Gundua mandhari','Explore Hell\'s Gate':'Gundua Hell\'s Gate','Explore culture':'Gundua utamaduni','Explore heritage':'Gundua urithi',
      'Discover remarkable places, living cultures and experiences across Kenya.':'Gundua maeneo ya kipekee, tamaduni hai na matukio mbalimbali nchini Kenya.',
      'Four ways to begin exploring. Open a collection to discover the places, stories and experiences within it.':'Njia nne za kuanza kugundua Kenya. Fungua mkusanyiko ili kuona maeneo, hadithi na matukio yaliyomo.',
      'All destination guides':'Miongozo yote ya maeneo','Choose your experience':'Chagua tukio lako','Discover Kenya.':'Gundua Kenya.','Wildlife & Safari':'Wanyamapori na Safari','Coastal Paradise':'Pwani ya Kuvutia','Nature & Adventure':'Asili na Matukio ya Kusisimua','Culture & Heritage':'Utamaduni na Urithi',
      'Popular destinations':'Maeneo maarufu','Kenya, beyond the postcard.':'Kenya, zaidi ya picha za kadi.','Explore all destinations':'Gundua maeneo yote',
      'Discover Kenya.':'Gundua Kenya.','Find your next story.':'Pata hadithi yako inayofuata.','Explore destinations':'Gundua maeneo',
      'What makes it special':'Kinachoifanya iwe ya kipekee','When to visit':'Wakati wa kutembelea','How to get there':'Jinsi ya kufika','Activities & experiences':'Shughuli na matukio','Accommodation options':'Chaguo za malazi','Useful travel advice':'Ushauri muhimu wa safari'
    },
    de:{
      'Home':'Startseite','Destinations':'Reiseziele','Services':'Angebote','Events':'Veranstaltungen','About Us':'Über uns','Partners':'Partner','Journal':'Magazin','Contact':'Kontakt',
      'Search destinations...':'Reiseziele suchen...','Search':'Suchen','Skip to content':'Zum Inhalt springen',
      'Explore destinations':'Reiseziele entdecken','Explore safari':'Safari entdecken','Explore experiences':'Erlebnisse entdecken','Discover wildlife':'Wildtiere entdecken','Explore the coast':'Die Küste entdecken','Explore Diani':'Diani entdecken','Discover Watamu':'Watamu entdecken','Explore Lamu':'Lamu entdecken','Explore adventure':'Abenteuer entdecken','Explore landscapes':'Landschaften entdecken','Explore Hell\'s Gate':'Hell\'s Gate entdecken','Explore culture':'Kultur entdecken','Explore heritage':'Kulturerbe entdecken',
      'Discover remarkable places, living cultures and experiences across Kenya.':'Entdecken Sie außergewöhnliche Orte, lebendige Kulturen und Erlebnisse in ganz Kenia.',
      'Four ways to begin exploring. Open a collection to discover the places, stories and experiences within it.':'Vier Wege, Kenia zu entdecken. Öffnen Sie eine Sammlung und entdecken Sie die Orte, Geschichten und Erlebnisse.',
      'All destination guides':'Alle Reiseführer','Choose your experience':'Wählen Sie Ihr Erlebnis','Discover Kenya.':'Kenia entdecken.','Wildlife & Safari':'Wildtiere & Safari','Coastal Paradise':'Küstenparadies','Nature & Adventure':'Natur & Abenteuer','Culture & Heritage':'Kultur & Kulturerbe',
      'Popular destinations':'Beliebte Reiseziele','Kenya, beyond the postcard.':'Kenia – mehr als ein Postkartenmotiv.','Explore all destinations':'Alle Reiseziele entdecken',
      'Discover Kenya.':'Entdecken Sie Kenia.','Find your next story.':'Finden Sie Ihre nächste Geschichte.','Explore destinations':'Reiseziele entdecken',
      'What makes it special':'Was diesen Ort besonders macht','When to visit':'Wann ist die beste Reisezeit?','How to get there':'Anreise','Activities & experiences':'Aktivitäten & Erlebnisse','Accommodation options':'Unterkünfte','Useful travel advice':'Praktische Reisetipps'
    },
    fr:{
      'Home':'Accueil','Destinations':'Destinations','Services':'Services','Events':'Événements','About Us':'À propos','Partners':'Partenaires','Journal':'Carnet de voyage','Contact':'Contact',
      'Search destinations...':'Rechercher une destination...','Search':'Rechercher','Skip to content':'Passer au contenu',
      'Explore destinations':'Découvrir les destinations','Explore safari':'Découvrir les safaris','Explore experiences':'Découvrir les expériences','Discover wildlife':'Découvrir la faune','Explore the coast':'Découvrir la côte','Explore Diani':'Découvrir Diani','Discover Watamu':'Découvrir Watamu','Explore Lamu':'Découvrir Lamu','Explore adventure':'Découvrir l’aventure','Explore landscapes':'Découvrir les paysages','Explore Hell\'s Gate':'Découvrir Hell\'s Gate','Explore culture':'Découvrir la culture','Explore heritage':'Découvrir le patrimoine',
      'Discover remarkable places, living cultures and experiences across Kenya.':'Découvrez des lieux remarquables, des cultures vivantes et des expériences à travers le Kenya.',
      'Four ways to begin exploring. Open a collection to discover the places, stories and experiences within it.':'Quatre façons de commencer votre découverte. Ouvrez une collection pour explorer les lieux, les récits et les expériences.',
      'All destination guides':'Tous les guides de destination','Choose your experience':'Choisissez votre expérience','Discover Kenya.':'Découvrez le Kenya.','Wildlife & Safari':'Faune et safari','Coastal Paradise':'Paradis côtier','Nature & Adventure':'Nature et aventure','Culture & Heritage':'Culture et patrimoine',
      'Popular destinations':'Destinations populaires','Kenya, beyond the postcard.':'Le Kenya, au-delà des cartes postales.','Explore all destinations':'Découvrir toutes les destinations',
      'Discover Kenya.':'Découvrez le Kenya.','Find your next story.':'Trouvez votre prochaine histoire.','Explore destinations':'Découvrir les destinations',
      'What makes it special':'Ce qui rend ce lieu unique','When to visit':'Quand visiter','How to get there':'Comment s’y rendre','Activities & experiences':'Activités et expériences','Accommodation options':'Hébergements','Useful travel advice':'Conseils pratiques de voyage'
    }
  };
  const names={en:'English',sw:'Kiswahili',de:'Deutsch',fr:'Français'};
  const codes={en:'EN',sw:'SW',de:'DE',fr:'FR'};
  const storageKey='drizle-language';
  function getLanguage(){try{return localStorage.getItem(storageKey)||'en'}catch(e){return 'en'}}
  function setLanguage(lang){
    if(!names[lang])return;
    try{localStorage.setItem(storageKey,lang)}catch(e){}
    applyLanguage(lang);
    document.querySelectorAll('.language-switch').forEach(el=>{const summary=el.querySelector('summary');if(summary){summary.innerHTML=codes[lang]+' <span aria-hidden="true">⌄</span>';summary.setAttribute('aria-label','Language: '+names[lang])}el.querySelectorAll('[data-language]').forEach(btn=>{btn.setAttribute('aria-pressed',String(btn.dataset.language===lang));btn.classList.toggle('is-active',btn.dataset.language===lang)})});
    document.querySelectorAll('.language-switch').forEach(el=>el.removeAttribute('open'));
    document.dispatchEvent(new CustomEvent('drizle:languagechange',{detail:{language:lang}}));
  }
  function applyLanguage(lang){
    activeLanguage=lang;
    const dict=translations[lang]||{};
    document.documentElement.lang=lang==='sw'?'sw':lang;
    document.querySelectorAll('[placeholder]').forEach(el=>{const value=el.dataset.originalPlaceholder||el.getAttribute('placeholder');if(dict[value]){el.dataset.originalPlaceholder=value;el.setAttribute('placeholder',dict[value])}else if(el.dataset.originalPlaceholder)el.setAttribute('placeholder',el.dataset.originalPlaceholder)});
    document.querySelectorAll('[aria-label]').forEach(el=>{const value=el.dataset.originalAria||el.getAttribute('aria-label');if(dict[value]){el.dataset.originalAria=value;el.setAttribute('aria-label',dict[value])}else if(el.dataset.originalAria)el.setAttribute('aria-label',el.dataset.originalAria)});
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){if(!node.nodeValue.trim())return NodeFilter.FILTER_REJECT;const p=node.parentElement;if(!p||p.closest('script,style,noscript,textarea,option,.language-switch'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(node=>{if(!node.datasetOriginalText)node.datasetOriginalText=node.nodeValue;const original=node.datasetOriginalText.trim();const translated=dict[original];if(translated){const lead=node.datasetOriginalText.match(/^\s*/)[0],tail=node.datasetOriginalText.match(/\s*$/)[0];node.nodeValue=lead+translated+tail}else node.nodeValue=node.datasetOriginalText});
    const title=document.querySelector('title');if(title){const base=title.dataset.originalTitle||title.textContent;title.dataset.originalTitle=base;const titleMap={'Drizle Travels | Kenya, Beautifully Discovered':{sw:'Drizle Travels | Kenya, kwa Uzuri',de:'Drizle Travels | Kenia, wunderschön entdeckt',fr:'Drizle Travels | Le Kenya, magnifiquement révélé'}};title.textContent=lang==='en'?base:(titleMap[base]||{})[lang]||base}
  }
  function installStyles(){
    if(document.getElementById('drizle-language-styles'))return;
    const style=document.createElement('style');
    style.id='drizle-language-styles';
    style.textContent='.language-options button{display:block;width:100%;text-align:left;background:transparent;border:0;color:#f3f5ef;padding:8px 10px;border-radius:7px;font:inherit;font-size:12px;cursor:pointer}.language-options button:hover,.language-options button.is-active{background:#24543B}.language-options button:focus-visible{outline:2px solid #D4B36A;outline-offset:2px}';
    document.head.appendChild(style);
  }
  function init(){
    installStyles();
    document.querySelectorAll('.language-switch').forEach(el=>{
      el.querySelectorAll('[data-language]').forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.language)));
    });
    setLanguage(getLanguage());
    if(window.MutationObserver){
      const observer=new MutationObserver(records=>{
        if(!activeLanguage||activeLanguage==='en')return;
        const dict=translations[activeLanguage]||{};
        records.forEach(record=>record.addedNodes.forEach(node=>{
          if(node.nodeType===Node.TEXT_NODE){
            if(!node.datasetOriginalText)node.datasetOriginalText=node.nodeValue;
            const original=node.datasetOriginalText.trim();
            if(dict[original]){const lead=node.datasetOriginalText.match(/^\\s*/)[0],tail=node.datasetOriginalText.match(/\\s*$/)[0];node.nodeValue=lead+dict[original]+tail}
          }else if(node.nodeType===Node.ELEMENT_NODE&&!node.closest('script,style,noscript,.language-switch')){
            translateSubtree(node,dict);
          }
        }));
      });
      observer.observe(document.body,{childList:true,subtree:true});
    }
  }
  let activeLanguage='en';
  function translateSubtree(root,dict){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
      if(!node.nodeValue.trim())return NodeFilter.FILTER_REJECT;
      const p=node.parentElement;
      if(!p||p.closest('script,style,noscript,textarea,option,.language-switch'))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(node=>{
      if(!node.datasetOriginalText)node.datasetOriginalText=node.nodeValue;
      const original=node.datasetOriginalText.trim(),translated=dict[original];
      if(translated){const lead=node.datasetOriginalText.match(/^\\s*/)[0],tail=node.datasetOriginalText.match(/\\s*$/)[0];node.nodeValue=lead+translated+tail}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.DrizleLanguage={setLanguage,getLanguage,translations};
})();
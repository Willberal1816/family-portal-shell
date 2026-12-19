/* Same-site native Share-sheet printing for iPadOS standalone school app.
   Chrome-rendered PDF files retain original workbook pages and Tracking IDs.
   Keep existing verified Emma PDFs intact; new dated lesson PDFs share the same iPadOS path. */
(function(){
 'use strict';
 var root='/family-portal-shell/worksheets/curriculum/';
 var stems=['emma-math-decimal-rounding-74','emma-la-community-notice-74','emma-read-character-perspective-74','emma-sci-light-surface-74','emma-project-string-telephone-74','natalie-math-triangle-equation-model-74','natalie-la-source-comparison-74','natalie-read-narrative-contrast-74','natalie-sci-sound-waves-74','natalie-project-string-telephone-engineer-74','emma-math-decimal-comparison-73','natalie-math-triangle-angles-73','emma-la-audio-guide-73','natalie-la-decision-brief-73','emma-read-significant-detail-73','natalie-read-setting-influence-73','emma-social-railroad-sources-73','natalie-social-railroad-evidence-73','emma-art-depth-size-placement-73','natalie-art-one-point-depth-73','emma-math-elapsed-schedule-72','emma-la-garden-news-brief-72','emma-read-cause-consequence-72','emma-sci-light-transmission-72','emma-geo-land-use-legend-72','natalie-math-angle-relationships-72','natalie-la-pilot-results-brief-72','natalie-read-decision-consequence-72','natalie-sci-equilibrium-particle-model-72','natalie-geo-district-density-map-72','emma-math-capacity-inventory-71','emma-la-exhibit-explanation-71','emma-reading-shared-event-71','emma-health-handwash-check-71','emma-cooking-cold-yogurt-dip-71','natalie-math-probability-trials-71','natalie-la-design-report-71','natalie-reading-recurring-detail-71','natalie-health-handwash-check-71','natalie-cooking-cold-yogurt-dip-71','emma-math-metric-route-70','emma-la-instruction-guide-70','emma-read-compare-responses-70','emma-sci-ray-controls-70','emma-social-land-claim-steps-70','natalie-math-relative-frequency-70','natalie-la-evidence-faq-70','natalie-read-secondary-character-70','natalie-sci-thermal-transfer-70','natalie-social-land-policy-effects-70','emma-math-length-plan-69','emma-la-problem-solution-69','emma-read-mood-detail-69','emma-sci-reflection-69','natalie-math-dot-plot-compare-69','natalie-la-explain-evidence-69','natalie-read-word-choice-69','natalie-sci-particle-models-69','emma-project-thaumatrope-69','natalie-project-thaumatrope-69','emma-math-area-border-68','natalie-math-center-spread-68','emma-la-compare-notices-68','natalie-la-evidence-audit-68','emma-read-narrator-dialogue-68','natalie-read-tension-structure-68','emma-social-rights-timeline-68','natalie-social-rights-evidence-68','emma-art-still-life-overlap-68','natalie-art-asymmetric-balance-68','emma-math-fraction-lengths-67','emma-la-instructions-from-records-67','emma-read-cause-effect-67','emma-sci-light-shadow-evidence-67','emma-geo-river-route-scale-67','natalie-math-signed-route-check-67','natalie-la-recommendation-memo-67','natalie-read-character-motive-67','natalie-sci-circuit-fault-test-67','natalie-geo-climate-paired-evidence-67','emma-math-rename-pieces-66','emma-la-news-report-66','emma-read-context-clues-66','emma-health-workstation-check-66','emma-cook-cold-snack-cup-66','natalie-math-signed-moves-66','natalie-la-balanced-news-brief-66','natalie-read-revise-prediction-66','natalie-health-study-space-audit-66','natalie-cook-cold-snack-storage-66','emma-math-fraction-wholes-65','emma-la-explain-sorting-65','emma-read-trait-evidence-65','emma-sci-magnet-materials-65','emma-social-printing-ideas-65','natalie-math-signed-changes-65','natalie-la-explain-seed-65','natalie-read-scene-contrast-65','natalie-sci-circuit-loops-65','natalie-social-print-public-65','emma-math-volume-factor-64','emma-la-persuasive-request-64','emma-read-turning-point-64','emma-sci-vibration-evidence-64','emma-project-seismograph-64','natalie-math-ratio-graph-64','natalie-la-audience-letter-64','natalie-read-theme-evidence-64','natalie-sci-drying-rates-64','natalie-project-seismograph-64','emma-math-storage-volume-63','emma-la-sensory-scene-63','emma-read-setting-obstacle-63','emma-social-canal-transport-63','emma-art-texture-hatching-63','natalie-math-proportional-table-63','natalie-la-compare-design-63','natalie-read-narrator-limits-63','natalie-social-canal-network-63','natalie-art-mirror-balance-63','emma-math-package-nets-43','emma-la-trail-update-43','emma-reading-nov10-book-43','emma-social-harbor-records-41','emma-art-distance-path-43','natalie-math-customary-length-50','natalie-la-west-gate-survey-50','natalie-read-word-choices-50','natalie-sci-fahrenheit-cooling-50','natalie-social-ferry-sources-50','emma-math-festival-kits-51','natalie-math-trail-measure-51','emma-la-garden-record-51','natalie-la-shuttle-survey-51','emma-reading-middle-event-51','natalie-reading-key-word-51','emma-health-comfort-breaks-51','natalie-health-focus-log-51','emma-cooking-wraps-measure-51','natalie-cooking-wraps-measure-51','emma-math-market-budget-54','emma-la-exhibit-labels-54','emma-reading-paragraph-purpose-54','emma-science-toy-car-friction-54','emma-social-community-journeys-54','natalie-math-scale-campsite-54','natalie-la-interview-feature-54','natalie-reading-summary-check-54','natalie-science-vibration-patterns-54','natalie-social-mill-documents-54','emma-math-estimate-receipt-55','natalie-math-scale-table-55','emma-la-field-notes-55','natalie-la-interview-attribution-55','emma-reading-clue-vs-guess-55','natalie-reading-summary-events-55','emma-science-weather-comparison-55','natalie-science-dissolving-test-55','emma-project-water-filter-55','natalie-project-water-filter-55','emma-math-equal-share-remainders-56','emma-la-sentence-joins-56','emma-read-description-detail-56','emma-health-daily-routine-plan-56','emma-cook-snack-station-56','natalie-math-shelf-fit-56','natalie-la-source-notice-quote-56','natalie-read-dialogue-evidence-56','natalie-health-routine-evidence-56','natalie-cook-snack-station-56','emma-math-supply-budget-61','emma-la-help-desk-card-61','emma-read-cause-chain-61','emma-health-safe-carry-61','emma-cook-cold-sandwich-61','natalie-math-supply-portions-61','natalie-la-comparative-brief-61','natalie-read-tension-structure-61','natalie-health-safe-movement-61','natalie-cook-cold-sandwich-61','emma-math-shuttle-schedule-62','natalie-math-measurement-line-plot-62','emma-la-lost-found-report-62','natalie-la-correction-notice-62','emma-read-change-understanding-62','natalie-read-recurring-detail-62','emma-sci-evaporation-records-62','natalie-sci-evaporation-mass-62','emma-geo-park-grid-map-62','natalie-geo-climate-map-62'];
 var resources={},states={};
 stems.forEach(function(stem){
   var lesson=root+'lessons/'+stem+'.html';
   resources[lesson]={pdf:root+'print-pdf/'+stem+'.pdf',name:(stem.indexOf('natalie-')===0?'Natalie-':'Emma-')+stem.replace(/^(emma|natalie)-/,'')+'.pdf'};
   states[lesson]={file:null,loading:false,error:''};
 });
 function requestedPath(url){
   try{return new URL(String(url||location.href),location.href).pathname}catch(e){return ''}
 }
 function isIPadHomeApp(){
   var ios=/iPad|iPhone|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
   var standalone=navigator.standalone===true||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);
   return !!(ios&&standalone);
 }
 function showStatus(message){
   var host=document.getElementById('app')||document.getElementById('school-page-controls')||document.querySelector('main');
   if(!host)return;
   var label=document.getElementById('school-pdf-print-status');
   if(!label){
     label=document.createElement('div');label.id='school-pdf-print-status';label.setAttribute('role','status');
     label.style.cssText='padding:10px;margin:10px 0;background:#fffbe9;color:#222;border:1px solid #d8ae4f;border-radius:8px;font:15px/1.4 Arial,sans-serif';
     host.appendChild(label);
   }
   label.textContent=message;
 }
 function prepare(path){
   var asset=resources[path],state=states[path];
   if(!asset||!state||state.file||state.loading||!isIPadHomeApp())return;
   if(!navigator.share||!navigator.canShare){state.error='Native document sharing is unavailable on this device.';return}
   state.loading=true;
   fetch(asset.pdf,{cache:'no-store'}).then(function(r){
     if(!r.ok)throw new Error('The printable PDF has not loaded (HTTP '+r.status+').');
     return r.arrayBuffer();
   }).then(function(bytes){
     var b=new Uint8Array(bytes.slice(0,4));
     if(b.length!==4||b[0]!==37||b[1]!==80||b[2]!==68||b[3]!==70)throw new Error('The printable file was not a valid PDF.');
     var file=new File([bytes],asset.name,{type:'application/pdf'});
     if(!navigator.canShare({files:[file]}))throw new Error('This iPad cannot share PDF files for printing.');
     state.file=file;state.error='';
     var label=document.getElementById('school-pdf-print-status');
     if(label)label.textContent='Worksheet ready. Tap Print Worksheet again and select Print from the iPad Share sheet.';
   }).catch(function(e){state.error=e&&e.message||'The printable file could not be prepared.';showStatus(state.error)})
   .finally(function(){state.loading=false});
 }
 window.schoolPrepareNativePrint=function(url){prepare(requestedPath(url))};
 window.schoolNativePrint=function(url){
   var path=requestedPath(url);
   if(!isIPadHomeApp()||!resources[path])return false;
   var state=states[path];
   if(state.file){
     showStatus('In the iPad Share sheet, choose Print to print the worksheet. Your School Portal remains open.');
     try{
       navigator.share({files:[state.file],title:(path.indexOf('/natalie-')>=0?'Natalie School Worksheet':'Emma School Worksheet')}).catch(function(e){
         if(e&&e.name==='AbortError')return;
         showStatus('Could not open the iPad Share sheet: '+(e&&e.message||'Unknown error'));
       });
     }catch(e){showStatus('Could not open the iPad Share sheet: '+(e&&e.message||'Unknown error'))}
   }else{
     showStatus(state.error||'Preparing the two-page worksheet. Tap Print Worksheet again when the ready message appears.');
     prepare(path);
   }
   return true;
 };
 function initialize(){
   if(!isIPadHomeApp())return;
   var here=requestedPath(location.href);
   if(resources[here]){prepare(here);return}
   if(document.getElementById('app'))stems.forEach(function(stem){prepare(root+'lessons/'+stem+'.html')});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize,{once:true});
 else initialize();
})();

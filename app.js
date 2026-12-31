'use strict';
/* Université numérique de Badis — PWA hors ligne, données locales uniquement.
   Aucune clé API, aucune IA simulée : le professeur passe par Muse (copier/coller). */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => new Date().toISOString().slice(0,10);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);

/* ---------- Données académiques ---------- */
const LEVELS = ['Débutant','Intermédiaire','Avancé','Expert'];
const F = (id,icon,name,desc,depts)=>({id,icon,name,desc,depts:depts.map(d=>({name:d[0],subjects:d[1].map(s=>({name:s[0],goal:s[1],unit:s[2]}))}))});
const FACULTIES = [
 F('coran','📖','Sciences coraniques','Mémorisation, récitation, compréhension. Rigueur : aucune référence inventée.',[
  ['Mémorisation du Coran',[['Hifz et muraja‘a','Consolider ce qui est mémorisé, bloc par bloc, sans trou.','Al-Baqarah 26-35, début إِنَّ ٱللَّهَ : consolidation'],['Suivi des sourates et versets','Savoir exactement ce qui est mémorisé, fragile, maîtrisé.','Recensement et carte de consolidation']]],
  ['Tajwid',[['Tajwid','Réciter juste : sorties des lettres, règles, arrêts.','Les arrêts et les reprises en milieu de verset']]],
  ['Tafsir',[['Tafsir','Comprendre le sens, verset par verset, avec sources.','Comprendre Al-Baqarah 26-35']]],
  ['Sciences du Coran',[['Sciences du Coran','Révélation, compilation, lectures, contexte.','Comment le Coran a été compilé']]],
  ['Sciences du hadith',[['Sciences du hadith','Chaînes, authenticité, classification, sans rien inventer.','Chaîne de transmission et texte : les deux piliers']]],
  ['Étude des hadiths',[['Étude des hadiths','Lire, comprendre et appliquer, référence vérifiée.','Lire un hadith : référence, sens, leçon']]],
 ]),
 F('arabe','🕌','Langue arabe','Arabe fusha : grammaire, morphologie, vocabulaire, oral, écrit.',[
  ['Sarf (morphologie)',[['Sarf','Conjuguer juste, toutes les personnes, sans voyelles obligatoires.','Le duo et les fins : ـانِ, ـونَ, ـنَ']]],
  ['Nahw (grammaire)',[['Nahw','Analyser la phrase : qui fait quoi, quelle fonction.','La phrase nominale et la phrase verbale']]],
  ['Vocabulaire et racines',[['Vocabulaire et racines','Racines, familles de mots, vocabulaire coranique.','La racine ع-ل-م et sa famille']]],
  ['Lecture et compréhension',[['Lecture et compréhension','Lire un texte et dire ce qu’il veut dire.','Lire et résumer un passage court']]],
  ['Compréhension orale',[['Compréhension orale','Comprendre à l’oreille, phrases puis passages.','Écouter, repérer les mots-clés']]],
  ['Expression orale',[['Expression orale','Parler fusha, phrases simples puis discours.','Se présenter et raconter sa journée']]],
  ['Expression écrite',[['Expression écrite','Écrire juste, phrases puis paragraphes.','Écrire cinq phrases sur ta journée']]],
  ['Balagha (rhétorique)',[['Balagha','Beauté du texte : images, comparaisons, style coranique.','La comparaison dans le Coran']]],
 ]),
 F('langues','🌍','Langues vivantes','Sept langues, chacune son cursus, à ton rythme.',[
  ['Anglais',[['Anglais','Grammaire, vocabulaire, oral, écrit, dialogues.','Se présenter et poser des questions']]],
  ['Espagnol',[['Espagnol','Grammaire, vocabulaire, oral, écrit, dialogues.','Se présenter et poser des questions']]],
  ['Allemand',[['Allemand','Grammaire, vocabulaire, oral, écrit, dialogues.','Se présenter et poser des questions']]],
  ['Italien',[['Italien','Grammaire, vocabulaire, oral, écrit, dialogues.','Se présenter et poser des questions']]],
  ['Russe',[['Russe','Alphabet, grammaire, vocabulaire, oral, écrit.','L’alphabet cyrillique, premiers mots']]],
  ['Japonais',[['Japonais','Hiragana, katakana, vocabulaire, dialogues.','Hiragana : les cinq voyelles']]],
  ['Mandarin',[['Mandarin','Pinyin, tons, caractères, dialogues.','Les quatre tons et les salutations']]],
 ]),
 F('sante','🩺','Sciences de la santé','Médecine universitaire. Nutrition et entraînement pratiques : modules autonomes en bas.',[
  ['Médecine',[['Médecine','Corps humain, systèmes, raisonnement, cas. Enseignement, pas conseil médical.','Le corps humain : les grands systèmes'],['Anatomie','Organes, muscles, os, fonctions.','Squelette et muscles : la structure'],['Physiologie','Comment le corps fonctionne, système par système.','Le cœur et la circulation']]],
  ['Nutrition et performance',[['Nutrition et performance','Calories, protéines, prise de masse, récupération.','Énergie et protéines : les bases']]],
  ['Renforcement physique',[['Renforcement physique','Théorie : muscles, progression, repos, blessures.','Progresser sans se blesser']]],
 ]),
 F('arts','🏛️','Arts, techniques et entreprise','Architecture, acteur, nucléaire, IA, no-code, commerce.',[
  ['Architecture',[['Architecture','Théorie, technique, dessin, projets.','Lire un plan, penser un espace']]],
  ['Arts dramatiques et jeu d’acteur',[['Jeu d’acteur','Interprétation, émotion, corps, diction, improvisation, scènes, personnages.','Diction et présence : premiers exercices']]],
  ['Sciences nucléaires',[['Sciences nucléaires','Atome, radioactivité, énergie, sécurité, progression structurée.','L’atome et la radioactivité']]],
  ['Intelligence artificielle',[['Intelligence artificielle','Comprendre l’IA sans code d’abord, travaux pratiques, projets.','Ce qu’est un modèle d’IA, en mots simples']]],
  ['No-Code',[['No-Code','Créer sites et applications sans code, projets réels.','Premier projet no-code : une page utile']]],
  ['E-commerce',[['E-commerce','Vendre en ligne : offre, page, paiement, livraison, cas réels.','Une offre claire qui se vend']]],
  ['Entrepreneuriat',[['Entrepreneuriat','Idée, marché, chiffres, études de cas, projets.','Tester une idée sans perdre d’argent']]],
 ]),
];
const EXERCISES = {
 'Pecs':[['Pompes classiques','4 séries','8-15 répétitions','90 s','Pecs, triceps, épaules','Mains sous les épaules, corps droit, descendre poitrine près du sol, pousser. Épaule droite : amplitude sans douleur.'],
        ['Pompes inclinées (mains sur chaise)','3 séries','10-20 répétitions','60 s','Pecs haut, épaules','Plus facile, bon pour reprendre. Corps droit, contrôle la descente.']],
 'Bras':[['Dips entre deux chaises stables','3 séries','6-12 répétitions','90 s','Triceps','Descendre coudes à 90°, pousser. Arrêter si épaule tire.'],
         ['Pompes diamant','3 séries','6-12 répétitions','90 s','Triceps, pecs intérieur','Mains rapprochées sous la poitrine.']],
 'Dos':[['Tirage serviette au sol','4 séries','10-15 répétitions','90 s','Dos, biceps','Allongé ventre au sol, tirer les coudes en arrière en serrant les omoplates.'],
        ['Superman alterné','3 séries','8 par côté','60 s','Dos bas, fessiers','Lever bras et jambe opposés, lentement. Sciatique : petit mouvement, sans douleur.']],
 'Jambes':[['Squats au poids du corps','4 séries','12-20 répétitions','90 s','Cuisses, fessiers','Pieds largeur épaules, descendre comme s’asseoir, genoux dans l’axe. Genou droit : amplitude sans douleur.'],
           ['Fentes arrière alternées','3 séries','8 par jambe','90 s','Cuisses, fessiers, équilibre','Reculer un pied, descendre droit, revenir.']],
 'Abdos':[['Gainage','3 séries','30-60 s','60 s','Abdos, dos','Avant-bras au sol, corps droit, respirer.'],
          ['Dead bug','3 séries','8 par côté','60 s','Abdos profonds','Dos plaqué au sol, bras et jambe opposés descendent lentement.']],
 'Épaules':[['Pompes pike','3 séries','6-12 répétitions','90 s','Épaules','Hanches hautes, tête vers le sol entre les mains. Épaule droite : sans douleur.'],
            ['Élévations latérales sans charge, lentes','3 séries','15 répétitions','45 s','Épaules','Lever les bras sur les côtés jusqu’à hauteur d’épaules, lentement.']],
 'Fessiers':[['Pont fessier','4 séries','15-20 répétitions','60 s','Fessiers, ischios','Allongé, pousser les hanches haut, serrer 2 secondes.'],
             ['Pont une jambe','3 séries','8 par jambe','60 s','Fessiers','Même chose, une jambe tendue.']],
};
const SESSIONS = {A:['Pecs','Bras','Abdos'],B:['Dos','Épaules','Fessiers'],C:['Jambes','Pecs','Abdos']};

/* ---------- État local ---------- */
const KEY='universiteBadisV1';
let S;
try{ S=JSON.parse(localStorage.getItem(KEY))||null; }catch(e){ S=null; }
if(!S) S={quiz:[],done:{},levels:{},meals:[],weights:[],training:[],library:[],prof:[],checks:{},last:null};
const save=()=>{ localStorage.setItem(KEY,JSON.stringify(S)); };
const toast=m=>{ const t=$('#toast'); t.textContent=m; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2600); };

/* ---------- Navigation multi-écrans ---------- */
let stack=[{screen:'home'}];
const TABS=[['home','🏠','Accueil'],['uni','🎓','Université'],['lib','📚','Bibliothèque'],['nutri','🍽️','Nutrition'],['train','💪','Entraînement']];
function go(screen,params={}){ stack.push({screen,...params}); render(); window.scrollTo(0,0); }
function back(){ if(stack.length>1) stack.pop(); render(); window.scrollTo(0,0); }
function tab(screen){ stack=[{screen}]; render(); window.scrollTo(0,0); }
$('#backBtn').onclick=back;
function net(){ $('#net').textContent=navigator.onLine?'●':'○'; $('#net').title=navigator.onLine?'En ligne':'Hors ligne : tout fonctionne, données locales'; }
addEventListener('online',net); addEventListener('offline',net);

const row=(icon,title,sub,onclick)=>`<button class="row" onclick="${onclick}"><span class="ic">${icon}</span><span class="tx"><b>${esc(title)}</b><span>${esc(sub)}</span></span><span class="chev">›</span></button>`;
const stepRow=(n,title,sub,onclick)=>`<button class="row" onclick="${onclick}"><span class="stepnum">${n}</span><span class="tx"><b>${esc(title)}</b><span>${esc(sub)}</span></span><span class="chev">›</span></button>`;
const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10:null;
const subjectId=(f,d,s)=>`${f}|${d}|${s}`;
function findSubject(id){ const [fid,dn,sn]=id.split('|'); const f=FACULTIES.find(x=>x.id===fid); const d=f.depts.find(x=>x.name===dn); const s=d.subjects.find(x=>x.name===sn); return {f,d,s}; }

/* ---------- Leçons ---------- */
/* ---------- Cours isolés Version 6, fondations d’abord : gabarit adapté à chaque famille ---------- */
const FAMILY={
 coran:{nom:'Gabarit Coran',desc:'Page de mushaf, décomposition mot à mot, tajwid, écoute Shuraim / Sudais / Al-Husary puis récitation sans audio.'},
 arabe:{nom:'Gabarit Arabe',desc:'Lettres et formes, racines en arbre, schémas de conjugaison et d’analyse. Écriture sans voyelles obligatoires.'},
 langues:{nom:'Gabarit Langues',desc:'Alphabet et sons, phrases décomposées, dialogue à jouer à voix haute, écoute avec la voix de l’appareil si disponible.'},
 sante:{nom:'Gabarit Santé',desc:'Croquis du corps annotés, systèmes reliés, cas d’enseignement. Enseignement théorique, pas conseil médical personnalisé.'},
 arts:{nom:'Gabarit Arts et techniques',desc:'Croquis adaptés à la matière : plan, scène, atome, flux, écran ou entonnoir, symboles décomposés.'}};
const TTSLANG={'Anglais':'en-GB','Espagnol':'es-ES','Allemand':'de-DE','Italien':'it-IT','Russe':'ru-RU','Japonais':'ja-JP','Mandarin':'zh-CN','Sarf':'ar','Nahw':'ar','Vocabulaire et racines':'ar','Lecture et compréhension':'ar','Compréhension orale':'ar','Expression orale':'ar','Expression écrite':'ar','Balagha':'ar'};
function courseFor(s){ return (typeof COURSES!=='undefined'&&COURSES[s.name])||null; }
function lessonBlocks(f,d,s,level){ const c=courseFor(s); return c?c.sections.map(x=>[x[0],x.slice(1).join(' ')]):[]; }
const svgTxt=(x,y,t,size,anchor,fill,weight,cls)=>`<text x="${x}" y="${y}" font-size="${size||13}" text-anchor="${anchor||'middle'}" fill="${fill||'#14213a'}" font-weight="${weight||600}"${cls?` class="${cls}"`:''}>${esc(t)}</text>`;
function schemaSVG(schema){
 const [type,titre,labels,legende]=schema; const L=labels||[];
 const box=(x,y,w,h,fill,stroke,cls)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill||'#fffaf0'}" stroke="${stroke||'#8a6d12'}" stroke-width="2"${cls?` class="${cls}"`:''}/>`;
 const arrow=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0b2447" stroke-width="2.5" marker-end="url(#ah)" class="flowline"/>`;
 let inner='';
 if(type==='chaine'||type==='mushaf'||type==='flux'){
   const n=L.length,w=300/Math.max(n,1);
   if(type==='mushaf')inner+=`<rect x="8" y="8" width="304" height="150" rx="14" fill="#fdf6e0" stroke="#8a6d12" stroke-width="3"/><rect x="18" y="18" width="284" height="130" rx="10" fill="none" stroke="#c9a227" stroke-width="1.5"/>`;
   L.forEach((t,i)=>{const x=14+i*w;inner+=box(x,52,w-16,58,i===0?'#0b2447':'#fffaf0','#8a6d12','pop'+(i%4))+svgTxt(x+(w-16)/2,78,t.split(' ')[0],13,'middle',i===0?'#f6efdd':'#14213a',800)+svgTxt(x+(w-16)/2,96,t.split(' ').slice(1).join(' '),10.5,'middle',i===0?'#e6c766':'#4b5872',600);
     if(i<n-1)inner+=arrow(x+w-14,81,x+w-2,81);});
   inner+=svgTxt(160,140,type==='mushaf'?'۝  ۝  ۝':'sens de lecture →',15,'middle','#8a6d12',700);
 } else if(type==='arbre'){
   inner+=box(95,10,130,40,'#0b2447','#8a6d12')+svgTxt(160,35,L[0],15,'middle','#f6efdd',800);
   const kids=L.slice(1),w=300/Math.max(kids.length,1);
   kids.forEach((t,i)=>{const x=10+i*w;inner+=`<path d="M160 50 C160 78 ${x+w/2} 66 ${x+w/2} 92" fill="none" stroke="#0b2447" stroke-width="2.5" class="flowline"/>`+box(x,94,w-10,52,'#fffaf0','#8a6d12','pop'+(i%4))+svgTxt(x+(w-10)/2,116,t.split(' ')[0],14,'middle','#14213a',800)+svgTxt(x+(w-10)/2,133,t.split(' ').slice(1).join(' '),10.5,'middle','#4b5872',600);});
 } else if(type==='pyramide'){
   const cols=['#0b2447','#274b7d','#c9a227'];
   L.forEach((t,i)=>{const w=110+i*80,x=160-w/2,y=18+i*44;inner+=`<polygon points="${x},${y+38} ${x+w},${y+38} ${x+w-26},${y} ${x+26},${y}" fill="${cols[i%3]}" stroke="#8a6d12" stroke-width="2" class="pop${i%4}"/>`+svgTxt(160,y+26,t,14,'middle',i===2?'#231a02':'#f6efdd',800);});
 } else if(type==='grille'){
   L.forEach((t,i)=>{const x=14+(i%4)*74,y=18+Math.floor(i/4)*66;inner+=box(x,y,66,54,i<4?'#e9e2cf':'#fffaf0','#8a6d12','pop'+(i%4))+svgTxt(x+33,y+24,t.split(' ')[0],16,'middle','#0b2447',800)+svgTxt(x+33,y+42,t.split(' ').slice(1).join(' '),10.5,'middle','#4b5872',600);});
 } else if(type==='dialogue'){
   L.forEach((t,i)=>{const left=i%2===0,x=left?14:96,y=12+i*40;inner+=`<rect x="${x}" y="${y}" width="210" height="34" rx="16" fill="${left?'#fffaf0':'#0b2447'}" stroke="#8a6d12" stroke-width="2" class="pop${i%4}"/>`+svgTxt(x+105,y+22,t,12.5,'middle',left?'#14213a':'#f6efdd',700);});
 } else if(type==='cyrillique'||type==='hiragana'){
   L.forEach((t,i)=>{const x=16+(i%3)*100,y=14+Math.floor(i/3)*82;
     inner+=box(x,y,88,72,'#fffaf0','#8a6d12')+`<text x="${x+44}" y="${y+54}" font-size="46" text-anchor="middle" fill="none" stroke="#0b2447" stroke-width="1.6" class="traceletter" style="animation-delay:${i*0.7}s">${esc(t)}</text>`+svgTxt(x+44,y+68,'trait par trait',9.5,'middle','#8a6d12',700);});
 } else if(type==='tons'){
   const paths=['M20 40 H140','M20 95 Q80 95 140 45','M20 55 Q80 120 140 50','M180 40 Q240 45 300 105'];
   const cols=['#0b2447','#8a6d12','#274b7d','#5c4705'];
   paths.forEach((p,i)=>{inner+=`<path d="${p}" fill="none" stroke="${cols[i]}" stroke-width="4" stroke-linecap="round" class="drawpath" style="animation-delay:${i*0.6}s"/>`;});
   L.forEach((t,i)=>{const pos=[[80,28],[80,120],[80,150],[240,130]][i]||[160,150];inner+=svgTxt(pos[0],pos[1],t,13,'middle','#14213a',800);});
 } else if(type==='profil'){
   inner+=`<path d="M120 150 L120 60 Q120 14 172 14 Q228 14 232 66 L238 92 L226 96 L230 112 L218 118 L222 150 Z" fill="#f3e5c3" stroke="#0b2447" stroke-width="3"/>
   <circle cx="196" cy="62" r="5" fill="#0b2447"/><path d="M150 150 L150 96 Q150 70 178 62" fill="none" stroke="#8a6d12" stroke-width="3" class="flowline"/>`;
   const pts=[[252,96],[252,78],[210,34],[96,120]];
   L.forEach((t,i)=>{const p=pts[i]||[160,160];inner+=`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#c9a227" stroke="#0b2447" stroke-width="2" class="pulse"/>`+svgTxt(p[0],p[1]-12,t,11.5,'middle','#14213a',800);});
 } else if(type==='corps'){
   inner+=`<circle cx="160" cy="26" r="17" fill="#f3e5c3" stroke="#0b2447" stroke-width="3"/>
   <path d="M160 43 L160 96 M104 62 L216 62 M160 96 L126 152 M160 96 L194 152" stroke="#0b2447" stroke-width="13" stroke-linecap="round" fill="none"/>
   <path d="M160 43 L160 96 M104 62 L216 62 M160 96 L126 152 M160 96 L194 152" stroke="#f3e5c3" stroke-width="7" stroke-linecap="round" fill="none"/>`;
   const pts=[[160,26],[138,66],[182,66],[146,86],[176,92],[146,104],[160,124]];
   L.forEach((t,i)=>{const p=pts[i%pts.length],side=i%2?268:52;inner+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#c9a227" stroke="#0b2447" stroke-width="2" class="pulse" style="animation-delay:${i*0.35}s"/><line x1="${p[0]}" y1="${p[1]}" x2="${side}" y2="${p[1]}" stroke="#8a6d12" stroke-width="1.5"/>`+svgTxt(side,p[1]+4,t,11.5,'middle','#14213a',800);});
 } else if(type==='coeur'){
   inner+=`<path d="M160 138 C90 96 92 34 132 30 C150 28 160 40 160 52 C160 40 170 28 188 30 C228 34 230 96 160 138Z" fill="#e8dcc0" stroke="#0b2447" stroke-width="3" class="heartbeat"/>
   <path d="M160 52 C140 70 138 96 152 118 M160 52 C182 68 184 94 170 116" fill="none" stroke="#8a6d12" stroke-width="3" class="flowline"/>
   <path d="M132 30 C120 12 104 10 92 18 M188 30 C200 12 216 10 228 18" fill="none" stroke="#274b7d" stroke-width="5" stroke-linecap="round" class="flowline"/>`;
   const pts=[[70,20],[118,66],[118,104],[204,66],[204,104],[160,154]];
   L.forEach((t,i)=>{const p=pts[i%pts.length];inner+=svgTxt(p[0],p[1],t,11,'middle','#14213a',800);});
 } else if(type==='assiette'){
   inner+=`<circle cx="160" cy="82" r="72" fill="#fffaf0" stroke="#8a6d12" stroke-width="3"/><circle cx="160" cy="82" r="56" fill="none" stroke="#d8c9a3" stroke-width="2"/>
   <path d="M160 82 L160 26 A56 56 0 0 1 208 110 Z" fill="#274b7d" opacity="0.85" class="pop0"/>
   <path d="M160 82 L208 110 A56 56 0 0 1 112 110 Z" fill="#c9a227" opacity="0.9" class="pop1"/>
   <path d="M160 82 L112 110 A56 56 0 0 1 160 26 Z" fill="#e9e2cf" class="pop2"/>`;
   const pts=[[196,58],[160,124],[122,58],[262,82]];
   L.forEach((t,i)=>{const p=pts[i%pts.length];inner+=svgTxt(p[0],p[1],t,11.5,'middle',i===0?'#f6efdd':'#14213a',800);});
 } else if(type==='mouvement'){
   [0,1,2].forEach(i=>{const x=20+i*104,bend=i===1?16:0;
     inner+=`<circle cx="${x+34}" cy="${44+bend}" r="11" fill="#f3e5c3" stroke="#0b2447" stroke-width="2.5"/>
     <path d="M${x+40} ${54+bend} L${x+78} ${66+bend} M${x+44} ${56+bend} L${x+40} ${104} M${x+78} ${66+bend} L${x+86} ${104}" stroke="#0b2447" stroke-width="6" stroke-linecap="round" fill="none" class="pop${i}"/>
     <line x1="${x+8}" y1="108" x2="${x+96}" y2="108" stroke="#8a6d12" stroke-width="3"/>`+svgTxt(x+50,132,L[i]||'',11,'middle','#14213a',800);});
 } else if(type==='plan'){
   inner+=`<rect x="30" y="16" width="260" height="128" fill="#fffaf0" stroke="#0b2447" stroke-width="5" class="drawrect"/>
   <line x1="180" y1="16" x2="180" y2="96" stroke="#0b2447" stroke-width="4" class="drawline"/>
   <path d="M180 96 A34 34 0 0 1 214 130" fill="none" stroke="#8a6d12" stroke-width="2.5" class="drawpath"/>
   <line x1="70" y1="16" x2="140" y2="16" stroke="#c9a227" stroke-width="7"/>
   <rect x="48" y="104" width="66" height="28" fill="#e9e2cf" stroke="#8a6d12" stroke-width="2" class="pop3"/>
   <rect x="216" y="34" width="52" height="34" fill="#e9e2cf" stroke="#8a6d12" stroke-width="2" class="pop3"/>
   <text x="292" y="30" font-size="13" fill="#0b2447" font-weight="800">N ↑</text>`;
   const pts=[[105,64],[180,60],[206,118],[105,12],[82,122]];
   L.forEach((t,i)=>{const p=pts[i%pts.length];inner+=svgTxt(p[0],p[1],t,11,'middle','#14213a',800);});
 } else if(type==='scene'){
   inner+=`<rect x="16" y="128" width="288" height="10" fill="#8a6d12"/><path d="M16 10 L70 128 M304 10 L250 128" stroke="#c9a227" stroke-width="3" opacity="0.7"/>
   <circle cx="160" cy="42" r="15" fill="#f3e5c3" stroke="#0b2447" stroke-width="3"/>
   <path d="M160 57 L160 96 M122 70 L198 70 M160 96 L136 128 M160 96 L184 128" stroke="#0b2447" stroke-width="8" stroke-linecap="round" fill="none"/>
   <path d="M186 34 Q206 42 186 52 M198 28 Q228 42 198 58" fill="none" stroke="#274b7d" stroke-width="3" class="flowline"/>`;
   const pts=[[160,152],[96,96],[238,42],[238,74]];
   L.forEach((t,i)=>{const p=pts[i%pts.length];inner+=svgTxt(p[0],p[1],t,11.5,'middle','#14213a',800);});
 } else if(type==='atome'){
   inner+=`<g class="orbit"><ellipse cx="160" cy="82" rx="118" ry="42" fill="none" stroke="#274b7d" stroke-width="2.5"/><circle cx="278" cy="82" r="7" fill="#c9a227" stroke="#0b2447" stroke-width="2"/></g>
   <g class="orbit2"><ellipse cx="160" cy="82" rx="118" ry="42" fill="none" stroke="#8a6d12" stroke-width="2.5" transform="rotate(60 160 82)"/><circle cx="219" cy="118" r="7" fill="#274b7d" stroke="#0b2447" stroke-width="2"/></g>
   <g class="orbit3"><ellipse cx="160" cy="82" rx="118" ry="42" fill="none" stroke="#4b5872" stroke-width="2.5" transform="rotate(120 160 82)"/><circle cx="101" cy="118" r="7" fill="#0b2447"/></g>
   <circle cx="146" cy="72" r="17" fill="#0b2447"/><circle cx="174" cy="72" r="17" fill="#c9a227"/><circle cx="146" cy="94" r="17" fill="#c9a227"/><circle cx="174" cy="94" r="17" fill="#0b2447"/>`;
   const pts=[[160,156],[146,76],[174,98],[278,66]];
   L.forEach((t,i)=>{const p=pts[i%pts.length];inner+=svgTxt(p[0],p[1],t,11.5,'middle',i===1?'#f6efdd':'#14213a',800);});
 } else if(type==='ecran'){
   inner+=`<rect x="96" y="8" width="128" height="150" rx="18" fill="#fffaf0" stroke="#0b2447" stroke-width="3"/>
   <rect x="108" y="24" width="104" height="30" rx="8" fill="#0b2447" class="pop0"/>
   <rect x="108" y="62" width="104" height="24" rx="8" fill="#e9e2cf" stroke="#8a6d12" class="pop1"/>
   <rect x="108" y="94" width="104" height="26" rx="13" fill="#c9a227" class="pop2"/>
   <rect x="108" y="128" width="104" height="20" rx="6" fill="#fff" stroke="#9aa7bd" class="pop3"/>`;
   const pts=[[160,43],[160,78],[160,111],[160,142]];
   L.forEach((t,i)=>{const p=pts[i%pts.length];inner+=svgTxt(p[0],p[1],t,10.5,'middle',i===0?'#f6efdd':'#14213a',800);});
 } else if(type==='entonnoir'){
   const cols=['#0b2447','#274b7d','#8a6d12','#c9a227'];
   L.forEach((t,i)=>{const w=280-i*56,x=160-w/2,y=14+i*38;inner+=`<polygon points="${x},${y} ${x+w},${y} ${x+w-24},${y+32} ${x+24},${y+32}" fill="${cols[i%4]}" stroke="#8a6d12" stroke-width="2" class="pop${i%4}"/>`+svgTxt(160,y+21,t,13,'middle',i===3?'#231a02':'#f6efdd',800);});
 } else if(type==='vague'){
   inner+=`<path d="M10 82 Q40 30 70 82 T130 82 T190 82 T250 82 T310 82" fill="none" stroke="#274b7d" stroke-width="4" class="drawpath"/>`;
   L.forEach((t,i)=>{const x=44+i*76;inner+=`<circle cx="${x}" cy="56" r="6" fill="#c9a227" stroke="#0b2447" stroke-width="2" class="pulse" style="animation-delay:${i*0.4}s"/>`+svgTxt(x,36,t,15,'middle','#14213a',800);});
 } else {
   L.forEach((t,i)=>{inner+=box(30,14+i*38,260,30,'#fffaf0','#8a6d12','pop'+(i%4))+svgTxt(160,34+i*38,t,13,'middle','#14213a',700);});
 }
 return `<figure class="schema"><figcaption><b>${esc(titre)}</b>
 <span class="animbtns"><button type="button" class="pausebtn" onclick="replayAnim(this)" aria-label="Rejouer l’animation">↻ Rejouer</button><button type="button" class="pausebtn" onclick="toggleAnim(this)" aria-label="Mettre l’animation en pause">⏸ Pause</button></span></figcaption>
 <svg viewBox="0 0 320 168" role="img" aria-label="${esc(titre)}" xmlns="http://www.w3.org/2000/svg">
 <defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0 0 L8 3 L0 6 Z" fill="#0b2447"/></marker></defs>
 <rect x="0" y="0" width="320" height="168" rx="12" fill="#fdf6e0"/>${inner}</svg>
 <p class="schema-leg">${esc(legende||'')}</p></figure>`;
}
window.toggleAnim=btn=>{const f=btn.closest('.schema');f.classList.add('anim-live');const off=f.classList.toggle('anim-paused');btn.textContent=off?'▶ Reprendre':'⏸ Pause';};
window.replayAnim=btn=>{const f=btn.closest('.schema');f.classList.remove('anim-paused','anim-live');void f.offsetWidth;requestAnimationFrame(()=>f.classList.add('anim-live'));};
function initAnims(root){const figs=(root||document).querySelectorAll('.schema:not([data-anim-init])');figs.forEach(f=>{f.dataset.animInit='1';
 if(!('IntersectionObserver' in window)){f.classList.add('anim-live');return;}
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){f.classList.add('anim-live');io.disconnect();}});},{threshold:0.25});io.observe(f);});}
if('MutationObserver' in window){new MutationObserver(()=>initAnims(document)).observe(document.documentElement,{childList:true,subtree:true});}
addEventListener('DOMContentLoaded',()=>initAnims(document));
window.speakLesson=(txt,lang)=>{try{const u=new SpeechSynthesisUtterance(txt);u.lang=lang;u.rate=0.85;speechSynthesis.cancel();speechSynthesis.speak(u);toast('Lecture avec la voix de l’appareil.');}catch(e){toast('Voix non disponible sur cet appareil : lis à voix haute.');}};
const isAr=t=>/[\u0600-\u06FF]/.test(t);
function tableHTML(t){
 const [titre,cols,rows]=t;
 return `<h4 class="course-h4">${esc(titre)}</h4><div class="tablewrap"><table class="coursetable"><thead><tr>${cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead>
 <tbody>${rows.map(r=>`<tr>${r.map(cell=>`<td class="${isAr(cell)&&cell.length<40?'ar-cell':''}">${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function renderCourse(f,d,s,level){
 const c=courseFor(s),fam=FAMILY[f.id]||FAMILY.arts;
 if(!c)return `<div class="course"><p>Leçon en préparation pour ${esc(s.name)}. Demande-la au professeur.</p></div>`;
 const fond=(typeof FOUNDATIONS!=='undefined'&&FOUNDATIONS[s.name])||null; const zeroFirst=fond&&f.id!=='coran'&&f.id!=='arabe';
 const plan=[...(fond?[fond.titre]:[]),...c.sections.map(x=>x[0]),'Définitions à connaître',c.table[0],c.schema[1],c.decomp[0],'Symboles et signes à reproduire','Exemple guidé pas à pas','Erreurs fréquentes','Résumé et fiche à recopier'];
 const tts=TTSLANG[s.name];
 const speakTxt=c.decomp[2].map(r=>r[0]).join('. ');
 return `<article class="course" aria-label="Leçon ${esc(s.name)}">
 <div class="course-head"><span class="tag">${esc(fam.nom)}</span><span class="tag">Niveau : ${esc(level)}</span>
 <h3 class="course-title">${esc(c.titre)}</h3><p class="course-fam">${esc(fam.desc)}</p></div>
 <section class="course-sec"><h4 class="course-h4">Objectifs du cours</h4>
 <ul class="course-list">${c.obj.map(o=>`<li>${esc(o)}</li>`).join('')}</ul></section>
 <section class="course-sec"><h4 class="course-h4">Plan du cours</h4>
 <ol class="course-plan">${plan.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>
 <p class="course-note">Ceci est ton cours, isolé et complet. Lis-le en entier, dans l’ordre, en défilant. Les fondations d’abord : aucune notion n’est utilisée avant d’être enseignée. Les exercices viennent après, sur l’écran suivant.</p></section>
 ${fond?`<section class="course-sec fondations"><h4 class="course-h4">${esc(fond.titre)}</h4><p>${esc(fond.intro)}</p>${tableHTML(fond.table)}<h4 class="course-h4">Entraînement de base, dans l’ordre</h4><ol class="course-steps">${fond.steps.map(e=>`<li>${esc(e)}</li>`).join('')}</ol>${zeroFirst?`<h4 class="course-h4">Croquis animé des fondations, à reproduire</h4>${schemaSVG(c.schema)}<p class="course-note">L’animation démarre quand le croquis arrive à l’écran. Boutons Rejouer et Pause au-dessus du croquis. Si l’animation ne part pas, le croquis reste lisible en fixe : suis les lettres et les flèches dans l’ordre.</p>`:''}<p class="course-resume">✅ Contrôle avant de continuer : ${esc(fond.check)}</p></section>`:''}
 ${zeroFirst?`<section class="course-sec"><h4 class="course-h4">Après les fondations seulement</h4><p class="course-note">Tu pars de zéro dans cette matière, comme un enfant qui apprend : cette première leçon s’arrête aux fondations ci-dessus. Fais le contrôle, entraîne-toi, puis ouvre la suite. Aucun mot, aucune phrase, aucun cas avant les bases.</p><details class="nextlesson"><summary>Leçon suivante, à ouvrir après le contrôle des fondations</summary>`:''}
 ${c.sections.map(sec=>`<section class="course-sec"><h4 class="course-h4">${esc(sec[0])}</h4>
   ${sec.slice(1).map(p=>p.startsWith('• ')?`<p class="course-bullet">${esc(p.slice(2))}</p>`:`<p class="${isAr(p)&&p.length<90?'ar':''}">${esc(p)}</p>`).join('')}</section>`).join('')}
 <section class="course-sec"><h4 class="course-h4">Définitions à connaître</h4>
 <div class="tablewrap"><table class="coursetable"><thead><tr><th>Terme</th><th>Définition</th></tr></thead>
 <tbody>${c.defs.map(x=>`<tr><td class="${isAr(x[0])?'ar-cell':''}"><b>${esc(x[0])}</b></td><td>${esc(x[1])}</td></tr>`).join('')}</tbody></table></div></section>
 <section class="course-sec">${tableHTML(c.table)}</section>
 <section class="course-sec"><h4 class="course-h4">Croquis du cours, à reproduire à la main</h4>${schemaSVG(c.schema)}</section>
 <section class="course-sec">${tableHTML(c.decomp)}
 ${tts?`<button class="btn secondary" onclick="speakLesson('${esc(speakTxt).replace(/'/g,"\\'")}','${tts}')">🔊 Écouter la décomposition, voix de l’appareil</button>
 <p class="course-note">Voix de synthèse de ton iPhone, si disponible : elle aide l’oreille, elle ne remplace pas un professeur. Pour le Coran, écoute Shuraim, Sudais ou Al-Husary.</p>`:''}</section>
 <section class="course-sec"><h4 class="course-h4">Symboles et signes, à recopier</h4>
 <div class="symbolgrid">${c.symboles.map(x=>`<div class="symbolcard"><span class="symbolbig ${isAr(x[0])?'ar-cell':''}">${esc(x[0])}</span><b>${esc(x[1])}</b><span>${esc(x[2])}</span></div>`).join('')}</div></section>
 <section class="course-sec"><h4 class="course-h4">Exemple guidé, pas à pas</h4>
 <ol class="course-steps">${c.exemple.map(e=>`<li>${esc(e)}</li>`).join('')}</ol></section>
 <section class="course-sec"><h4 class="course-h4">Erreurs fréquentes</h4>
 <ul class="course-list erreurs">${c.erreurs.map(e=>`<li>${esc(e)}</li>`).join('')}</ul></section>
 <section class="course-sec"><h4 class="course-h4">Résumé, à retenir</h4><p class="course-resume">${esc(c.resume)}</p></section>
 ${zeroFirst?'</details></section>':''}
 <section class="course-sec fiche"><h4 class="course-h4">✍️ Fiche à recopier dans ton cahier</h4>
 ${c.fiche.map(l=>`<p class="fiche-line">${esc(l)}</p>`).join('')}
 <p class="course-note">Recopie la fiche à la main, croquis compris. La main qui écrit ancre la mémoire.</p></section>
 </article>`;
}

function quizFor(s){
  if(s.name==='Sarf') return [
    {q:'Présent, ils deux, verbe عَلِمَ : ?',c:['يَعْلَمَانِ','يَعْلَمُونَ','يَعْلَمْنَ'],a:0,why:'Duo présent : toujours ـانِ.'},
    {q:'« Elles plusieurs savent » : ?',c:['تَعْلَمْنَ','يَعْلَمْنَ','يَعْلَمَانِ'],a:1,why:'هنّ + ـنَ : يَعْلَمْنَ.'},
    {q:'Futur, ils deux : ?',c:['سَيَعْلَمُونَ','سَيَعْلَمَانِ','عَلِمَا'],a:1,why:'Futur = س + présent, duo en ـانِ.'}];
  if(s.name==='Hifz et muraja‘a') return [
    {q:'Avant du nouveau, on fait d’abord : ?',c:['La muraja‘a du jour','Un nouveau bloc','Rien'],a:0,why:'Pas de nouveau si la muraja‘a du jour n’est pas faite.'},
    {q:'Un bloc est consolidé quand : ?',c:['Récité une fois vite','Récité juste deux fois, deux jours différents','Lu dix fois'],a:1,why:'Maîtrise réelle, vérifiée dans le temps.'},
    {q:'Al-Baqarah 26 commence par : ?',c:['إِنَّ ٱللَّهَ','ٱلْحَمْدُ لِلَّهِ','قُلْ هُوَ ٱللَّهُ'],a:0,why:'Premier mot du bloc en cours.'}];
  return [
    {q:`Dans « ${s.name} », avant de passer au niveau suivant, il faut : ?`,c:['Avoir fini vite','Maîtriser réellement, évaluation à l’appui','Attendre un an'],a:1,why:'Passage sur maîtrise réelle, pas automatique.'},
    {q:`L’unité en cours est : ?`,c:[s.unit,'Autre chose','Rien'],a:0,why:'C’est l’unité affichée dans ton parcours.'},
    {q:'La bonne méthode ici : ?',c:['Tout d’un coup','Petits blocs, exemple, pratique, évaluation','Lire sans essayer'],a:1,why:'Comprendre, pratiquer, évaluer.'}];
}

/* ---------- Écrans ---------- */
const app=$('#app');
function render(){
  const cur=stack[stack.length-1];
  $('#backBtn').style.visibility=stack.length>1?'visible':'hidden';
  $('#bottomnav').innerHTML=TABS.map(t=>`<button class="${stack[0].screen===t[0]?'active':''}" onclick="tab('${t[0]}')"><span class="nic">${t[1]}</span>${t[2]}</button>`).join('');
  net();
  ({home:scrHome,uni:scrUni,faculty:scrFaculty,dept:scrDept,subject:scrSubject,unit:scrUnit,quiz:scrQuiz,bulletin:scrBulletin,prof:scrProf,lib:scrLib,nutri:scrNutri,train:scrTrain,excat:scrExCat,session:scrSession,export:scrExport}[cur.screen]||scrHome)(cur);
  app.focus({preventScroll:true});
}
function head(crumb,title,sub){ $('#crumb').textContent=crumb; return `<h1>${esc(title)}</h1>${sub?`<p class="muted">${esc(sub)}</p>`:''}`; }

function scrHome(){
  $('#crumb').textContent='Accueil';
  const notes=S.quiz.map(q=>q.note), m=avg(notes);
  const mealsToday=S.meals.filter(x=>x.date===today());
  const kcal=mealsToday.reduce((a,x)=>a+ +x.kcal,0);
  app.innerHTML=`
  <section class="hero"><p class="small" style="color:#d4af37;font-weight:700">✦ UNIVERSITÉ NUMÉRIQUE PERSONNELLE ✦</p>
  <h1>Bienvenue, Badis.</h1><p>${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}. Commence ici, dans l’ordre. Une étape à la fois, tu cliques, tu fais, tu reviens.</p></section>
  <h2>Commence ici, dans l’ordre</h2>
  ${stepRow(1,'Leçon du jour','Arabe, sarf : le duo et les fins, puis exercices',`go('unit',{id:'arabe|Sarf (morphologie)|Sarf',level:'Débutant'})`)}
  ${stepRow(2,'Muraja‘a Coran','Al-Baqarah 26-35, début إِنَّ ٱللَّهَ',`go('unit',{id:'coran|Mémorisation du Coran|Hifz et muraja‘a',level:'Débutant'})`)}
  ${stepRow(3,'Évaluation','Questions notées, correction expliquée, bulletin réel',`go('quiz',{id:'arabe|Sarf (morphologie)|Sarf',level:'Débutant'})`)}
  ${stepRow(4,'Professeur','Question ou correction : sauvegardée ici, envoyée à Muse',`go('prof')`)}
  ${stepRow(5,'Repas du jour',`${kcal} kcal notées, objectif 2 800 à 3 100`, `tab('nutri')`)}
  ${stepRow(6,'Séance du jour','Renforcement sans matériel, reprise douce',`tab('train')`)}
  <h2>Ton université</h2>
  ${FACULTIES.map(f=>row(f.icon,f.name,f.desc,`go('faculty',{fid:'${f.id}'})`)).join('')}
  ${row('📚','Bibliothèque','Rechercher, ajouter tes documents',`tab('lib')`)}
  ${row('🧾','Bulletin et résultats','Notes réelles, moyennes, compétences',`go('bulletin')`)}
  ${row('💾','Exporter mes données','Sauvegarde, récupération, rien de public',`go('export')`)}
  <h2>À la toute fin : ta progression</h2>
  <div class="grid">
    <div class="stat"><b>${S.quiz.length}</b>évaluations</div>
    <div class="stat"><b>${m===null?'—':m+'/20'}</b>moyenne réelle</div>
    <div class="stat"><b>${Object.keys(S.done).length}</b>unités cochées</div>
    <div class="stat"><b>${S.training.length}</b>séances notées</div>
  </div>
  <p class="muted small">Données sur ton téléphone uniquement, hors ligne. Aucune statistique inventée : tout vient de ce que tu notes.</p>`;
}
function scrUni(){
  app.innerHTML=head('Université','Université','Cinq facultés. Chaque matière a ses quatre niveaux indépendants.')+
  FACULTIES.map(f=>row(f.icon,f.name,`${f.depts.length} départements`,`go('faculty',{fid:'${f.id}'})`)).join('')+
  row('🧾','Bulletin','Résultats par matière, moyennes réelles',`go('bulletin')`)+
  row('👨‍🏫','Professeur','Question, correction, dossier pédagogique',`go('prof')`);
}
function scrFaculty(c){
  const f=FACULTIES.find(x=>x.id===c.fid);
  app.innerHTML=head(f.name,f.icon+' '+f.name,f.desc)+
  f.depts.map((d,i)=>row('›',d.name,d.subjects.map(s=>s.name).join(', '),`go('dept',{fid:'${f.id}',di:${i}})`)).join('');
}
function scrDept(c){
  const f=FACULTIES.find(x=>x.id===c.fid), d=f.depts[c.di];
  app.innerHTML=head(f.name,d.name,'Choisis une matière. Son niveau est indépendant des autres.')+
  d.subjects.map(s=>{const id=subjectId(f.id,d.name,s.name);return row('📘',s.name,`Niveau actuel : ${S.levels[id]||'Débutant'} — ${s.goal}`,`go('subject',{id:'${id.replace(/'/g,"\\'")}'})`)}).join('');
}
function scrSubject(c){
  const {f,d,s}=findSubject(c.id);
  app.innerHTML=head(d.name,s.name,s.goal)+
  `<div class="card"><b>Unité en cours</b><p>${esc(s.unit)}</p><p class="muted small">Passage de niveau sur maîtrise réelle, évaluation à l’appui. Aucune année imposée.</p></div>`+
  LEVELS.map(l=>row(l===(S.levels[c.id]||'Débutant')?'●':'○',l,l===(S.levels[c.id]||'Débutant')?'Ton niveau actuel':'Ouvrir ce niveau',`go('unit',{id:'${c.id.replace(/'/g,"\\'")}',level:'${l}'})`)).join('')+
  row('👨‍🏫','Demander au professeur','Question sur cette matière, sauvegardée',`go('prof',{id:'${c.id.replace(/'/g,"\\'")}'})`);
}
function scrUnit(c){
  const {f,d,s}=findSubject(c.id);
  const blocks=lessonBlocks(f,d,s,c.level);
  const key=c.id+'|'+c.level;
  app.innerHTML=head(s.name+' · '+c.level,'Leçon du professeur',s.unit)+
  `<div class="card"><b>Règles du professeur</b><p>1. Lis la leçon en petits blocs. 2. Essaie les exercices. 3. Aide et correction ensuite. 4. Cases à cocher à la fin.</p></div>`+
  blocks.map((b,i)=>`<div class="lesson-block"><b>Bloc ${i+1}</b><p class="${/[\u0600-\u06FF]/.test(b)&&b.length<90?'ar':''}">${esc(b)}</p></div>`).join('')+
  `<h2>À toi d’essayer</h2>`+
  row('✍️','Exercices et évaluation','Questions notées, correction expliquée',`go('quiz',{id:'${c.id.replace(/'/g,"\\'")}',level:'${c.level}'})`)+
  row('👨‍🏫','Aide du professeur','Bloqué ? Écris ta question, elle est sauvegardée',`go('prof',{id:'${c.id.replace(/'/g,"\\'")}'})`)+
  `<h2>À la toute fin : cocher</h2>
  <label class="check"><input type="checkbox" ${S.done[key]?'checked':''} onchange="toggleDone('${key.replace(/'/g,"\\'")}',this.checked)"><span>Leçon lue et exercices essayés, niveau ${esc(c.level)}</span></label>
  <label>Niveau actuel de cette matière</label>
  <select onchange="setLevel('${c.id.replace(/'/g,"\\'")}',this.value)">${LEVELS.map(l=>`<option ${l===(S.levels[c.id]||'Débutant')?'selected':''}>${l}</option>`).join('')}</select>`;
}
window.toggleDone=(k,v)=>{ if(v)S.done[k]=today(); else delete S.done[k]; save(); toast(v?'Unité cochée. Bien.':'Case décochée.'); };
window.setLevel=(id,v)=>{ S.levels[id]=v; save(); toast('Niveau enregistré : '+v); };

let quizState=null;
function scrQuiz(c){
  const {s}=findSubject(c.id);
  if(!quizState||quizState.id!==c.id) quizState={id:c.id,level:c.level,i:0,answers:[],qs:quizFor(s)};
  const q=quizState.qs[quizState.i];
  if(!q){ // terminé
    const good=quizState.answers.filter((a,i)=>a===quizState.qs[i].a).length;
    const note=Math.round(good/quizState.qs.length*20*2)/2;
    if(!quizState.saved){ S.quiz.push({id:uid(),date:today(),subject:s.name,level:c.level,note,good,total:quizState.qs.length}); save(); quizState.saved=true; }
    app.innerHTML=head('Évaluation','Résultat',s.name+' · '+c.level)+
    `<div class="card" style="text-align:center"><b style="font-size:44px;color:var(--navy)">${note}/20</b><p>${good} bonne(s) réponse(s) sur ${quizState.qs.length}. Note enregistrée dans ton bulletin.</p></div>`+
    quizState.qs.map((x,i)=>`<div class="lesson-block"><b>Question ${i+1}</b><p>${esc(x.q)}</p><p>Ta réponse : ${esc(x.c[quizState.answers[i]])}</p><p>Bonne réponse : <b>${esc(x.c[x.a])}</b>. ${esc(x.why)}</p></div>`).join('')+
    `<button class="btn" onclick="quizState=null;back()">Retour</button><button class="btn secondary" onclick="go('bulletin')">Voir mon bulletin</button>`;
    return;
  }
  app.innerHTML=head('Évaluation','Question '+(quizState.i+1)+' / '+quizState.qs.length,s.name+' · '+c.level)+
  `<div class="card"><p style="font-size:21px"><b>${esc(q.q)}</b></p></div>`+
  q.c.map((ch,i)=>`<button class="choice" onclick="answerQuiz(${i})">${esc(ch)}</button>`).join('')+
  `<p class="muted small">Correction expliquée à la fin, note calculée depuis tes vraies réponses.</p>`;
}
window.answerQuiz=i=>{ quizState.answers.push(i); quizState.i++; render(); };

function scrBulletin(){
  const by={}; S.quiz.forEach(q=>{(by[q.subject]=by[q.subject]||[]).push(q.note)});
  const m=avg(S.quiz.map(q=>q.note));
  app.innerHTML=head('Bulletin','Bulletin et résultats','Calculé depuis tes vraies notes. Rien d’inventé.')+
  (S.quiz.length?`<div class="grid"><div class="stat"><b>${m}/20</b>moyenne générale</div><div class="stat"><b>${S.quiz.length}</b>évaluations</div></div>
  <h2>Par matière</h2><table><tr><th>Matière</th><th>Notes</th><th>Moyenne</th></tr>
  ${Object.entries(by).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v.join(', ')}</td><td><b>${avg(v)}/20</b></td></tr>`).join('')}</table>
  <h2>Historique</h2>${[...S.quiz].reverse().map(q=>`<div class="card"><b>${esc(q.subject)}</b> · ${esc(q.level)}<br>${esc(q.date)} — <b>${q.note}/20</b> (${q.good}/${q.total})</div>`).join('')}`
  :`<div class="card"><p>Aucune évaluation pour l’instant. Fais ta première évaluation, ta note apparaîtra ici.</p></div>`)+
  `<h2>À la toute fin : progression</h2><p>${Object.keys(S.done).length} unité(s) cochée(s), ${Object.keys(S.levels).length} matière(s) avec niveau choisi.</p>`;
}
function scrProf(c){
  const subj=c.id?findSubject(c.id).s.name:'';
  app.innerHTML=head('Professeur','Professeur','Honnête : aucune IA externe n’est branchée dans cette PWA, aucune clé, aucun abonnement. Tu écris ici, c’est sauvegardé sur ton téléphone, tu copies et tu envoies à Muse dans la conversation. Sa correction, tu la colles ici, elle reste dans ton dossier.')+
  `<label>Matière</label><input id="profSubj" value="${esc(subj)}" placeholder="Ex : Sarf, Hifz, Médecine">
  <label>Ta question ou ta réponse à corriger</label><textarea id="profQ" placeholder="Écris ta question, ou colle ta réponse d’exercice. Sans voyelles obligatoires pour l’arabe."></textarea>
  <button class="btn" onclick="saveProf()">Sauvegarder</button>
  <button class="btn secondary" onclick="copyProf()">Copier pour Muse</button>
  <h2>Ton dossier professeur</h2>
  ${S.prof.length?[...S.prof].reverse().map(p=>`<div class="card"><span class="tag">${esc(p.subject||'Général')}</span> <span class="muted small">${esc(p.date)}</span><p>${esc(p.q)}</p>${p.correction?`<p><b>Correction :</b> ${esc(p.correction)}</p>`:`<label>Coller la correction de Muse</label><textarea id="corr-${p.id}"></textarea><button class="btn secondary" onclick="saveCorr('${p.id}')">Enregistrer la correction</button>`}</div>`).join(''):'<div class="card">Aucune question sauvegardée pour l’instant.</div>'}`;
}
window.saveProf=()=>{ const q=$('#profQ').value.trim(); if(!q)return toast('Écris d’abord ta question.'); S.prof.push({id:uid(),date:today(),subject:$('#profSubj').value.trim(),q,correction:''}); save(); toast('Sauvegardé sur ton téléphone.'); render(); };
window.copyProf=async()=>{ const txt='Professeur, matière : '+($('#profSubj').value||'général')+'\n'+$('#profQ').value; try{ await navigator.clipboard.writeText(txt); toast('Copié. Colle-le à Muse dans la conversation.'); }catch(e){ toast('Copie impossible ici : sélectionne le texte à la main.'); } };
window.saveCorr=id=>{ const p=S.prof.find(x=>x.id===id); p.correction=$('#corr-'+id).value.trim(); save(); toast('Correction enregistrée.'); render(); };

function scrLib(){
  app.innerHTML=head('Bibliothèque','Bibliothèque','Tes documents, classés, cherchables, hors ligne pour les fiches ajoutées ici.')+
  `<label>Rechercher</label><input id="libSearch" placeholder="Coran, arabe, médecine…" oninput="filterLib(this.value)">
  <div id="libList"></div>
  <h2>Ajouter un document</h2>
  <label>Titre</label><input id="libTitle" placeholder="Titre du livre ou du PDF">
  <label>Faculté / matière</label><input id="libCat" placeholder="Ex : Langue arabe, Sarf">
  <label>Lien ou note</label><input id="libNote" placeholder="Lien, ou où il est rangé">
  <button class="btn" onclick="addLib()">Ajouter à ma bibliothèque</button>
  <p class="muted small">Les PDF eux-mêmes restent dans tes fichiers pour l’instant : ici, tu gardes le catalogue cherchable hors ligne. Stockage PDF intégré : étape suivante, sans rien inventer.</p>`;
  filterLib('');
}
window.filterLib=q=>{ q=q.toLowerCase(); const items=S.library.filter(x=>(x.title+x.cat+x.note).toLowerCase().includes(q));
  $('#libList').innerHTML=items.length?items.map(x=>`<div class="card"><b>${esc(x.title)}</b><br><span class="tag">${esc(x.cat)}</span><p class="small">${esc(x.note)}</p></div>`).join(''):'<div class="card">Aucun document. Ajoute le premier ci-dessous.</div>'; };
window.addLib=()=>{ const t=$('#libTitle').value.trim(); if(!t)return toast('Donne un titre.'); S.library.push({id:uid(),title:t,cat:$('#libCat').value.trim(),note:$('#libNote').value.trim()}); save(); toast('Ajouté.'); render(); };

function scrNutri(){
  const meals=S.meals.filter(x=>x.date===today());
  const kcal=meals.reduce((a,x)=>a+ +x.kcal,0), prot=meals.reduce((a,x)=>a+(+x.prot||0),0);
  const pct=Math.min(100,Math.round(kcal/2800*100));
  app.innerHTML=head('Nutrition','Nutrition','Objectif prise de masse : 2 800 à 3 100 kcal, 120 à 140 g de protéines. Estimations étiquetées estimations.')+
  `<div class="grid"><div class="stat"><b>${kcal}</b>kcal aujourd’hui</div><div class="stat"><b>${prot} g</b>protéines</div></div>
  <p class="small muted">Vers 2 800 kcal : ${pct}%</p><div class="progressbar"><i style="width:${pct}%"></i></div>
  <h2>Ajouter un repas</h2>
  <label>Repas décrit en mots</label><input id="mealName" placeholder="Ex : shake dattes banane lait, ou tlitli poulet">
  <div class="grid" style="grid-template-columns:1fr 1fr">
    <div><label>Calories estimées</label><input id="mealKcal" type="number" inputmode="numeric" placeholder="kcal"></div>
    <div><label>Protéines estimées (g)</label><input id="mealProt" type="number" inputmode="numeric" placeholder="g"></div>
  </div>
  <button class="btn" onclick="addMeal()">Enregistrer le repas</button>
  <button class="btn secondary" onclick="quickShake()">+ Shake habituel, environ 1 000 kcal, estimation</button>
  <h2>Repas d’aujourd’hui</h2>
  ${meals.length?meals.map(m=>`<div class="card"><b>${esc(m.name)}</b><br>${m.kcal} kcal, ${m.prot||0} g protéines <span class="muted small">(estimation)</span></div>`).join(''):'<div class="card">Rien noté aujourd’hui. Sans culpabiliser, on note et on avance.</div>'}
  <h2>Pesée</h2>
  <label>Poids en kg</label><input id="weight" type="number" step="0.1" inputmode="decimal" placeholder="Ex : 63,5">
  <button class="btn secondary" onclick="addWeight()">Enregistrer la pesée</button>
  ${S.weights.length?`<p>${[...S.weights].reverse().slice(0,7).map(w=>esc(w.date)+' : '+w.kg+' kg').join('<br>')}</p>`:''}
  <h2>À la toute fin : bilan</h2><p>${S.meals.length} repas notés au total, ${S.weights.length} pesée(s).</p>`;
}
window.addMeal=()=>{ const n=$('#mealName').value.trim(),k=+$('#mealKcal').value; if(!n||!k)return toast('Repas et calories estimées, s’il te plaît.'); S.meals.push({id:uid(),date:today(),name:n,kcal:k,prot:+$('#mealProt').value||0}); save(); toast('Repas enregistré.'); render(); };
window.quickShake=()=>{ S.meals.push({id:uid(),date:today(),name:'Shake habituel',kcal:1000,prot:30}); save(); toast('Shake ajouté, estimation. Corrige si besoin.'); render(); };
window.addWeight=()=>{ const w=parseFloat(($('#weight').value||'').replace(',','.')); if(!w)return toast('Écris ton poids.'); S.weights.push({date:today(),kg:w}); save(); toast('Pesée enregistrée.'); render(); };

function scrTrain(){
  app.innerHTML=head('Entraînement','Entraînement','Sans matériel, reprise douce. Douleur : on adapte, on ne force pas. Genou, hanche, sciatique, épaule droite surveillés.')+
  `<h2>Séances</h2>`+Object.entries(SESSIONS).map(([k,v])=>row('🏋️','Séance '+k,v.join(', '),`go('session',{k:'${k}'})`)).join('')+
  `<h2>Exercices par catégorie</h2>`+Object.keys(EXERCISES).map(cat=>row('›',cat,EXERCISES[cat].length+' exercices détaillés',`go('excat',{cat:'${cat}'})`)).join('')+
  `<h2>À la toute fin : historique</h2>`+(S.training.length?[...S.training].reverse().slice(0,10).map(t=>`<div class="card"><b>${esc(t.name)}</b> · ${esc(t.date)}<br>${esc(t.detail)}</div>`).join(''):'<div class="card">Aucune séance notée. La première compte double.</div>');
}
function exCard(cat,e){
  return `<div class="card"><h3 style="margin-top:0">${esc(e[0])}</h3>
  <p><span class="tag">${esc(e[1])}</span><span class="tag">${esc(e[2])}</span><span class="tag">Repos ${esc(e[3])}</span></p>
  <p><b>Zones ciblées :</b> ${esc(e[4])}</p><p><b>Mouvement :</b> ${esc(e[5])}</p>
  <label>Séries faites, répétitions</label><input id="log-${esc(e[0])}" placeholder="Ex : 4 séries, 12, 11, 10, 9">
  <button class="btn secondary" onclick="logEx('${esc(e[0]).replace(/'/g,"\\'")}')">Noter</button>
  <button class="btn secondary" onclick="startTimer(90)">Repos 90 s</button></div>`;
}
function scrExCat(c){ app.innerHTML=head('Exercices',c.cat,'Détails, répétitions, repos, zones ciblées.')+EXERCISES[c.cat].map(e=>exCard(c.cat,e)).join(''); }
function scrSession(c){
  app.innerHTML=head('Séance','Séance '+c.k,SESSIONS[c.k].join(', ')+'. Un exercice à la fois, coche en notant tes séries.')+
  SESSIONS[c.k].flatMap(cat=>EXERCISES[cat].slice(0,1).map(e=>exCard(cat,e))).join('')+
  `<button class="btn" onclick="finishSession('${c.k}')">Séance terminée</button>`;
}
window.logEx=name=>{ const v=document.getElementById('log-'+name).value.trim(); if(!v)return toast('Écris tes séries.'); S.training.push({id:uid(),date:today(),name,detail:v}); save(); toast('Noté. Bien.'); };
window.finishSession=k=>{ S.training.push({id:uid(),date:today(),name:'Séance '+k,detail:'Terminée'}); save(); toast('Séance '+k+' terminée. Récupération, protéines, repos.'); back(); };
let timerInt=null;
window.startTimer=sec=>{ clearInterval(timerInt); let left=sec; toast('Repos : '+left+' s'); timerInt=setInterval(()=>{ left--; if(left<=0){clearInterval(timerInt); toast('Repos fini. Série suivante.'); if(navigator.vibrate)navigator.vibrate(200);} else if(left%15===0) toast('Repos : '+left+' s'); },1000); };

function scrExport(){
  app.innerHTML=head('Données','Mes données','Sur ton téléphone uniquement. Export pour sauvegarde ou changement d’appareil.')+
  `<button class="btn" onclick="exportData()">Exporter en fichier</button>
  <label>Importer une sauvegarde</label><input type="file" accept="application/json" onchange="importData(this)">
  <div class="card"><b>Installation iPhone</b><p>Une fois l’adresse HTTPS ouverte dans Safari : Partager, puis « Sur l’écran d’accueil », puis Ajouter. Ensuite l’icône ouvre l’application en plein écran, hors ligne.</p></div>
  <div class="card"><b>Confidentialité</b><p>Aucun compte, aucun envoi, aucune clé. Tes données restent dans ce navigateur, sur ton iPhone. Exporte régulièrement.</p></div>`;
}
window.exportData=()=>{ const blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='universite-badis-sauvegarde.json'; a.click(); };
window.importData=input=>{ const f=input.files[0]; if(!f)return; f.text().then(t=>{ try{ S=JSON.parse(t); save(); toast('Sauvegarde importée.'); tab('home'); }catch(e){ toast('Fichier illisible.'); } }); };

/* ---------- PWA ---------- */
if('serviceWorker' in navigator){ addEventListener('load',()=>{ navigator.serviceWorker.register('sw.js?v=6').then(r=>r.update()).catch(()=>{}); let reloaded=false; navigator.serviceWorker.addEventListener('controllerchange',()=>{ if(!reloaded){reloaded=true; location.reload();} }); }); }
let deferredInstall=null;
addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); deferredInstall=e; });

/* ---------- Refonte Al-Ma'rifa v2 : même données locales, écrans de la référence ---------- */
S.quiz=S.quiz||[];S.done=S.done||{};S.levels=S.levels||{};S.meals=S.meals||[];S.weights=S.weights||[];S.training=S.training||[];S.library=S.library||[];S.prof=S.prof||[];S.checks=S.checks||{};
const TABS2=[['home','🏠','Accueil'],['uni','🎓','Université'],['lib','📚','Bibliothèque'],['nutri','🍎','Nutrition'],['train','🏋️','Entraînement'],['more','•••','Plus']];
const FGRAD={coran:'linear-gradient(160deg,#7a5a17,#2c1f05)',arabe:'linear-gradient(160deg,#14532d,#071f12)',langues:'linear-gradient(160deg,#1e40af,#0a173f)',sante:'linear-gradient(160deg,#0f766e,#042f2b)',arts:'linear-gradient(160deg,#6d28d9,#240b4d)'};
const totalSubjects=FACULTIES.reduce((a,f)=>a+f.depts.reduce((x,d)=>x+d.subjects.length,0),0);
function facultyOfSubject(name){for(const f of FACULTIES)for(const d of f.depts)if(d.subjects.some(s=>s.name===name))return f;return null;}
function ringSVG(pct,big,small){const r=78,c=2*Math.PI*r,off=c*(1-Math.max(0,Math.min(100,pct))/100);
 return `<div class="ringwrap"><svg width="190" height="190" viewBox="0 0 190 190"><circle cx="95" cy="95" r="${r}" fill="none" stroke="#e3d7b8" stroke-width="14"/><circle cx="95" cy="95" r="${r}" fill="none" stroke="#c9a227" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 95 95)"/></svg><div class="center"><b>${big}</b><span>${small}</span></div></div>`;}
function render(){const cur=stack[stack.length-1];
 $('#backBtn').style.visibility=stack.length>1?'visible':'hidden';
 $('#bottomnav').innerHTML=TABS2.map(t=>`<button class="${stack[0].screen===t[0]?'active':''}" onclick="tab('${t[0]}')"><span class="nic">${t[1]}</span>${t[2]}</button>`).join('');
 net();
 ({home:scrHome,uni:scrUni,faculty:scrFaculty,dept:scrDept,subject:scrSubject,unit:scrUnit,quiz:scrQuiz,bulletin:scrResults,results:scrResults,prof:scrProf,lib:scrLib,nutri:scrNutri,train:scrTrain,excat:scrExCat,session:scrSession,export:scrExport,more:scrMore,profile:scrProfile,offline:scrOffline}[cur.screen]||scrHome)(cur);
 app.focus({preventScroll:true});}
function scrHome(){$('#crumb').textContent='Accueil';
 const doneN=Object.keys(S.done).length,pct=totalSubjects?Math.round(doneN/totalSubjects*100):0;
 const last=S.last?findSubject(S.last):null;
 const kcal=S.meals.filter(x=>x.date===today()).reduce((a,x)=>a+ +x.kcal,0);
 app.innerHTML=`
 <section class="hero"><div class="arch"><div class="mosque">🕌</div><div class="uni">Al-Ma'rifa<br><b>University</b></div>
 <p class="devise">« Seigneur, augmente-moi en science »</p></div>
 <div class="salam"><h1>Salam Badis,</h1><p class="muted">Que la science soit ta lumière.</p></div></section>
 ${row('📅',"Aujourd'hui",new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),`go('unit',{id:'arabe|Sarf (morphologie)|Sarf',level:'Débutant'})`)}
 <div class="card"><b>Ma progression générale</b> <span style="float:right;font-size:24px"><b>${pct}%</b></span>
 <div class="progressbar" style="margin-top:10px"><i style="width:${pct}%"></i></div>
 <p class="muted small">${doneN} unité(s) cochée(s) sur ${totalSubjects} matières. Calculé depuis tes vraies cases, rien d'inventé.</p></div>
 <h2>Reprendre là où tu t'es arrêté</h2>
 ${last?`<button class="row fcard" onclick="go('unit',{id:'${S.last.replace(/'/g,"\\'")}',level:'${S.levels[S.last]||'Débutant'}'})"><span class="fthumb" style="background:${FGRAD[last.f.id]}">${last.f.icon}</span><span class="tx"><b>${esc(last.f.name)}</b><span>${esc(last.s.unit)}</span></span><span class="chev">›</span></button>`
 :`<button class="row fcard" onclick="go('unit',{id:'coran|Mémorisation du Coran|Hifz et muraja‘a',level:'Débutant'})"><span class="fthumb" style="background:${FGRAD.coran}">📖</span><span class="tx"><b>Sciences Coraniques</b><span>Muraja'a — Al-Baqarah 26-35, début إِنَّ ٱللَّهَ</span></span><span class="chev">›</span></button>`}
 <div class="grid3">
  <button class="tile" onclick="tab('uni')"><span class="tic">🏛️</span>Facultés</button>
  <button class="tile" onclick="go('prof')"><span class="tic">👨‍🏫</span>Professeur IA</button>
  <button class="tile" onclick="tab('lib')"><span class="tic">📚</span>Bibliothèque</button>
  <button class="tile" onclick="tab('nutri')"><span class="tic">🍎</span>Nutrition</button>
  <button class="tile" onclick="tab('train')"><span class="tic">🏋️</span>Entraînement</button>
  <button class="tile" onclick="tab('more')"><span class="tic">•••</span>Plus</button>
 </div>
 <h2>Prochaines évaluations</h2>
 ${row('📝','Nahw — Quiz','À faire quand tu es prêt, note réelle',`go('quiz',{id:'arabe|Nahw (grammaire)|Nahw',level:'${S.levels['arabe|Nahw (grammaire)|Nahw']||'Débutant'}'})`)}
 ${row('📝','Sarf — Quiz','Duo, هنّ contre أنتنّ, fins de conjugaison',`go('quiz',{id:'arabe|Sarf (morphologie)|Sarf',level:'Débutant'})`)}
 <p class="muted small">Aujourd'hui : ${kcal} kcal notées, objectif 2 800 à 3 100. Données sur ton téléphone uniquement.</p>`;}
function scrUni(){app.innerHTML=head('Université','Université','Explore et choisis ta voie')+`<h2>Nos 5 facultés</h2>`+
 FACULTIES.map(f=>`<button class="row fcard" onclick="go('faculty',{fid:'${f.id}'})"><span class="fthumb" style="background:${FGRAD[f.id]}">${f.icon}</span><span class="tx"><b>${esc(f.name)}</b><span>${esc(f.depts.slice(0,3).map(d=>d.name).join(', '))}…</span></span><span class="chev">›</span></button>`).join('')+
 `<h2>Modules autonomes</h2><div class="grid">
 <button class="tile" onclick="tab('nutri')"><span class="tic">🍎</span>Nutrition</button>
 <button class="tile" onclick="tab('train')"><span class="tic">🏋️</span>Entraînement</button></div>`+
 row('📊','Mes résultats','Moyenne, par faculté, évolution réelle',`go('results')`)+
 row('👨‍🏫','Professeur IA','Question, correction, dossier',`go('prof')`);}
let lessonState=null;
function scrUnit(c){const {f,d,s}=findSubject(c.id);S.last=c.id;save();
 const key=c.id+'|'+c.level;
 if(!lessonState||lessonState.key!==key)lessonState={key,page:0,tab:'lecon'};
 const tabs=`<div class="tabs">${[['lecon','📖 Leçon'],['exos','✍️ Exercices'],['quiz','📝 Quiz']].map(t=>`<button class="${lessonState.tab===t[0]?'on':''}" onclick="lessonTab('${t[0]}','${c.id.replace(/'/g,"\\'")}','${c.level}')">${t[1]}</button>`).join('')}</div>`;
 let body='';
 if(lessonState.tab==='lecon'){
  body=renderCourse(f,d,s,c.level)+
  `<button class="btn" onclick="lessonTab('exos','${c.id.replace(/'/g,"\\'")}','${c.level}')">J’ai fini la leçon, passer aux exercices →</button>
   <p class="muted small" style="text-align:center">La leçon d’abord, en entier. Les exercices ensuite, sur leur propre écran.</p>`;
 } else if(lessonState.tab==='exos'){
  body=`<div class="card"><h3>Exercices, tu essaies d’abord</h3>
  <p>Relis la fiche à recopier de la leçon, puis écris ta réponse avec tes mots. Pour l’arabe, sans voyelles obligatoires. Elle est sauvegardée sur ton téléphone, correction par le professeur ensuite.</p>
  <label>Ta réponse</label><textarea id="exoAns" placeholder="Ta réponse ici…"></textarea>
  <button class="btn" onclick="saveExo('${esc(s.name).replace(/'/g,"\\'")}')">Sauvegarder ma réponse</button></div>
  <div class="card"><h3>Quiz noté</h3><p>Questions, correction expliquée, note sur 20 dans tes résultats réels.</p>
  <button class="btn secondary" onclick="go('quiz',{id:'${c.id.replace(/'/g,"\\'")}',level:'${c.level}'})">Commencer le quiz</button></div>
  <h2>Ensuite : aide du professeur</h2>
  ${row('👨‍🏫','Aide du professeur','Bloqué ? Écris ta question, elle est sauvegardée',`go('prof',{id:'${c.id.replace(/'/g,"\\'")}'})`)}
  <h2>À la toute fin : cocher</h2>
  <label class="check"><input type="checkbox" ${S.done[key]?'checked':''} onchange="toggleDone('${key.replace(/'/g,"\\'")}',this.checked)"><span>Leçon lue et exercices essayés, niveau ${esc(c.level)}</span></label>
  <label>Niveau actuel de cette matière</label>
  <select onchange="setLevel('${c.id.replace(/'/g,"\\'")}',this.value)">${LEVELS.map(l=>`<option ${l===(S.levels[c.id]||'Débutant')?'selected':''}>${l}</option>`).join('')}</select>
  <h2>À la toute fin : progression</h2><p>${Object.keys(S.done).length} unité(s) cochée(s) sur ${totalSubjects} matières, ${S.quiz.length} évaluation(s). Depuis tes vraies cases, rien d’inventé.</p>`;
 } else {
  body=`<div class="card"><h3>Quiz noté</h3><p>Questions, correction expliquée, note sur 20 dans tes résultats réels. Fais d’abord la leçon, puis les exercices.</p>
  <button class="btn" onclick="go('quiz',{id:'${c.id.replace(/'/g,"\\'")}',level:'${c.level}'})">Commencer le quiz</button>
  <button class="btn secondary" onclick="lessonTab('lecon','${c.id.replace(/'/g,"\\'")}','${c.level}')">Retour à la leçon</button></div>`;
 }
 app.innerHTML=head(s.name,s.name,s.unit)+tabs+body;
 window.scrollTo(0,0);}
window.lessonPage=d=>{if(lessonState){lessonState.page=Math.max(0,lessonState.page+d);render();}};
window.lessonTab=(t,id,level)=>{if(lessonState)lessonState.tab=t;render();window.scrollTo(0,0);};
window.saveExo=subj=>{const v=$('#exoAns').value.trim();if(!v)return toast("Écris d'abord ta réponse.");S.prof.push({id:uid(),date:today(),subject:subj,q:'Exercice : '+v,correction:''});save();toast('Réponse sauvegardée dans ton dossier.');};
function scrResults(){const m=avg(S.quiz.map(q=>q.note));
 const byF={};S.quiz.forEach(q=>{const f=facultyOfSubject(q.subject);if(f)(byF[f.id]=byF[f.id]||[]).push(q.note);});
 const pts=S.quiz.map((q,i)=>`${20+i*(260/Math.max(1,S.quiz.length-1||1))},${110-q.note*4.5}`).join(' ');
 app.innerHTML=head('Résultats','Mes résultats','Depuis tes vraies notes uniquement.')+
 `<div class="tabs"><button class="on">Vue générale</button><button onclick="go('bulletin')">Détails</button></div>
 <div class="card" style="text-align:center"><b>Ma moyenne générale</b>
 <div><span class="laurel">❦</span></div>
 ${m===null?ringSVG(0,'—','aucune note encore'):ringSVG(m/20*100,m,'/ 20')}
 <p><b>${m===null?'Fais ta première évaluation, ta moyenne apparaîtra ici.':m>=16?'Très bien ! 🎓':m>=14?'Bien. Continue.':m>=10?'En progrès. On consolide.':'On reprend les bases, sans lâcher.'}</b></p></div>
 <h2>Par faculté</h2>
 ${FACULTIES.map(f=>{const v=byF[f.id],a=v?avg(v):null;return `<div class="row"><span class="ic">${f.icon}</span><span class="tx"><b>${esc(f.name)}</b><span>${v?v.length+' évaluation(s)':'aucune note encore'}</span></span><b>${a===null?'—':a+'/20'}</b></div>`;}).join('')}
 <div class="card"><b>Évolution de ma moyenne</b>
 ${S.quiz.length>1?`<svg viewBox="0 0 300 130" style="width:100%"><polyline points="${pts}" fill="none" stroke="#c9a227" stroke-width="3"/>${S.quiz.map((q,i)=>`<circle cx="${20+i*(260/Math.max(1,S.quiz.length-1))}" cy="${110-q.note*4.5}" r="4" fill="#0b2447"/>`).join('')}</svg><p class="muted small">Tes ${S.quiz.length} évaluations, dans l'ordre.</p>`:'<p class="muted">Il faut au moins deux évaluations pour tracer ton évolution. Rien d\'inventé.</p>'}</div>
 <h2>À la toute fin : progression</h2><p>${Object.keys(S.done).length} unité(s) cochée(s), ${S.quiz.length} évaluation(s).</p>`;}
function scrProf(c){const subj=c.id?findSubject(c.id).s.name:'';
 app.innerHTML=head('Professeur IA','Professeur IA','Honnête : aucune IA externe branchée ici, aucune clé. Tu écris, c\'est sauvegardé sur ton téléphone, tu copies pour Muse, tu colles sa correction.')+
 `<div class="chat">
 <div class="bubble">Salam Badis ! Je suis ton professeur. Pose-moi une question ou demande une explication sur ce que tu souhaites apprendre. Ici, ta question est sauvegardée puis envoyée à Muse par copier-coller.</div>
 ${S.prof.slice(-8).map(p=>`<div class="bubble me"><span class="tag">${esc(p.subject||'Général')}</span><p>${esc(p.q)}</p></div>${p.correction?`<div class="bubble"><b>Correction :</b><p>${esc(p.correction)}</p></div>`:''}`).join('')}
 </div>
 <label>Matière</label><input id="profSubj" value="${esc(subj)}" placeholder="Ex : Nahw, Sarf, Hifz">
 <label>Pose ta question…</label><textarea id="profQ" placeholder="Ex : Explique-moi la différence entre هنّ et أنتنّ"></textarea>
 <button class="btn" onclick="saveProf()">Envoyer au dossier ➤</button>
 <button class="btn secondary" onclick="copyProf()">Copier pour Muse</button>
 <h2>Ton dossier professeur</h2>
 ${S.prof.length?[...S.prof].reverse().map(p=>`<div class="card"><span class="tag">${esc(p.subject||'Général')}</span> <span class="muted small">${esc(p.date)}</span><p>${esc(p.q)}</p>${p.correction?`<p><b>Correction :</b> ${esc(p.correction)}</p>`:`<label>Coller la correction de Muse</label><textarea id="corr-${p.id}"></textarea><button class="btn secondary" onclick="saveCorr('${p.id}')">Enregistrer la correction</button>`}</div>`).join(''):'<div class="card">Aucune question sauvegardée pour l\'instant.</div>'}`;}
let libFilter='Tous';
function scrLib(){app.innerHTML=head('Bibliothèque','Bibliothèque','Rechercher, filtrer, télécharger tes fiches.')+
 `<label>🔎 Rechercher un document…</label><input id="libSearch" placeholder="Tafsir, grammaire, anatomie…" oninput="filterLib(this.value)">
 <div class="tabs">${['Tous','Cours','Livres','PDF'].map(t=>`<button class="${libFilter===t?'on':''}" onclick="setLibFilter('${t}')">${t}</button>`).join('')}</div>
 <div id="libList"></div>
 <h2>Ajouter un document</h2>
 <label>Titre</label><input id="libTitle" placeholder="Titre du livre ou du PDF">
 <label>Type</label><select id="libType"><option>Cours</option><option>Livres</option><option>PDF</option></select>
 <label>Faculté / matière</label><input id="libCat" placeholder="Ex : Langue arabe, Sarf">
 <label>Lien ou note</label><input id="libNote" placeholder="Lien, ou où il est rangé">
 <button class="btn" onclick="addLib()">Ajouter à ma bibliothèque</button>
 <p class="muted small">Téléchargement : fiche du document, ou lien s'il est renseigné. Les PDF eux-mêmes restent dans tes fichiers pour l'instant, catalogue hors ligne ici.</p>`;
 filterLib('');}
window.setLibFilter=t=>{libFilter=t;render();};
window.filterLib=q=>{q=(q||'').toLowerCase();const items=S.library.filter(x=>(libFilter==='Tous'||(x.type||'Cours')===libFilter)&&(x.title+x.cat+x.note).toLowerCase().includes(q));
 const el=$('#libList');if(!el)return;
 el.innerHTML=items.length?items.map(x=>`<div class="row"><span class="ic">📄</span><span class="tx"><b>${esc(x.title)}</b><span>${esc(x.cat||'')} · ${esc(x.type||'Cours')}</span></span><button class="btn secondary" style="width:auto;margin:0" onclick="downloadLib('${x.id}')" aria-label="Télécharger">⬇</button></div>`).join(''):'<div class="card">Aucun document dans ce filtre. Ajoute le premier ci-dessous.</div>';};
window.addLib=()=>{const t=$('#libTitle').value.trim();if(!t)return toast('Donne un titre.');S.library.push({id:uid(),title:t,type:$('#libType').value,cat:$('#libCat').value.trim(),note:$('#libNote').value.trim()});save();toast('Ajouté.');render();};
window.downloadLib=id=>{const x=S.library.find(y=>y.id===id);if(!x)return;
 if(/^https?:\/\//.test(x.note)){window.open(x.note,'_blank');return;}
 const blob=new Blob([x.title+'\n'+(x.cat||'')+'\n'+(x.note||'')],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=x.title.replace(/[^\w-]+/g,'-')+'.txt';a.click();toast('Fiche téléchargée.');};
function scrNutri(){const meals=S.meals.filter(x=>x.date===today());
 const kcal=meals.reduce((a,x)=>a+ +x.kcal,0),prot=meals.reduce((a,x)=>a+(+x.prot||0),0),gluc=meals.reduce((a,x)=>a+(+x.gluc||0),0),lip=meals.reduce((a,x)=>a+(+x.lip||0),0);
 const last=meals[meals.length-1];
 const macro=(n,v,max,u)=>`<p style="margin-bottom:2px"><b>${n}</b> <span style="float:right">${v} ${u}</span></p><div class="bar"><i style="width:${Math.min(100,max?Math.round(v/max*100):0)}%"></i></div>`;
 app.innerHTML=head('Nutrition','🍎 Nutrition','Objectif calorique 2 800 – 3 100 kcal/jour. Estimations étiquetées estimations.')+
 `<div class="card" style="text-align:center"><b>Mon objectif calorique</b><p class="muted">2 800 – 3 100 kcal/jour</p>
 ${ringSVG(kcal/2950*100,kcal,'kcal 🔥')}
 ${macro('Protéines',prot,140,'g')}${macro('Glucides',gluc,390,'g')}${macro('Lipides',lip,90,'g')}
 <p class="muted small">Barres depuis tes repas notés aujourd'hui. Glucides/lipides à 0 si non renseignés, rien d'inventé.</p></div>
 <h2>Ajouter un repas</h2>
 <label>Repas décrit en mots</label><input id="mealName" placeholder="Ex : poulet, riz, légumes">
 <div class="grid"><div><label>Calories estimées</label><input id="mealKcal" type="number" inputmode="numeric"></div>
 <div><label>Protéines (g)</label><input id="mealProt" type="number" inputmode="numeric"></div>
 <div><label>Glucides (g)</label><input id="mealGluc" type="number" inputmode="numeric"></div>
 <div><label>Lipides (g)</label><input id="mealLip" type="number" inputmode="numeric"></div></div>
 <button class="btn" onclick="addMeal()">Ajouter un repas +</button>
 <button class="btn secondary" onclick="quickShake()">+ Shake habituel, environ 1 000 kcal, estimation</button>
 <h2>Mon dernier repas</h2>
 ${last?`<div class="row"><span class="fthumb" style="background:linear-gradient(160deg,#b45309,#451a03)">🍽️</span><span class="tx"><b>${esc(last.name)}</b><span>≈ ${last.kcal} kcal · ${last.prot||0} g protéines (estimation)</span></span></div>`:'<div class="card">Rien noté aujourd\'hui. Sans culpabiliser, on note et on avance.</div>'}
 <h2>Repas d'aujourd'hui</h2>
 ${meals.length?meals.map(m=>`<div class="card"><b>${esc(m.name)}</b><br>${m.kcal} kcal, ${m.prot||0} g protéines <span class="muted small">(estimation)</span></div>`).join(''):''}
 <h2>Pesée</h2><label>Poids en kg</label><input id="weight" type="number" step="0.1" inputmode="decimal" placeholder="Ex : 63,5">
 <button class="btn secondary" onclick="addWeight()">Enregistrer la pesée</button>
 ${S.weights.length?`<p>${[...S.weights].reverse().slice(0,7).map(w=>esc(w.date)+' : '+w.kg+' kg').join('<br>')}</p>`:''}
 <h2>À la toute fin : bilan</h2><p>${S.meals.length} repas notés au total, ${S.weights.length} pesée(s).</p>`;}
window.addMeal=()=>{const n=$('#mealName').value.trim(),k=+$('#mealKcal').value;if(!n||!k)return toast('Repas et calories estimées, s\'il te plaît.');S.meals.push({id:uid(),date:today(),name:n,kcal:k,prot:+$('#mealProt').value||0,gluc:+$('#mealGluc').value||0,lip:+$('#mealLip').value||0});save();toast('Repas enregistré.');render();};
let timerLeft=0;
function scrTrain(){app.innerHTML=head('Entraînement','🏋️ Entraînement','Sans matériel, reprise douce. Douleur : on adapte, on ne force pas.')+
 `<div class="photo">🤸</div>
 <h2>Programmes</h2>`+Object.entries(SESSIONS).map(([k,v])=>row('🏋️','Programme '+k+' — Full Body',v.join(', '),`go('session',{k:'${k}'})`)).join('')+
 `<h2>Exercices par catégorie</h2>`+Object.keys(EXERCISES).map(cat=>row('›',cat,EXERCISES[cat].length+' exercices détaillés',`go('excat',{cat:'${cat}'})`)).join('')+
 `<h2>À la toute fin : historique</h2>`+(S.training.length?[...S.training].reverse().slice(0,10).map(t=>`<div class="card"><b>${esc(t.name)}</b> · ${esc(t.date)}<br>${esc(t.detail)}</div>`).join(''):'<div class="card">Aucune séance notée. La première compte double.</div>');}
function scrSession(c){const exs=SESSIONS[c.k].flatMap(cat=>EXERCISES[cat].slice(0,1).map(e=>({cat,e})));
 app.innerHTML=head('Séance','Programme '+c.k,'Full Body · séance du jour. Coche chaque exercice fait.')+
 `<div class="photo">💪</div>`+
 exs.map(({e})=>{const ck=today()+'|'+c.k+'|'+e[0];return `<label class="check"><input type="checkbox" ${S.checks[ck]?'checked':''} onchange="toggleCheck('${ck.replace(/'/g,"\\'")}',this.checked)"><span><b>${esc(e[0])}</b> — ${esc(e[1])} × ${esc(e[2])}<br><span class="muted small">Zones : ${esc(e[4])}. ${esc(e[5])}</span></span></label>
 <label>Séries faites, répétitions</label><input id="log-${esc(e[0])}" placeholder="Ex : 4 séries, 12, 11, 10, 9">
 <button class="btn secondary" onclick="logEx('${esc(e[0]).replace(/'/g,"\\'")}')">Noter</button>`;}).join('')+
 `<div class="card" style="text-align:center"><b>Temps de repos</b>
 <div id="timerDisplay" style="font-size:52px;font-weight:800;color:var(--navy2)">${timerLeft?Math.floor(timerLeft/60)+':'+String(timerLeft%60).padStart(2,'0'):'01:30'}</div>
 <button class="btn secondary" style="width:auto" onclick="startTimer(90)">▶ Repos 1:30</button>
 <button class="btn secondary" style="width:auto" onclick="stopTimer()">⏸ Pause</button></div>
 <button class="btn" onclick="finishSession('${c.k}')">Finir la séance</button>`;}
window.toggleCheck=(k,v)=>{if(v)S.checks[k]=1;else delete S.checks[k];save();};
window.startTimer=sec=>{clearInterval(timerInt);timerLeft=sec;const upd=()=>{const el=$('#timerDisplay');if(el)el.textContent=Math.floor(timerLeft/60)+':'+String(timerLeft%60).padStart(2,'0');};upd();
 timerInt=setInterval(()=>{timerLeft--;upd();if(timerLeft<=0){clearInterval(timerInt);toast('Repos fini. Série suivante.');if(navigator.vibrate)navigator.vibrate(200);}},1000);};
window.stopTimer=()=>{clearInterval(timerInt);toast('Minuteur en pause : '+timerLeft+' s restantes.');};
function scrOffline(){app.innerHTML=head('Hors ligne','Mode hors ligne','')+
 `<div style="text-align:center;padding:26px 0"><div style="font-size:76px;color:var(--gold2)">📴</div>
 <h1>Mode hors ligne</h1><p class="muted">${navigator.onLine?'Tu es en ligne. Même sans connexion, tout ci-dessous reste accessible.':'Tu es hors connexion. Tout ci-dessous reste accessible.'}</p></div>
 <div class="card"><p>Tu peux toujours accéder à :</p>
 <p>✓ Tes cours téléchargés</p><p>✓ Tes notes et bulletins</p><p>✓ Ta bibliothèque</p><p>✓ Tes modules Nutrition et Entraînement</p>
 <p class="muted small">Synchronisation dès le retour d'Internet : tes données restent d'abord sur ton téléphone, export possible dans Plus.</p></div>
 <button class="btn" onclick="back()">Compris</button>`;}
function scrMore(){app.innerHTML=head('Plus','Plus','Profil, résultats, hors ligne, données.')+
 row('👤','Mon profil','Badis Mokhtar, objectifs, statistiques',`go('profile')`)+
 row('📊','Mes résultats','Moyenne, facultés, évolution',`go('results')`)+
 row('👨‍🏫','Professeur IA','Question, correction, dossier',`go('prof')`)+
 row('📴','Mode hors ligne','Ce qui marche sans connexion',`go('offline')`)+
 row('💾','Mes données','Exporter, importer, installation',`go('export')`);}
function scrProfile(){const m=avg(S.quiz.map(q=>q.note));
 app.innerHTML=head('Profil','Mon profil','')+
 `<div class="card" style="display:flex;gap:15px;align-items:center"><div class="avatar">B</div>
 <div><b style="font-size:22px">Badis Mokhtar</b><br><span class="muted">Étudiant, Al-Ma'rifa University<br>${S.quiz.length} évaluation(s), ${Object.keys(S.done).length} unité(s) cochée(s)${m===null?'':', moyenne '+m+'/20'}</span></div></div>`+
 row('👤','Mon profil','Informations locales, aucun compte public',`go('profile')`)+
 row('🎯','Mes objectifs','Coran, arabe, 2 800-3 100 kcal, renforcement',`tab('home')`)+
 row('📊','Mes statistiques','Résultats réels, par faculté',`go('results')`)+
 row('⚙️','Paramètres','Données, export, installation iPhone',`go('export')`)+
 `<div class="row"><span class="ic">📴</span><span class="tx"><b>Mode hors ligne</b><span>${navigator.onLine?'En ligne, hors ligne prêt':'Hors ligne actif'}</span></span><input class="switch" type="checkbox" ${S.offlinePref?'checked':''} onchange="toggleOffline(this.checked)"></div>`+
 row('❓','Aide & Guide','Installation, navigation, professeur',`go('export')`)+
 row('ℹ️','À propos','Al-Ma\'rifa University, PWA personnelle',`go('offline')`)+
 `<button class="btn secondary" onclick="toast('Aucun compte : tes données restent sur ton téléphone. Exporte avant de changer d appareil.')">Déconnexion</button>`;}
window.toggleOffline=v=>{S.offlinePref=v;save();toast(v?'Préférence hors ligne activée. Tout reste local.':'Préférence hors ligne désactivée.');};
render();

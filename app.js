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
function lessonBlocks(f,d,s,level){
  const specific={
   'Hifz et muraja‘a':['Objectif : consolider Al-Baqarah 26-35, début إِنَّ ٱللَّهَ, sans trou, à rythme lent, normal et de prière.','D’abord la muraja‘a du jour, toujours avant du nouveau. Récite le bloc en entier, note chaque endroit où tu butes, avec le premier mot du verset.','Pièges connus : liaisons entre versets, reprises de respiration au milieu, duo du verset 35. Une respiration n’est pas une hésitation.','Écoute Shuraim, puis récite sans regarder, puis départs aléatoires : on te donne un premier mot, tu continues.','À retenir : maîtriser, pas seulement réciter. Un bloc est consolidé quand tu le récites juste deux fois, à deux jours différents.'],
   'Sarf':['Objectif : les fins de conjugaison, sans voyelles obligatoires. Tu écris les lettres, je corrige la terminaison.','Présent, duo : toujours ـانِ. يَعْلَمَانِ ils deux, تَعْلَمَانِ elles deux et vous deux. تُكَذِّبَانِ dans Ar-Rahman = vous deux, malgré le ت du début.','Présent, elles plusieurs : هنّ + ـنَ, يَعْلَمْنَ. Vous plusieurs femmes : أنتنّ + ـنَ, تَعْلَمْنَ. Le pronom décide, pas seulement la fin.','Présent, ils et vous plusieurs hommes : ـونَ, يَعْلَمُونَ, تَعْلَمُونَ. Passé, ils : ـوا, كَتَبُوا. Ils deux : كَتَبَا. Elles deux : كَتَبَتَا. Vous deux : كَتَبْتُمَا.','Futur : س + présent. سَيَعْلَمَانِ, سَتَعْلَمَانِ, سَيَعْلَمْنَ. À retenir : duo présent = ـانِ, toujours.'],
   'Nahw':['Objectif : reconnaître la phrase nominale et la phrase verbale.','Phrase nominale : elle commence par un nom. اَلْعِلْمُ نُورٌ, la science est une lumière. Premier mot : sujet, deuxième : ce qu’on en dit.','Phrase verbale : elle commence par un verbe. كَتَبَ الطَّالِبُ الدَّرْسَ, l’élève a écrit la leçon. Verbe, puis qui fait l’action, puis quoi.','Méthode : cherche d’abord le verbe. S’il est en premier, phrase verbale. Sinon, phrase nominale.','À retenir : le premier mot donne le type de phrase.'],
  };
  const blocks=specific[s.name]||[
   `Objectif de l’unité : ${s.unit}. Niveau ${level}, à ton rythme, sans année imposée.`,
   `Pourquoi c’est important : ${s.goal}`,
   `Le cours : on avance en petits blocs. D’abord l’idée principale en mots simples, ensuite un exemple concret, ensuite ce qu’il faut retenir, ensuite tu essaies.`,
   `Exemple guidé : prends la première notion de « ${s.unit} », explique-la avec tes mots, puis donne un exemple de ta vie ou de tes études. Si tu sais l’expliquer simplement, tu commences à la maîtriser.`,
   `Erreurs à éviter : aller trop vite, sauter l’exemple, passer au niveau suivant sans maîtrise réelle. Ici, on consolide avant d’avancer.`,
   `À retenir : une notion à la fois, comprise, pratiquée, évaluée. Les unités suivantes se construisent avec le professeur, cours après cours.`,
  ];
  return blocks;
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
if('serviceWorker' in navigator){ addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{})); }
let deferredInstall=null;
addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); deferredInstall=e; });
render();

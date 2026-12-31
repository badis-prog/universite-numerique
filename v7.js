'use strict';
/* ===== Version 7 : journée guidée, muraja'a, arabe du jour, langues, sport, bulletins, PDF locaux.
   Données personnelles : localStorage / IndexedDB sur l'appareil uniquement. Aucune clé, aucun envoi. */
function v7ensure(){ S.v7=S.v7||{}; const v=S.v7; v.day=v.day||{}; v.muraja=v.muraja||{}; v.retests=v.retests||[]; v.arabe=v.arabe||{}; v.langDone=v.langDone||{}; v.reciter=v.reciter||'shuraim'; v.pace=v.pace||'normal'; return v; }
v7ensure();
TABS2[4][2]='Sport'; TABS2[4][1]='🏋️';
const v7day=()=>{ const v=v7ensure(); v.day[today()]=v.day[today()]||{}; return v.day[today()]; };
const addDays=(d,n)=>{ const x=new Date(d+'T12:00:00'); x.setDate(x.getDate()+n); return x.toISOString().slice(0,10); };
const RECITERS={shuraim:['Shuraim (défaut)','Saood_ash-Shuraym_128kbps'],sudais:['Sudais','Abdurrahmaan_As-Sudais_192kbps'],husary:['Al-Husary','Husary_128kbps']};
const ayahUrl=(s,a)=>'https://everyayah.com/data/'+RECITERS[v7ensure().reciter][1]+'/'+String(s).padStart(3,'0')+String(a).padStart(3,'0')+'.mp3';
window.speakV7=(txt,lang)=>{ try{ const u=new SpeechSynthesisUtterance(txt); u.lang=lang; u.rate=0.72; speechSynthesis.cancel(); speechSynthesis.speak(u); toast('Écoute : voix de ton appareil, lente.'); }catch(e){ toast('Voix non disponible sur cet appareil : lis à voix haute.'); } };
function nextBtn(label,onclick){ return `<button class="btn nextstep" onclick="${onclick}">${label} →</button>`; }

/* ---------- Accueil : UN gros bouton Maintenant + journée numérotée ---------- */
function scrHome(){ $('#crumb').textContent='Accueil · Version 7'; const d=v7day();
 const steps=[
  [1,'Muraja‘a du jour','Réciter sans regarder, premier mot affiché, verdict honnête',d.muraja,"go('muraja')"],
  [2,'Arabe du jour','Le duo, هنّ et أنتنّ : leçon, exercices, aide, cases',d.arabe,"go('arabeDay')"],
  [3,'Nouveau passage Coran',d.muraja?'Déverrouillé : muraja‘a du jour finie':'🔒 VERROUILLÉ tant que la muraja‘a du jour n’est pas finie',d.nouveau,d.muraja?"go('nouveau')":"toast('Verrouillé : finis d’abord la muraja‘a du jour, étape 1.')"],
  [4,'Autre matière','Langues, médecine, architecture… une matière au choix',d.autre,"go('autre')"]];
 const next=steps.find(s=>!s[3])||steps[3];
 const kcal=S.meals.filter(x=>x.date===today()).reduce((a,x)=>a+ +x.kcal,0);
 app.innerHTML=`<section class="hero"><div class="arch"><div class="mosque">🕌</div><div class="uni">Al-Ma'rifa<br><b>University</b></div>
 <p class="devise">« Seigneur, augmente-moi en science » · Version 7</p></div>
 <div class="salam"><h1>Salam Badis,</h1><p class="muted">${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}. Tu n’as rien à chercher : appuie sur Maintenant, je te guide dans l’ordre.</p></div></section>
 <button class="btn maintenant" onclick="${next[4]}">▶ MAINTENANT<br><span>Étape ${next[0]} : ${esc(next[1])}</span></button>
 <h2>Ta journée, dans l’ordre</h2>
 ${steps.map(s=>`<button class="row ${s[0]===3&&!d.muraja?'locked':''}" onclick="${s[4]}"><span class="stepnum">${s[3]?'✓':s[0]}</span><span class="tx"><b>${esc(s[1])}</b><span>${esc(s[2])}</span></span><span class="chev">${s[0]===3&&!d.muraja?'🔒':'›'}</span></button>`).join('')}
 <h2>Accès direct</h2>
 ${row('🌍','Langues : parcours guidé','Alphabet et sons, chiffres, jours, mois, couleurs, premiers mots, famille',`go('langues')`)}
 ${row('📊','Bulletins','Mois, trimestre, semestre : depuis tes vraies notes',`go('bulletins')`)}
 ${row('🍽️','Menus simples prise de masse','Menus du jour, journal, poids dans Nutrition',`go('menus')`)}
 ${row('📄','Mes PDF','Ajouter et relire tes PDF, stockés sur ton téléphone',`go('pdfs')`)}
 <p class="muted small">Aujourd’hui : ${kcal} kcal notées, objectif 2 800 à 3 100. Coran d’abord, arabe ensuite, le reste après. Données sur ton téléphone uniquement.</p>`; }
function scrAutre(){ app.innerHTML=head('Étape 4','Autre matière','Une seule matière, fondations d’abord si tu pars de zéro.')+
 row('🌍','Langues : parcours guidé','Alphabet et sons d’abord, audio sur chaque élément',`go('langues')`)+
 FACULTIES.map(f=>row(f.icon,f.name,f.desc,`go('faculty',{fid:'${f.id}'})`)).join('')+
 `<label class="check"><input type="checkbox" ${v7day().autre?'checked':''} onchange="v7check('autre',this.checked)"><span>Étape 4 faite aujourd’hui</span></label>`+
 nextBtn('Retour à l’accueil',"tab('home')"); }
window.v7check=(k,v)=>{ v7day()[k]=v?today():null; save(); toast(v?'Étape cochée. Bien.':'Case décochée.'); render(); };
function scrNouveau(){ const d=v7day();
 if(!d.muraja){ app.innerHTML=head('Étape 3','🔒 Nouveau passage verrouillé','Règle du programme : consolidation d’abord. Aucun nouveau passage tant que la muraja‘a du jour n’est pas finie.')+
  `<div class="card"><p>Ce n’est pas une punition : ce que tu as mémorisé doit devenir solide avant d’ajouter. Finis l’étape 1, le verrou s’ouvre tout seul.</p></div>`+
  nextBtn('Étape 1 : muraja‘a du jour',"go('muraja')"); return; }
 app.innerHTML=head('Étape 3','Nouveau passage Coran','Muraja‘a du jour finie : verrou ouvert. Petit passage, écoute d’abord, puis récitation sans regarder.')+
 `<div class="card"><b>Comment apprendre le nouveau passage</b>
 <p>1. Écoute le passage avec Shuraim, Sudais ou Al-Husary, verset par verset.</p>
 <p>2. Lis dans ton mushaf Dar Al-Ma‘rifa (Hafs, 604 pages), puis ferme et récite.</p>
 <p>3. Relie la fin du passage au début du suivant : c’est la liaison qui casse le plus souvent.</p>
 <p>4. Le passage exact du jour se décide avec ton professeur dans la conversation : l’application ne choisit pas une référence religieuse à sa place.</p></div>`+
 row('📖','Leçon Hifz et muraja‘a','Méthode, consolidation, écoute des récitateurs',`go('unit',{id:'coran|Mémorisation du Coran|Hifz et muraja‘a',level:'Débutant'})`)+
 `<label class="check"><input type="checkbox" ${d.nouveau?'checked':''} onchange="v7check('nouveau',this.checked)"><span>Nouveau passage travaillé aujourd’hui</span></label>`+
 nextBtn('Étape 4 : autre matière',"go('autre')"); }

/* ---------- Muraja'a : passages ~10 versets, premier mot, micro, verdict, retests ---------- */
const allPassages=()=>PASSAGES.concat(PASSAGES_VERIFY);
const passageById=id=>allPassages().find(p=>p.id===id);
function dueRetests(){ const v=v7ensure(); return v.retests.filter(r=>!r.done&&r.due<=today()); }
function scrMuraja(){ const v=v7ensure(), due=dueRetests(), d=v7day();
 const doneCount=Object.keys(v.muraja).filter(k=>v.muraja[k].date===today()).length;
 app.innerHTML=head('Étape 1','Muraja‘a du jour','Récite sans regarder. Le premier mot est affiché, comme tu as mémorisé sans numéros. Rythme : lent, normal, ou comme en prière.')+
 `<div class="card"><b>Programme de consolidation</b><p>Passages mémorisés à consolider, par blocs d’environ 10 versets. Mushaf Dar Al-Ma‘rifa, Hafs, 604 pages. Tajwid : tu le dis maîtrisé, l’application ne juge pas ton tajwid.</p>
 <p>${doneCount} passage(s) récité(s) aujourd’hui. ${due.length?due.length+' retest(s) dû(s) aujourd’hui.':'Aucun retest dû aujourd’hui.'}</p></div>
 <button class="btn maintenant" onclick="randomPassage()">🎲 Départ aléatoire : un passage au hasard</button>
 ${due.length?'<h2>Retests dus, à faire d’abord</h2>'+due.map(r=>{const p=passageById(r.id);return p?row('🔁',p.name+' '+p.from+'-'+p.to,'Premier mot : '+p.first+' · retest J+'+r.gap,`go('passage',{id:'${p.id}'})`):'';}).join(''):''}
 <h2>Tous les passages à consolider</h2>
 ${PASSAGES.map(p=>{const m=v.muraja[p.id];return row(m?'✓':'📖',p.name+' '+p.from+'-'+p.to,'Premier mot : '+p.first+(m?' · dernier verdict : '+m.verdict+' ('+m.date+')':''),`go('passage',{id:'${p.id}'})`);}).join('')}
 <h2>À vérifier avec le professeur</h2>
 <p class="muted">Passages incertains du recensement : on vérifie avant de les compter comme mémorisés.</p>
 ${PASSAGES_VERIFY.map(p=>row('❓',p.name+' '+p.from+'-'+p.to,'Premier mot : '+p.first,`go('passage',{id:'${p.id}'})`)).join('')}
 <label class="check"><input type="checkbox" ${d.muraja?'checked':''} onchange="v7check('muraja',this.checked)"><span>Muraja‘a du jour finie : déverrouille le nouveau passage</span></label>`+
 nextBtn('Étape 2 : arabe du jour',"go('arabeDay')"); }
window.randomPassage=()=>{ const p=PASSAGES[Math.floor(Math.random()*PASSAGES.length)]; go('passage',{id:p.id}); };
let murState=null;
function scrPassage(c){ const p=passageById(c.id); if(!p){ app.innerHTML=head('Muraja‘a','Passage introuvable',''); return; }
 if(!murState||murState.id!==p.id) murState={id:p.id,show:false,transcript:'',compare:null};
 const v=v7ensure();
 app.innerHTML=head('Muraja‘a',p.name+' '+p.from+'-'+p.to,(p.verify?'Passage à vérifier. ':'')+'Récite sans regarder. Premier mot ci-dessous, le texte reste caché jusqu’à ta demande.')+
 `<div class="card firstword"><span class="muted small">Premier mot, ton point de départ</span><div class="ar-big" dir="rtl">${esc(p.first)}</div>
 <p class="muted small">${p.name}, versets ${p.from} à ${p.to} (${p.to-p.from+1} versets)</p></div>
 <div class="card"><b>Rythme de récitation</b><div class="tabs">${[['lent','🐢 Lent'],['normal','Normal'],['priere','🕌 Comme en prière']].map(x=>`<button class="${v.pace===x[0]?'on':''}" onclick="setPace('${x[0]}')">${x[1]}</button>`).join('')}</div>
 <p class="muted small">Changer de rythme révèle les trous : c’est fait exprès. Un passage solide tient aux trois rythmes.</p>
 <label>Récitateur pour écouter et vérifier</label>
 <select onchange="setReciter(this.value)">${Object.entries(RECITERS).map(([k,x])=>`<option value="${k}" ${v.reciter===k?'selected':''}>${x[0]}</option>`).join('')}</select>
 <button class="btn secondary" onclick="playPassage('${p.id}')">🔊 Écouter ce passage, verset par verset (everyayah)</button>
 <p class="muted small">Audio en ligne depuis everyayah.com, pas stocké dans l’application. Sans connexion, récite sans audio et vérifie dans ton mushaf.</p></div>
 <div class="card"><b>🎤 Réciter au micro</b>
 <p>Appuie, récite le passage entier, puis compare. La reconnaissance vocale dépend de ton appareil : sur Safari iPhone elle peut être absente ou limitée, dans ce cas récite à voix haute et donne ton verdict toi-même.</p>
 <button class="btn" onclick="startMic('${p.id}')">🎤 Commencer la récitation</button>
 <div id="micOut">${murState.transcript?'<p dir="rtl" class="ar-mid">'+esc(murState.transcript)+'</p>':'<p class="muted small">Rien entendu pour l’instant.</p>'}</div>
 ${murState.compare?compareHTML(murState.compare):''}
 <p class="muted small">La comparaison signale des mots possiblement oubliés ou changés, à vérifier dans le mushaf. Les erreurs de transcription et les respirations ne comptent pas comme fautes. Elle ne juge pas ton tajwid.</p></div>
 ${p.next?`<div class="card"><b>Liaison</b><p>Enchaîne sans t’arrêter : fin de ce passage, puis début du suivant, premier mot <span dir="rtl" class="ar-mid">${esc(p.next)}</span>. C’est là que ça casse le plus souvent.</p></div>`:''}
 <button class="btn secondary" onclick="togglePassageText()">${murState.show?'Cacher le texte':'Afficher le texte pour vérifier'}</button>
 ${murState.show?`<div class="card course"><div dir="rtl" class="ar-text">${p.verses.map((t,i)=>esc(t)+' <span class="ayahnum">﴿'+(p.from+i)+'﴾</span>').join(' ')}</div></div>`:''}
 <h2>Ton verdict, honnête</h2>
 <div class="grid3">
 <button class="tile" onclick="verdict('${p.id}','fluide')">✓<br>Fluide</button>
 <button class="tile" onclick="verdict('${p.id}','hésitations')">~<br>Hésitations</button>
 <button class="tile" onclick="verdict('${p.id}','perdu')">✕<br>Perdu</button></div>
 <p class="muted small">Le verdict programme les retests J+1, J+3, J+7, J+21 sur ton téléphone. Fluide : retests espacés. Hésitations ou perdu : retour dès demain.</p>`+
 nextBtn('Passage suivant au hasard',"randomPassage()")+
 nextBtn('Étape 2 : arabe du jour',"go('arabeDay')"); }
window.setPace=x=>{ v7ensure().pace=x; save(); render(); };
window.setReciter=x=>{ v7ensure().reciter=x; save(); toast('Récitateur : '+RECITERS[x][0]); };
window.togglePassageText=()=>{ murState.show=!murState.show; render(); };
let audioChain=null;
window.playPassage=id=>{ const p=passageById(id); let a=p.from;
 const play=()=>{ if(a>p.to){ toast('Écoute finie. À toi, sans regarder.'); return; }
  audioChain=new Audio(ayahUrl(p.s,a)); audioChain.playbackRate=v7ensure().pace==='lent'?0.8:1;
  audioChain.onended=()=>{ a++; play(); };
  audioChain.onerror=()=>toast('Audio indisponible : connexion ou fichier everyayah. Vérifie dans ton mushaf.');
  audioChain.play().catch(()=>toast('Lecture bloquée par le navigateur : réappuie sur Écouter.')); };
 play(); toast('Écoute '+RECITERS[v7ensure().reciter][0]+', verset '+a+'…'); };
const normAr=s=>String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064A\s]/g,' ').split(/\s+/).filter(Boolean);
function compareWords(expected,heard){ const E=normAr(expected), H=normAr(heard);
 const dp=Array.from({length:E.length+1},(_,i)=>[i,...Array(H.length).fill(0)]);
 for(let j=0;j<=H.length;j++) dp[0][j]=j;
 for(let i=1;i<=E.length;i++) for(let j=1;j<=H.length;j++) dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(E[i-1]===H[j-1]?0:1));
 const missing=[],changed=[]; let i=E.length,j=H.length;
 while(i>0||j>0){ if(i>0&&j>0&&E[i-1]===H[j-1]){i--;j--;}
  else if(i>0&&j>0&&dp[i][j]===dp[i-1][j-1]+1){ changed.unshift(E[i-1]+' → entendu : '+H[j-1]); i--;j--; }
  else if(i>0&&dp[i][j]===dp[i-1][j]+1){ missing.unshift(E[i-1]); i--; }
  else { j--; } }
 return {total:E.length,heard:H.length,missing:missing.slice(0,25),changed:changed.slice(0,25),score:E.length?Math.max(0,Math.round((1-dp[E.length][H.length]/E.length)*100)):0}; }
function compareHTML(c){ return `<div class="card"><b>Comparaison à vérifier</b>
 <p>Mots entendus : ${c.heard} sur environ ${c.total}. Correspondance approximative : ${c.score} %. Ce n’est pas une note, c’est un signal.</p>
 ${c.missing.length?'<p><b>Mots possiblement oubliés :</b> <span dir="rtl">'+esc(c.missing.join('، '))+'</span></p>':'<p>Aucun mot manquant détecté.</p>'}
 ${c.changed.length?'<p><b>Mots possiblement changés :</b> <span dir="rtl">'+esc(c.changed.join(' ؛ '))+'</span></p>':''}
 <p class="muted small">Vérifie dans ton mushaf avant de conclure : la transcription peut se tromper, tes respirations ne sont pas des hésitations.</p></div>`; }
window.startMic=id=>{ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; const out=$('#micOut');
 if(!SR){ if(out) out.innerHTML='<p><b>Micro de reconnaissance non disponible sur ce navigateur.</b> Sur Safari iPhone, c’est fréquent. Récite à voix haute, affiche le texte après, et donne ton verdict honnête ci-dessous. Rien n’est perdu.</p>'; return; }
 const rec=new SR(); rec.lang='ar-SA'; rec.continuous=true; rec.interimResults=true; let finalTxt='';
 if(out) out.innerHTML='<p>🎤 Je t’écoute… récite le passage entier. Appuie encore une fois sur le bouton quand tu as fini, ou attends la fin automatique.</p>';
 rec.onresult=e=>{ let interim=''; for(const r of e.results){ if(r.isFinal) finalTxt+=r[0].transcript+' '; else interim+=r[0].transcript; }
  if(out) out.innerHTML='<p dir="rtl" class="ar-mid">'+esc(finalTxt+interim)+'</p>'; };
 rec.onerror=e=>{ if(out) out.innerHTML='<p><b>Micro arrêté ('+esc(e.error||'erreur')+').</b> Autorise le micro si Safari le demande, sinon récite à voix haute et verdict manuel ci-dessous.</p>'; };
 rec.onend=()=>{ const p=passageById(id); murState.transcript=finalTxt.trim();
  if(murState.transcript&&p) murState.compare=compareWords(p.verses.join(' '),murState.transcript);
  render(); };
 try{ rec.start(); window._rec=rec; }catch(e){ toast('Micro impossible à démarrer ici. Verdict manuel ci-dessous.'); } };
window.verdict=(id,verdict)=>{ const v=v7ensure(); v.muraja[id]={date:today(),verdict,pace:v.pace};
 v.retests=v.retests.filter(r=>!(r.id===id&&!r.done));
 [1,3,7,21].forEach(g=>v.retests.push({id,due:addDays(today(),g),gap:g,done:false}));
 save(); toast('Verdict enregistré : '+verdict+'. Retests J+1, J+3, J+7, J+21 programmés.'); render(); };

/* ---------- Arabe du jour : duo, هنّ / أنتنّ ---------- */
const ARABE_EXOS=[
 ['Complète : هُما ___ (ils deux écrivent, au présent)','يكتبان','Le duo au présent finit en ـانِ : يكتبانِ. Sans voyelles, يكتبان est accepté.'],
 ['هنّ ou أنتنّ ? « Vous, les filles, vous écrivez »','أنتنّ تكتبن','Vous = أنتنّ, verbe en ـنَ : تكتبنَ. هنّ, c’est elles, on parle d’elles.'],
 ['هنّ ou أنتنّ ? « Elles écrivent »','هنّ يكتبن','Elles = هنّ, verbe يكتبنَ avec ي au début. أنتنّ commence par ت.'],
 ['Complète : أنتما ___ (vous deux lisez)','تقرآن','Vous deux = أنتما, verbe en ـانِ : تقرآنِ. Le duo ne change pas entre masculin et féminin.'],
 ['Complète : هما ___ (elles deux lisent)','تقرآن','Elles deux = هما aussi, verbe تقرآنِ. Le contexte dit si ce sont deux hommes ou deux femmes.'],
 ['Corrige : أنتنّ يكتبن','أنتنّ تكتبن','Avec أنتنّ, le verbe commence par ت : تكتبنَ. يكتبنَ va avec هنّ.']];
let arabeState=null;
function scrArabeDay(){ if(!arabeState) arabeState={answers:{},showHelp:{}};
 const d=v7day();
 app.innerHTML=head('Étape 2','Arabe du jour','Le duo, هنّ et أنتنّ. Leçon d’abord, exercices ensuite, aide après ta réponse, cases à la fin. Sans voyelles obligatoires.')+
 `<div class="card course"><h3 class="course-h4">La leçon : deux personnes, et les fins qui te perturbent</h3>
 <p><b>Le duo</b> parle de exactement deux personnes. Pronom : <span dir="rtl" class="ar-mid">هُما</span> (eux deux / elles deux), <span dir="rtl" class="ar-mid">أَنتُما</span> (vous deux). Le verbe au présent finit en <b>ـانِ</b> : <span dir="rtl" class="ar-mid">يَكتُبانِ</span> ils deux écrivent, <span dir="rtl" class="ar-mid">تَقرَآنِ</span> vous deux lisez.</p>
 <p>Exemple coranique à ancrer : <span dir="rtl" class="ar-mid">فَبِأَيِّ آلاءِ رَبِّكُما تُكَذِّبانِ</span> dans Ar-Rahman. Ce <span dir="rtl" class="ar-mid">ـانِ</span> final, c’est le duo : vous deux, hommes et djinns, démentez. Quand tu hésites, repense à <span dir="rtl" class="ar-mid">تُكَذِّبانِ</span>.</p>
 <div class="tablewrap"><table class="coursetable"><tr><th>Qui</th><th>Pronom</th><th>Verbe كتب au présent</th><th>Repère</th></tr>
 <tr><td>Ils deux / elles deux</td><td class="ar-cell">هُما</td><td class="ar-cell">يَكتُبانِ / تَكتُبانِ</td><td>fin ـانِ</td></tr>
 <tr><td>Vous deux</td><td class="ar-cell">أَنتُما</td><td class="ar-cell">تَكتُبانِ</td><td>fin ـانِ</td></tr>
 <tr><td>Elles (3 et plus)</td><td class="ar-cell">هُنَّ</td><td class="ar-cell">يَكتُبنَ</td><td>ي au début, fin ـنَ</td></tr>
 <tr><td>Vous, les filles (3 et plus)</td><td class="ar-cell">أَنتُنَّ</td><td class="ar-cell">تَكتُبنَ</td><td>ت au début, fin ـنَ</td></tr></table></div>
 <p><b>هنّ contre أنتنّ, le piège :</b> les deux finissent en ـنَ au verbe. La différence est au début : <span dir="rtl" class="ar-mid">هُنَّ يَكتُبنَ</span> elles écrivent, on parle d’elles. <span dir="rtl" class="ar-mid">أَنتُنَّ تَكتُبنَ</span> vous écrivez, on vous parle. ي = elles, ت = vous.</p>
 <p><b>Ne pas mélanger :</b> duo = ـانِ, toujours deux personnes. Féminin pluriel = ـنَ, trois et plus. Si tu vois ـانِ, cherche les deux personnes. Si tu vois ـنَ, cherche le groupe de femmes.</p>
 <button class="btn secondary" onclick="speakV7('هما يكتبان. أنتما تكتبان. هن يكتبن. أنتن تكتبن.','ar')">🔊 Écouter les quatre formes, voix de l’appareil</button></div>
 <h2>Exercices, tu essaies d’abord</h2>
 ${ARABE_EXOS.map((e,i)=>`<div class="card"><b>Exercice ${i+1}</b><p>${esc(e[0])}</p>
 <label>Ta réponse, sans voyelles si tu veux</label><input id="ar-${i}" value="${esc(arabeState.answers[i]||'')}" placeholder="Écris ta réponse">
 <button class="btn secondary" onclick="checkArabe(${i})">Vérifier</button>
 <div id="ar-out-${i}">${arabeState.showHelp[i]?'<p><b>Correction :</b> <span dir="rtl" class="ar-mid">'+esc(e[1])+'</span><br>'+esc(e[2])+'</p>':''}</div></div>`).join('')}
 <h2>Ensuite : aide du professeur</h2>
 ${row('👨‍🏫','Bloqué ? Question au professeur','Sauvegardée ici, copiée pour Muse',`go('prof',{id:'arabe|Sarf (morphologie)|Sarf'})`)}
 ${row('📖','Leçon Sarf complète','Duo, fins, conjugaison développée',`go('unit',{id:'arabe|Sarf (morphologie)|Sarf',level:'Débutant'})`)}
 <h2>À la toute fin : cocher</h2>
 <label class="check"><input type="checkbox" ${d.arabe?'checked':''} onchange="v7check('arabe',this.checked)"><span>Leçon lue et exercices essayés</span></label>`+
 nextBtn(d.muraja?'Étape 3 : nouveau passage déverrouillé':'Étape 3 verrouillée : retour muraja‘a',d.muraja?"go('nouveau')":"go('muraja')"); }
window.checkArabe=i=>{ const val=($('#ar-'+i).value||'').trim(); arabeState.answers[i]=val;
 if(!val){ toast('Écris d’abord ta réponse, même fausse.'); return; }
 arabeState.showHelp[i]=true; const out=$('#ar-out-'+i); const e=ARABE_EXOS[i];
 const ok=normAr(val).join(' ')===normAr(e[1]).join(' ');
 if(out) out.innerHTML='<p><b>'+(ok?'Juste. Bien.':'Pas encore, regarde la correction.')+'</b> <span dir="rtl" class="ar-mid">'+esc(e[1])+'</span><br>'+esc(e[2])+'</p>'; };

/* ---------- Langues : parcours alphabet/sons -> famille, audio chaque élément ---------- */
const LANG_STEPS=['Alphabet et sons','Chiffres','Jours','Mois','Couleurs','Premiers mots','Famille'];
const P=s=>s.split(';').map(x=>x.split('|'));
const LANGS={
'Anglais':{code:'en-GB',steps:[
 P('A|é|lettre A;B|bi|lettre B;C|si|lettre C;D|di|lettre D;E|i|lettre E;F|èf|lettre F;G|dji|lettre G;H|éïtch|lettre H;I|aï|lettre I;J|djé|lettre J;K|ké|lettre K;L|èl|lettre L;M|èm|lettre M;N|èn|lettre N;O|o|lettre O;P|pi|lettre P;Q|kiou|lettre Q;R|ar|lettre R;S|ès|lettre S;T|ti|lettre T;U|iou|lettre U;V|vi|lettre V;W|deubeul-iou|lettre W;X|èks|lettre X;Y|ouaï|lettre Y;Z|zèd|lettre Z'),
 P('zero||zéro;one||un;two||deux;three||trois;four||quatre;five||cinq;six||six;seven||sept;eight||huit;nine||neuf;ten||dix'),
 P('Monday||lundi;Tuesday||mardi;Wednesday||mercredi;Thursday||jeudi;Friday||vendredi;Saturday||samedi;Sunday||dimanche'),
 P('January||janvier;February||février;March||mars;April||avril;May||mai;June||juin;July||juillet;August||août;September||septembre;October||octobre;November||novembre;December||décembre'),
 P('black||noir;white||blanc;blue||bleu;yellow||jaune;orange||orange;pink||rose;grey||gris;brown||marron'),
 P('hello||bonjour;thank you||merci;yes||oui;no||non;please||s’il vous plaît;water||eau;house||maison;book||livre;today||aujourd’hui;tomorrow||demain'),
 P('mother||mère;father||père;brother||frère;sister||sœur;son||fils;daughter||fille;family||famille;child||enfant')]},
'Espagnol':{code:'es-ES',steps:[
 P('A|a|lettre A;B|bé|lettre B;C|sé|lettre C;D|dé|lettre D;E|é|lettre E;F|éfé|lettre F;G|khé|lettre G;H|atché|lettre H, muette;I|i|lettre I;J|khota|lettre J;K|ka|lettre K;L|élé|lettre L;M|émé|lettre M;N|éné|lettre N;Ñ|égné|lettre Ñ, comme gn;O|o|lettre O;P|pé|lettre P;Q|kou|lettre Q;R|érré|lettre R roulée;S|éssé|lettre S;T|té|lettre T;U|ou|lettre U;V|ouvé|lettre V;W|ouvé doblé|lettre W;X|ékis|lettre X;Y|i griéga|lettre Y;Z|séta|lettre Z'),
 P('cero||zéro;uno||un;dos||deux;tres||trois;cuatro||quatre;cinco||cinq;seis||six;siete||sept;ocho||huit;nueve||neuf;diez||dix'),
 P('lunes||lundi;martes||mardi;miércoles||mercredi;jueves||jeudi;viernes||vendredi;sábado||samedi;domingo||dimanche'),
 P('enero||janvier;febrero||février;marzo||mars;abril||avril;mayo||mai;junio||juin;julio||juillet;agosto||août;septiembre||septembre;octubre||octobre;noviembre||novembre;diciembre||décembre'),
 P('negro||noir;blanco||blanc;azul||bleu;amarillo||jaune;naranja||orange;rosa||rose;gris||gris;marrón||marron'),
 P('hola||bonjour;gracias||merci;sí||oui;no||non;por favor||s’il vous plaît;agua||eau;casa||maison;libro||livre;hoy||aujourd’hui;mañana||demain'),
 P('madre||mère;padre||père;hermano||frère;hermana||sœur;hijo||fils;hija||fille;familia||famille;niño||enfant')]},
'Allemand':{code:'de-DE',steps:[
 P('A|a|lettre A;B|bé|lettre B;C|tsé|lettre C;D|dé|lettre D;E|é|lettre E;F|èf|lettre F;G|gué|lettre G;H|ha|lettre H;I|i|lettre I;J|yot|lettre J, son y;K|ka|lettre K;L|èl|lettre L;M|èm|lettre M;N|èn|lettre N;O|o|lettre O;P|pé|lettre P;Q|kou|lettre Q;R|èr|lettre R;S|ès|lettre S;T|té|lettre T;U|ou|lettre U;V|fao|lettre V, son f;W|vé|lettre W, son v;X|iks|lettre X;Y|upsilon|lettre Y;Z|tsèt|lettre Z, son ts;Ä|è long|lettre Ä;Ö|eu|lettre Ö;Ü|u français|lettre Ü;ß|ès-tsèt|lettre ß, ss dur'),
 P('null||zéro;eins||un;zwei||deux;drei||trois;vier||quatre;fünf||cinq;sechs||six;sieben||sept;acht||huit;neun||neuf;zehn||dix'),
 P('Montag||lundi;Dienstag||mardi;Mittwoch||mercredi;Donnerstag||jeudi;Freitag||vendredi;Samstag||samedi;Sonntag||dimanche'),
 P('Januar||janvier;Februar||février;März||mars;April||avril;Mai||mai;Juni||juin;Juli||juillet;August||août;September||septembre;Oktober||octobre;November||novembre;Dezember||décembre'),
 P('schwarz||noir;weiß||blanc;blau||bleu;gelb||jaune;orange||orange;rosa||rose;grau||gris;braun||marron'),
 P('hallo||bonjour;danke||merci;ja||oui;nein||non;bitte||s’il vous plaît;Wasser||eau;Haus||maison;Buch||livre;heute||aujourd’hui;morgen||demain'),
 P('Mutter||mère;Vater||père;Bruder||frère;Schwester||sœur;Sohn||fils;Tochter||fille;Familie||famille;Kind||enfant')]},
'Italien':{code:'it-IT',steps:[
 P('A|a|lettre A;B|bi|lettre B;C|tchi|lettre C;D|di|lettre D;E|é|lettre E;F|èffé|lettre F;G|dji|lettre G;H|akka|lettre H, muette;I|i|lettre I;L|èllé|lettre L;M|èmmé|lettre M;N|ènnè|lettre N;O|o|lettre O;P|pi|lettre P;Q|kou|lettre Q;R|èrré|lettre R roulée;S|èssé|lettre S;T|ti|lettre T;U|ou|lettre U;V|vou|lettre V;Z|dzéta|lettre Z'),
 P('zero||zéro;uno||un;due||deux;tre||trois;quattro||quatre;cinque||cinq;sei||six;sette||sept;otto||huit;nove||neuf;dieci||dix'),
 P('lunedì||lundi;martedì||mardi;mercoledì||mercredi;giovedì||jeudi;venerdì||vendredi;sabato||samedi;domenica||dimanche'),
 P('gennaio||janvier;febbraio||février;marzo||mars;aprile||avril;maggio||mai;giugno||juin;luglio||juillet;agosto||août;settembre||septembre;ottobre||octobre;novembre||novembre;dicembre||décembre'),
 P('nero||noir;bianco||blanc;blu||bleu;giallo||jaune;arancione||orange;rosa||rose;grigio||gris;marrone||marron'),
 P('ciao||bonjour;grazie||merci;sì||oui;no||non;per favore||s’il vous plaît;acqua||eau;casa||maison;libro||livre;oggi||aujourd’hui;domani||demain'),
 P('madre||mère;padre||père;fratello||frère;sorella||sœur;figlio||fils;figlia||fille;famiglia||famille;bambino||enfant')]},
'Russe':{code:'ru-RU',steps:[
 P('А а|a|lettre A;Б б|bé|lettre B;В в|vé|lettre V;Г г|gué|lettre G;Д д|dé|lettre D;Е е|yé|lettre Ye;Ё ё|yo|lettre Yo;Ж ж|jé|lettre J dur;З з|zé|lettre Z;И и|i|lettre I;Й й|i court|lettre Y court;К к|ka|lettre K;Л л|èl|lettre L;М м|èm|lettre M;Н н|èn|lettre N;О о|o|lettre O;П п|pé|lettre P;Р р|èr|lettre R roulée;С с|ès|lettre S;Т т|té|lettre T;У у|ou|lettre Ou;Ф ф|èf|lettre F;Х х|kha|lettre Kh;Ц ц|tsé|lettre Ts;Ч ч|tché|lettre Tch;Ш ш|cha|lettre Ch;Щ щ|chtcha|lettre Chtch;Ъ ъ|dur|signe dur;Ы ы|y dur|lettre Y dur;Ь ь|mou|signe mou;Э э|è|lettre E ouvert;Ю ю|you|lettre You;Я я|ya|lettre Ya'),
 P('ноль|nol|zéro;один|adin|un;два|dva|deux;три|tri|trois;четыре|tchetyre|quatre;пять|piat|cinq;шесть|chest|six;семь|sem|sept;восемь|vosem|huit;девять|deviat|neuf;десять|desiat|dix'),
 P('понедельник|panedelnik|lundi;вторник|vtornik|mardi;среда|sreda|mercredi;четверг|tchetverg|jeudi;пятница|piatnitsa|vendredi;суббота|soubbota|samedi;воскресенье|voskresenie|dimanche'),
 P('январь|ianvar|janvier;февраль|fevral|février;март|mart|mars;апрель|aprel|avril;май|maï|mai;июнь|iyoun|juin;июль|iyoul|juillet;август|avgoust|août;сентябрь|sentiabr|septembre;октябрь|oktiabr|octobre;ноябрь|noiabr|novembre;декабрь|dekabr|décembre'),
 P('чёрный|tchorny|noir;белый|bely|blanc;синий|sini|bleu;жёлтый|jolty|jaune;оранжевый|aranjevy|orange;розовый|rozovy|rose;серый|sery|gris;коричневый|koritchnevy|marron'),
 P('привет|privet|bonjour;спасибо|spasiba|merci;да|da|oui;нет|net|non;пожалуйста|pajalouïsta|s’il vous plaît;вода|vada|eau;дом|dom|maison;книга|kniga|livre;сегодня|sevodnia|aujourd’hui;завтра|zaftra|demain'),
 P('мать|mat|mère;отец|atets|père;брат|brat|frère;сестра|sestra|sœur;сын|syn|fils;дочь|dotch|fille;семья|semia|famille;ребёнок|rebionok|enfant')]},
'Japonais':{code:'ja-JP',steps:[
 P('あ|a|signe a;い|i|signe i;う|u|signe u;え|e|signe e;お|o|signe o;か|ka|signe ka;き|ki|signe ki;く|ku|signe ku;け|ke|signe ke;こ|ko|signe ko;さ|sa|signe sa;し|shi|signe shi;す|su|signe su;せ|se|signe se;そ|so|signe so;た|ta|signe ta;ち|chi|signe chi;つ|tsu|signe tsu;て|te|signe te;と|to|signe to;な|na|signe na;に|ni|signe ni;ぬ|nu|signe nu;ね|ne|signe ne;の|no|signe no;は|ha|signe ha;ひ|hi|signe hi;ふ|fu|signe fu;へ|he|signe he;ほ|ho|signe ho;ま|ma|signe ma;み|mi|signe mi;む|mu|signe mu;め|me|signe me;も|mo|signe mo;や|ya|signe ya;ゆ|yu|signe yu;よ|yo|signe yo;ら|ra|signe ra;り|ri|signe ri;る|ru|signe ru;れ|re|signe re;ろ|ro|signe ro;わ|wa|signe wa;を|wo|signe wo;ん|n|signe n'),
 P('ゼロ|zero|zéro;いち|ichi|un;に|ni|deux;さん|san|trois;よん|yon|quatre;ご|go|cinq;ろく|roku|six;なな|nana|sept;はち|hachi|huit;きゅう|kyuu|neuf;じゅう|juu|dix'),
 P('げつようび|getsuyoubi|lundi;かようび|kayoubi|mardi;すいようび|suiyoubi|mercredi;もくようび|mokuyoubi|jeudi;きんようび|kinyoubi|vendredi;どようび|doyoubi|samedi;にちようび|nichiyoubi|dimanche'),
 P('いちがつ|ichigatsu|janvier;にがつ|nigatsu|février;さんがつ|sangatsu|mars;しがつ|shigatsu|avril;ごがつ|gogatsu|mai;ろくがつ|rokugatsu|juin;しちがつ|shichigatsu|juillet;はちがつ|hachigatsu|août;くがつ|kugatsu|septembre;じゅうがつ|juugatsu|octobre;じゅういちがつ|juuichigatsu|novembre;じゅうにがつ|juunigatsu|décembre'),
 P('くろ|kuro|noir;しろ|shiro|blanc;あお|ao|bleu;きいろ|kiiro|jaune;オレンジ|orenji|orange;ピンク|pinku|rose;はいいろ|haiiro|gris;ちゃいろ|chairo|marron'),
 P('こんにちは|konnichiwa|bonjour;ありがとう|arigatou|merci;はい|hai|oui;いいえ|iie|non;おねがいします|onegaishimasu|s’il vous plaît;みず|mizu|eau;いえ|ie|maison;ほん|hon|livre;きょう|kyou|aujourd’hui;あした|ashita|demain'),
 P('はは|haha|mère;ちち|chichi|père;きょうだい|kyoudai|frère;しまい|shimai|sœur;むすこ|musuko|fils;むすめ|musume|fille;かぞく|kazoku|famille;こども|kodomo|enfant')]},
'Mandarin':{code:'zh-CN',steps:[
 P('b|bo|son b;p|po|son p, soufflé;m|mo|son m;f|fo|son f;d|de|son d;t|te|son t, soufflé;n|ne|son n;l|le|son l;g|ge|son g;k|ke|son k, soufflé;h|he|son h;j|ji|son dj doux;q|qi|son tch soufflé;x|xi|son ch doux;zh|zhi|son dj rétroflexe;ch|chi|son tch rétroflexe;sh|shi|son ch rétroflexe;r|ri|son r;z|zi|son dz;c|ci|son ts;s|si|son s;a|a|voyelle a;o|o|voyelle o;e|e|voyelle e;i|i|voyelle i;u|u|voyelle ou;ü|yu|voyelle u français'),
 P('零|líng|zéro;一|yī|un;二|èr|deux;三|sān|trois;四|sì|quatre;五|wǔ|cinq;六|liù|six;七|qī|sept;八|bā|huit;九|jiǔ|neuf;十|shí|dix'),
 P('星期一|xīngqī yī|lundi;星期二|xīngqī èr|mardi;星期三|xīngqī sān|mercredi;星期四|xīngqī sì|jeudi;星期五|xīngqī wǔ|vendredi;星期六|xīngqī liù|samedi;星期日|xīngqī rì|dimanche'),
 P('一月|yīyuè|janvier;二月|èryuè|février;三月|sānyuè|mars;四月|sìyuè|avril;五月|wǔyuè|mai;六月|liùyuè|juin;七月|qīyuè|juillet;八月|bāyuè|août;九月|jiǔyuè|septembre;十月|shíyuè|octobre;十一月|shíyīyuè|novembre;十二月|shí’èryuè|décembre'),
 P('黑色|hēisè|noir;白色|báisè|blanc;蓝色|lánsè|bleu;黄色|huángsè|jaune;橙色|chéngsè|orange;粉色|fěnsè|rose;灰色|huīsè|gris;棕色|zōngsè|marron'),
 P('你好|nǐ hǎo|bonjour;谢谢|xièxie|merci;是|shì|oui;不|bù|non;请|qǐng|s’il vous plaît;水|shuǐ|eau;家|jiā|maison;书|shū|livre;今天|jīntiān|aujourd’hui;明天|míngtiān|demain'),
 P('母亲|mǔqīn|mère;父亲|fùqīn|père;兄弟|xiōngdì|frère;姐妹|jiěmèi|sœur;儿子|érzi|fils;女儿|nǚ’ér|fille;家人|jiārén|famille;孩子|háizi|enfant')]}
};
function scrLangues(){ app.innerHTML=head('Langues','Parcours langues','Ordre fixe, jamais au hasard : alphabet et sons, chiffres, jours, mois, couleurs, premiers mots, famille. Audio sur chaque élément.')+
 Object.keys(LANGS).map(n=>row('🌍',n,n==='Allemand'?'Alphabet complet mis en avant, ä ö ü ß inclus':'Parcours en 7 étapes, audio lent',`go('langue',{name:'${n}'})`)).join('')+
 nextBtn('Retour à la journée',"tab('home')"); }
function scrLangue(c){ const L=LANGS[c.name], v=v7ensure();
 app.innerHTML=head('Langue',c.name,'Suis les étapes dans l’ordre. Écoute, répète à voix haute, puis test.')+
 LANG_STEPS.map((s,i)=>{ const done=v.langDone[c.name+'|'+i];
  return `<button class="row" onclick="go('langStep',{name:'${c.name}',step:${i}})"><span class="stepnum">${done?'✓':i+1}</span><span class="tx"><b>${esc(s)}</b><span>${L.steps[i].length} élément(s), audio sur chacun</span></span><span class="chev">›</span></button>`; }).join('')+
 row('📖','Leçon complète '+c.name,'Cours développé de la matière, fondations d’abord',`go('unit',{id:'langues|${c.name}|${c.name}',level:'Débutant'})`)+
 nextBtn('Retour aux langues',"go('langues')"); }
function scrLangStep(c){ const L=LANGS[c.name], items=L.steps[c.step];
 app.innerHTML=head(c.name,'Étape '+(c.step+1)+' : '+LANG_STEPS[c.step],'Écoute chaque élément, répète à voix haute. Voix de ton appareil, lente. Si la voix de cette langue manque, la romanisation t’aide.')+
 items.map(it=>`<div class="row"><span class="tx"><b style="font-size:21px">${esc(it[0])}</b><span>${it[1]?'Se lit : '+esc(it[1])+' · ':''}${esc(it[2])}</span></span>
 <button class="btn secondary audiov7" onclick="speakV7('${esc(it[0]).replace(/'/g,"\\'")}','${L.code}')" aria-label="Écouter ${esc(it[0])}">🔊 Écouter</button></div>`).join('')+
 `<button class="btn" onclick="go('langTest',{name:'${c.name}',step:${c.step}})">Test écoute et sens, noté →</button>`+
 (c.step<6?nextBtn('Étape suivante : '+LANG_STEPS[c.step+1],`go('langStep',{name:'${c.name}',step:${c.step+1}})`):nextBtn('Parcours fini : retour langues',"go('langues')")); }
let langTest=null;
function scrLangTest(c){ const L=LANGS[c.name], items=L.steps[c.step];
 if(!langTest||langTest.key!==c.name+c.step){ const qs=[...items].sort(()=>Math.random()-0.5).slice(0,Math.min(8,items.length)).map(it=>{
   const wrong=items.filter(x=>x!==it).sort(()=>Math.random()-0.5).slice(0,2);
   const choices=[it,...wrong].sort(()=>Math.random()-0.5);
   return {it,choices,listen:Math.random()<0.5}; });
  langTest={key:c.name+c.step,i:0,answers:[],qs,saved:false}; }
 const q=langTest.qs[langTest.i];
 if(!q){ const good=langTest.answers.filter((a,i)=>langTest.qs[i].choices[a]===langTest.qs[i].it).length;
  const note=Math.round(good/langTest.qs.length*20*2)/2;
  if(!langTest.saved){ S.quiz.push({id:uid(),date:today(),subject:c.name,level:LANG_STEPS[c.step],note,good,total:langTest.qs.length});
   v7ensure().langDone[c.name+'|'+c.step]=today(); save(); langTest.saved=true; }
  app.innerHTML=head('Test','Résultat '+c.name,LANG_STEPS[c.step])+
  `<div class="card" style="text-align:center"><b style="font-size:44px;color:var(--navy)">${note}/20</b><p>${good} bonne(s) réponse(s) sur ${langTest.qs.length}. Note dans ton bulletin réel.</p></div>`+
  langTest.qs.map((x,i)=>`<div class="card"><b>${esc(x.it[0])}</b>${x.it[1]?' ('+esc(x.it[1])+')':''} = ${esc(x.it[2])}<br>Ta réponse : ${esc(x.choices[langTest.answers[i]][2])}</div>`).join('')+
  (c.step<6?nextBtn('Étape suivante : '+LANG_STEPS[c.step+1],`langTest=null;go('langStep',{name:'${c.name}',step:${c.step+1}})`):nextBtn('Retour aux langues',"langTest=null;go('langues')")); return; }
 app.innerHTML=head('Test '+c.name,'Question '+(langTest.i+1)+' / '+langTest.qs.length,LANG_STEPS[c.step])+
 (q.listen?`<div class="card"><p><b>Écoute, puis choisis le sens.</b></p><button class="btn" onclick="speakV7('${esc(q.it[0]).replace(/'/g,"\\'")}','${L.code}')">🔊 Écouter</button></div>`
  :`<div class="card"><p>Que veut dire <b style="font-size:24px">${esc(q.it[0])}</b>${q.it[1]?' ('+esc(q.it[1])+')':''} ?</p></div>`)+
 q.choices.map((ch,i)=>`<button class="choice" onclick="answerLang(${i})">${esc(ch[2])}</button>`).join(''); }
window.answerLang=i=>{ langTest.answers.push(i); langTest.i++; render(); };

/* ---------- Bulletins mois / trimestre / semestre, notes réelles ---------- */
function periodNotes(months){ const from=addDays(today(),-months*30); return S.quiz.filter(q=>q.date>=from); }
function bulletinBlock(title,notes){ const by={}; notes.forEach(q=>{(by[q.subject]=by[q.subject]||[]).push(q.note);});
 const m=avg(notes.map(q=>q.note));
 return `<div class="card"><h3 class="course-h4">${title}</h3>
 ${notes.length?`<p><b>Moyenne générale : ${m}/20</b> sur ${notes.length} évaluation(s).</p>
 <div class="tablewrap"><table class="coursetable"><tr><th>Matière</th><th>Notes</th><th>Moyenne</th></tr>
 ${Object.entries(by).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v.join(', ')}</td><td><b>${avg(v)}/20</b></td></tr>`).join('')}</table></div>`
 :'<p>Aucune note sur cette période. Rien d’inventé : fais une évaluation, elle apparaîtra ici.</p>'}</div>`; }
function scrBulletins(){ app.innerHTML=head('Bulletins','Mes bulletins','Calculés depuis tes vraies notes uniquement. Partiels : les tests notés de chaque matière comptent dans ces moyennes.')+
 bulletinBlock('Bulletin du mois, 30 derniers jours',periodNotes(1))+
 bulletinBlock('Bulletin du trimestre, 90 derniers jours',periodNotes(3))+
 bulletinBlock('Bulletin du semestre, 180 derniers jours',periodNotes(6))+
 row('📊','Mes résultats','Moyenne générale, par faculté, évolution',`go('results')`)+
 nextBtn('Retour à l’accueil',"tab('home')"); }

/* ---------- Sport : bonhomme animé maison + barres, prise de masse ---------- */
function figureSVG(kind){ const barres=kind==='barres';
 return `<figure class="schema sportfig"><figcaption><b>${barres?'Tractions aux barres, quand tu auras des barres':'Pompes à la maison, sans matériel'}</b></figcaption>
 <svg viewBox="0 0 320 170" role="img" aria-label="Bonhomme animé ${barres?'tractions':'pompes'}">
 ${barres?'<line x1="60" y1="28" x2="260" y2="28" stroke="#8a6d12" stroke-width="7" stroke-linecap="round"/><line x1="60" y1="28" x2="60" y2="155" stroke="#0b2447" stroke-width="6"/><line x1="260" y1="28" x2="260" y2="155" stroke="#0b2447" stroke-width="6"/>':'<line x1="25" y1="148" x2="295" y2="148" stroke="#8a6d12" stroke-width="6" stroke-linecap="round"/>'}
 <g class="${barres?'pullanim':'pushanim'}" stroke="#0b2447" stroke-width="9" stroke-linecap="round" fill="none">
 ${barres?'<circle cx="160" cy="62" r="15" fill="#c9a227" stroke="none"/><path d="M160 77 L160 118 M160 84 L128 30 M160 84 L192 30 M160 118 L146 150 M160 118 L176 150"/>'
 :'<circle cx="92" cy="86" r="15" fill="#c9a227" stroke="none"/><path d="M104 94 L205 122 M112 100 L100 146 M205 122 L268 142 M205 122 L252 146"/>'}
 </g></svg><p class="schema-leg">${barres?'Montée contrôlée, descente lente. Marqué « quand barres » : pas encore, poids du corps à la maison d’abord.':'Corps droit, descente contrôlée, pousse sans cambrer. Épaule droite : amplitude sans douleur.'}</p></figure>`; }
function scrTrain(){ app.innerHTML=head('Sport','🏋️ Sport','Prise de masse : 1,79 m, environ 63 kg, cible 73-75 kg sec. Poids du corps à la maison, pas encore de barres. Douleur : on adapte, on ne force pas.')+
 figureSVG('maison')+figureSVG('barres')+
 `<div class="card"><b>Programme prise de masse, semaine type</b>
 <p><b>Mardi :</b> séance A, pecs bras abdos. <b>Jeudi :</b> séance B, dos épaules fessiers. <b>Samedi :</b> séance C, jambes pecs abdos. <b>Dimanche :</b> five. Repos les autres jours, manger et dormir font partie du programme.</p>
 <p>Progression simple : quand tu dépasses le haut de la fourchette de répétitions sur toutes les séries, ajoute une série ou ralentis la descente. Note chaque séance, c’est ta preuve.</p></div>
 <h2>Programmes</h2>`+Object.entries(SESSIONS).map(([k,v])=>row('🏋️','Programme '+k,v.join(', '),`go('session',{k:'${k}'})`)).join('')+
 `<h2>Exercices par catégorie</h2>`+Object.keys(EXERCISES).map(cat=>row('›',cat,EXERCISES[cat].length+' exercices détaillés',`go('excat',{cat:'${cat}'})`)).join('')+
 `<h2>À la toute fin : historique</h2>`+(S.training.length?[...S.training].reverse().slice(0,10).map(t=>`<div class="card"><b>${esc(t.name)}</b> · ${esc(t.date)}<br>${esc(t.detail)}</div>`).join(''):'<div class="card">Aucune séance notée. La première compte double.</div>')+
 nextBtn('Menus prise de masse',"go('menus')"); }

/* ---------- Menus simples ---------- */
const MENUS=[
 ['Jour simple 1','Petit-déjeuner : œufs, pain, fromage. Déjeuner : poulet, riz, légumes, huile d’olive. Goûter : shake habituel. Dîner : pâtes, thon ou viande hachée, sauce tomate.','Environ 2 900 kcal, estimation'],
 ['Jour simple 2','Petit-déjeuner : lait, céréales, beurre de cacahuète. Déjeuner : bœuf, semoule, légumes. Goûter : shake habituel. Dîner : omelette, pommes de terre, salade.','Environ 3 000 kcal, estimation'],
 ['Jour simple 3','Petit-déjeuner : œufs brouillés, pain complet. Déjeuner : poisson, riz, légumes. Goûter : yaourt grec, miel, noix. Dîner : poulet, pâtes, crème légère.','Environ 2 850 kcal, estimation'],
 ['Jour flemme','Shake habituel, sandwich poulet fromage, pâtes beurre parmesan, lait avant de dormir. Mieux vaut simple et mangé que parfait et sauté.','Environ 2 800 kcal, estimation']];
function scrMenus(){ app.innerHTML=head('Nutrition','Menus simples','Prise de masse, objectif 2 800 à 3 100 kcal. Chiffres en estimations, à ajuster selon ta pesée hebdomadaire.')+
 MENUS.map(m=>`<div class="card"><b>${esc(m[0])}</b><p>${esc(m[1])}</p><p class="muted small">${esc(m[2])}. Sans flocons d’avoine ni pois chiches, comme tu n’aimes pas.</p></div>`).join('')+
 row('🍎','Journal et poids','Noter repas, shake, pesée du jour',`tab('nutri')`)+
 nextBtn('Retour à l’accueil',"tab('home')"); }

/* ---------- Bibliothèque PDF IndexedDB, sur l'appareil ---------- */
function idb(){ return new Promise((res,rej)=>{ const r=indexedDB.open('almarifa-pdf',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('pdfs',{keyPath:'id'});
 r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); }
async function idbAll(){ const db=await idb(); return new Promise((res,rej)=>{ const q=db.transaction('pdfs').objectStore('pdfs').getAll();
 q.onsuccess=()=>res(q.result||[]); q.onerror=()=>rej(q.error); }); }
function scrPdfs(){ app.innerHTML=head('Bibliothèque','Mes PDF','Tes PDF restent sur ton téléphone, dans le navigateur (IndexedDB). Rien n’est publié, rien n’est envoyé. Lisibles hors connexion après ajout.')+
 `<label>Ajouter un PDF depuis tes fichiers</label><input type="file" accept="application/pdf" onchange="addPdf(this)">
 <div id="pdfList"><div class="card">Chargement de tes PDF…</div></div>
 <p class="muted small">Limite honnête : si tu effaces les données du navigateur ou changes de téléphone sans export, les PDF locaux partent avec. Garde les originaux dans tes fichiers.</p>`+
 nextBtn('Retour bibliothèque',"tab('lib')"); refreshPdfs(); }
async function refreshPdfs(){ const el=$('#pdfList'); if(!el) return;
 try{ const items=await idbAll();
  el.innerHTML=items.length?items.map(x=>`<div class="row"><span class="ic">📄</span><span class="tx"><b>${esc(x.title)}</b><span>${Math.round(x.size/1024)} Ko · ajouté le ${esc(x.date)}</span></span>
   <button class="btn secondary audiov7" onclick="openPdf('${x.id}')">Lire</button>
   <button class="btn secondary audiov7" onclick="delPdf('${x.id}')">Supprimer</button></div>`).join('')
  :'<div class="card">Aucun PDF ajouté pour l’instant. Choisis un fichier ci-dessus, il restera ici hors connexion.</div>';
 }catch(e){ el.innerHTML='<div class="card">Stockage PDF indisponible sur ce navigateur. Tes PDF restent dans tes fichiers, catalogue dans Bibliothèque.</div>'; } }
window.addPdf=async input=>{ const f=input.files[0]; if(!f) return;
 try{ const db=await idb(); const item={id:uid(),title:f.name,size:f.size,date:today(),blob:f};
  await new Promise((res,rej)=>{ const q=db.transaction('pdfs','readwrite').objectStore('pdfs').put(item); q.onsuccess=res; q.onerror=()=>rej(q.error); });
  toast('PDF ajouté sur ton téléphone.'); refreshPdfs();
 }catch(e){ toast('Ajout impossible ici : fichier trop gros ou stockage refusé.'); } };
window.openPdf=async id=>{ try{ const items=await idbAll(); const x=items.find(y=>y.id===id); if(!x) return;
 const url=URL.createObjectURL(x.blob); window.open(url,'_blank'); }catch(e){ toast('Lecture impossible ici.'); } };
window.delPdf=async id=>{ try{ const db=await idb();
 await new Promise((res,rej)=>{ const q=db.transaction('pdfs','readwrite').objectStore('pdfs').delete(id); q.onsuccess=res; q.onerror=()=>rej(q.error); });
 toast('PDF supprimé de l’application.'); refreshPdfs(); }catch(e){ toast('Suppression impossible ici.'); } };
function scrLib(){ app.innerHTML=head('Bibliothèque','Bibliothèque','Catalogue hors ligne et tes PDF stockés sur ton téléphone.')+
 row('📄','Mes PDF','Ajouter, lire hors connexion, supprimer',`go('pdfs')`)+
 `<label>🔎 Rechercher un document…</label><input id="libSearch" placeholder="Tafsir, grammaire, anatomie…" oninput="filterLib(this.value)">
 <div class="tabs">${['Tous','Cours','Livres','PDF'].map(t=>`<button class="${libFilter===t?'on':''}" onclick="setLibFilter('${t}')">${t}</button>`).join('')}</div>
 <div id="libList"></div>
 <h2>Ajouter au catalogue</h2>
 <label>Titre</label><input id="libTitle" placeholder="Titre du livre ou du document">
 <label>Type</label><select id="libType"><option>Cours</option><option>Livres</option><option>PDF</option></select>
 <label>Faculté / matière</label><input id="libCat" placeholder="Ex : Langue arabe, Sarf">
 <label>Lien ou note</label><input id="libNote" placeholder="Lien, ou où il est rangé">
 <button class="btn" onclick="addLib()">Ajouter à ma bibliothèque</button>`+
 nextBtn('Retour à l’accueil',"tab('home')"); filterLib(''); }

/* ---------- Université et Plus enrichis, navigation Version 7 ---------- */
function scrUni(){ app.innerHTML=head('Université','Université','Coran d’abord, arabe ensuite, le reste après. Explore et choisis ta voie.')+
 row('📖','Muraja‘a du jour','Passages à consolider, premier mot, micro, retests',`go('muraja')`)+
 row('🕌','Arabe du jour','Duo, هنّ et أنتنّ : leçon et exercices',`go('arabeDay')`)+
 row('🌍','Langues : parcours guidé','Alphabet et sons, chiffres, jours, mois, couleurs, premiers mots, famille',`go('langues')`)+
 `<h2>Nos 5 facultés</h2>`+
 FACULTIES.map(f=>`<button class="row fcard" onclick="go('faculty',{fid:'${f.id}'})"><span class="fthumb" style="background:${FGRAD[f.id]}">${f.icon}</span><span class="tx"><b>${esc(f.name)}</b><span>${esc(f.depts.slice(0,3).map(d=>d.name).join(', '))}…</span></span><span class="chev">›</span></button>`).join('')+
 `<h2>Modules autonomes</h2><div class="grid">
 <button class="tile" onclick="tab('nutri')"><span class="tic">🍎</span>Nutrition</button>
 <button class="tile" onclick="tab('train')"><span class="tic">🏋️</span>Sport</button></div>`+
 row('📊','Bulletins','Mois, trimestre, semestre, notes réelles',`go('bulletins')`)+
 row('👨‍🏫','Professeur IA','Question, correction, dossier',`go('prof')`); }
function scrMore(){ app.innerHTML=head('Plus','Plus','Profil, bulletins, PDF, hors ligne, données.')+
 row('👤','Mon profil','Objectifs, statistiques',`go('profile')`)+
 row('📊','Bulletins','Mois, trimestre, semestre',`go('bulletins')`)+
 row('📄','Mes PDF','Stockés sur ton téléphone, hors connexion',`go('pdfs')`)+
 row('🍽️','Menus simples','Prise de masse, estimations étiquetées',`go('menus')`)+
 row('👨‍🏫','Professeur IA','Question, correction, dossier',`go('prof')`)+
 row('📴','Mode hors ligne','Ce qui marche sans connexion',`go('offline')`)+
 row('💾','Mes données','Exporter, importer, installation',`go('export')`); }
function render(){ v7ensure(); const cur=stack[stack.length-1];
 $('#backBtn').style.visibility=stack.length>1?'visible':'hidden';
 $('#bottomnav').innerHTML=TABS2.map(t=>`<button class="${stack[0].screen===t[0]?'active':''}" onclick="tab('${t[0]}')"><span class="nic">${t[1]}</span>${t[2]}</button>`).join('');
 net();
 ({home:scrHome,uni:scrUni,faculty:scrFaculty,dept:scrDept,subject:scrSubject,unit:scrUnit,quiz:scrQuiz,bulletin:scrBulletins,bulletins:scrBulletins,results:scrResults,prof:scrProf,lib:scrLib,nutri:scrNutri,train:scrTrain,excat:scrExCat,session:scrSession,export:scrExport,more:scrMore,profile:scrProfile,offline:scrOffline,muraja:scrMuraja,passage:scrPassage,arabeDay:scrArabeDay,nouveau:scrNouveau,autre:scrAutre,langues:scrLangues,langue:scrLangue,langStep:scrLangStep,langTest:scrLangTest,menus:scrMenus,pdfs:scrPdfs}[cur.screen]||scrHome)(cur);
 app.focus({preventScroll:true}); }
render();

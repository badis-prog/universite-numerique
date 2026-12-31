'use strict';
/* Version 6 — fondations avant usage, vrais cours isolés et longs, gabarit adapté à chaque famille :
   Coran mushaf/décomposition/tajwid, arabe lettres/racines, langues alphabets/sons/dialogues,
   santé anatomie/systèmes/assiette/mouvement, architecture plans/coupes/perspectives,
   théâtre corps/voix/scène, nucléaire atomes/symboles/réactions, IA flux/écrans,
   commerce entonnoirs/chiffres. SVG intégré hors ligne, animations qui enseignent.
   Religion : aucune référence inventée. Médecine : enseignement, pas conseil médical. */
const C=(titre,obj,sections,defs,table,schema,decomp,symboles,exemple,erreurs,resume,fiche)=>
 ({titre,obj,sections,defs,table,schema,decomp,symboles,exemple,erreurs,resume,fiche});
const COURSES={
'Hifz et muraja‘a':C('Consolider Al-Baqarah 26-35, début إِنَّ ٱللَّهَ',
 ['Réciter 26-35 sans trou, mots exacts et liaisons tenues','Tenir le bloc à trois rythmes : lent, normal, prière','Repérer tes butées par le premier mot de chaque verset'],
 [['1. La règle d’or : la muraja‘a d’abord',
   'La muraja‘a passe avant tout nouveau bloc. Tant que le bloc du jour n’est pas récité juste, on n’ajoute rien. C’est ce qui transforme une mémorisation fragile en mémorisation ancrée : revenir, vérifier, consolider.',
   'Récite 26-35 en entier, sans regarder le mushaf. À chaque butée, note deux choses : le premier mot du verset, et l’endroit exact du trou (début, milieu, ou liaison vers le verset suivant). Une reprise de respiration au milieu d’un verset n’est pas une hésitation ; un mot sauté ou une liaison cassée, si.'],
  ['2. Les trois passes de consolidation',
   '• Passe 1, récitation complète : du début إِنَّ ٱللَّهَ jusqu’à la fin du verset 35, sans aide.',
   '• Passe 2, départs aléatoires : on te donne un premier mot, par exemple وَإِذْ ou وَعَلَّمَ, et tu continues jusqu’à la fin du bloc. C’est le test le plus honnête : il casse l’habitude de ne savoir partir que du début.',
   '• Passe 3, écoute puis récitation : écoute Shuraim une fois, puis récite sans audio. Si tu changes de rythme et que tu te perds, le bloc n’est pas encore ancré : on consolide, on n’avance pas.'],
  ['3. Les liaisons, là où ça casse',
   'Un bloc casse presque toujours aux coutures : la fin d’un verset vers le début du suivant. Travaille chaque liaison comme une petite phrase : derniers mots du verset, puis premier mot du suivant, trois fois lentement.',
   'Liaisons à surveiller dans ce bloc : 30→31 et 34→35. Le verset 35 commence par وَقُلْنَا يَٰٓـَٔادَمُ : repère le duo dans les verbes qui s’adressent à Adam et à son épouse, c’est aussi ton entraînement de sarf.'],
  ['4. Quand le bloc est-il maîtrisé ?',
   'Un bloc est consolidé quand tu le récites juste deux fois, à deux jours différents, avec des départs aléatoires, et sans te perdre quand le rythme change. Une seule récitation réussie ne suffit pas : elle peut être un coup de chance de la mémoire courte.',
   'Les retests suivent les délais J+1, J+3, J+7, J+21. À chaque retest, note la date et les butées restantes. Le bloc passe de « fragile » à « maîtrisé » sur preuve, jamais sur impression.']],
 [['Muraja‘a','Révision de ce qui est déjà mémorisé, avant tout nouveau bloc'],
  ['Tathbit','Consolidation : ancrer un bloc jusqu’à le réciter sans trou'],
  ['Hifz','Mémorisation du Coran'],
  ['Liaison','Passage de la fin d’un verset au début du suivant']],
 ['Tes trois passes, dans l’ordre',['Passe','Ce que tu fais','Ce qu’elle prouve'],
  [['1. Complète','Réciter 26-35 sans regarder','Le bloc tient en entier'],
   ['2. Départs aléatoires','Partir d’un premier mot donné','Tu sais entrer partout'],
   ['3. Écoute puis récitation','Shuraim une fois, puis sans audio','L’oreille corrige, la mémoire garde'],
   ['Retests','J+1, J+3, J+7, J+21','La maîtrise dure dans le temps']]],
 ['mushaf','Page de mushaf : le bloc et ses coutures',['26 إِنَّ ٱللَّهَ','27-29','30 وَإِذْ','31 وَعَلَّمَ','32-34','35 وَقُلْنَا'],'Chaque case est un verset ou un groupe, comme sur la page. Les flèches sont les liaisons à travailler : fin d’une case puis début de la suivante, trois fois lentement.'],
 ['Décomposition du bloc, verset par verset',['Verset','Premier mot','Point de vigilance'],
  [['26','إِنَّ ٱللَّهَ','La prolongation dans يَسْتَحْيِىٓ'],
   ['30','وَإِذْ','وَنُقَدِّسُ لَكَ, ne pas manger la fin'],
   ['31','وَعَلَّمَ','عَرَضَهُمْ, liaison depuis le 30'],
   ['35','وَقُلْنَا يَٰٓـَٔادَمُ','Le duo, liaison depuis le 34']]],
 [['۝','Signe de fin de verset','Repère la couture entre deux versets'],
  ['۞','Signe de division','Repère les grandes parties du mushaf'],
  ['ـٰ','Alif suscrit','Lettre à prononcer, écrite en petit au-dessus']],
 ['Pars du verset 30, début وَإِذْ, sans regarder.','Continue jusqu’à la fin du 31 : tu traverses la liaison 30→31.','Si tu butes, note le premier mot et l’endroit, puis reprends le verset entier.','Refais le passage lentement, puis normalement, puis comme en prière.','Note le résultat et la date : c’est ton retest du jour.'],
 ['Ajouter un nouveau bloc avant la muraja‘a du jour','Ne savoir partir que du début du bloc','Confondre reprise de respiration et hésitation','Déclarer un bloc maîtrisé après une seule réussite'],
 'Muraja‘a d’abord, trois passes, liaisons travaillées, maîtrise prouvée deux fois à deux jours différents. Pas de nouveau si la muraja‘a du jour n’est pas faite.',
 ['Bloc : Al-Baqarah 26-35, début إِنَّ ٱللَّهَ','Passe 1 complète, passe 2 départs aléatoires, passe 3 écoute puis récitation','Liaisons fragiles : 30→31 et 34→35','Retests : J+1, J+3, J+7, J+21','Maîtrisé = juste deux fois, deux jours différents']),

'Suivi des sourates et versets':C('Recensement et carte de consolidation',
 ['Savoir, pour chaque passage : maîtrisé, fragile ou à consolider','Lire ton recensement sans double-compter','Choisir le prochain bloc selon la carte, pas selon l’envie'],
 [['1. Ton recensement de départ',
   'Ton recensement fourni le 29/12 : environ 1 312 versets, 100 pages, 5 juz’, 20 sourates, mushaf Dar Al-Ma‘rifa, lecture de Hafs, 604 pages. S’y ajoutent Al-Baqarah 1-88 et At-Tawba 1-47, récents, avec des recouvrements à vérifier.',
   'Ce recensement est une carte, pas un trophée. Il sert à décider quoi consolider, dans quel ordre, et à prouver la maîtrise bloc par bloc.'],
  ['2. Les trois états d’un passage',
   '• Maîtrisé : récitation juste, départs aléatoires, deux jours différents.',
   '• Fragile : connu, mais trous, liaisons cassées, ou perte quand le rythme change.',
   '• À consolider : appris vite, jamais revu aux délais J+1, J+3, J+7, J+21.',
   'Tout ce que tu as mémorisé est à consolider, excepté quelques versets et sourates maîtrisés. L’objectif n’est pas seulement de connaître par cœur : c’est de tout maîtriser, y compris quand la récitation change de rythme.'],
  ['3. L’ordre de consolidation déjà décidé',
   'Al-Baqarah 26-88 par blocs d’abord, puis le Juz’ 30, Al-Haqqah, Yusuf dès la deuxième page, Al-Mu’minun, Taha, Maryam. Fragilités connues : Al-Baqarah 26-88, quelques sourates du Juz’ 30 sautées, Al-Haqqah, Yusuf dès la 2e page, Al-Mu’minun, Taha, Maryam.',
   'Chaque bloc a sa fiche : premier mot (ou les deux premiers si les débuts se ressemblent), fragilités, dates de retest, note. Les versets mémorisés sans numéros se repèrent toujours par leur premier mot.'],
  ['4. Le piège des recouvrements',
   'Al-Baqarah 1-88 contient déjà 1-29 et 26-35. Si tu additionnes tout, tu double-comptes. La carte doit compter chaque verset une seule fois, dans son bloc de travail.',
   'Quand un bloc est prouvé maîtrisé, il change d’état sur la carte, avec la date des deux récitations justes. Rien ne change d’état sur une impression.']],
 [['Recensement','Liste exacte de ce qui est mémorisé, par sourate et versets'],
  ['Juz’','Une des 30 parties du mushaf'],
  ['Recouvrement','Passage compté deux fois parce qu’il est dans deux blocs'],
  ['Fiche de bloc','Premier mot, fragilités, dates de retest, note']],
 ['Les trois états et leur preuve',['État','Signe','Action'],
  [['Maîtrisé','Juste, départs aléatoires, 2 jours','Retests espacés'],
   ['Fragile','Trous ou liaisons cassées','Consolidation ciblée'],
   ['À consolider','Appris vite, jamais revu','Reprendre aux délais J+1…J+21'],
   ['Nouveau','Pas encore appris','Seulement après la muraja‘a']]],
 ['pyramide','De fragile à maîtrisé',['Maîtrisé','Fragile','À consolider'],'La pyramide se lit de bas en haut : beaucoup de passages à consolider, moins de fragiles, et le sommet maîtrisé seulement sur preuve répétée.'],
 ['Ton recensement décomposé',['Élément','Quantité','Repère'],
  [['Versets','≈ 1 312','Recensement du 29/12'],
   ['Pages','≈ 100','Mushaf de 604 pages'],
   ['Juz’','5','Sur 30 parties'],
   ['Sourates','20','Plus Baqarah 1-88 et Tawba 1-47 récents']]],
 [['J+1','Retest le lendemain','Premier contrôle après apprentissage'],
  ['J+7','Retest à une semaine','La mémoire courte ne suffit plus'],
  ['≈','Environ','Le recensement est approximatif, à vérifier']],
 ['Prends Al-Baqarah 26-35, début إِنَّ ٱللَّهَ.','Classe-le : fragile, car les liaisons cassent encore.','Écris sa fiche : premier mot, fragilités, prochain retest.','Récite, note les butées, date le retest.','Ne le déclare maîtrisé qu’après deux récitations justes, deux jours différents.'],
 ['Double-compter les recouvrements','Classer sur impression, sans récitation de preuve','Oublier le premier mot des versets sans numéros','Commencer du nouveau pendant que la carte est pleine de fragiles'],
 'La carte décide du programme : fragile avant nouveau, preuve avant classement, chaque verset compté une seule fois.',
 ['≈ 1 312 versets, 100 pages, 5 juz’, 20 sourates','3 états : maîtrisé, fragile, à consolider','Ordre : Baqarah 26-88, Juz’ 30, Haqqah, Yusuf, Mu’minun, Taha, Maryam','Fiche par bloc : premier mot, fragilités, retests','Maîtrisé = prouvé deux fois']),

'Tajwid':C('Arrêts, reprises et sorties des lettres',
 ['Arrêter et reprendre sans casser le sens','Contrôler une lettre par sa sortie (makhraj)','Tenir les prolongations sans manger les fins de mots'],
 [['1. L’arrêt (waqf) et la reprise',
   'Un arrêt se fait là où le sens le permet. Reprendre au milieu d’un verset pour respirer est normal, à condition de reprendre au bon endroit, sans casser le sens : on reprend le mot entier, pas la moitié.',
   'Ce qu’on corrige : un mot sauté, une lettre changée, une prolongation raccourcie, une fin de mot mangée. Ce qu’on ne corrige pas : une reprise de respiration propre.'],
  ['2. La sortie de la lettre (makhraj)',
   'Chaque lettre arabe naît à un endroit précis : gorge profonde, milieu ou haut de la gorge, langue contre le palais ou les dents, lèvres. Deux lettres proches se distinguent par leur sortie : ح et ه, ع et ء, ق et ك, ص et س.',
   'La finesse du makhraj se travaille avec un professeur humain qui t’écoute. Ici, on relève les grosses erreurs et on ancre les repères : où la lettre naît, ce qu’elle ne doit pas devenir.'],
  ['3. Prolongations et nasalisation',
   'Le madd est une prolongation : la voyelle longue se tient le temps prévu, ni coupée ni étirée au hasard. La ghunna est la nasalisation qui accompagne le ن et le م dans certaines règles : le son passe aussi par le nez.',
   'Dans إِنَّ ٱللَّهَ لَا يَسْتَحْيِىٓ, tiens la prolongation et ne mange pas la fin du mot. Lent et juste vaut mieux que rapide avec des trous.'],
  ['4. Méthode de contrôle',
   'Un verset lent, lettre par lettre, puis normal. Écoute Shuraim, Sudais ou Al-Husary, puis récite sans audio et compare : où ton oreille entend-elle une différence ?',
   'Tu maîtrises le tajwid selon toi : ce cours vérifie et ancre, sans inventer de règle. Toute règle nouvelle se prend dans une source fiable ou auprès d’un professeur, jamais de mémoire approximative.']],
 [['Makhraj','Sortie de la lettre : l’endroit où elle naît'],
  ['Waqf','Arrêt dans la récitation'],
  ['Madd','Prolongation d’une voyelle longue'],
  ['Ghunna','Nasalisation du ن et du م selon les règles']],
 ['Lettres proches, sorties différentes',['Lettre','Sortie','À ne pas confondre avec'],
  [['ح','Milieu de la gorge, souffle chaud','ه, gorge profonde, souffle léger'],
   ['ع','Milieu de la gorge, serré','ء, gorge profonde, coup net'],
   ['ق','Fond de la langue, palais','ك, langue plus en avant'],
   ['ص','Langue, son plein et emphatique','س, son fin et sifflant'],
   ['ط','Langue, emphatique','ت, son léger']]],
 ['profil','Profil : où naissent les lettres',['Lèvres ب م و','Dents ت د ط','Palais ج ش ي','Gorge ح ع ه'],'Croquis de profil annoté : les lèvres devant, la gorge au fond. Pour chaque lettre, demande-toi où le son naît, puis vérifie à voix haute, lentement.'],
 ['Décomposition d’un mot à contrôler : يَسْتَحْيِىٓ',['Partie','Lecture','Vigilance'],
  [['يَسْ','yas','Soukoun tenu, pas de voyelle ajoutée'],
   ['تَحْ','taḥ','Le ح du milieu de la gorge'],
   ['يِىٓ','yî','Prolongation tenue jusqu’au bout']]],
 [['ـْ','Soukoun','Consonne sans voyelle, tenue nette'],
  ['ـّ','Shadda','Lettre doublée, tenue plus longtemps'],
  ['ـٓ','Signe de prolongation','Tenir le madd le temps prévu']],
 ['Choisis le verset 26, début إِنَّ ٱللَّهَ.','Récite-le très lentement, lettre par lettre.','Repère un arrêt propre et reprends le mot entier.','Écoute Shuraim sur le même verset.','Récite normalement et compare : prolongations et fins de mots.'],
 ['Confondre vitesse et maîtrise','Reprendre au milieu d’un mot après respiration','Manger les fins de mots en accélérant','Inventer une règle de tajwid de mémoire'],
 'Justesse d’abord, vitesse ensuite : arrêt propre, reprise au mot entier, sortie de chaque lettre respectée, prolongations tenues.',
 ['Waqf = arrêt, reprendre le mot entier','Makhraj = sortie de la lettre','Madd = prolongation tenue','ح ≠ ه, ع ≠ ء, ق ≠ ك, ص ≠ س','Lent et juste avant rapide']),

'Tafsir':C('Comprendre Al-Baqarah 26-35, sens verset par verset',
 ['Redire chaque verset en une phrase simple et juste','Expliquer le vocabulaire difficile du passage','Distinguer sens apparent et question à chercher en source'],
 [['1. Verset 26 : l’exemple du moustique',
   'Allah ne Se gêne pas de donner en exemple un moustique ou plus petit encore. Les croyants savent que c’est la vérité venant de leur Seigneur ; les autres demandent ce qu’Allah veut par cet exemple. Le verset dit que beaucoup s’égarent par lui et beaucoup sont guidés, et qu’Il n’égare par lui que les pervers.',
   'Idée en une phrase : l’exemple, même petit, sépare celui qui cherche la vérité de celui qui la refuse.'],
  ['2. Versets 27-29 : pacte rompu et création',
   'Verset 27 : ceux qui rompent le pacte d’Allah après l’avoir accepté, coupent ce qu’Allah a ordonné de lier et sèment la corruption sur terre. Verset 28 : comment renier Allah alors que vous étiez morts, qu’Il vous a donné la vie, puis vous fera mourir, puis revivre, puis vers Lui le retour.',
   'Verset 29 : c’est Lui qui a créé pour vous tout ce qui est sur la terre, puis S’est établi vers le ciel et en a fait sept cieux. Idée : la création entière est un signe et un bienfait, pas un hasard.'],
  ['3. Versets 30-35 : Adam, les anges, les noms',
   'Verset 30 : annonce aux anges d’un lieutenant (khalifa) sur terre ; les anges questionnent, Allah répond qu’Il sait ce qu’ils ne savent pas. Verset 31 : Il enseigne à Adam les noms, tous, puis les présente aux anges. Verset 32 : les anges déclarent leur limite, سُبْحَانَكَ, gloire à Toi, nous n’avons de science que ce que Tu nous as enseigné.',
   'Versets 33-35 : Adam informe les anges des noms ; ordre de se prosterner devant Adam, Iblis refuse par orgueil ; Adam et son épouse habitent le Paradis, avec une limite à ne pas approcher. Idée : la science enseignée par Allah élève l’homme, l’orgueil fait chuter.'],
  ['4. Méthode prudente de lecture',
   'Pour chaque verset, trois questions : quels sont les mots difficiles ? Qui parle, à qui ? Quelle est l’idée en une phrase simple ? Si une question dépasse le sens apparent, on la note pour une source fiable : on ne fabrique ni interprétation ni référence.',
   'Comprendre, c’est pouvoir redire. Le reste se cherche dans les livres de tafsir reconnus, avec un professeur si possible.']],
 [['بَعُوضَةً','Ba‘ûḍa : moustique'],
  ['يَنقُضُونَ','Yanquḍûn : ils rompent'],
  ['ٱلْمِيثَاقَ','Al-mîthâq : le pacte'],
  ['خَلِيفَةً','Khalîfa : lieutenant, successeur sur terre'],
  ['سُبْحَانَكَ','Subḥânak : gloire à Toi']],
 ['Le passage en trois mouvements',['Versets','Sujet','Idée simple'],
  [['26','L’exemple du moustique','La vérité se reconnaît, même petite'],
   ['27-29','Pacte rompu, création','Rompre le pacte égare ; la création est un signe'],
   ['30-32','Adam et les noms','La science vient d’Allah'],
   ['33-35','Prosternation, Paradis','Orgueil d’Iblis, limite donnée à Adam']]],
 ['mushaf','Le fil du passage 26-35',['26 Exemple','27-29 Pacte et création','30-32 Les noms','33-35 Paradis'],'Lis le schéma comme un récit : chaque case prépare la suivante. Raconte le passage dans cet ordre, en quatre phrases.'],
 ['Décomposition du verset 26, début إِنَّ ٱللَّهَ',['Mot','Translittération','Sens'],
  [['إِنَّ','inna','Certes, vraiment'],
   ['ٱللَّهَ','Allâha','Allah (complément du إِنَّ)'],
   ['لَا يَسْتَحْيِىٓ','lâ yastaḥyî','Ne Se gêne pas'],
   ['أَن يَضْرِبَ مَثَلًا','an yaḍriba mathalan','De donner un exemple'],
   ['بَعُوضَةً','ba‘ûḍatan','Un moustique']]],
 [['﴿ ﴾','Parenthèses coraniques','Encadrent le texte du verset dans les livres'],
  ['ﷺ','Paix et bénédiction sur lui','Après le nom du Prophète'],
  ['→','Donc, conséquence','Relie l’idée du verset à sa leçon']],
 ['Prends le verset 30, début وَإِذْ.','Souligne les mots difficiles et cherche leur sens.','Dis qui parle et à qui.','Résume en une phrase française simple.','Note toute question qui dépasse le sens apparent, pour une source fiable.'],
 ['Traduire mot à mot sans comprendre la phrase','Inventer une interprétation sans source','Confondre sens apparent et avis personnel','Citer un tafsir de mémoire sans le vérifier'],
 'Chaque verset redit en une phrase simple et juste, vocabulaire expliqué, questions profondes notées pour les sources. Rien d’inventé.',
 ['26 : l’exemple du moustique','27-29 : pacte rompu, création, sept cieux','30-35 : Adam, les noms, Iblis, le Paradis','Méthode : mots, qui parle, idée en une phrase','Doute = noter, chercher en source']),

'Sciences du Coran':C('Comment le Coran a été compilé',
 ['Raconter la transmission : orale et écrite, ensemble','Distinguer rassemblement des feuillets et copies officielles','Savoir ce que nomme « Hafs » sur ton mushaf'],
 [['1. Du vivant du Prophète ﷺ',
   'La révélation était mémorisée par les compagnons et écrite par des scribes sur les supports disponibles. Mémorisation orale et écrit avançaient ensemble : c’est la base de la transmission, et elle continue aujourd’hui dans ton propre hifz.',
   'Le Coran n’a donc jamais reposé sur un seul support ni sur une seule mémoire : des centaines de récitateurs et des écrits se contrôlaient mutuellement.'],
  ['2. Le rassemblement sous Abou Bakr',
   'Après la bataille d’Al-Yamama, où de nombreux récitateurs sont morts, Abou Bakr fit rassembler les feuillets, travail confié à Zayd ibn Thabit, lui-même scribe de la révélation. Il vérifia chaque passage auprès des mémoires et des écrits.',
   'Ce rassemblement a produit un exemplaire complet et contrôlé, gardé ensuite chez les califes.'],
  ['3. Les copies officielles sous ‘Uthman',
   'Plus tard, ‘Uthman fit établir des copies officielles envoyées aux grandes villes, pour unifier la lecture et éviter les divergences entre régions. C’est de cette copie de référence que descendent les mushafs imprimés.',
   'Confondre compilation et invention du texte est l’erreur classique : compiler, c’est rassembler et vérifier ce qui était déjà transmis, pas créer un contenu nouveau.'],
  ['4. Les lectures transmises',
   'Quand tu lis « Hafs » sur ton mushaf Dar Al-Ma‘rifa, cela nomme la transmission de la lecture, pas un autre Coran. Le texte est un ; les lectures transmises (qira’ât) ont des règles précises et des chaînes de transmission étudiées par les spécialistes.',
   'Pour ton apprentissage : une lecture, Hafs, maîtrisée proprement, vaut mieux que de papillonner entre lectures sans base.']],
 [['Wahy','La révélation'],
  ['Mushaf','L’exemplaire écrit du Coran'],
  ['Qira’a','Lecture transmise, avec ses règles'],
  ['Scribe','Compagnon qui écrivait la révélation']],
 ['Trois étapes de la compilation',['Étape','Qui','Ce qui a été fait'],
  [['Révélation','Le Prophète ﷺ et les compagnons','Mémorisation et écriture ensemble'],
   ['Rassemblement','Abou Bakr, Zayd ibn Thabit','Feuillets vérifiés et réunis'],
   ['Copies officielles','‘Uthman','Copies de référence aux grandes villes'],
   ['Aujourd’hui','Ton mushaf Dar Al-Ma‘rifa','Lecture de Hafs, 604 pages']]],
 ['chaine','De la révélation à ton mushaf',['Révélation','Mémoire + écrit','Feuillets d’Abou Bakr','Copies de ‘Uthman','Ton mushaf Hafs'],'Suis les flèches : à chaque étape, le texte est vérifié, jamais réinventé. Ton hifz prolonge la première case, la mémoire.'],
 ['Décomposition du mot مُصْحَف (mushaf)',['Lettre','Nom','Son'],
  [['م','Mîm','m'],
   ['ص','Ṣâd','ṣ plein'],
   ['ح','Ḥâ','ḥ de la gorge'],
   ['ف','Fâ','f']]],
 [['ﷺ','Paix et bénédiction sur lui','Après le nom du Prophète'],
  ['رضي الله عنه','Qu’Allah l’agrée','Après le nom d’un compagnon'],
  ['۞','Signe de division','Repère dans le mushaf']],
 ['Ouvre ton mushaf et lis la page de titre : éditeur, lecture.','Repère « Hafs » et dis ce que ce mot nomme.','Raconte les trois étapes dans l’ordre, sans regarder.','Explique pourquoi compiler ne veut pas dire inventer.','Relie à ton hifz : ta mémoire est un maillon de la transmission.'],
 ['Confondre compilation des feuillets et invention du texte','Croire que Hafs est un autre Coran','Raconter l’histoire sans distinguer les trois étapes'],
 'Transmission orale et écrite, rassemblement sous Abou Bakr, copies officielles sous ‘Uthman, lecture de Hafs pour ton mushaf.',
 ['Révélation : mémoire + écrit','Abou Bakr : rassemblement, Zayd ibn Thabit','‘Uthman : copies officielles','Hafs = transmission de la lecture','Compiler ≠ inventer']),

'Sciences du hadith':C('Chaîne de transmission et texte : les deux piliers',
 ['Distinguer isnad et matn dans n’importe quelle citation','Nommer les trois degrés de base et ce qu’ils signifient','Ne jamais citer un hadith sans référence vérifiée'],
 [['1. L’isnad : qui a transmis à qui',
   'L’isnad est la chaîne des transmetteurs, de celui qui rapporte jusqu’au Prophète ﷺ. Les savants examinent la continuité de la chaîne : chaque transmetteur a-t-il pu rencontrer le précédent ? Sa mémoire était-elle précise ? Sa probité reconnue ?',
   'Une chaîne coupée ou un transmetteur inconnu affaiblit le hadith, même si le texte semble beau. La beauté d’une parole ne prouve pas son attribution.'],
  ['2. Le matn : le texte rapporté',
   'Le matn est le contenu : les paroles ou les actes rapportés. On examine sa cohérence avec le Coran et les hadiths établis, et l’absence d’anomalie cachée que seuls les spécialistes repèrent.',
   'Isnad et matn se contrôlent ensemble. Un texte cohérent porté par une chaîne faible ne devient pas authentique par sa cohérence seule.'],
  ['3. Les degrés de base',
   'Sahih : authentique, chaîne continue, transmetteurs précis et probes, sans anomalie. Hasan : bon, un degré en dessous, souvent une précision légèrement moindre. Da‘if : faible, un défaut dans la chaîne ou le texte.',
   'Ce n’est pas une opinion personnelle : c’est le résultat de critères précis, étudiés dans les livres de cette science, par des spécialistes. Ton travail d’étudiant : vérifier la référence et le degré établis, pas trancher seul.'],
  ['4. La règle de citation',
   'Avant de retenir ou de partager un hadith, note trois choses : le texte exact, qui le rapporte, où il est cité (recueil, chapitre ou numéro). Sans ces trois éléments, on ne le présente pas comme établi.',
   'Partager une parole attribuée au Prophète ﷺ sans source est le piège majeur de cette matière. La rigueur protège la religion et ton apprentissage.']],
 [['Isnad','Chaîne de transmission'],
  ['Matn','Texte rapporté'],
  ['Rawi','Transmetteur'],
  ['Sahih / hasan / da‘if','Authentique / bon / faible']],
 ['Les trois degrés de base',['Degré','Chaîne','Usage prudent'],
  [['Sahih','Continue, transmetteurs précis et probes','Citable avec sa référence'],
   ['Hasan','Légèrement moins précis','Citable avec sa référence'],
   ['Da‘if','Défaut dans la chaîne ou le texte','Ne pas présenter comme établi']]],
 ['chaine','La chaîne, maillon par maillon',['Prophète ﷺ','Compagnon','Transmetteur','Transmetteur','Recueil'],'Chaque flèche est une transmission à vérifier : rencontre possible, mémoire, probité. Un seul maillon faible affaiblit toute la chaîne.'],
 ['Décomposition d’une citation complète',['Élément','Question à poser','Exemple de réponse'],
  [['Texte','Quels sont les mots exacts ?','Copié sans changement'],
   ['Rapporteur','Qui le rapporte ?','Le compagnon nommé'],
   ['Source','Où est-il cité ?','Recueil et numéro'],
   ['Degré','Que disent les spécialistes ?','Sahih, hasan ou da‘if']]],
 [['ﷺ','Paix et bénédiction sur lui','Après le nom du Prophète'],
  ['رواه','Rapporté par','Introduit le rapporteur ou le recueil'],
  ['✓','Vérifié','Référence contrôlée avant citation']],
 ['Prends une citation que tu as vue passer.','Cherche son texte exact, sans le modifier.','Note qui la rapporte et où elle est citée.','Cherche le degré établi par les spécialistes.','Si un élément manque, classe-la « à vérifier » et ne la partage pas comme établie.'],
 ['Partager une parole attribuée au Prophète ﷺ sans source','Juger un hadith sur sa beauté seule','Trancher seul sur l’authenticité sans les critères','Citer de mémoire avec des mots changés'],
 'Pas de référence vérifiée, pas de citation comme hadith. Isnad et matn, degrés établis par les spécialistes, prudence toujours.',
 ['Isnad = chaîne, matn = texte','Sahih, hasan, da‘if','3 éléments : texte, rapporteur, source','Sans référence = à vérifier','Ne jamais inventer une attribution']),

'Étude des hadiths':C('Lire un hadith : référence, sens, leçon',
 ['Construire une fiche complète par hadith','Séparer texte, sens et leçon pratique','Relire aux délais J+1, J+3, J+7 pour ancrer'],
 [['1. Étape 1 : la référence',
   'Quel recueil, quel numéro ou quel chapitre, quel degré si les savants l’ont établi. Sans référence vérifiée, la fiche reste « à vérifier » et on ne l’enseigne pas. C’est la première ligne de la fiche, toujours.',
   'Cette discipline te protège des citations approximatives qui circulent sans source, et elle rend ton apprentissage vérifiable par n’importe quel professeur.'],
  ['2. Étape 2 : le texte exact',
   'Lis le texte lentement, mot à mot, vocabulaire expliqué. Note trois mots nouveaux avec leur sens. Ne modifie pas les mots : citer de mémoire avec des mots changés est une erreur, même avec une bonne intention.',
   'Si le texte est en arabe, décompose-le comme en cours de langue : verbes, sujets, compléments. Le sens grammatical prépare le sens tout court.'],
  ['3. Étape 3 : le sens',
   'Que dit le hadith, à qui, dans quel contexte rapporté ? Distingue la parole du Prophète ﷺ et l’explication d’un savant : les deux ont leur valeur, mais ce n’est pas la même chose, et on ne les mélange pas dans la fiche.',
   'Attention aussi à ne pas tirer une règle générale d’un cas particulier sans l’appui des savants : le contexte fait partie du sens.'],
  ['4. Étape 4 : la leçon pratique',
   'Une action concrète, formulée simplement, sans ajouter au texte ce qu’il ne dit pas. Puis relecture de la fiche à J+1, J+3 et J+7 : une fiche complète relue vaut mieux que dix citations approximatives.',
   'La leçon doit rester fidèle : si tu ne peux pas montrer dans le texte d’où elle vient, reformule-la ou laisse-la de côté.']],
 [['Fiche','Référence, texte, vocabulaire, sens, leçon'],
  ['Contexte','À qui le hadith s’adressait, dans quelle situation'],
  ['Leçon','Action concrète tirée du texte, sans ajout'],
  ['À vérifier','Statut d’une citation sans référence établie']],
 ['La fiche en quatre étapes',['Étape','Contenu','Contrôle'],
  [['1. Référence','Recueil, numéro, degré','Vérifiable par un professeur'],
   ['2. Texte','Mots exacts, 3 mots de vocabulaire','Aucun mot changé'],
   ['3. Sens','Une phrase simple, contexte','Parole ≠ explication de savant'],
   ['4. Leçon','Une action concrète','Montrable dans le texte']]],
 ['chaine','De la référence à la leçon',['Référence','Texte exact','Sens','Leçon','Relecture J+1/3/7'],'L’ordre ne change jamais : chaque case dépend de la précédente. Sans la première, les autres ne tiennent pas.'],
 ['Modèle de fiche à remplir',['Ligne','À écrire','Exemple de forme'],
  [['Référence','Recueil + numéro + degré','« Rapporté par…, n°… »'],
   ['Vocabulaire','3 mots et leur sens','Mot = sens'],
   ['Sens','1 phrase','« Le hadith dit que… »'],
   ['Leçon','1 action','« Je ferai… »']]],
 [['ﷺ','Paix et bénédiction sur lui','Après le nom du Prophète'],
  ['J+1 / J+3 / J+7','Délais de relecture','Ancrage dans le temps'],
  ['« »','Guillemets','Texte exact, rien d’ajouté dedans']],
 ['Choisis un hadith avec référence vérifiée.','Écris la référence en première ligne de la fiche.','Lis le texte, note trois mots de vocabulaire.','Résume le sens en une phrase, contexte compris.','Écris une action concrète, puis programme les relectures J+1, J+3, J+7.'],
 ['Citer de mémoire avec des mots changés','Confondre parole du Prophète ﷺ et explication d’un savant','Tirer une règle générale d’un cas particulier','Enseigner une fiche sans référence'],
 'Référence, texte, sens, leçon. Dans cet ordre, à chaque fois, avec relectures espacées.',
 ['1 Référence vérifiée','2 Texte exact + 3 mots','3 Sens en une phrase','4 Une action concrète','Relectures J+1, J+3, J+7']),

'Sarf':C('Le duo et les fins : ـانِ, ـونَ, ـنَ',
 ['Conjuguer le présent au duo sans hésiter : toujours ـانِ','Distinguer هنّ (يَفْعَلْنَ) et أنتنّ (تَفْعَلْنَ)','Écrire sans voyelles : la terminaison décide'],
 [['1. Le présent au duo : une seule fin',
   'Au présent, le duo finit toujours par ـانِ, quelle que soit la personne : يَعْلَمَانِ ils deux savent, تَعْلَمَانِ elles deux savent et vous deux savez. Le début du verbe change, la fin ne change jamais. C’est ton point fragile actuel, et c’est aussi la règle la plus simple du sarf.',
   ' تُكَذِّبَانِ dans Ar-Rahman veut dire « vous deux démentez », malgré le ت du début : la fin ـانِ et le contexte décident. Ne lis jamais le début seul, lis la fin d’abord.'],
  ['2. Pluriel masculin et pluriel féminin',
   'Ils et vous plusieurs hommes au présent : ـونَ. يَعْلَمُونَ ils savent, تَعْلَمُونَ vous savez. Elles plusieurs : يَعْلَمْنَ, avec le ي du début. Vous plusieurs femmes : تَعْلَمْنَ, avec le ت. Même fin ـنَ, début différent : c’est exactement le piège هنّ contre أنتنّ.',
   'Ancre-le par le pronom : هنّ commence comme يَفْعَلْنَ dans ta tête, أنتنّ comme تَفْعَلْنَ. Récite la paire dix fois à voix haute, mélangée, jusqu’à ce que ce soit automatique.'],
  ['3. Le passé, mêmes personnes',
   'Au passé, les fins changent : كَتَبُوا ils ont écrit, avec un ا final qui s’écrit mais ne se prononce pas. كَتَبَا ils deux, كَتَبَتَا elles deux, كَتَبْتُمَا vous deux, كَتَبْنَ elles plusieurs, كَتَبْتُنَّ vous plusieurs femmes.',
   'Le futur est le plus simple : سَ + présent. سَيَعْلَمَانِ ils deux sauront. Si tu sais le présent, tu sais le futur.'],
  ['4. Écrire sans voyelles',
   'Sans voyelles obligatoires : tu écris les lettres, la terminaison décide du sens. يكتبان se lit sans hésiter parce que ان est visible. Ton entraînement : conjuguer à l’écrit sans voyelles, puis relire à voix haute en mettant les fins justes.',
   'Retest mélangé J+1, sans réponses sous les yeux : c’est comme ça que le duo cessera d’être perturbant.']],
 [['Sarf','Morphologie : les formes des mots et des verbes'],
  ['Muthanna','Le duo : exactement deux'],
  ['Jam‘','Le pluriel : trois et plus'],
  ['Terminaison','La fin du verbe, qui dit qui fait l’action']],
 ['Présent de عَلِمَ, les fins qui comptent',['Personne','Forme','Fin à repérer'],
  [['Il','يَعْلَمُ','ـُ'],
   ['Ils deux / elles deux / vous deux','يَعْلَمَانِ / تَعْلَمَانِ','ـانِ toujours'],
   ['Ils / vous hommes','يَعْلَمُونَ / تَعْلَمُونَ','ـونَ'],
   ['Elles (هنّ)','يَعْلَمْنَ','ي + ـنَ'],
   ['Vous femmes (أنتنّ)','تَعْلَمْنَ','ت + ـنَ'],
   ['Futur, ils deux','سَيَعْلَمَانِ','سَ + présent']]],
 ['grille','Grille de conjugaison : début × fin',['يـ il/ils','تـ elle/vous','أـ je','نـ nous','ـانِ duo','ـونَ ils','ـنَ elles','سَـ futur'],'Lis la grille en croisant : un début à gauche, une fin à droite. ي + ان = duo, ي + ن = elles, ت + ن = vous femmes. La fin décide.'],
 ['Décomposition de يَعْلَمَانِ, lettre par lettre',['Partie','Rôle','Sens'],
  [['يَ','Préfixe','Troisième personne'],
   ['عْلَم','Racine ع-ل-م','Savoir'],
   ['انِ','Terminaison du duo','Ils deux']]],
 [['ـانِ','Âni, fin du duo au présent','Toujours, sans exception'],
  ['ـونَ','Ûna, pluriel masculin','Ils, vous hommes'],
  ['ـنَ','Na, pluriel féminin','Elles ou vous femmes selon le début'],
  ['سَـ','Sa, marque du futur','Devant le présent']],
 ['Prends le verbe كتب au présent.','Il écrit : يكتب. Ils deux : يكتبان. Elles deux et vous deux : تكتبان.','Ils : يكتبون. Elles : يكتبن. Vous hommes : تكتبون. Vous femmes : تكتبن.','Je : أكتب. Nous : نكتب. Futur, ils deux : سيكتبان.','Relis tout sans voyelles, à voix haute, en insistant sur les fins.'],
 ['Lire تعلمان comme « vous plusieurs » alors que c’est le duo','Confondre يعلمن (elles) et تعلمن (vous femmes)','Oublier le ا muet de كتبوا à l’écrit','Mettre des voyelles partout au lieu d’apprendre les fins'],
 'Duo présent = ـانِ toujours. هنّ → يَفْعَلْنَ, أنتنّ → تَفْعَلْنَ. Futur = سَ + présent. Sans voyelles, la fin décide.',
 ['Duo présent : ـانِ toujours','هنّ يفعلن / أنتنّ تفعلن','Pluriel masculin : ـون','Passé : كتبوا, ا muet','Futur : س + présent']),

'Nahw':C('La phrase nominale et la phrase verbale',
 ['Dire le type d’une phrase dès le premier mot','Trouver qui fait l’action et sur quoi elle porte','Analyser une phrase en trois questions, toujours dans l’ordre'],
 [['1. Phrase nominale : elle commence par un nom',
   'الْعِلْمُ نُورٌ, la science est une lumière. Premier élément : le mubtada’, le sujet dont on parle. Deuxième : le khabar, ce qu’on en dit. Il n’y a pas de verbe « être » au présent : les deux noms côte à côte font la phrase.',
   'الْكِتَابُ عَلَى الطَّاوِلَةِ, le livre est sur la table : sujet + groupe prépositionnel comme information. Le khabar peut être un nom, un adjectif ou un groupe avec préposition.'],
  ['2. Phrase verbale : elle commence par un verbe',
   'كَتَبَ الطَّالِبُ الدَّرْسَ, l’élève a écrit la leçon. Ordre de base : verbe, puis fa‘il (qui fait), puis maf‘ul bihi (quoi, le complément). L’arabe met l’action d’abord, l’auteur ensuite.',
   'Méthode : cherche d’abord le verbe, puis demande « qui ? », puis « quoi ? ». Trois questions, toujours dans cet ordre, et la phrase se déplie toute seule.'],
  ['3. Le piège du nom suivi d’un verbe',
   'الطَّالِبُ كَتَبَ الدَّرْسَ, l’élève, il a écrit la leçon : la phrase commence par un nom, elle est donc nominale en tête, et l’information est toute la phrase verbale qui suit. Le premier mot décide du type, pas la présence d’un verbe plus loin.',
   'C’est le piège classique des débuts de versets et des textes : ne classe jamais une phrase avant d’avoir regardé son premier mot.'],
  ['4. Les fins de mots confirment',
   'Le fa‘il porte la marque du sujet, le maf‘ul bihi celle du complément. Sans voyelles écrites, tu déduis par l’ordre et le sens ; avec les voyelles du mushaf, les fins confirment ton analyse.',
   'Entraîne-toi sur des phrases courtes du Coran que tu connais déjà : type, qui, quoi. La grammaire devient un outil de compréhension, pas une liste de règles.']],
 [['Mubtada’','Sujet de la phrase nominale, dont on parle'],
  ['Khabar','Information dite sur le sujet'],
  ['Fa‘il','Sujet du verbe, qui fait l’action'],
  ['Maf‘ul bihi','Complément d’objet, sur quoi porte l’action']],
 ['Les deux types de phrases',['Type','Commence par','Exemple','Analyse'],
  [['Nominale','Un nom','العلم نور','Sujet + information'],
   ['Nominale','Un nom','الكتاب على الطاولة','Sujet + lieu'],
   ['Verbale','Un verbe','كتب الطالب الدرس','Verbe + qui + quoi'],
   ['Nominale en tête','Nom puis verbe','الطالب كتب الدرس','Sujet + phrase entière']]],
 ['arbre','Arbre d’analyse d’une phrase verbale',['كَتَبَ الطَّالِبُ الدَّرْسَ','Verbe كتب','Qui ? الطالب','Quoi ? الدرس'],'La phrase est la racine, les trois questions sont les branches. Recopie l’arbre pour chaque phrase analysée : verbe, qui, quoi.'],
 ['Décomposition de قَرَأَ الْوَلَدُ الْكِتَابَ, mot par mot',['Mot','Translittération','Fonction'],
  [['قَرَأَ','qara’a','Verbe : il a lu'],
   ['الْوَلَدُ','al-waladu','Fa‘il : le garçon, qui lit'],
   ['الْكِتَابَ','al-kitâba','Maf‘ul bihi : le livre, quoi']]],
 [['ـُ','Damma, marque du sujet','Sur le mubtada’, le khabar, le fa‘il'],
  ['ـَ','Fatha, marque du complément','Sur le maf‘ul bihi'],
  ['؟','Point d’interrogation arabe','Qui ? Quoi ? Tes deux questions']],
 ['Phrase : قرأ الولد الكتاب. Premier mot : un verbe, phrase verbale.','Qui lit ? الولد, le garçon : c’est le fa‘il.','Quoi ? الكتاب, le livre : c’est le maf‘ul bihi.','Contre-exemple : الولد مجتهد, pas de verbe, phrase nominale.','Refais les trois questions sur une phrase de ton choix, à voix haute.'],
 ['Classer la phrase sans regarder le premier mot','Chercher le sujet avant le verbe','Traduire dans l’ordre français','Oublier que « être » au présent ne s’écrit pas'],
 'Premier mot = type de phrase. Ensuite : qui fait quoi. Trois questions, toujours dans cet ordre.',
 ['Nominale : nom + information','Verbale : verbe + qui + quoi','الطالب كتب = nominale en tête','Sujet en ـُ, complément en ـَ','Méthode : type, qui, quoi']),

'Vocabulaire et racines':C('La racine ع-ل-م et sa famille',
 ['Lire un mot par sa racine de trois lettres','Reconnaître les formes : celui qui fait, ce qui subit, le lieu','Deviner le champ de sens, puis vérifier'],
 [['1. Trois lettres qui portent le sens',
   'La plupart des mots arabes naissent d’une racine de trois consonnes. ع-ل-م porte l’idée de savoir : عَلِمَ il a su, عِلْم science, عَالِم savant, مَعْلُوم connu, تَعْلِيم enseignement, مُعَلِّم enseignant. Même racine, sens voisin, forme différente.',
   'Quand tu rencontres un mot inconnu, enlève d’abord ce qui est ajouté : ال, ي, ت, ون, ات. Ce qui reste, ce sont souvent les trois lettres de la racine.'],
  ['2. Les formes (schèmes) qui précisent',
   'فاعل : celui qui fait, كاتب écrivain, عالم savant. مفعول : ce qui subit, مكتوب écrit, معلوم connu. مفعل / مفعلة : lieu ou instrument selon les cas, مكتبة bibliothèque, مدرسة école. Le schème est un moule : la racine donne la matière, le moule donne le rôle.',
   'Tu devines donc le champ de sens avant le dictionnaire, puis tu vérifies. Deviner sans vérifier est le piège ; vérifier sans deviner est lent. Les deux ensemble font la lecture rapide.'],
  ['3. Le vocabulaire coranique revient',
   'Les racines du Coran reviennent sans cesse : علم, كتب, قرأ, عبد, رحم, هدى. Chaque racine apprise débloque une famille entière de mots dans ta récitation. C’est pour ça que le vocabulaire et le hifz avancent ensemble.',
   'Ton vocabulaire coranique et les pluriels sont plutôt solides : ce cours transforme ce stock en système. Une racine par jour, sa famille écrite à la main, relue à J+1.'],
  ['4. Méthode sur un mot inconnu',
   'Un : enlève préfixes et suffixes. Deux : isole les trois lettres. Trois : nomme le schème. Quatre : propose un sens. Cinq : vérifie. Cinq gestes, toujours dans cet ordre, jusqu’à ce qu’ils deviennent un réflexe.',
   'Écris chaque famille dans ton cahier en arbre : racine au centre, formes autour. La main qui dessine aide la mémoire qui retient.']],
 [['Jidhr','Racine, le plus souvent trois consonnes'],
  ['Wazn','Forme, schème : le moule du mot'],
  ['Ishtiqaq','Dérivation : fabriquer des mots d’une racine'],
  ['Famille','Tous les mots d’une même racine']],
 ['La famille de ع-ل-م (savoir)',['Mot','Translittération','Sens','Schème'],
  [['عَلِمَ','‘alima','Il a su','Verbe'],
   ['عِلْم','‘ilm','Science','Nom'],
   ['عَالِم','‘âlim','Savant','فاعل, celui qui'],
   ['مَعْلُوم','ma‘lûm','Connu','مفعول, ce qui subit'],
   ['تَعْلِيم','ta‘lîm','Enseignement','Action de faire apprendre'],
   ['مُعَلِّم','mu‘allim','Enseignant','Celui qui enseigne']]],
 ['arbre','Arbre de la racine ك-ت-ب (écrire)',['ك - ت - ب','كاتب écrivain','مكتوب écrit','كتاب livre','مكتبة bibliothèque'],'La racine est le tronc, les formes sont les branches. Recopie l’arbre à la main pour chaque racine nouvelle : c’est ton croquis de vocabulaire.'],
 ['Décomposition de مَكْتَبَة (bibliothèque)',['Partie','Rôle','Sens'],
  [['مَ','Préfixe de lieu','Lieu de…'],
   ['كْتَب','Racine ك-ت-ب','Écrire, livre'],
   ['ة','Marque du féminin','Ferme le mot']]],
 [['ع-ل-م','Racine écrite avec tirets','Les trois lettres du sens'],
  ['فاعل','Schème « celui qui fait »','كاتب, عالم, قارئ'],
  ['مفعول','Schème « ce qui subit »','مكتوب, معلوم']],
 ['Mot inconnu : مُعَلِّم. Enlève le préfixe مُ et la shadda.','Reste ع-ل-م : savoir.','Schème : celui qui fait apprendre.','Sens proposé : enseignant.','Vérifie, puis écris la famille entière dans ton cahier.'],
 ['Confondre lettres de racine et lettres ajoutées','Deviner sans jamais vérifier','Apprendre des mots isolés sans leur famille','Oublier de relire la famille à J+1'],
 'Racine d’abord, forme ensuite, vérification toujours. C’est comme ça que le vocabulaire grandit vite.',
 ['Racine = 3 lettres du sens','فاعل celui qui, مفعول ce qui subit','Enlever ال, ي, ت, ون, ات d’abord','Deviner puis vérifier','Un arbre de famille par racine']),

'Lecture et compréhension':C('Lire et résumer un passage court',
 ['Comprendre le sens global avant les détails','Repérer verbes et mots-clés dans un texte','Résumer en deux phrases, puis en une'],
 [['1. Première lecture : le sens global',
   'Qui, quoi, où ? Tu lis le passage entier sans t’arrêter, même avec des mots inconnus. Le cerveau assemble le sens général à partir de ce qu’il connaît : c’est exactement ce que tu fais en français sans t’en rendre compte.',
   'S’arrêter au premier mot inconnu casse la lecture. On note le mot, on continue, on y revient après : souvent, la phrase suivante l’explique.'],
  ['2. Deuxième lecture : les mots-clés',
   'Souligne les verbes, ils portent l’action. Entoure les noms propres et les nombres, ils ancrent le sens. Cherche les mots inconnus par leur racine, comme dans le cours de vocabulaire.',
   'Un texte se comprend par blocs : chaque phrase apporte une information. Demande pour chaque phrase : qu’est-ce qu’elle ajoute à ce que je sais déjà ?'],
  ['3. Troisième lecture : le résumé',
   'Résume en deux phrases françaises simples, puis en une phrase arabe. Si tu peux redire, tu as compris. Si tu ne peux que traduire mot à mot, tu as déchiffré, pas compris.',
   'Le résumé est ton évaluation honnête : il montre exactement ce qui est compris et ce qui reste flou, sans note inventée.'],
  ['4. Le rythme qui construit une lecture',
   'Un passage court par jour, résumé écrit, vaut mieux qu’un long texte par mois. La lecture devient automatique quand les racines reviennent et que l’œil reconnaît les formes sans les épeler.',
   'Choisis des textes à ton niveau : assez faciles pour comprendre le global, assez nouveaux pour apprendre cinq mots par passage.']],
 [['Fahm','Compréhension'],
  ['Talkhis','Résumé'],
  ['Fikra ra’isiya','Idée principale'],
  ['Kalima miftahiya','Mot-clé']],
 ['Les trois lectures',['Lecture','Question','Geste'],
  [['1. Globale','Qui, quoi, où ?','Lire sans s’arrêter'],
   ['2. Mots-clés','Quels verbes, quels mots nouveaux ?','Souligner, chercher par racine'],
   ['3. Résumé','Que dit le texte, en bref ?','2 phrases FR, puis 1 phrase AR']]],
 ['chaine','Du texte au résumé',['Texte','Sens global','Mots-clés','Résumé FR','Résumé AR'],'Chaque case prépare la suivante. Si le résumé bloque, reviens d’une case : c’est là que se trouve le trou.'],
 ['Décomposition de ذَهَبَ الطَّالِبُ إِلَى الْمَكْتَبَةِ',['Mot','Translittération','Sens'],
  [['ذَهَبَ','dhahaba','Il est allé'],
   ['الطَّالِبُ','aṭ-ṭâlibu','L’élève'],
   ['إِلَى','ilâ','Vers, à'],
   ['الْمَكْتَبَةِ','al-maktabati','La bibliothèque']]],
 [['؟','Qui ? Quoi ? Où ?','Les trois questions de la 1re lecture'],
  ['—','Souligner les verbes','Ils portent l’action'],
  ['○','Entourer noms et nombres','Ils ancrent le sens']],
 ['Passage : ذهب الطالب إلى المكتبة وقرأ كتابا عن التاريخ.','Qui ? L’élève. Où ? La bibliothèque.','Quoi ? Il a lu un livre d’histoire.','Résumé français en une phrase, sans dictionnaire.','Résumé arabe : ذهب الطالب إلى المكتبة وقرأ كتابا.'],
 ['S’arrêter au premier mot inconnu','Traduire dans l’ordre français','Confondre déchiffrer et comprendre','Choisir des textes trop durs pour le sens global'],
 'Sens global, mots-clés, résumé. Lire pour comprendre, pas pour déchiffrer.',
 ['1 Globale : qui, quoi, où','2 Mots-clés : verbes soulignés','3 Résumé : 2 phrases FR, 1 AR','Un passage court par jour','Redire = comprendre']),

'Compréhension orale':C('Écouter, repérer les mots-clés',
 ['Comprendre le sujet d’une écoute dès la première passe','Repérer verbes et noms connus à l’oreille','Vérifier avec le texte ce que l’oreille a manqué'],
 [['1. Première écoute : le global',
   'Sans texte, sans pause : de quoi ça parle, en un mot ? Tu n’as pas besoin de tout comprendre. L’oreille, comme l’œil en lecture, assemble d’abord le sens général.',
   'Vouloir tout comprendre dès la première écoute est le piège principal : il crispe, et on n’entend plus rien. Global d’abord, détails ensuite.'],
  ['2. Deuxième écoute : les mots-clés',
   'Repère les verbes et les noms que tu connais. Chaque mot reconnu est une ancre : autour de lui, le sens de la phrase se reconstruit. Note les mots entendus, même approximativement.',
   'La répétition courte fait progresser l’oreille : une phrase écoutée cinq fois vaut mieux qu’un long passage écouté une fois. Shuraim pour le Coran, phrases simples pour la langue du quotidien.'],
  ['3. Troisième écoute : vérification avec texte',
   'Écoute en suivant le texte : vérifie ce que ton oreille avait manqué, et note pourquoi. Mot inconnu ? Liaison entre mots ? Vitesse ? Chaque cause a son remède.',
   'Écouter sans jamais vérifier entretient les mêmes erreurs. La vérification transforme une écoute passive en entraînement.'],
  ['4. Construire l’oreille au quotidien',
   'Cinq minutes par jour, même passage, trois écoutes. L’oreille apprend les liaisons de la langue : les mots ne sont pas séparés comme à l’écrit, ils se collent, et c’est normal.',
   'Quand un passage devient facile, passe au suivant, pas avant. La facilité ressentie est le signe que l’oreille a grandi.']],
 [['Istima‘','Écoute, compréhension orale'],
  ['Kalima miftahiya','Mot-clé reconnu à l’oreille'],
  ['Liaison','Mots qui se collent dans la parole'],
  ['Vérification','Écoute avec texte pour contrôler']],
 ['Les trois écoutes',['Écoute','Avec texte ?','Objectif'],
  [['1. Globale','Non','Le sujet, en un mot'],
   ['2. Mots-clés','Non','Verbes et noms reconnus'],
   ['3. Vérification','Oui','Ce qui a été manqué, et pourquoi']]],
 ['vague','L’onde sonore et ses ancres',['أريد','أن','أتعلم','العربية'],'Le croquis montre la phrase comme une vague : les mots reconnus sont les pics. Tu comprends la phrase par ses pics, puis les creux se remplissent.'],
 ['Décomposition de أُرِيدُ أَنْ أَتَعَلَّمَ الْعَرَبِيَّةَ',['Mot','Translittération','Sens'],
  [['أُرِيدُ','urîdu','Je veux'],
   ['أَنْ','an','Que, de (devant verbe)'],
   ['أَتَعَلَّمَ','ata‘allama','J’apprenne'],
   ['الْعَرَبِيَّةَ','al-‘arabiyyata','L’arabe']]],
 [['♪','Écoute sans texte','Passes 1 et 2'],
  ['♪ + texte','Vérification','Passe 3'],
  ['×5','Répétition courte','Une phrase, cinq fois']],
 ['Écoute une phrase simple, sans texte : sujet en un mot.','Réécoute : note les verbes et noms reconnus.','Écoute avec le texte : souligne ce qui t’avait échappé.','Note la cause : mot inconnu, liaison, vitesse.','Réécoute une dernière fois sans texte : la phrase doit sonner claire.'],
 ['Vouloir tout comprendre dès la première écoute','Écouter long et rare au lieu de court et régulier','Ne jamais vérifier avec le texte','Passer au passage suivant avant la facilité'],
 'Trois écoutes : global, mots-clés, vérification. Régulier et court bat long et rare.',
 ['1 Global sans texte','2 Mots-clés reconnus','3 Vérification avec texte','5 minutes par jour','Répétition courte ×5']),

'Expression orale':C('Se présenter et raconter sa journée',
 ['Te présenter en quatre phrases justes','Raconter ta journée au passé, dans l’ordre','T’enregistrer et corriger une chose à la fois'],
 [['1. La présentation de base',
   'اسمي بديس, je m’appelle Badis. أنا من فرنسا, je viens de France. أتعلم العربية, j’apprends l’arabe. أريد أن أفهم القرآن, je veux comprendre le Coran. Quatre phrases, dites à voix haute jusqu’à ce qu’elles sortent sans réfléchir.',
   'Ajoute ensuite une phrase à la fois : ton âge si tu veux, ta ville, ce que tu étudies. La présentation grandit comme un mur, brique par brique, jamais en récitant un texte appris par cœur sans le comprendre.'],
  ['2. Raconter sa journée au passé',
   'Verbes au passé, ordre chronologique : استيقظت je me suis réveillé, صليت j’ai prié, درست العربية j’ai étudié l’arabe, تدربت je me suis entraîné. Puis la même journée au présent pour l’habitude : أستيقظ، أصلي، أدرس، أتدرب.',
   'Les liens simples font le récit : ثم ensuite, بعد ذلك après cela, في المساء le soir. Cinq phrases liées valent mieux qu’une longue phrase cassée.'],
  ['3. L’enregistrement, ton miroir',
   'Enregistre-toi en vocal, réécoute, corrige une seule chose à la fois : une terminaison, un mot, un rythme. Corriger tout d’un coup décourage ; corriger une chose fait progresser à chaque fois.',
   'À l’oral, on vise la terminaison juste, même si à l’écrit les voyelles ne sont pas obligatoires. Le duo en ـانِ doit s’entendre.'],
  ['4. Fluidité après exactitude',
   'Phrases courtes, justes, répétées à voix haute : c’est l’ordre. La vitesse vient quand les formes sont automatiques, pas en forçant. Traduire le français mot à mot est le piège : pense en phrases arabes simples, directement.',
   'Parle chaque jour, même seul, même deux minutes : décris ce que tu fais pendant que tu le fais. La bouche apprend en parlant, pas en attendant d’être prêt.']],
 [['Ta‘bir shafahi','Expression orale'],
  ['Présentation','Nom, origine, ce que tu apprends, ton but'],
  ['Récit','Journée racontée dans l’ordre, au passé'],
  ['Vocal','Enregistrement pour s’écouter et corriger']],
 ['Ta présentation en quatre phrases',['Phrase','Translittération','Sens'],
  [['اسمي بديس','ismî Badîs','Je m’appelle Badis'],
   ['أنا من فرنسا','anâ min Faransâ','Je viens de France'],
   ['أتعلم العربية','ata‘allamu al-‘arabiyya','J’apprends l’arabe'],
   ['أريد أن أفهم القرآن','urîdu an afhama al-Qur’ân','Je veux comprendre le Coran']]],
 ['dialogue','Dialogue de présentation',['السلام عليكم','وعليكم السلام','اسمي بديس، وأنت؟','أنا طالب، أتعلم العربية'],'Les bulles montrent l’échange : salutation, réponse, présentation, question en retour. Joue les deux rôles à voix haute, en changeant de voix.'],
 ['Décomposition de أُرِيدُ أَنْ أَفْهَمَ الْقُرْآنَ',['Mot','Translittération','Sens'],
  [['أريد','urîdu','Je veux'],
   ['أن','an','Que (devant le verbe)'],
   ['أفهم','afhama','Je comprenne'],
   ['القرآن','al-Qur’âna','Le Coran']]],
 [['🎙','Vocal','S’enregistrer, réécouter, corriger'],
  ['ثم','Thumma : ensuite','Lien du récit'],
  ['بعد ذلك','Ba‘da dhâlik : après cela','Lien du récit']],
 ['Dis ta présentation en quatre phrases, sans lire.','Raconte hier en cinq phrases au passé.','Raconte ta journée habituelle en cinq phrases au présent.','Enregistre-toi en vocal.','Réécoute et corrige une seule chose, puis redis.'],
 ['Traduire le français mot à mot','Bloquer sur une voyelle et s’arrêter','Attendre d’être « prêt » pour parler','Corriger tout d’un coup et se décourager'],
 'Phrases courtes, justes, répétées à voix haute. La fluidité vient après l’exactitude.',
 ['Présentation : 4 phrases','Journée : passé puis présent','Liens : ثم، بعد ذلك','Vocal : corriger 1 chose','Parler chaque jour, même seul']),

'Expression écrite':C('Écrire cinq phrases sur ta journée',
 ['Écrire des phrases simples et justes, sans voyelles obligatoires','Lier cinq phrases en un petit paragraphe','Relire en vérifiant seulement les terminaisons'],
 [['1. Une phrase écrite, une idée',
   'أنا طالب, je suis étudiant. أدرس العربية والقرآن, j’étudie l’arabe et le Coran. أتدرب في البيت, je m’entraîne à la maison. Sujet, verbe ou information, fin claire : c’est toute la recette.',
   'Sans voyelles obligatoires : les lettres et les terminaisons portent le sens. Ton écriture doit pouvoir se relire à voix haute sans hésiter.'],
  ['2. Le paragraphe : des phrases liées',
   'Une idée par phrase, des liens simples : ثم ensuite, بعد ذلك après cela, لأن parce que, لكن mais. Cinq phrases liées valent mieux qu’une longue phrase cassée.',
   'Le paragraphe raconte dans l’ordre : début, milieu, fin. Le lecteur ne doit jamais se demander « et après ? » sans réponse.'],
  ['3. La relecture ciblée',
   'Relis en vérifiant seulement les terminaisons des verbes : duo en ـان, pluriel masculin en ـون, هنّ en ـن, le ا muet de كتبوا. Une relecture, un seul objectif : c’est comme ça qu’on voit ses erreurs.',
   'Confondre يعلمن et تعلمن à l’écrit, c’est confondre elles et vous femmes : la première lettre décide, vérifie-la à chaque relecture.'],
  ['4. Le rythme d’écriture',
   'Cinq phrases par jour ancrent la conjugaison mieux qu’une page par mois. Écris ta journée, relis, garde le cahier : dans un mois, relire tes premières pages montrera le chemin parcouru, preuves à l’appui.',
   'Court, juste, relu : ce sont les trois mots de cette matière. La longueur viendra quand la justesse sera automatique.']],
 [['Insha’','Rédaction, expression écrite'],
  ['Jumla','Phrase'],
  ['Faqra','Paragraphe'],
  ['Relecture ciblée','Relire pour un seul point à la fois']],
 ['Les liens du paragraphe',['Lien','Translittération','Sens'],
  [['ثم','thumma','Ensuite'],
   ['بعد ذلك','ba‘da dhâlik','Après cela'],
   ['لأن','li’anna','Parce que'],
   ['لكن','lâkin','Mais'],
   ['في المساء','fî al-masâ’','Le soir']]],
 ['chaine','Le paragraphe en cinq phrases',['Phrase 1 début','ثم phrase 2','بعد ذلك phrase 3','لأن phrase 4','لكن phrase 5 fin'],'Chaque case est une phrase, les liens sont les charnières. Écris ton paragraphe en suivant exactement cette chaîne.'],
 ['Décomposition de أَدْرُسُ الْعَرَبِيَّةَ وَالْقُرْآنَ',['Mot','Translittération','Sens'],
  [['أدرس','adrusu','J’étudie'],
   ['العربية','al-‘arabiyyata','L’arabe'],
   ['و','wa','Et'],
   ['القرآن','al-Qur’âna','Le Coran']]],
 [['.','Point final','Une idée, une phrase, un point'],
  ['ـان / ـون / ـن','Fins de verbes','À vérifier à la relecture'],
  ['ا','Alif muet de كتبوا','S’écrit, ne se prononce pas']],
 ['Écris ta journée d’hier en cinq phrases au passé.','Lie-les avec ثم et بعد ذلك.','Relis en vérifiant seulement les terminaisons.','Corrige, puis lis le paragraphe à voix haute.','Date la page et garde-la dans ton cahier.'],
 ['Oublier le ا de كتبوا','Confondre يعلمن et تعلمن','Écrire long et cassé plutôt que court et juste','Relire sans objectif précis'],
 'Court, juste, relu. Écrire chaque jour cinq phrases ancre la conjugaison mieux qu’une page par mois.',
 ['1 idée = 1 phrase','Liens : ثم، بعد ذلك، لأن، لكن','Relecture : terminaisons seulement','5 phrases par jour','Cahier daté, preuves du progrès']),

'Balagha':C('La comparaison dans le Coran',
 ['Repérer une comparaison : outil, deux éléments, point commun','Distinguer comparaison et métaphore','Lire une image sans la prendre au pied de la lettre'],
 [['1. La comparaison (tashbih)',
   'La comparaison rapproche deux choses par un point commun, souvent avec كَ ou كَأَنَّ. Elle rend une idée visible : on voit avant de comprendre abstraitement. Quatre pièces : celui qu’on compare, ce à quoi on le compare, l’outil, le point commun.',
   'Méthode : repère l’outil, les deux éléments, le point commun. Trois réponses, et l’image devient claire au lieu de rester une phrase « belle mais floue ».'],
  ['2. La métaphore (isti‘ara)',
   'La métaphore va plus loin : un mot est employé hors de son sens premier pour une image, sans outil de comparaison. On l’identifie, on dit ce qu’elle fait comprendre, on ne la réduit pas à une traduction plate.',
   'La différence est simple : avec كَ, c’est une comparaison déclarée ; sans outil, l’image remplace le mot, c’est une métaphore. Les deux servent le sens, jamais l’inverse.'],
  ['3. Lire les images du Coran avec prudence',
   'Une image coranique se comprend dans son verset et son contexte. On décrit ce qu’elle montre, on ne lui fait pas dire ce qu’elle ne dit pas. En cas de doute, on note la question pour une source fiable, comme en tafsir.',
   'Prendre une image au sens littéral, ou inventer un sens sans appui dans la langue, sont les deux pièges symétriques de cette matière.'],
  ['4. Ce que la balagha change à ta lecture',
   'Chaque image repérée proprement rend la lecture du Coran plus profonde et plus précise : tu vois pourquoi ce mot-là, cette image-là, à cet endroit-là. La forme sert le sens, et tu commences à le percevoir.',
   'Entraînement : un verset que tu connais, une image à analyser avec les trois questions, fiche écrite. Lentement, proprement, sans inventer.']],
 [['Tashbih','Comparaison, souvent avec كَ ou كَأَنَّ'],
  ['Isti‘ara','Métaphore, image sans outil'],
  ['Balagha','Rhétorique : l’art de bien dire'],
  ['Point commun','Ce que les deux éléments partagent']],
 ['Comparaison contre métaphore',['Figure','Outil ?','Exemple de forme'],
  [['Comparaison','Oui : كَ, كَأَنَّ','« Comme… » déclaré'],
   ['Métaphore','Non','Le mot-image remplace le mot'],
   ['Sens littéral','Sans image','Le mot dit exactement la chose']]],
 ['arbre','Anatomie d’une comparaison',['Comparaison','Élément 1','Outil كَ','Élément 2','Point commun'],'Les quatre pièces de l’image. Pour chaque comparaison repérée, remplis les quatre branches par écrit.'],
 ['Décomposition d’une comparaison type',['Pièce','Question','Réponse à écrire'],
  [['Élément 1','Qu’est-ce qu’on décrit ?','Le premier terme'],
   ['Outil','Quel mot compare ?','كَ ou كَأَنَّ'],
   ['Élément 2','À quoi est-ce comparé ?','Le deuxième terme'],
   ['Point commun','Qu’est-ce qui se ressemble ?','La qualité partagée']]],
 [['كَ','Ka : comme','Outil de comparaison collé au mot'],
  ['كَأَنَّ','Ka’anna : comme si','Outil de comparaison renforcé'],
  ['~','Ressemblance','Point commun entre deux éléments']],
 ['Choisis un verset que tu connais avec une image.','Repère l’outil de comparaison, s’il y en a un.','Nommes les deux éléments comparés.','Dis le point commun en une phrase.','Si un doute dépasse la langue, note-le pour une source fiable.'],
 ['Prendre une image au sens littéral','Inventer un sens sans appui dans la langue','Traduire l’image à plat, sans la voir','Confondre comparaison et métaphore'],
 'Outil, éléments, point commun. La forme sert le sens, jamais l’inverse.',
 ['Tashbih : comparaison avec كَ','Isti‘ara : métaphore sans outil','4 pièces : 2 éléments, outil, point commun','Doute = source fiable','Une image analysée par fiche']),

'Anglais':C('Se présenter et poser des questions',
 ['Te présenter en quatre phrases','Poser trois questions simples','Parler de tes habitudes au présent simple'],
 [['1. La présentation',
   'My name is Badis. I am from France. I am learning Arabic. I want to understand the Quran. Quatre phrases courtes, dites à voix haute jusqu’à l’automatisme, comme en arabe.',
   'Questions de base : What is your name? Where are you from? What do you do? Une conversation, c’est moitié dire, moitié demander : entraîne les deux moitiés.'],
  ['2. Le présent simple, les habitudes',
   'I study every day. I train at home. I pray five times a day. Le présent simple dit ce qui se répète. Avec he/she, on ajoute un s au verbe : he studies, she trains. C’est petit, et c’est l’erreur la plus fréquente.',
   'Négation : I do not speak English well yet. Le yet, « pas encore », dit exactement où tu en es : c’est un mot honnête et utile dès le premier jour.'],
  ['3. Les sons qui n’existent pas en français',
   'Le th de think et de the, le h soufflé de home, les voyelles courtes de sit contre seat. On les travaille en paires minimales : deux mots qui ne diffèrent que par un son, répétés lentement puis normalement.',
   'L’oreille d’abord : si tu n’entends pas la différence, ta bouche ne la fera pas. Écoute, répète, enregistre, compare.'],
  ['4. Le dialogue complet',
   'Présentation, questions, habitudes : assemble les trois en un dialogue de huit répliques, joue les deux rôles à voix haute. C’est le socle de toutes les conversations futures.',
   'Ajoute une phrase nouvelle par semaine à ta présentation. Dans trois mois, tu tiendras une vraie conversation simple, sans t’en rendre compte.']],
 [['Introduce','Présenter, se présenter'],
  ['Habit','Habitude'],
  ['Yet','Pas encore'],
  ['Every day','Chaque jour']],
 ['Présentation et questions',['Anglais','Sens','À recopier'],
  [['My name is Badis.','Je m’appelle Badis.','My name is…'],
   ['I am from France.','Je viens de France.','I am from…'],
   ['What is your name?','Comment t’appelles-tu ?','What is your…?'],
   ['Where are you from?','D’où viens-tu ?','Where are you from?'],
   ['I study every day.','J’étudie chaque jour.','I … every day.']]],
 ['dialogue','Dialogue de présentation',['Hello! What is your name?','My name is Badis.','Where are you from?','I am from France. I study every day.'],'Joue les deux rôles à voix haute. La bulle de gauche demande, celle de droite répond : une conversation, deux moitiés.'],
 ['Décomposition de I want to understand the Quran',['Mot','Sens','Rôle'],
  [['I','Je','Sujet'],
   ['want','veux','Verbe'],
   ['to understand','comprendre','Action voulue'],
   ['the Quran','le Coran','Complément']]],
 [['?','Question','What, where, how en tête'],
  ['-s','He/she + verbe','He studies, she trains'],
  ['th','Son entre les dents','Think, the']],
 ['Présente-toi en quatre phrases, sans lire.','Pose les trois questions à voix haute.','Dis trois habitudes au présent simple.','Joue le dialogue complet, deux rôles.','Enregistre-toi et corrige un seul son.'],
 ['Oublier le s avec he/she','Traduire « je suis en train » partout','Ne travailler que les phrases, jamais les questions','Lire sans jamais dire à voix haute'],
 'Quatre phrases de présentation, trois questions, présent simple. C’est le socle de toutes les conversations.',
 ['My name is Badis. I am from France.','What is your name? Where are you from?','Présent simple : habitudes, he/she + s','Yet = pas encore','Dialogue joué à voix haute']),

'Espagnol':C('Se présenter, ser contre estar',
 ['Te présenter en quatre phrases','Poser trois questions simples','Choisir entre ser et estar sans hésiter'],
 [['1. La présentation',
   'Me llamo Badis. Soy de Francia. Aprendo árabe. Quiero entender el Corán. Questions : ¿Cómo te llamas? ¿De dónde eres? ¿Qué haces?',
   'L’espagnol se prononce presque comme il s’écrit : lis lentement, chaque lettre compte, les voyelles sont pures et courtes. C’est une langue qui récompense vite celui qui ose parler.'],
  ['2. Ser et estar, les deux « être »',
   'Ser pour l’identité et l’origine : soy de Francia, soy estudiante. Estar pour l’état et le lieu : estoy en casa, estoy cansado. En français, un seul verbe ; en espagnol, la question est : est-ce que ça définit, ou est-ce que ça décrit un moment ?',
   'Ancre-le par deux phrases : soy de Francia (toujours vrai), estoy en casa (vrai maintenant). Chaque fois que tu hésites, demande-toi : toujours, ou maintenant ?'],
  ['3. Le présent des habitudes',
   'Estudio cada día, j’étudie chaque jour. Entreno en casa, je m’entraîne à la maison. Rezo cinco veces al día. Les fins de verbes disent qui fait l’action, comme en arabe : le pronom peut disparaître.',
   'Les accents écrits changent le sens et la prononciation : Corán, árabe, ¿cómo? Ne les traite pas comme de la décoration.'],
  ['4. Le dialogue complet',
   'Présentation, questions, ser/estar, habitudes : huit répliques jouées à voix haute, deux rôles. Répète chaque jour : l’espagnol se gagne par la bouche autant que par les yeux.',
   'Ajoute une phrase par semaine. La régularité quotidienne bat les longues sessions rares, ici comme partout.']],
 [['Presentarse','Se présenter'],
  ['Ser','Être : identité, origine'],
  ['Estar','Être : état, lieu du moment'],
  ['Cada día','Chaque jour']],
 ['Ser contre estar',['Verbe','Pour quoi','Exemple','Sens'],
  [['Ser','Identité, origine','Soy de Francia','Je viens de France'],
   ['Ser','Métier, nature','Soy estudiante','Je suis étudiant'],
   ['Estar','Lieu','Estoy en casa','Je suis à la maison'],
   ['Estar','État du moment','Estoy cansado','Je suis fatigué']]],
 ['dialogue','Dialogue de présentation',['¡Hola! ¿Cómo te llamas?','Me llamo Badis.','¿De dónde eres?','Soy de Francia. Estoy en casa.'],'Repère ser dans la réponse d’origine et estar dans celle du lieu. Joue les deux rôles à voix haute.'],
 ['Décomposition de Quiero entender el Corán',['Mot','Sens','Rôle'],
  [['Quiero','Je veux','Verbe, je'],
   ['entender','comprendre','Action voulue'],
   ['el Corán','le Coran','Complément']]],
 [['¿ ?','Question espagnole','¿ au début, ? à la fin'],
  ['¡ !','Exclamation espagnole','¡ au début, ! à la fin'],
  ['á é í','Accent tonique','Il change le sens, on le prononce']],
 ['Présente-toi en quatre phrases, sans lire.','Pose les trois questions.','Dis deux phrases en ser, deux en estar.','Joue le dialogue, deux rôles.','Relis en prononçant chaque accent.'],
 ['Confondre ser et estar','Oublier les accents qui changent le sens','Lire l’espagnol avec les sons du français','Ne jamais parler à voix haute'],
 'Présentation, questions, ser contre estar. Base propre, prononciation claire.',
 ['Me llamo Badis. Soy de Francia.','Ser = identité, estar = état/lieu','Toujours ou maintenant ?','Accents prononcés','Dialogue à voix haute chaque jour']),

'Allemand':C('Se présenter, le verbe en deuxième position',
 ['Te présenter en quatre phrases','Garder le verbe conjugué en deuxième position','Commencer une phrase par heute, morgen, jeden Tag'],
 [['1. La présentation',
   'Ich heiße Badis. Ich komme aus Frankreich. Ich lerne Arabisch. Ich möchte den Koran verstehen. Questions : Wie heißt du? Woher kommst du? Was machst du?',
   'Les noms prennent toujours une majuscule en allemand : der Koran, die Sprache, das Haus. C’est une aide à la lecture, pas une complication : tu repères les noms d’un coup d’œil.'],
  ['2. La règle d’or : verbe en deuxième position',
   'Ich lerne heute Arabisch : je, j’apprends, aujourd’hui, l’arabe. Si heute passe en tête, le verbe reste deuxième et le sujet passe après : Heute lerne ich Arabisch. Le verbe ne bouge jamais de sa deuxième place.',
   'C’est le piège et la clé de l’allemand. Dix phrases par jour avec heute, morgen, jeden Tag en tête ancrent le réflexe jusqu’à ce qu’il devienne automatique.'],
  ['3. Les habitudes',
   'Ich lerne jeden Tag Arabisch. Ich trainiere zu Hause. Ich bete fünfmal am Tag. Jeden Tag, chaque jour ; zu Hause, à la maison ; fünfmal, cinq fois.',
   'Les mots composés allemands se décomposent : jeden + Tag. Décompose avant de chercher : souvent, les pièces disent le sens.'],
  ['4. Le dialogue complet',
   'Présentation, questions, phrases avec heute en tête : huit répliques à voix haute, deux rôles. Vérifie chaque phrase : le verbe est-il bien en deuxième position ?',
   'Cette vérification de dix secondes, faite à chaque phrase, vaut plus qu’une heure de règles relues.']],
 [['Heißen','S’appeler'],
  ['Lernen','Apprendre'],
  ['Jeden Tag','Chaque jour'],
  ['Zu Hause','À la maison']],
 ['Le verbe reste deuxième',['Position 1','Position 2 : verbe','Suite','Sens'],
  [['Ich','lerne','heute Arabisch','J’apprends l’arabe aujourd’hui'],
   ['Heute','lerne','ich Arabisch','Aujourd’hui, j’apprends l’arabe'],
   ['Morgen','trainiere','ich zu Hause','Demain, je m’entraîne à la maison'],
   ['Jeden Tag','bete','ich fünfmal','Chaque jour, je prie cinq fois']]],
 ['grille','La grille des positions',['1 Heute','2 lerne','3 ich','4 Arabisch','1 Ich','2 lerne','3 heute','4 Arabisch'],'Le verbe occupe toujours la case 2, quoi qu’il y ait en case 1. Recopie la grille et place tes propres phrases dedans.'],
 ['Décomposition de Ich möchte den Koran verstehen',['Mot','Sens','Rôle'],
  [['Ich','Je','Sujet'],
   ['möchte','voudrais','Verbe en position 2'],
   ['den Koran','le Coran','Complément'],
   ['verstehen','comprendre','Verbe rejeté à la fin']]],
 [['ß','Eszett, son ss','Heiße, Straße'],
  ['ä ö ü','Voyelles avec tréma','Sons à prononcer distinctement'],
  ['Majuscule','Tous les noms','Der Koran, die Sprache']],
 ['Présente-toi en quatre phrases, sans lire.','Dis ta journée avec ich en tête.','Redis-la avec heute, morgen, jeden Tag en tête.','Vérifie : verbe en deuxième position partout ?','Joue le dialogue, deux rôles.'],
 ['Mettre le verbe à la fin comme en français','Oublier les majuscules aux noms','Lire ß comme un B','Ne jamais vérifier la position du verbe'],
 'Verbe en deuxième position, toujours. Le reste vient avec la pratique.',
 ['Ich heiße Badis. Ich komme aus Frankreich.','Verbe conjugué = position 2','Heute lerne ich Arabisch','Noms avec majuscule','10 phrases par jour']),

'Italien':C('Se présenter, les voyelles pleines',
 ['Te présenter en quatre phrases','Poser trois questions simples','Prononcer les voyelles finales et les doubles consonnes'],
 [['1. La présentation',
   'Mi chiamo Badis. Vengo dalla Francia. Imparo l’arabo. Voglio capire il Corano. Questions : Come ti chiami? Di dove sei? Che cosa fai?',
   'L’italien chante : voyelles ouvertes, fins de mots prononcées, doubles consonnes tenues. Exagère légèrement les voyelles finales au début, puis normalement : l’oreille fait la moitié du travail.'],
  ['2. Essere et stare',
   'Essere pour l’identité : sono Badis, sono francese. Stare pour l’état et le lieu du moment : sto a casa, sto bene. Même logique que ser/estar en espagnol : définir contre décrire un moment.',
   'Come stai? Comment vas-tu ? Sto bene, grazie. C’est la première paire à automatiser, elle ouvre toutes les conversations.'],
  ['3. Le présent des habitudes',
   'Studio ogni giorno, j’étudie chaque jour. Mi alleno a casa, je m’entraîne à la maison. Prego cinque volte al giorno. Ogni giorno, chaque jour ; cinque volte, cinq fois.',
   'Avaler les fins de mots est le piège français : en italien, la dernière voyelle fait partie du mot, on l’entend.'],
  ['4. Le dialogue complet',
   'Présentation, questions, habitudes : huit répliques à voix haute, deux rôles, voyelles pleines. Écoute, répète, enregistre : l’italien se gagne par la bouche autant que par les yeux.',
   'Une phrase nouvelle par semaine dans ta présentation, et la conversation grandit sans effort apparent.']],
 [['Imparare','Apprendre'],
  ['Ogni giorno','Chaque jour'],
  ['Capire','Comprendre'],
  ['Essere / stare','Être : identité / état']],
 ['Présentation et questions',['Italien','Sens','À recopier'],
  [['Mi chiamo Badis.','Je m’appelle Badis.','Mi chiamo…'],
   ['Vengo dalla Francia.','Je viens de France.','Vengo da…'],
   ['Come ti chiami?','Comment t’appelles-tu ?','Come ti chiami?'],
   ['Di dove sei?','D’où es-tu ?','Di dove sei?'],
   ['Studio ogni giorno.','J’étudie chaque jour.','… ogni giorno.']]],
 ['dialogue','Dialogue de présentation',['Ciao! Come ti chiami?','Mi chiamo Badis.','Di dove sei?','Vengo dalla Francia. Studio ogni giorno.'],'Voyelles finales pleines sur chaque réplique. Joue les deux rôles, puis enregistre-toi.'],
 ['Décomposition de Voglio capire il Corano',['Mot','Sens','Rôle'],
  [['Voglio','Je veux','Verbe, je'],
   ['capire','comprendre','Action voulue'],
   ['il Corano','le Coran','Complément']]],
 [['gli','Son « li » mouillé','Famiglia, voglio'],
  ['che','Son « ké »','Che cosa fai?'],
  ['bb, tt','Doubles consonnes','Tenues plus longtemps']],
 ['Présente-toi en quatre phrases, voyelles pleines.','Pose les trois questions.','Dis Come stai? et réponds Sto bene.','Joue le dialogue, deux rôles.','Enregistre-toi et écoute les fins de mots.'],
 ['Avaler les fins de mots','Confondre essere et stare','Lire che comme en français','Ne jamais s’enregistrer'],
 'Présentation claire, voyelles pleines, présent simple. L’oreille fait la moitié du travail.',
 ['Mi chiamo Badis. Vengo dalla Francia.','Essere identité, stare état','Voyelles finales prononcées','Come stai? Sto bene.','Dialogue à voix haute']),

'Russe':C('L’alphabet cyrillique complet, puis les premiers mots',
 ['Lire les 33 lettres du cyrillique sans peur','Ne plus confondre les fausses amies : Р, С, В, Н, Х','Te présenter et dire les premiers mots'],
 [['1. Après l’alphabet complet : les trois familles, pour ancrer',
   'Le cyrillique compte 33 lettres. Famille 1, mêmes formes et mêmes sons qu’en latin : А К М О Т. Famille 2, les fausses amies, formes connues sons différents : Р se lit R, С se lit S, В se lit V, Н se lit N, Х se lit Kh, У se lit Ou. Famille 3, les nouvelles : Б B, Г G, Д D, Ж J, З Z, И I, Л L, П P, Ф F, Ц Ts, Ч Tch, Ш Ch, Щ Chch, Ъ signe dur, Ы son spécial, Ь signe mou, Э È, Ю You, Я Ya.',
   'Apprends famille par famille, en écrivant chaque lettre à la main. Le tracé animé ci-dessous montre le geste : suis-le du doigt, puis recopie. Dix minutes de lecture par jour, mots simples, et l’alphabet devient automatique.'],
  ['2. Seulement maintenant : premiers mots, lettre par lettre',
   'привет, bonjour familier. здравствуйте, bonjour poli. спасибо, merci. да, oui. нет, non. Lis-les lettre par lettre à voix haute avant de les dire entiers : п-р-и-в-е-т, privet.',
   'мама maman, папа papa, дом maison, книга livre, спорт sport. Chaque mot lu lentement est une victoire sur les fausses amies : le Р de привет est un R, le С de спасибо est un S.'],
  ['3. Après les mots : se présenter en phrases',
   'Меня зовут Бадис, je m’appelle Badis, littéralement « on m’appelle Badis ». Я из Франции, je viens de France. Я учу арабский, j’apprends l’arabe. Я хочу понимать Коран, je veux comprendre le Coran.',
   'Pas d’articles en russe : pas de le, la, un à choisir. Un souci de moins, et des phrases plus courtes.'],
  ['4. Pièges et lecture pour de vrai, après les bases',
   'L’alphabet maîtrisé, c’est la porte ouverte : enseignes, noms, premiers textes. Lis chaque jour quelques mots nouveaux, lettre par lettre d’abord, entiers ensuite, toujours à voix haute.',
   'Le russe récompense la régularité : l’alphabet d’abord, sans peur, puis le vocabulaire par familles de mots comme en arabe.']],
 [['Алфавит','Alfavit : alphabet'],
  ['Спасибо','Spasibo : merci'],
  ['Учиться','Outchitsia : apprendre'],
  ['Здравствуйте','Zdravstvouïté : bonjour poli']],
 ['Les fausses amies à dompter',['Lettre','Se lit','Exemple','Sens'],
  [['Р','R','привет','Bonjour familier'],
   ['С','S','спасибо','Merci'],
   ['В','V','вода','Eau'],
   ['Н','N','нет','Non'],
   ['Х','Kh','хорошо','Bien'],
   ['У','Ou','утро','Matin']]],
 ['cyrillique','Tracé des lettres : suis le geste',['Д','Ж','Л','Ф','Ц','Я'],'Chaque lettre se dessine sous tes yeux, trait par trait. Suis le tracé du doigt sur l’écran, puis recopie la lettre à la main, trois fois. Bouton pause si tu veux figer le geste.'],
 ['Décomposition de спасибо (merci), lettre par lettre',['Lettre','Son','Piège'],
  [['С','S','Pas un C'],
   ['П','P','Nouvelle forme'],
   ['А','A','Comme en latin'],
   ['С','S','Encore le S'],
   ['И','I','Nouvelle forme'],
   ['Б','B','Nouvelle forme'],
   ['О','O','Comme en latin']]],
 [['Р','R','Привет, спорт'],
  ['С','S','Спасибо'],
  ['Ь','Signe mou','Adoucit la consonne avant lui'],
  ['Ъ','Signe dur','Sépare nettement les sons']],
 ['Lis à voix haute : мама, папа, дом, книга, спорт.','Relis-les en nommant chaque fausse amie.','Dis привет, спасибо, да, нет.','Présente-toi : Меня зовут Бадис. Я из Франции.','Écris ton prénom en cyrillique : Бадис, lettre par lettre.'],
 ['Lire Р comme P et С comme C','Apprendre l’alphabet sans jamais écrire les lettres','Sauter la lecture à voix haute','Vouloir la grammaire avant l’alphabet'],
 'Alphabet maîtrisé = porte ouverte. Dix minutes de lecture par jour, mots simples, fausses amies domptées.',
 ['33 lettres, 3 familles','Р=R, С=S, В=V, Н=N, Х=Kh','привет, спасибо, да, нет','Меня зовут Бадис','Écrire chaque lettre à la main']),

'Japonais':C('Hiragana : les cinq voyelles et les premières lignes',
 ['Écrire et dire les cinq voyelles hiragana','Lire la ligne des K et celle des S','Te présenter simplement'],
 [['1. Une écriture de syllabes',
   'Le japonais s’écrit avec des syllabes : chaque signe vaut un son, toujours le même. Les cinq voyelles en hiragana : あ a, い i, う u, え e, お o. Régularité totale, contrairement au français : ce que tu lis, tu le prononces.',
   'Écris chaque signe à la main dès la première leçon : le geste ancre la mémoire. Le tracé animé ci-dessous montre l’ordre des traits : suis-le du doigt, puis recopie.'],
  ['2. Les premières lignes',
   'Ligne des K : かきくけこ, ka ki ku ke ko. Ligne des S : さしすせそ, sa shi su se so, avec し shi qui casse la régularité. Ligne des T : たちつてと, ta chi tsu te to, avec ち chi et つ tsu. Ces trois exceptions se retiennent comme des visages connus.',
   'Une ligne par jour, relue le lendemain : en deux semaines, les hiragana de base deviennent automatiques. Les katakana viendront pour les mots étrangers, les kanji ensuite, par familles.'],
  ['3. Premiers mots et présentation',
   'こんにちは bonjour, ありがとう merci, はい oui, いいえ non. わたしはバディスです, je suis Badis. フランスから来ました, je viens de France. アラビア語を勉強しています, j’étudie l’arabe.',
   'Piège : は se lit normalement ha, mais comme particule de thème, il se lit wa. こんにちは se prononce donc konnichiwa.'],
  ['4. Écrire pour retenir',
   'Chaque signe écrit à la main, dans le bon ordre de traits, vaut dix lectures passives. Recopie la ligne du jour trois fois, dis chaque son en écrivant, puis lis la ligne entière sans t’arrêter.',
   'Le japonais récompense la main autant que l’œil : c’est une écriture qui s’apprend par le geste, comme la calligraphie arabe.']],
 [['Hiragana','Syllabaire de base, mots japonais'],
  ['Katakana','Syllabaire des mots étrangers'],
  ['Kanji','Caractères d’origine chinoise, sens et sons'],
  ['Particule','Petit mot de grammaire : は, を, から']],
 ['Les cinq voyelles et deux lignes',['Ligne','Signes','Sons'],
  [['Voyelles','あ い う え お','a i u e o'],
   ['K','か き く け こ','ka ki ku ke ko'],
   ['S','さ し す せ そ','sa shi su se so'],
   ['T','た ち つ て と','ta chi tsu te to']]],
 ['hiragana','Tracé des hiragana : ordre des traits',['あ','い','う','え','お','か'],'Chaque signe se dessine trait par trait, dans l’ordre. Suis le geste du doigt, puis écris le signe à la main, trois fois, en disant son son. Pause possible.'],
 ['Décomposition de ありがとう (merci), signe par signe',['Signe','Son','À retenir'],
  [['あ','a','Voyelle de base'],
   ['り','ri','Ligne des R'],
   ['が','ga','か avec deux points = ga'],
   ['と','to','Ligne des T'],
   ['う','u','Voyelle finale longue']]],
 [['は','Ha, mais wa en particule','こんにちは = konnichiwa'],
  ['を','Wo, particule d’objet','アラビア語を勉強しています'],
  ['ー','Allongement en katakana','Voyelle tenue'],
  ['日','Kanji « jour, soleil »','Un des premiers kanji']],
 ['Écris et dis les cinq voyelles : あいうえお.','Écris la ligne des K : かきくけこ.','Lis la ligne des S en repérant し shi.','Dis こんにちは et ありがとう.','Présente-toi : わたしはバディスです.'],
 ['Confondre は lu wa comme particule','Oublier し shi, つ tsu, ち chi, les exceptions','Lire sans jamais écrire les signes','Vouloir les kanji avant les hiragana'],
 'Cinq voyelles, puis ligne par ligne. Écrire chaque signe à la main ancre la mémoire.',
 ['あいうえお : a i u e o','かきくけこ : ka ki ku ke ko','し shi, ち chi, つ tsu : exceptions','こんにちは, ありがとう','Une ligne par jour, écrite à la main']),

'Mandarin':C('Les quatre tons et les salutations',
 ['Dire les quatre tons sur la même syllabe','Saluer et te présenter avec les bons tons','Lire le pinyin sans le prononcer comme du français'],
 [['1. Le ton fait partie du mot',
   'Quatre tons : mā premier, haut et plat ; má deuxième, montant ; mǎ troisième, descendant-montant ; mà quatrième, descendant sec. Même syllabe, quatre mots : 妈 maman, 麻 chanvre, 马 cheval, 骂 gronder. Ignorer le ton, c’est changer de mot.',
   'Travaille les tons avec le geste de la main qui suit la courbe : plat, montant, creux, descendant. Le corps aide l’oreille, comme pour le tajwid.'],
  ['2. Salutations',
   '你好 nǐ hǎo, bonjour. 谢谢 xièxie, merci. 再见 zàijiàn, au revoir. Dis-les lentement, tons exagérés, puis normalement. Le pinyin n’est pas du français : x se prononce entre s et ch doux, q entre ts et tch.',
   'Chaque salutation apprise avec son ton juste dès le départ évite de devoir désapprendre plus tard.'],
  ['3. Après les mots : se présenter en phrases',
   '我叫巴迪斯 wǒ jiào Bādísī, je m’appelle Badis. 我来自法国 wǒ láizì Fǎguó, je viens de France. 我在学阿拉伯语 wǒ zài xué Ālābóyǔ, j’apprends l’arabe.',
   'Les caractères (hànzì) se décomposent en éléments, comme les racines arabes : des pièces de sens assemblées. On les apprend par familles, geste à l’appui.'],
  ['4. Le rythme des tons',
   'Cinq minutes de tons par jour valent mieux qu’une heure de vocabulaire mal prononcé. Écouter, répéter, geste à l’appui : ton juste d’abord, vitesse ensuite.',
   'Enregistre-toi sur mā má mǎ mà et compare à la courbe : plat, montant, creux, descendant. Ton oreille apprendra à s’entendre.']],
 [['Pinyin','Transcription en lettres latines, avec tons'],
  ['Shēngdiào','Ton, la mélodie du mot'],
  ['Hànzì','Caractères chinois'],
  ['Syllabe','Un son + un ton = un mot ou une pièce']],
 ['Les quatre tons sur ma',['Ton','Courbe','Caractère','Sens'],
  [['1er mā','Haut et plat','妈','Maman'],
   ['2e má','Montant','麻','Chanvre'],
   ['3e mǎ','Descendant-montant','马','Cheval'],
   ['4e mà','Descendant sec','骂','Gronder']]],
 ['tons','Les quatre courbes de ton',['mā plat','má montant','mǎ creux','mà descendant'],'Suis chaque courbe du doigt en disant la syllabe : la main dessine le ton, la voix le suit. C’est le croquis à recopier et à refaire chaque jour.'],
 ['Décomposition de 你好 (bonjour)',['Caractère','Pinyin','Sens'],
  [['你','nǐ','Tu, toi'],
   ['好','hǎo','Bien, bon'],
   ['你好','nǐ hǎo','Bonjour, littéralement « tu bien »']]],
 [['¯','1er ton, plat','mā'],
  ['ˊ','2e ton, montant','má'],
  ['ˇ','3e ton, creux','mǎ'],
  ['ˋ','4e ton, descendant','mà']],
 ['Dis mā, má, mǎ, mà avec le geste de la main.','Dis 你好 et 谢谢 lentement, tons exagérés.','Présente-toi : 我叫巴迪斯.','Enregistre-toi et compare les courbes.','Refais cinq minutes demain : les tons d’abord.'],
 ['Ignorer les tons comme un simple accent','Lire le pinyin comme du français','Apprendre des mots sans leur ton','Aller vite avant d’être juste'],
 'Ton juste d’abord, vitesse ensuite. Écouter et répéter, geste à l’appui.',
 ['mā má mǎ mà : 4 mots différents','你好, 谢谢, 再见','我叫巴迪斯, je m’appelle Badis','Geste de la main = courbe du ton','5 minutes de tons par jour']),

'Médecine':C('Le corps humain : les grands systèmes',
 ['Nommer les grands systèmes et leur fonction','Expliquer comment ils travaillent ensemble','Lire un cas d’enseignement sans en faire un avis médical'],
 [['1. Les niveaux d’organisation',
   'Le corps s’organise en niveaux : cellules, tissus, organes, systèmes. Une cellule est l’unité de vie ; un tissu regroupe des cellules semblables ; un organe assemble des tissus pour une fonction ; un système regroupe des organes qui coopèrent.',
   'Enseignement théorique, pas conseil médical personnalisé : ce cours explique comment le corps fonctionne en général. Toute question sur ta santé se pose à un médecin, avec ton dossier.'],
  ['2. Les grands systèmes',
   'Nerveux : commande et coordination. Cardiovasculaire : transport du sang. Respiratoire : échanges gazeux, oxygène et dioxyde de carbone. Digestif : carburant, découpage des aliments. Musculo-squelettique : structure et mouvement. Endocrinien : hormones, réglages lents. Immunitaire : défense. Urinaire : filtration et équilibre de l’eau. Reproducteur : transmission de la vie.',
   'Apprendre des listes sans les relier est le piège : chaque système se comprend par ce qu’il donne aux autres et ce qu’il en reçoit.'],
  ['3. Aucun système ne travaille seul',
   'Exemple : courir demande les muscles qui tirent, le cœur qui accélère, les poumons qui ventilent, le système nerveux qui coordonne, les hormones qui ajustent l’énergie. Comprendre un symptôme, c’est d’abord savoir quel système parle, et lesquels répondent.',
   'L’homéostasie est le maintien de l’équilibre interne : température, eau, sucre, acidité. Le corps corrige en permanence, sans que tu y penses. Quand la correction échoue, c’est là que la médecine commence.'],
  ['4. Lire un cas d’enseignement',
   'Cas d’école : un étudiant essoufflé après un effort inhabituel, pouls rapide, qui récupère en quelques minutes. Lecture par systèmes : muscles en demande, cœur et poumons en réponse, récupération normale. Le cas sert à raisonner, pas à diagnostiquer qui que ce soit.',
   'Méthode : quels systèmes sont en jeu ? Quelle demande, quelle réponse, quel équilibre retrouvé ? Trois questions, comme en nahw, mais pour le corps.']],
 [['Système','Ensemble d’organes pour une grande fonction'],
  ['Homéostasie','Équilibre interne maintenu en permanence'],
  ['Organe','Structure de tissus pour une fonction précise'],
  ['Cellule','Unité de base du vivant']],
 ['Les grands systèmes et leur fonction',['Système','Fonction','Organe repère'],
  [['Nerveux','Commander, coordonner','Cerveau, nerfs'],
   ['Cardiovasculaire','Transporter','Cœur, vaisseaux'],
   ['Respiratoire','Échanger les gaz','Poumons'],
   ['Digestif','Fournir le carburant','Estomac, intestins'],
   ['Musculo-squelettique','Soutenir, bouger','Os, muscles'],
   ['Endocrinien','Régler par hormones','Glandes'],
   ['Immunitaire','Défendre','Globules blancs'],
   ['Urinaire','Filtrer, équilibrer l’eau','Reins']]],
 ['corps','Silhouette : les systèmes en place',['Cerveau','Poumons','Cœur','Foie','Estomac','Reins','Muscles'],'Croquis annoté du corps : chaque repère est un organe, chaque organe appartient à un système. Recopie la silhouette et place les repères de mémoire.'],
 ['Décomposition d’un effort : courir',['Système','Demande','Réponse'],
  [['Muscles','Énergie, oxygène','Contraction répétée'],
   ['Cœur','Plus de débit','Pouls qui accélère'],
   ['Poumons','Plus d’échanges','Respiration plus ample'],
   ['Nerveux','Coordination','Équilibre, rythme'],
   ['Hormones','Réglage','Énergie libérée']]],
 [['♥','Cœur','Pompe du système cardiovasculaire'],
  ['O₂','Oxygène','Livré par le sang aux cellules'],
  ['CO₂','Dioxyde de carbone','Évacué par les poumons'],
  ['≈ 37 °C','Température interne','Homéostasie en action']],
 ['Prends ta prise de masse comme cas d’enseignement.','Digestif : il apporte l’énergie des repas et du shake.','Muscles : ils stockent les protéines en fibres.','Hormones et sommeil : ils régulent la construction.','Conclusion en une phrase : tout se tient, aucun système seul.'],
 ['Apprendre des listes sans relier les systèmes','Confondre enseignement et avis médical personnel','Diagnostiquer à partir d’un cas d’école','Oublier l’homéostasie, l’équilibre qui explique tout'],
 'Neuf systèmes, une machine coordonnée. Chaque cours suivant zoome sur un système, puis revient à l’ensemble.',
 ['Cellules → tissus → organes → systèmes','9 grands systèmes, fonctions reliées','Homéostasie = équilibre maintenu','Cas d’école : demande, réponse, équilibre','Enseignement ≠ avis médical']),

'Anatomie':C('Squelette et muscles : la structure',
 ['Décrire le rôle des os, articulations, tendons, ligaments','Expliquer pourquoi les muscles travaillent en paires','Relier la structure à ton entraînement sans matériel'],
 [['1. Le squelette, charpente et leviers',
   'Le squelette adulte compte environ 206 os. Il protège (crâne pour le cerveau, cage thoracique pour le cœur et les poumons), il soutient, et il sert de leviers aux muscles : un os long, une articulation pivot, un muscle qui tire, et le mouvement naît.',
   'Les articulations relient les os : charnière au coude et au genou, qui plie dans un sens ; rotule à l’épaule et à la hanche, qui tourne dans tous les sens, mais plus fragile.'],
  ['2. Tendons et ligaments, ne pas confondre',
   'Le tendon relie le muscle à l’os : c’est le câble qui transmet la traction. Le ligament relie un os à un autre os : c’est la sangle qui stabilise l’articulation. Muscle-tendon-os pour bouger, os-ligament-os pour tenir.',
   'Cartilage : coussin lisse aux extrémités des os, il permet le glissement sans frottement. Le protéger, c’est garder des amplitudes sans douleur et une technique propre.'],
  ['3. Les muscles tirent, ils ne poussent pas',
   'Un mouvement = un muscle qui se contracte, un antagoniste qui relâche. Plier le coude : le biceps tire, le triceps relâche. Déplier : l’inverse. Pompes : pectoraux et triceps poussent le corps, le dos stabilise. Squat : quadriceps et fessiers, genou dans l’axe des pieds.',
   'Touche ton biceps en pliant le coude : il se contracte et durcit. Déplie lentement : le triceps prend le relais. Deux muscles, un mouvement, toujours en paire.'],
  ['4. Structure et entraînement',
   'Connaître la structure protège l’entraînement : amplitude sans douleur, genou droit et épaule droite surveillés, sciatique et hanche respectées. Douleur articulaire : on adapte ou on arrête l’exercice, on ne force jamais une articulation.',
   'Chaque exercice de ton programme se lit en anatomie : quels os en leviers, quels muscles en moteurs, quelle articulation en pivot. C’est le lien entre ce cours et tes séances.']],
 [['Articulation','Jonction entre deux os, pivot du mouvement'],
  ['Tendon','Muscle vers os : transmet la traction'],
  ['Ligament','Os vers os : stabilise l’articulation'],
  ['Antagoniste','Muscle opposé, qui relâche pendant que l’autre tire']],
 ['Les pièces de la structure',['Pièce','Relie','Rôle'],
  [['Os','—','Levier, protection, soutien'],
   ['Articulation','Os à os','Pivot du mouvement'],
   ['Tendon','Muscle à os','Transmet la traction'],
   ['Ligament','Os à os','Stabilise'],
   ['Cartilage','Extrémités des os','Glissement sans frottement']]],
 ['corps','Silhouette musculaire annotée',['Épaules','Pectoraux','Biceps','Abdominaux','Quadriceps','Fessiers','Mollets'],'Croquis de face : les grands groupes que ton entraînement sans matériel sollicite. Recopie et nomme chaque groupe en le touchant sur toi.'],
 ['Décomposition d’une pompe',['Élément','Rôle','Vigilance'],
  [['Pectoraux','Moteur principal','Amplitude sans douleur'],
   ['Triceps','Déplient le coude','Coudes près du corps'],
   ['Épaules','Stabilisent','Épaule droite surveillée'],
   ['Gainage','Corps droit','Pas de dos creusé']]],
 [['≈ 206','Nombre d’os adulte','Charpente complète'],
  ['↔','Paire antagoniste','Biceps contre triceps'],
  ['90°','Angle du coude','Repère des dips et pompes']],
 ['Plie le coude en touchant ton biceps : il se contracte.','Déplie lentement : le triceps prend le relais.','Fais un squat lent : quadriceps et fessiers travaillent.','Nomme l’articulation pivot de chaque mouvement.','Vérifie : amplitude sans douleur partout ?'],
 ['Forcer une articulation douloureuse','Confondre tendon et ligament','Croire qu’un muscle pousse','Négliger la technique pour le nombre de répétitions'],
 'Os leviers, muscles moteurs, articulations pivots. Connaître la structure protège l’entraînement.',
 ['≈ 206 os, leviers et protection','Tendon muscle-os, ligament os-os','Muscles en paires antagonistes','Amplitude sans douleur','Anatomie = carte de tes séances']),

'Physiologie':C('Le cœur et la circulation',
 ['Décrire les quatre cavités et les deux circuits','Expliquer pourquoi le pouls s’accélère à l’effort','Mesurer ton pouls au repos et après effort'],
 [['1. Une pompe à quatre cavités',
   'Deux oreillettes reçoivent le sang, deux ventricules l’envoient. Côté droit : sang pauvre en oxygène vers les poumons. Côté gauche : sang riche en oxygène vers tout le corps. Le côté gauche est le plus musclé : il pousse loin.',
   'Les valves sont des portes à sens unique : le sang avance, il ne revient pas en arrière. Chaque battement est une séquence ordonnée : remplissage, puis éjection.'],
  ['2. Les deux circuits',
   'Petite circulation : cœur → poumons → cœur, pour charger l’oxygène et décharger le dioxyde de carbone. Grande circulation : cœur → corps entier → cœur, pour livrer oxygène et nutriments et ramener les déchets.',
   'Artère : un vaisseau qui part du cœur. Veine : un vaisseau qui revient au cœur. L’artère pulmonaire fait exception au contenu : elle part du cœur avec du sang pauvre en oxygène. C’est le piège classique des examens.'],
  ['3. L’adaptation à l’effort',
   'Au repos, le cœur bat environ 60 à 80 fois par minute chez l’adulte. À l’effort, les muscles demandent plus d’oxygène : fréquence et débit augmentent, la respiration suit. C’est l’adaptation normale, qui s’entraîne et s’améliore avec la condition physique.',
   'Le débit cardiaque est le volume envoyé par minute : fréquence × volume par battement. Un cœur entraîné envoie plus par battement, donc bat moins vite au repos.'],
  ['4. Mesurer pour comprendre',
   'Prends ton pouls au repos, au poignet ou au cou, compte 30 secondes et double. Fais 30 squats, reprends-le immédiatement. L’écart que tu mesures, c’est ton système cardiovasculaire qui répond à la demande.',
   'Note les deux chiffres et le temps de retour au calme. Répété chaque mois, ce petit test montre ta condition réelle, sans statistique inventée.']],
 [['Oreillette','Cavité qui reçoit le sang'],
  ['Ventricule','Cavité qui envoie le sang'],
  ['Artère','Vaisseau qui part du cœur'],
  ['Veine','Vaisseau qui revient au cœur'],
  ['Débit cardiaque','Volume de sang envoyé par minute']],
 ['Les deux circuits',['Circuit','Trajet','Rôle'],
  [['Petite circulation','Cœur → poumons → cœur','Charger l’oxygène'],
   ['Grande circulation','Cœur → corps → cœur','Livrer et ramener'],
   ['Repos','60 à 80 battements/min','Demande de base'],
   ['Effort','Fréquence et débit montent','Réponse à la demande']]],
 ['coeur','Le cœur, les deux circuits, le flux animé',['Poumons','Oreillette droite','Ventricule droit','Oreillette gauche','Ventricule gauche','Corps entier'],'Le flux animé suit le sang : poumons, côté droit, poumons, côté gauche, corps. Recopie le schéma avec des flèches dans le sens du flux.'],
 ['Décomposition d’un battement',['Temps','Ce qui se passe','Signe'],
  [['Remplissage','Oreillettes puis ventricules se remplissent','Silence relatif'],
   ['Éjection','Ventricules envoient le sang','Le pouls que tu sens'],
   ['Repos','Le cœur se recharge','Entre deux battements']]],
 [['♥','Cœur','Pompe à quatre cavités'],
  ['bpm','Battements par minute','60-80 au repos, adulte'],
  ['O₂ / CO₂','Oxygène / dioxyde de carbone','Chargé aux poumons, livré au corps']],
 ['Prends ton pouls au repos : compte 30 secondes, double.','Fais 30 squats à rythme régulier.','Reprends ton pouls immédiatement.','Note l’écart et le temps de retour au calme.','Explique en une phrase : demande des muscles, réponse du cœur.'],
 ['Confondre artère et sang oxygéné','Croire que le pouls rapide à l’effort est anormal en soi','Mesurer sans noter, donc sans pouvoir comparer'],
 'Pompe, deux circuits, adaptation à l’effort. Demande, réponse, équilibre : la logique de toute la physiologie.',
 ['4 cavités : 2 oreillettes, 2 ventricules','Petite circulation poumons, grande corps','Artère part, veine revient','Repos 60-80 bpm','Pouls mesuré avant/après effort']),

'Nutrition et performance':C('Énergie et protéines : les bases',
 ['Lire tes chiffres : 2 800-3 100 kcal, 120-140 g de protéines','Composer une journée qui atteint l’objectif','Ajuster avec la balance sur deux semaines'],
 [['1. L’énergie se compte en calories',
   'Les calories mesurent l’énergie des aliments. Pour prendre du poids, il faut manger plus que ce que tu dépenses, régulièrement : c’est le surplus calorique. Ton objectif : 2 800 à 3 100 kcal par jour, estimations étiquetées estimations.',
   'Protéines et glucides : environ 4 kcal par gramme. Lipides : environ 9 kcal par gramme. C’est pour ça que l’huile d’olive et la crème de cacahuète concentrent autant d’énergie en petit volume.'],
  ['2. Les protéines, matériau des muscles',
   'Objectif : 120 à 140 g par jour, répartis sur les repas. Le muscle se construit avec des protéines, un entraînement qui demande, et un sommeil qui permet la réparation. Sans l’un des trois, la construction ralentit.',
   'Sources simples : œufs, poulet, viande, lait, yaourt, thon. Le shake complète quand un repas solide ne passe pas : lait, dattes, banane, crème de cacahuète, huile d’olive, miel, œufs, environ 1 000 kcal en estimation.'],
  ['3. Composer la journée',
   'Exemple de journée à environ 2 950 kcal et 130 g de protéines : shake environ 1 000 kcal, repas du midi 900, repas du soir 900, collation 150. On ajuste avec la balance sur deux semaines, pas au jour le jour : le poids bouge avec l’eau, la digestion, l’heure de pesée.',
   'Viser parfait un jour puis rien le lendemain ne construit rien. Régulier et suffisant bat parfait et rare, ici comme en muraja‘a.'],
  ['4. Lire les étiquettes et estimer honnêtement',
   'Une estimation reste une estimation : on l’étiquette comme telle, on ne la présente pas comme une mesure exacte. Les étiquettes donnent les valeurs pour 100 g : multiplie par ce que tu manges réellement.',
   'Ton journal nutritionnel note les repas réels : ce sont ces chiffres-là, et la balance, qui décident des ajustements. Rien d’inventé.']],
 [['Kcal','Kilocalorie, unité d’énergie des aliments'],
  ['Macronutriments','Protéines, glucides, lipides'],
  ['Surplus calorique','Manger plus que la dépense, pour prendre du poids'],
  ['Estimation','Chiffre approché, étiqueté comme tel']],
 ['Les macronutriments en chiffres',['Nutriment','Énergie','Ton objectif'],
  [['Protéines','≈ 4 kcal/g','120-140 g/jour'],
   ['Glucides','≈ 4 kcal/g','Le carburant principal'],
   ['Lipides','≈ 9 kcal/g','Énergie concentrée'],
   ['Total journée','2 800-3 100 kcal','Surplus régulier']]],
 ['assiette','L’assiette de prise de masse',['Protéines','Glucides','Légumes','Bonnes graisses'],'Croquis d’assiette annotée : protéines pour construire, glucides pour l’énergie, légumes pour les fibres et vitamines, graisses pour concentrer les calories. Recopie et compose ton prochain repas dessus.'],
 ['Décomposition d’une journée à ≈ 2 950 kcal',['Moment','Contenu','Estimation'],
  [['Shake','Lait, dattes, banane, cacahuète, miel, œufs','≈ 1 000 kcal'],
   ['Midi','Repas complet protéiné','≈ 900 kcal'],
   ['Soir','Repas complet protéiné','≈ 900 kcal'],
   ['Collation','Fruit, lait ou poignée de dattes','≈ 150 kcal']]],
 [['kcal','Énergie','2 800-3 100 par jour'],
  ['g','Grammes de protéines','120-140 par jour'],
  ['≈','Estimation','Jamais présentée comme exacte']],
 ['Écris ta journée d’hier, repas par repas.','Estime kcal et protéines de chaque repas.','Compare au total visé : où manque-t-il de l’énergie ?','Ajoute ou renforce le shake si l’appétit bloque.','Pèse-toi dans les mêmes conditions, compare sur deux semaines.'],
 ['Viser parfait au lieu de régulier','Se forcer un jour puis rien le lendemain','Confondre estimation et mesure exacte','Ajuster chaque jour au lieu de deux semaines'],
 'Surplus régulier, protéines suffisantes, shake quand l’appétit bloque, ajustement à la balance. Simple, tenu, efficace.',
 ['2 800-3 100 kcal, 120-140 g protéines','Protéines/glucides 4 kcal/g, lipides 9','Shake ≈ 1 000 kcal en estimation','Régulier bat parfait','Balance : comparer sur 2 semaines']),

'Renforcement physique':C('Progresser sans se blesser',
 ['Appliquer la surcharge progressive, un levier à la fois','Garder une technique propre, amplitude sans douleur','Respecter repos, sommeil et protéines'],
 [['1. La surcharge progressive',
   'Le muscle progresse quand on lui demande un peu plus que d’habitude, puis qu’on le laisse récupérer. Plus peut vouloir dire : une répétition de plus, une série de plus, un mouvement plus lent, une variante plus dure, un repos plus court.',
   'Un seul levier à la fois, mesurable : pompes 4 séries de 12 cette semaine, viser 13 sur la première série la semaine prochaine. Progression petite, notée, durable.'],
  ['2. La technique protège',
   'Amplitude sans douleur, contrôle de la descente, respiration régulière, corps gainé. Tes points de vigilance : genou droit, hanche, sciatique gauche, épaule droite. Douleur articulaire : on adapte ou on arrête l’exercice. Douleur musculaire d’effort : normale, elle passe.',
   'Copier un programme avec matériel quand on s’entraîne sans matériel est une erreur de lecture : les variantes au poids du corps sont ton matériel, et elles suffisent longtemps.'],
  ['3. La récupération construit',
   'Le muscle se construit au repos, pas pendant la série : sommeil, protéines, jours de repos entre séances du même groupe. Négliger le sommeil et les protéines, c’est demander sans donner les matériaux.',
   'Séances A, B, C en rotation, five le dimanche, repos entre : ton programme tient si la récupération suit. Sans culpabiliser ni rattrapage double quand un jour saute.'],
  ['4. Noter pour progresser',
   'Séries, répétitions, variante, ressenti : notés à chaque séance. Sans notes, la progression est une impression ; avec notes, c’est une courbe que tu peux lire et ajuster.',
   'Objectif : passer de 62-63 kg vers 72-73 kg en muscle, pas en blessures. La patience chiffrée est la méthode.']],
 [['Surcharge progressive','Demander un peu plus, puis récupérer'],
  ['Amplitude','Étendue du mouvement, sans douleur'],
  ['Variante','Version plus facile ou plus dure d’un exercice'],
  ['Récupération','Repos, sommeil, protéines : là où le muscle se construit']],
 ['Les leviers de progression',['Levier','Exemple','Quand l’utiliser'],
  [['Répétitions','12 → 13 sur la 1re série','Le plus simple, d’abord'],
   ['Séries','3 → 4 séries','Quand les répétitions plafonnent'],
   ['Lenteur','Descente en 3 secondes','Pour durcir sans charge'],
   ['Variante','Pompes inclinées → classiques','Quand c’est devenu facile'],
   ['Repos','90 s → 75 s','En dernier levier']]],
 ['mouvement','La pompe en trois phases',['Phase 1 départ','Phase 2 descente','Phase 3 poussée'],'Croquis du mouvement annoté : départ gainé, descente contrôlée, poussée complète. Recopie les trois phases et vérifie ta technique dessus, lentement.'],
 ['Décomposition d’une séance A',['Exercice','Séries × répétitions','Repos'],
  [['Pompes classiques','4 × 8-15','90 s'],
   ['Dips entre chaises stables','3 × 6-12','90 s'],
   ['Gainage','3 × 30-60 s','60 s']]],
 [['×','Séries × répétitions','4 × 12 = 4 séries de 12'],
  ['s','Secondes de repos','90 s entre séries'],
  ['+1','Une répétition de plus','Le levier de base']],
 ['Note ta dernière séance : exercices, séries, répétitions.','Choisis un seul levier pour la prochaine.','Vérifie la technique lentement sur la première série.','Respecte les repos au minuteur.','Note le résultat : progression prouvée ou à ajuster.'],
 ['Tout augmenter d’un coup','Copier un programme avec matériel','Négliger sommeil et protéines','Forcer malgré une douleur articulaire'],
 'Un levier à la fois, technique propre, repos respecté. C’est comme ça qu’on prend du muscle durablement.',
 ['Surcharge progressive, 1 levier','Technique propre, sans douleur','Repos + sommeil + protéines','Tout noter, chaque séance','62-63 kg → 72-73 kg, patience chiffrée']),

'Architecture':C('Lire un plan, penser un espace',
 ['Lire un plan : échelle, murs, ouvertures','Suivre la circulation et la lumière','Dessiner ton studio à l’échelle'],
 [['1. Le plan, vue de dessus à échelle réduite',
   'Un plan est une vue de dessus, comme si le toit était enlevé. Échelle 1/50 : 1 cm sur le papier = 50 cm réels. Murs en traits épais, portes en arcs qui montrent le sens d’ouverture, fenêtres en doubles traits dans l’épaisseur du mur.',
   'On lit dans l’ordre : d’abord les murs, qui dessinent les pièces ; puis les ouvertures, portes et fenêtres ; puis les meubles et les usages. Dessiner sans échelle est l’erreur de base : sans échelle, rien n’est mesurable.'],
  ['2. Plan, coupe, façade, perspective',
   'Le plan dit où sont les pièces. La coupe tranche le bâtiment verticalement et montre les hauteurs. La façade montre l’extérieur, de face. La perspective montre ce que l’œil verra, en trois dimensions. Quatre dessins, quatre questions différentes.',
   'Les proportions relient tout : hauteur sous plafond, largeur des passages, taille des fenêtres par rapport au mur. Un espace se juge à ses proportions avant ses matériaux.'],
  ['3. Circulation et lumière',
   'Penser un espace : circulation, comment on traverse sans se cogner ; lumière, où sont les fenêtres et quelle orientation ; usages, dormir, cuisiner, travailler, recevoir. Un bon plan se comprend en suivant le trajet d’une journée.',
   'Le croquis animé ci-dessous construit un plan trait par trait : murs extérieurs, cloisons, porte, fenêtre, meubles. Regarde l’ordre de construction, puis refais-le à la main.'],
  ['4. Ton premier relevé',
   'Prends le studio où tu vis. Mesure les murs au pas ou au mètre, dessine le rectangle à l’échelle 1/50, place porte et fenêtre, puis les meubles. Où passe-t-on ? Où est la lumière le matin ? Le dessin révèle ce que l’œil ne voit plus.',
   'Oublier l’épaisseur des murs fausse tout : un mur extérieur fait environ 20 à 30 cm, une cloison 7 à 10 cm. Dessine-les en double trait, comme les professionnels.']],
 [['Plan','Vue de dessus à échelle réduite'],
  ['Coupe','Tranche verticale : les hauteurs'],
  ['Façade','Vue extérieure de face'],
  ['Échelle','Rapport dessin/réel : 1/50, 1/100'],
  ['Circulation','Trajets dans l’espace']],
 ['Les quatre dessins de l’architecte',['Dessin','Question','Ce qu’on y lit'],
  [['Plan','Où sont les pièces ?','Murs, portes, fenêtres, meubles'],
   ['Coupe','Quelles hauteurs ?','Plafond, escalier, niveaux'],
   ['Façade','Quel visage dehors ?','Ouvertures, proportions'],
   ['Perspective','Que verra l’œil ?','Volume, lumière, ambiance']]],
 ['plan','Construction d’un plan, trait par trait',['Murs extérieurs','Cloison','Porte','Fenêtre','Meubles'],'Le plan se construit sous tes yeux : murs, cloison, ouverture, lumière, usages. Recopie-le à la main dans le même ordre, à l’échelle, avec les épaisseurs de murs.'],
 ['Décomposition d’un studio en zones',['Zone','Usage','Besoin'],
  [['Entrée','Arriver, ranger','Passage libre'],
   ['Séjour / sommeil','Vivre, dormir','Lumière du matin'],
   ['Cuisine','Cuisiner, manger','Eau, évacuation, aération'],
   ['Salle d’eau','Se laver','Ventilation, intimité']]],
 [['1/50','Échelle','1 cm papier = 50 cm réels'],
  ['⌒','Arc de porte','Sens d’ouverture'],
  ['═','Fenêtre','Double trait dans le mur'],
  ['N ↑','Nord','Orientation de la lumière']],
 ['Mesure ton studio : longueur, largeur, hauteur.','Dessine le rectangle à l’échelle 1/50.','Place porte en arc et fenêtre en double trait.','Dessine les meubles à l’échelle.','Suis ton trajet d’une journée sur le plan : où ça bloque ?'],
 ['Dessiner sans échelle','Oublier l’épaisseur des murs','Placer les meubles avant les ouvertures','Confondre plan et perspective'],
 'Échelle, murs, ouvertures, circulation, lumière. Lire un plan, c’est déjà penser en architecte.',
 ['Plan = vue de dessus, 1/50','Murs épais, porte en arc, fenêtre double trait','Coupe hauteurs, façade visage, perspective œil','Circulation + lumière + usages','Premier relevé : ton studio']),

'Jeu d’acteur':C('Diction et présence : premiers exercices',
 ['Articuler sans crier, respiration basse','Jouer une intention, pas un résultat','Improviser une minute sans t’arrêter'],
 [['1. La diction et la respiration',
   'Articuler chaque syllabe sans crier : lis une phrase lentement en exagérant la bouche, puis normalement. La respiration basse, ventre qui se gonfle, porte la voix sans forcer la gorge. Fatigue vocale : échauffer, hydrater, ne pas forcer.',
   'Les consonnes portent la clarté, les voyelles portent le son. Un texte murmuré mais articulé s’entend mieux qu’un texte crié et flou.'],
  ['2. L’intention avant l’émotion',
   'Phrase : « Je ne suis pas venu pour reculer », dite trois fois : neutre, en colère contenue, en joie. Même texte, trois intentions. C’est le début de l’interprétation : on ne joue pas « être en colère », on joue vouloir convaincre, menacer, rassurer.',
   'Jouer le résultat au lieu de l’action est le piège : l’émotion vient de ce que le personnage cherche, pas d’une grimace décidée à l’avance.'],
  ['3. La présence et l’écoute',
   'Être là, regarder, écouter avant de répondre. Exercice d’improvisation simple : décris un objet imaginaire pendant une minute sans t’arrêter, en le regardant vraiment. Le corps raconte avant les mots : posture, regard, silence.',
   'Le silence joué vaut une réplique : il laisse l’autre exister et le public respirer. La présence, c’est d’abord ne pas fuir l’instant.'],
  ['4. Se filmer pour se corriger',
   'Filme-toi, regarde sans le son puis écoute sans l’image : corps et voix se corrigent séparément. Note une chose à améliorer par prise, pas dix.',
   'Interprétation, émotionnel, corporel, diction, improvisation, analyse de scènes, personnages : les couches viendront une par une, sur cette base respiration-intention-présence.']],
 [['Diction','Articulation claire des syllabes'],
  ['Intention','Ce que le personnage cherche à obtenir'],
  ['Improvisation','Jouer sans texte écrit, dans l’instant'],
  ['Présence','Être là, écouter, regarder vraiment']],
 ['Les trois intentions sur une phrase',['Intention','Voix','Corps'],
  [['Neutre, informer','Posée, régulière','Stable, regard direct'],
   ['Colère contenue','Basse, tendue, lente','Immobile, mâchoire serrée'],
   ['Joie, rassurer','Claire, montante','Ouvert, sourire, gestes']]],
 ['scene','La scène : posture, voix, regard',['Posture ancrée','Respiration basse','Regard vers le partenaire','Voix portée'],'Croquis de scène annoté : pieds ancrés, souffle bas, regard vivant. Recopie la posture devant un miroir, puis dis la phrase dans les trois intentions.'],
 ['Décomposition d’une réplique',['Élément','Question','Travail'],
  [['Texte','Quels mots exacts ?','Diction syllabe par syllabe'],
   ['Intention','Que veut le personnage ?','Convaincre, menacer, rassurer'],
   ['Corps','Que raconte la posture ?','Ancrage, regard, silence'],
   ['Voix','Comment ça sonne ?','Respiration basse, pas de cri']]],
 [['🎭','Masque de théâtre','Jouer un personnage'],
  ['…','Silence joué','Il vaut une réplique'],
  ['↗','Voix montante','Question, joie, appel']],
 ['Échauffe la voix : respiration basse, syllabes exagérées.','Dis la phrase neutre, articulée.','Redis-la en colère contenue, puis en joie.','Improvisation : un objet imaginaire, une minute.','Filme, regarde sans son, écoute sans image, note une correction.'],
 ['Crier pour émouvoir','Jouer le résultat au lieu de l’action','Fuir le silence et le regard','Forcer une voix fatiguée'],
 'Respiration, articulation, intention. Le texte ne change pas, toi si.',
 ['Respiration basse, diction claire','Intention avant émotion','Présence : écouter, regarder','Improviser 1 minute','Se filmer, corriger 1 chose']),

'Sciences nucléaires':C('L’atome et la radioactivité',
 ['Décrire un atome : noyau, protons, neutrons, électrons','Distinguer fission, fusion, radioactivité','Lire les symboles : élément, isotope, demi-vie'],
 [['1. L’atome, brique de la matière',
   'Un atome : un noyau de protons et de neutrons, des électrons autour. Le nombre de protons définit l’élément : 1 hydrogène, 6 carbone, 8 oxygène, 92 uranium. Change le nombre de protons, tu changes d’élément.',
   'Les isotopes ont le même nombre de protons mais un nombre de neutrons différent : carbone 12 et carbone 14 sont tous deux du carbone, l’un stable, l’autre radioactif.'],
  ['2. La radioactivité',
   'Certains noyaux instables se transforment en émettant des rayonnements : alpha, peu pénétrant, arrêté par une feuille ; bêta, arrêté par quelques millimètres de métal ; gamma, très pénétrant, atténué par le plomb et le béton.',
   'La demi-vie est le temps pour que la moitié des noyaux se soit transformée : quelques secondes pour certains, des milliards d’années pour d’autres. Irradiation et contamination ne sont pas la même chose : être exposé à un rayonnement, ou porter la matière radioactive sur soi.'],
  ['3. Fission et fusion',
   'La fission casse un gros noyau, comme l’uranium 235, en deux noyaux plus légers et libère de l’énergie : c’est le principe des centrales nucléaires, où la réaction en chaîne est contrôlée.',
   'La fusion assemble des noyaux légers, comme l’hydrogène, en un noyau plus lourd : c’est ce qui se passe dans le Soleil. Deux directions opposées, même source : l’énergie de liaison du noyau.'],
  ['4. Lire les symboles',
   'Un élément s’écrit par son symbole : H hydrogène, C carbone, O oxygène, U uranium. L’isotope ajoute le nombre de masse en haut à gauche : ²³⁵U, uranium 235. Le nombre en bas à gauche est le nombre de protons.',
   'Des faits, des ordres de grandeur, pas de peur ni de fascination aveugle : c’est la règle de cette matière.']],
 [['Noyau','Protons et neutrons, centre de l’atome'],
  ['Isotope','Même élément, nombre de neutrons différent'],
  ['Fission','Casser un gros noyau, libérer de l’énergie'],
  ['Fusion','Assembler des noyaux légers, comme dans le Soleil'],
  ['Demi-vie','Temps pour que la moitié des noyaux se transforme']],
 ['Éléments repères',['Symbole','Élément','Protons','Repère'],
  [['H','Hydrogène','1','Le plus léger, fusion du Soleil'],
   ['C','Carbone','6','Base du vivant, carbone 14 datation'],
   ['O','Oxygène','8','Respiration, eau'],
   ['Fe','Fer','26','Sang, acier'],
   ['U','Uranium','92','Fission, centrales']]],
 ['atome','L’atome : noyau et électrons en orbite',['Noyau','Protons','Neutrons','Électrons'],'Le croquis animé fait tourner les électrons autour du noyau : l’atome est presque entièrement vide. Recopie-le en nommant chaque pièce et le nombre de protons.'],
 ['Décomposition du symbole ²³⁵U',['Partie','Lecture','Sens'],
  [['U','Uranium','L’élément'],
   ['235','Nombre de masse','Protons + neutrons'],
   ['92','Nombre de protons','Définit l’élément uranium'],
   ['143','Neutrons','235 − 92']]],
 [['α','Alpha','Rayonnement peu pénétrant'],
  ['β','Bêta','Rayonnement moyen'],
  ['γ','Gamma','Rayonnement très pénétrant'],
  ['²³⁵U','Uranium 235','Isotope fissile des centrales']],
 ['Dessine un atome de carbone : 6 protons, 6 neutrons, 6 électrons.','Écris son symbole et celui du carbone 14.','Explique la différence entre les deux isotopes.','Raconte fission et fusion en une phrase chacune.','Classe alpha, bêta, gamma du moins au plus pénétrant.'],
 ['Confondre irradiation et contamination','Croire que « radioactif » veut dire la même chose partout','Confondre fission et fusion','Lire ²³⁵U sans décomposer le symbole'],
 'Atome, noyau, stabilité, énergie. Des faits et des ordres de grandeur, sans sensationnel.',
 ['Protons = élément, neutrons = isotope','Alpha, bêta, gamma : pénétration croissante','Fission casse, fusion assemble','²³⁵U : masse 235, protons 92','Demi-vie : moitié transformée']),

'Intelligence artificielle':C('Ce qu’est un modèle d’IA, en mots simples',
 ['Expliquer un modèle avec la métaphore du magasin','Distinguer entraînement, inférence, contexte','Écrire une demande précise et vérifier la réponse'],
 [['1. La métaphore du magasin',
   'La plateforme est le magasin, le modèle est le moteur. Un modèle de langage a lu énormément de texte et prédit la suite la plus probable, mot après mot. Il ne « sait » pas comme un humain : il calcule des probabilités de mots, très bien, très vite.',
   'C’est pour ça qu’une réponse bien écrite peut être fausse : la fluidité n’est pas une preuve. Vérification toujours, surtout pour la religion, la santé et les chiffres.'],
  ['2. Entraînement, inférence, contexte',
   'Entraînement : apprendre sur des données, une fois, par les créateurs du modèle. Inférence : répondre à ta demande, à chaque fois que tu écris. Contexte : ce que tu lui donnes dans la conversation, et qui change la qualité de la réponse.',
   'La qualité de ta demande change la qualité de la réponse : précise, avec le niveau, le format et l’objectif, elle produit un cours ; vague, elle produit du remplissage.'],
  ['3. Le schéma de flux d’une réponse',
   'Ta demande entre, le modèle lit le contexte, prédit mot après mot, la réponse sort. Le schéma animé ci-dessous suit ce flux : demande, contexte, modèle, réponse, vérification par toi. La dernière case est la plus importante, et c’est toi.',
   'Hallucination : quand le modèle invente avec assurance, une référence, un chiffre, un hadith. D’où la règle : aucune référence religieuse ou médicale acceptée sans source vérifiée par ailleurs.'],
  ['4. Travaux pratiques sans code',
   'Demande vague : « parle-moi de l’arabe ». Demande précise : « explique le duo au présent, trois exemples, sans voyelles obligatoires, puis interroge-moi ». La deuxième produit un cours, la première produit du vague.',
   'Ne donne jamais de données sensibles à un modèle. L’IA amplifie celui qui sait demander et contrôler : c’est exactement ton entraînement ici.']],
 [['Modèle','Le moteur qui prédit la suite des mots'],
  ['Prompt','Ta demande, formulée précisément'],
  ['Contexte','Ce que tu donnes dans la conversation'],
  ['Hallucination','Invention assurée du modèle, à vérifier']],
 ['Demande vague contre demande précise',['Type','Exemple','Résultat'],
  [['Vague','Parle-moi de l’arabe','Remplissage général'],
   ['Précise','Explique le duo, 3 exemples, sans voyelles','Un vrai cours'],
   ['Précise + test','Puis interroge-moi, corrige-moi','Un entraînement']]],
 ['flux','Flux d’une réponse d’IA',['Ta demande','Contexte','Modèle','Réponse','Ta vérification'],'Le signal animé suit le flux de gauche à droite. La dernière case, ta vérification, ne se délègue jamais. Recopie le schéma.'],
 ['Décomposition d’une bonne demande',['Partie','Exemple','Rôle'],
  [['Sujet','Le duo au présent','Quoi apprendre'],
   ['Niveau','Débutant, fragile sur le duo','Pour qui'],
   ['Format','3 exemples, tableau','Comment présenter'],
   ['Test','Interroge-moi ensuite','Prouver la compréhension']]],
 [['→','Flux','Demande → modèle → réponse'],
  ['⚠','Hallucination possible','Vérifier références et chiffres'],
  ['✓','Vérifié par toi','La dernière case du schéma']],
 ['Écris une demande vague sur un sujet que tu connais.','Réécris-la précise : sujet, niveau, format, test.','Compare les deux réponses obtenues.','Vérifie un fait de la réponse par une autre source.','Note ce que la précision a changé.'],
 ['Croire une réponse parce qu’elle est bien écrite','Donner des données sensibles à un modèle','Attendre de l’IA ce qu’elle ne peut pas vérifier','Accepter une référence sans source'],
 'Moteur probabiliste, contexte décisif, vérification toujours. L’IA amplifie celui qui sait demander et contrôler.',
 ['Plateforme magasin, modèle moteur','Entraînement, inférence, contexte','Demande précise = vrai cours','Hallucination : vérifier toujours','Aucune donnée sensible']),

'No-Code':C('Premier projet no-code : une page utile',
 ['Choisir un problème, une page, une action','Assembler des blocs visuels sans code','Tester par un vrai utilisateur avant de payer quoi que ce soit'],
 [['1. Assembler au lieu de coder',
   'Le no-code assemble des blocs visuels : pages, formulaires, bases de données, automatisations. On choisit l’outil selon le projet : site vitrine, boutique, application simple. Gratuit d’abord, payant seulement si un vrai usage le justifie.',
   'Ta PWA d’université est l’inverse du no-code : du code sur mesure. Un projet no-code parallèle peut être une page simple pour présenter un service, en une soirée, sans toucher au code.'],
  ['2. La méthode : un problème, une page, une action',
   'Exemple : page de présentation d’un service avec formulaire de contact. Le visiteur comprend en cinq secondes, clique une fois, laisse son message. Toute page qui demande deux actions n’en obtient aucune.',
   'L’écran ci-dessous montre la structure : titre clair, bénéfice, bouton d’action, formulaire court. C’est le squelette de presque toutes les pages utiles.'],
  ['3. Publier et tester pour de vrai',
   'On publie, on montre à trois personnes, on corrige ce qu’elles ne comprennent pas. Pas ce qu’elles disent aimer : ce qu’elles font. Ont-elles cliqué ? Laissé un message ? Compris l’offre en cinq secondes ?',
   'Payer un abonnement avant d’avoir un utilisateur est le piège principal. Construire dix pages avant de tester la première est le deuxième.'],
  ['4. Grandir par couches',
   'Page utile d’abord, puis formulaire qui envoie vraiment, puis liste de contacts, puis automatisation simple. Chaque couche se justifie par un usage réel constaté, pas par une envie de fonctionnalité.',
   'Le no-code récompense la vitesse d’essai, pas la perfection. Un projet testé cette semaine vaut mieux qu’un projet parfait le mois prochain.']],
 [['Bloc','Élément visuel assemblé sans code'],
  ['Formulaire','Champs que le visiteur remplit'],
  ['Automatisation','Action déclenchée sans intervention'],
  ['Publication','Mise en ligne de la page']],
 ['La page utile en quatre blocs',['Bloc','Contenu','Test'],
  [['Titre','Le service en une phrase','Compris en 5 secondes ?'],
   ['Bénéfice','Ce que le visiteur gagne','Il se reconnaît ?'],
   ['Bouton','Une seule action','Il clique ?'],
   ['Formulaire','Nom, contact, message','Il l’envoie ?']]],
 ['ecran','Écran d’une page utile',['Titre clair','Bénéfice en une phrase','Bouton d’action','Formulaire court'],'Croquis d’écran annoté, de haut en bas comme sur ton téléphone. Recopie la structure et remplis chaque bloc avec ton projet.'],
 ['Décomposition d’un projet no-code',['Étape','Question','Livrable'],
  [['Problème','Qui souffre de quoi ?','Une phrase'],
   ['Page','Quelle action unique ?','Une page publiée'],
   ['Test','Trois personnes ont-elles agi ?','Des faits, pas des avis'],
   ['Correction','Qu’est-ce qui bloquait ?','Une version améliorée']]],
 [['▦','Blocs visuels','Assembler sans coder'],
  ['➤','Bouton d’action','Une seule par page'],
  ['0 €','Gratuit d’abord','Payant seulement si usage réel']],
 ['Choisis un service simple à présenter.','Écris le titre en une phrase, le bénéfice en une phrase.','Assemble la page avec des blocs gratuits.','Montre-la à trois personnes, observe leurs actions.','Corrige ce qui bloquait, republie.'],
 ['Payer un abonnement avant un utilisateur','Construire dix pages avant de tester la première','Mettre deux actions sur une page','Écouter les compliments au lieu des actions'],
 'Un problème, une page, un test réel. Le no-code récompense la vitesse d’essai, pas la perfection.',
 ['Blocs visuels, aucun code','1 problème, 1 page, 1 action','Tester par 3 vraies personnes','Gratuit d’abord, toujours','Corriger ce qui bloque, republier']),

'E-commerce':C('Une offre claire qui se vend',
 ['Répondre en cinq secondes : quoi, pour qui, combien, pourquoi toi','Calculer une marge réelle, tous frais compris','Construire la confiance : prix total, délai, retour'],
 [['1. L’offre claire',
   'Une offre claire répond en cinq secondes : quoi, pour qui, combien, pourquoi toi. Page produit : photo nette, bénéfice principal, prix total sans surprise, délai de livraison, retour possible. La confiance vend autant que le produit.',
   'Vendre sans preuve d’origine, promettre des délais intenables : ce sont les fautes qui tuent un commerce et une réputation. Honnêteté d’abord, comme pour tes maillots sans preuve d’achat officiel : on ne vend pas sans preuve.'],
  ['2. Les chiffres : la marge réelle',
   'Prix de vente moins coût du produit, livraison, frais de plateforme et de paiement = marge. Sans marge positive après tous les frais, il n’y a pas de commerce, il y a une perte lente.',
   'Exemple : produit acheté 10 €, vendu 25 €, livraison 5 €, frais 3 € : marge 7 € avant publicité. Si la publicité coûte 8 € par vente, l’offre perd de l’argent malgré les ventes. Confondre chiffre d’affaires et bénéfice est le piège comptable de base.'],
  ['3. L’entonnoir de vente',
   'Des visiteurs voient la page, une partie clique, une partie met au panier, une partie paie. Chaque étape perd du monde : c’est l’entonnoir. Le taux de conversion est la part des visiteurs qui achètent.',
   'Améliorer l’entonnoir, c’est d’abord boucher la plus grosse fuite : page incomprise, prix surprise à la fin, livraison trop lente. Une fuite à la fois, mesurée.'],
  ['4. Cas réel à étudier',
   'Prends une boutique que tu connais : lis sa page produit avec les cinq secondes, calcule sa marge probable, repère ses preuves de confiance. Étudier des cas réels, chiffres honnêtes, avant de vendre quoi que ce soit.',
   'Un produit, une page, des chiffres vérifiés : c’est le début sérieux de tout commerce en ligne.']],
 [['Marge','Ce qui reste après tous les frais'],
  ['Conversion','Part des visiteurs qui achètent'],
  ['Panier moyen','Montant moyen d’une commande'],
  ['Entonnoir','Visiteurs → clics → paniers → paiements']],
 ['Marge d’un exemple chiffré',['Ligne','Montant','Note'],
  [['Prix de vente','25 €','Payé par le client'],
   ['Produit','−10 €','Coût d’achat'],
   ['Livraison','−5 €','À ta charge dans l’exemple'],
   ['Frais plateforme et paiement','−3 €','À ne jamais oublier'],
   ['Marge avant publicité','7 €','Si pub 8 €/vente : perte']]],
 ['entonnoir','L’entonnoir de vente',['1000 visiteurs','200 clics','60 paniers','25 paiements'],'Chaque étage perd du monde : c’est normal. Ton travail : trouver la plus grosse fuite et la boucher, une à la fois. Recopie l’entonnoir avec tes chiffres.'],
 ['Décomposition d’une page produit',['Bloc','Question du visiteur','Réponse à donner'],
  [['Photo','À quoi ça ressemble ?','Nette, honnête'],
   ['Bénéfice','Qu’est-ce que je gagne ?','En une phrase'],
   ['Prix total','Combien, tout compris ?','Sans surprise'],
   ['Livraison et retour','Quand, et si ça ne va pas ?','Délai réel, retour clair']]],
 [['€','Marge en euros','Après tous les frais'],
  ['%','Taux de conversion','Acheteurs / visiteurs'],
  ['→','Entonnoir','Chaque étape perd du monde']],
 ['Choisis un produit hypothétique et son prix d’achat.','Fixe un prix de vente et calcule la marge complète.','Écris la page : bénéfice, prix total, délai, retour.','Dessine l’entonnoir avec des chiffres prudents.','Décide : marge positive et confiance claire, ou on refait l’offre.'],
 ['Vendre sans preuve d’origine','Promettre des délais intenables','Confondre chiffre d’affaires et bénéfice','Oublier les frais dans la marge'],
 'Offre claire, marge réelle, confiance. Le reste est de l’optimisation.',
 ['Quoi, pour qui, combien, pourquoi toi','Marge après tous les frais','Entonnoir : boucher la plus grosse fuite','Preuve d’origine, délais honnêtes','1 produit, 1 page, chiffres vérifiés']),

'Entrepreneuriat':C('Tester une idée sans perdre d’argent',
 ['Définir le problème et le client précis','Tester petit : page, précommande, service à la main','Décider sur des paiements, pas des compliments'],
 [['1. Le problème d’abord',
   'Une idée vaut par le problème qu’elle résout pour quelqu’un de précis. Qui souffre de quoi, combien de fois, qu’est-ce qu’il fait aujourd’hui pour s’en sortir ? Si personne ne paie déjà pour une solution approchante, méfiance.',
   'Confondre passion et marché est le piège de départ : aimer une idée ne prouve pas que des clients paieront. Le marché, ce sont des gens avec un problème et un budget.'],
  ['2. Le test petit',
   'Page simple, précommande, ou service fait à la main pour trois clients. On mesure : combien ont dit oui, combien ont payé, combien reviennent. Les compliments ne comptent pas, les paiements si.',
   'Exemple : idée de service de cours d’arabe pour débutants. Test : proposer une première séance à cinq personnes, prix annoncé, voir qui réserve et qui paie. Résultat en une semaine, coût zéro.'],
  ['3. Les chiffres de la décision',
   'Coût d’acquisition : ce que coûte un client, en argent et en temps. Prix payé moins coûts = ce qui reste. Si un client coûte plus qu’il ne rapporte, grandir aggrave la perte.',
   'Validation : des paiements répétés, pas un coup de chance. Précommande : le client paie avant que le produit existe, preuve la plus forte qui soit.'],
  ['4. Construire après la preuve',
   'Construire le produit complet avant le premier client est l’erreur coûteuse classique. D’abord le problème, le test, les paiements ; ensuite seulement, construire, par couches justifiées par l’usage réel.',
   'Études de cas et projets viendront nourrir ce réflexe : chaque idée passée au test petit avant tout investissement.']],
 [['Marché','Des gens, un problème, un budget'],
  ['Validation','Preuve par des paiements réels'],
  ['Précommande','Paiement avant que le produit existe'],
  ['Coût d’acquisition','Ce que coûte un client']],
 ['Le test petit en chiffres',['Mesure','Question','Seuil de décision'],
  [['Propositions','À combien de personnes ?','5 au minimum'],
   ['Réservations','Combien ont dit oui ?','Noter le nombre réel'],
   ['Paiements','Combien ont payé ?','La seule preuve qui compte'],
   ['Retours','Combien reviennent ?','Signe de vraie valeur']]],
 ['entonnoir','De l’idée au paiement',['Idée','5 propositions','Réservations','Paiements'],'L’entonnoir du test : beaucoup d’idées, peu de paiements. Seule la dernière case valide. Recopie-le pour chaque idée testée.'],
 ['Décomposition d’un test d’une semaine',['Jour','Action','Preuve cherchée'],
  [['1','Écrire le problème et le client','Une phrase précise'],
   ['2-3','Proposer à 5 personnes, prix annoncé','Réponses réelles'],
   ['4-5','Livrer à la main aux premiers','Service réel rendu'],
   ['6-7','Compter paiements et retours','Décision chiffrée']]],
 [['€','Paiement','La preuve qui valide'],
  ['0 €','Coût du test','Tester sans perdre d’argent'],
  ['✓','Validé','Paiements répétés, pas compliments']],
 ['Écris ton idée en une phrase : problème, client, solution.','Fixe un prix et propose à cinq personnes précises.','Livre à la main aux premiers clients.','Compte réservations, paiements, retours.','Décide avec les chiffres : continuer, ajuster, ou arrêter.'],
 ['Construire le produit complet avant le premier client','Confondre passion et marché','Compter les compliments comme des preuves','Investir avant le test petit'],
 'Problème réel, test petit, paiements comme preuve. Ensuite seulement, construire.',
 ['Problème + client précis','Test petit, coût zéro','Paiements > compliments','Coût d’acquisition surveillé','Construire après la preuve']),
};
/* Version 6 — audit prérequis : fondations avant tout usage, 34 matières. Russe : 33 lettres complètes avant syllabes, mots, phrases, pièges. */
const FOUNDATIONS={
 "Hifz et muraja‘a": {
  "titre": "0. Fondations avant le bloc : signes et repères du mushaf",
  "intro": "Avant de consolider, tu dois savoir lire les repères de la page : fin de verset, division, premier mot, arrêt propre. Sans ces repères, on récite au hasard.",
  "table": [
   "0. Fondations avant le bloc : signes et repères du mushaf",
   [
    "Signe",
    "Nom",
    "Ce que tu fais"
   ],
   [
    [
     "۝",
     "Fin de verset",
     "Repérer la couture vers le verset suivant"
    ],
    [
     "۞",
     "Division",
     "Repérer une grande partie"
    ],
    [
     "ـٰ",
     "Alif suscrit",
     "Prononcer la lettre écrite en petit"
    ],
    [
     "Premier mot",
     "Repère d’entrée",
     "Partir de là sans numéro"
    ],
    [
     "Waqf",
     "Arrêt",
     "Reprendre ensuite au mot entier"
    ]
   ]
  ],
  "steps": [
   "Ouvre la page, pointe chaque ۝ du bloc.",
   "Nomme le premier mot de chaque verset.",
   "Seulement ensuite, récite le bloc."
  ],
  "check": "Tu sais entrer dans le bloc par son premier mot et repérer ses coutures."
 },
 "Suivi des sourates et versets": {
  "titre": "0. Fondations avant la carte : les mots du suivi",
  "intro": "Avant les chiffres du recensement, les trois états et la fiche de bloc doivent être clairs, sinon la carte classe au feeling.",
  "table": [
   "0. Fondations avant la carte : les mots du suivi",
   [
    "Mot",
    "Sens simple",
    "Preuve"
   ],
   [
    [
     "Maîtrisé",
     "Juste et stable",
     "2 jours différents"
    ],
    [
     "Fragile",
     "Connu avec trous",
     "Butées notées"
    ],
    [
     "À consolider",
     "Appris, pas ancré",
     "Retests à faire"
    ],
    [
     "Juz’",
     "1 des 30 parties",
     "Repère de page"
    ],
    [
     "Recouvrement",
     "Compté deux fois",
     "À retirer du total"
    ]
   ]
  ],
  "steps": [
   "Lis les trois états à voix haute.",
   "Classe un bloc exemple.",
   "Puis seulement lis ton recensement."
  ],
  "check": "Tu distingues maîtrisé, fragile, à consolider sans impression."
 },
 "Tajwid": {
  "titre": "0. Fondations avant les règles : où naissent les sons",
  "intro": "Avant madd et ghunna, situe les sorties : lèvres, dents, langue, gorge. Une règle sans sortie comprise devient du par cœur fragile.",
  "table": [
   "0. Fondations avant les règles : où naissent les sons",
   [
    "Zone",
    "Lettres repères",
    "Geste"
   ],
   [
    [
     "Lèvres",
     "ب م و",
     "Fermer ou arrondir"
    ],
    [
     "Dents",
     "ت د ط",
     "Langue contre les dents"
    ],
    [
     "Palais",
     "ج ش ي",
     "Milieu de langue relevé"
    ],
    [
     "Gorge",
     "ح ع ه ء",
     "Souffle au fond"
    ],
    [
     "Nez",
     "ن م",
     "Ghunna quand la règle l’exige"
    ]
   ]
  ],
  "steps": [
   "Dis chaque lettre lentement.",
   "Pointe la zone sur le croquis de profil.",
   "Puis passe aux arrêts et prolongations."
  ],
  "check": "Tu sais dire où naît ح, ع, ق, ص avant de les corriger."
 },
 "Tafsir": {
  "titre": "0. Fondations avant le sens : les mots-outils",
  "intro": "Avant d’interpréter, on apprend à lire un verset : mots difficiles, qui parle, à qui, idée simple. Aucune interprétation avant ces quatre pas.",
  "table": [
   "0. Fondations avant le sens : les mots-outils",
   [
    "Pas",
    "Question",
    "Exemple 26"
   ],
   [
    [
     "1",
     "Mots difficiles ?",
     "بَعُوضَةً = moustique"
    ],
    [
     "2",
     "Qui parle ?",
     "Allah s’adresse aux hommes"
    ],
    [
     "3",
     "À qui ?",
     "Croyants et refusants"
    ],
    [
     "4",
     "Idée simple ?",
     "L’exemple sépare vérité et refus"
    ]
   ]
  ],
  "steps": [
   "Lis le verset.",
   "Souligne les mots inconnus.",
   "Réponds aux 4 questions, puis résume."
  ],
  "check": "Tu sais résumer sans inventer."
 },
 "Sciences du Coran": {
  "titre": "0. Fondations avant l’histoire : quatre mots",
  "intro": "Wahy, scribe, mushaf, qira’a : sans ces mots, l’histoire de la compilation se mélange.",
  "table": [
   "0. Fondations avant l’histoire : quatre mots",
   [
    "Mot",
    "Sens",
    "Image"
   ],
   [
    [
     "Wahy",
     "Révélation",
     "Ce qui descend"
    ],
    [
     "Scribe",
     "Écrivain de la révélation",
     "La main qui écrit"
    ],
    [
     "Mushaf",
     "Exemplaire écrit",
     "Le livre entre tes mains"
    ],
    [
     "Qira’a",
     "Lecture transmise",
     "Hafs sur ton mushaf"
    ]
   ]
  ],
  "steps": [
   "Dis les 4 mots et leur sens.",
   "Montre Hafs sur ta page de titre.",
   "Puis raconte les 3 étapes."
  ],
  "check": "Tu distingues texte, exemplaire et lecture."
 },
 "Sciences du hadith": {
  "titre": "0. Fondations avant les degrés : isnad et matn",
  "intro": "Avant sahih/hasan/da‘if, sépare la chaîne du texte. C’est le tri de base de toute la matière.",
  "table": [
   "0. Fondations avant les degrés : isnad et matn",
   [
    "Partie",
    "Question",
    "Exemple"
   ],
   [
    [
     "Isnad",
     "Qui a transmis à qui ?",
     "Chaîne de noms"
    ],
    [
     "Matn",
     "Qu’est-ce qui est rapporté ?",
     "Paroles ou actes"
    ],
    [
     "Rawi",
     "Qui transmet ?",
     "Un maillon"
    ],
    [
     "Degré",
     "Quel niveau de preuve ?",
     "Sahih, hasan, da‘if"
    ]
   ]
  ],
  "steps": [
   "Prends une citation.",
   "Sépare chaîne et texte.",
   "Puis seulement parle du degré."
  ],
  "check": "Tu ne confonds plus chaîne et texte."
 },
 "Étude des hadiths": {
  "titre": "0. Fondations avant la leçon : lire une référence",
  "intro": "Avant le sens, une référence complète : texte, rapporteur, recueil. Sans elle, on n’étudie pas, on répète.",
  "table": [
   "0. Fondations avant la leçon : lire une référence",
   [
    "Élément",
    "À noter",
    "Pourquoi"
   ],
   [
    [
     "Texte",
     "Mots exacts",
     "Éviter les déformations"
    ],
    [
     "Rapporteur",
     "Qui le rapporte",
     "Chaîne vérifiable"
    ],
    [
     "Recueil",
     "Livre, chapitre ou numéro",
     "Retrouver la source"
    ],
    [
     "Degré",
     "Sahih, hasan, da‘if",
     "Savoir la force de preuve"
    ]
   ]
  ],
  "steps": [
   "Écris les 4 éléments.",
   "Vérifie qu’aucun manque.",
   "Puis lis le sens."
  ],
  "check": "Tu refuses une citation sans référence."
 },
 "Sarf": {
  "titre": "0. Fondations avant le duo : personnes et nombres",
  "intro": "Avant ـانِ, ـونَ, ـنَ, il faut les personnes : je, tu, il, elle, nous, vous, ils, elles ; et les nombres : un, deux, plusieurs. Le duo n’existe qu’après ce tableau.",
  "table": [
   "0. Fondations avant le duo : personnes et nombres",
   [
    "Personne",
    "Singulier",
    "Duo (2)",
    "Pluriel"
   ],
   [
    [
     "Il / elle",
     "هو / هي",
     "هما",
     "هم / هنّ"
    ],
    [
     "Tu",
     "أنتَ / أنتِ",
     "أنتما",
     "أنتم / أنتنّ"
    ],
    [
     "Je / nous",
     "أنا",
     "—",
     "نحن"
    ],
    [
     "Fin présent",
     "ـُ",
     "ـانِ",
     "ـونَ / ـنَ"
    ]
   ]
  ],
  "steps": [
   "Lis le tableau ligne par ligne.",
   "Dis : un, deux, plusieurs, pour il puis elle.",
   "Puis seulement apprends les fins du verbe."
  ],
  "check": "Tu sais qui est هما, هنّ, أنتنّ avant de conjuguer."
 },
 "Nahw": {
  "titre": "0. Fondations avant les phrases : nom, verbe, particule",
  "intro": "Avant phrase nominale ou verbale, trie les mots : nom, verbe, particule. Et repère la fin du mot, là où se voit la fonction.",
  "table": [
   "0. Fondations avant les phrases : nom, verbe, particule",
   [
    "Type",
    "Question test",
    "Exemple"
   ],
   [
    [
     "Nom",
     "Qui ? quoi ?",
     "الكتابُ le livre"
    ],
    [
     "Verbe",
     "Que fait-il ?",
     "كتبَ il a écrit"
    ],
    [
     "Particule",
     "Relie ou précise",
     "في dans, على sur"
    ],
    [
     "Fin ـُ ـَ ـِ",
     "Fonction dans la phrase",
     "ـُ sujet souvent"
    ]
   ]
  ],
  "steps": [
   "Trie 6 mots en 3 colonnes.",
   "Repère la fin de chaque nom.",
   "Puis construis les deux phrases."
  ],
  "check": "Tu distingues nom, verbe, particule sans hésiter."
 },
 "Vocabulaire et racines": {
  "titre": "0. Fondations avant les familles : lettres et racine",
  "intro": "Une racine, ce sont 3 lettres porteuses du sens. Avant la famille ع-ل-م, apprends à isoler les 3 lettres et à voir les lettres ajoutées autour.",
  "table": [
   "0. Fondations avant les familles : lettres et racine",
   [
    "Élément",
    "Exemple",
    "Rôle"
   ],
   [
    [
     "Racine",
     "ع ل م",
     "Sens : savoir"
    ],
    [
     "Schéma",
     "فاعل",
     "Celui qui fait : عالم"
    ],
    [
     "Préfixe",
     "يـ dans يعلم",
     "Personne et temps"
    ],
    [
     "Suffixe",
     "ـون dans يعلمون",
     "Pluriel masculin"
    ]
   ]
  ],
  "steps": [
   "Entoure les 3 lettres de racine.",
   "Nommez les lettres ajoutées.",
   "Puis lis la famille entière."
  ],
  "check": "Tu retrouves ع ل م dans علم, يعلم, عالم."
 },
 "Lecture et compréhension": {
  "titre": "0. Fondations avant le passage : voyelles et signes",
  "intro": "Avant de résumer, déchiffre : voyelles courtes, soukoun, shadda, lettres longues. Lire juste d’abord, comprendre ensuite.",
  "table": [
   "0. Fondations avant le passage : voyelles et signes",
   [
    "Signe",
    "Son",
    "Exemple"
   ],
   [
    [
     "ـَ ـِ ـُ",
     "a i ou",
     "كَتَبَ kataba"
    ],
    [
     "ـْ",
     "Soukoun, consonne nette",
     "يَكْتُبْ yaktub"
    ],
    [
     "ـّ",
     "Shadda, lettre doublée",
     "مُعَلِّم mou‘allim"
    ],
    [
     "ا و ي",
     "Voyelles longues",
     "كتاب kitâb"
    ]
   ]
  ],
  "steps": [
   "Lis syllabe par syllabe.",
   "Puis mot entier.",
   "Puis phrase et résumé."
  ],
  "check": "Tu déchiffres sans deviner les voyelles."
 },
 "Compréhension orale": {
  "titre": "0. Fondations avant l’écoute : sons et mots-questions",
  "intro": "Avant un dialogue, les mots qui annoncent la réponse : qui, quoi, où, quand, pourquoi. Et les sons à ne pas confondre.",
  "table": [
   "0. Fondations avant l’écoute : sons et mots-questions",
   [
    "Mot",
    "Sens",
    "Réponse attendue"
   ],
   [
    [
     "من",
     "Qui ?",
     "Une personne"
    ],
    [
     "ما / ماذا",
     "Quoi ?",
     "Une chose"
    ],
    [
     "أين",
     "Où ?",
     "Un lieu"
    ],
    [
     "متى",
     "Quand ?",
     "Un moment"
    ],
    [
     "لماذا",
     "Pourquoi ?",
     "Une raison"
    ]
   ]
  ],
  "steps": [
   "Écoute la question.",
   "Repère le mot-question.",
   "Prédis le type de réponse, puis écoute."
  ],
  "check": "Tu sais ce que la réponse doit contenir."
 },
 "Expression orale": {
  "titre": "0. Fondations avant de parler : je, tu, verbes de base",
  "intro": "Avant raconter ta journée, les briques : أنا, أنتَ, أنتِ, et les verbes je vais, je fais, je veux au présent.",
  "table": [
   "0. Fondations avant de parler : je, tu, verbes de base",
   [
    "Brique",
    "Arabe",
    "Sens"
   ],
   [
    [
     "Je",
     "أنا",
     "Moi"
    ],
    [
     "Tu (homme/femme)",
     "أنتَ / أنتِ",
     "Toi"
    ],
    [
     "Je veux",
     "أريد",
     "Vouloir"
    ],
    [
     "Je vais",
     "أذهب",
     "Aller"
    ],
    [
     "Je fais",
     "أفعل",
     "Faire"
    ]
   ]
  ],
  "steps": [
   "Dis les 5 briques.",
   "Ajoute un mot : أريد الماء.",
   "Puis raconte ta journée."
  ],
  "check": "Tu construis une phrase orale simple sans blocage."
 },
 "Expression écrite": {
  "titre": "0. Fondations avant les cinq phrases : construire une phrase",
  "intro": "Une phrase = qui + fait quoi + complément. Avant d’écrire ta journée, ce squelette et trois connecteurs.",
  "table": [
   "0. Fondations avant les cinq phrases : construire une phrase",
   [
    "Partie",
    "Exemple",
    "Rôle"
   ],
   [
    [
     "Qui",
     "أنا",
     "Sujet"
    ],
    [
     "Verbe",
     "أكتب",
     "Action"
    ],
    [
     "Complément",
     "الدرس",
     "Objet"
    ],
    [
     "ثم",
     "Puis",
     "Enchaîner"
    ],
    [
     "لأن",
     "Parce que",
     "Expliquer"
    ]
   ]
  ],
  "steps": [
   "Écris le squelette.",
   "Remplis chaque case.",
   "Puis écris tes 5 phrases."
  ],
  "check": "Tes phrases ont un sujet, un verbe, un sens complet."
 },
 "Balagha": {
  "titre": "0. Fondations avant la comparaison : sens propre, image",
  "intro": "Avant les figures, distingue le sens propre (réel) et l’image (comparaison). Une comparaison a toujours : comparé, comparant, point commun.",
  "table": [
   "0. Fondations avant la comparaison : sens propre, image",
   [
    "Élément",
    "Question",
    "Exemple"
   ],
   [
    [
     "Comparé",
     "De quoi parle-t-on ?",
     "La science"
    ],
    [
     "Comparant",
     "À quoi ressemble-t-elle ?",
     "Une lumière"
    ],
    [
     "Point commun",
     "Pourquoi ?",
     "Elle guide"
    ],
    [
     "Sens propre",
     "Réel ou image ?",
     "Image ici"
    ]
   ]
  ],
  "steps": [
   "Repère les 3 éléments.",
   "Dis le point commun.",
   "Puis lis la comparaison coranique."
  ],
  "check": "Tu décomposes une image sans la prendre au pied de la lettre."
 },
 "Anglais": {
  "titre": "0. Foundations avant les phrases : sons, pronoms, be",
  "intro": "Avant de te présenter, les pronoms et le verbe be : I am, you are, he/she is. Sans eux, chaque phrase casse.",
  "table": [
   "0. Foundations avant les phrases : sons, pronoms, be",
   [
    "Pronom",
    "Be",
    "Exemple"
   ],
   [
    [
     "I",
     "am",
     "I am Badis"
    ],
    [
     "You",
     "are",
     "You are French"
    ],
    [
     "He / She",
     "is",
     "He is a student"
    ],
    [
     "We / They",
     "are",
     "They are here"
    ],
    [
     "What / Where",
     "Question",
     "What is your name?"
    ]
   ]
  ],
  "steps": [
   "Dis I am, you are, he is.",
   "Ajoute ton prénom et ton pays.",
   "Puis pose les questions."
  ],
  "check": "Tu sais dire qui tu es et demander un nom."
 },
 "Espagnol": {
  "titre": "0. Fundamentos avant ser/estar : voyelles et pronoms",
  "intro": "Cinq voyelles toujours pareilles : a e i o u. Puis yo, tú, él, ella, et ser au présent, avant de comparer ser et estar.",
  "table": [
   "0. Fundamentos avant ser/estar : voyelles et pronoms",
   [
    "Pronom",
    "Ser",
    "Exemple"
   ],
   [
    [
     "Yo",
     "soy",
     "Yo soy Badis"
    ],
    [
     "Tú",
     "eres",
     "Tú eres de Francia"
    ],
    [
     "Él / Ella",
     "es",
     "Ella es estudiante"
    ],
    [
     "Nosotros",
     "somos",
     "Somos estudiantes"
    ],
    [
     "Vosotros",
     "sois",
     "Vosotros sois amigos"
    ]
   ]
  ],
  "steps": [
   "Lis a e i o u à voix haute.",
   "Conjugue ser.",
   "Puis seulement ser contre estar."
  ],
  "check": "Tu prononces les voyelles sans les déformer."
 },
 "Allemand": {
  "titre": "0. Grundlagen avant la phrase : alphabet et sein",
  "intro": "Umlauts ä ö ü et ß d’abord, pronoms ich/du/er/sie, verbe sein. La place du verbe vient après ces briques.",
  "table": [
   "0. Grundlagen avant la phrase : alphabet et sein",
   [
    "Pronom",
    "Sein",
    "Exemple"
   ],
   [
    [
     "Ich",
     "bin",
     "Ich bin Badis"
    ],
    [
     "Du",
     "bist",
     "Du bist aus Frankreich"
    ],
    [
     "Er / Sie",
     "ist",
     "Sie ist Studentin"
    ],
    [
     "Wir",
     "sind",
     "Wir sind hier"
    ],
    [
     "Ä Ö Ü ß",
     "Sons spéciaux",
     "Mädchen, schön, grün, Straße"
    ]
   ]
  ],
  "steps": [
   "Lis ä ö ü ß.",
   "Conjugue sein.",
   "Puis place le verbe en 2e position."
  ],
  "check": "Tu sais dire ich bin avant de construire."
 },
 "Italien": {
  "titre": "0. Fondamenti avant les phrases : voyelles pleines",
  "intro": "Voyelles a e i o u toujours pleines, pronoms io/tu/lui/lei, verbe essere. La présentation vient après.",
  "table": [
   "0. Fondamenti avant les phrases : voyelles pleines",
   [
    "Pronom",
    "Essere",
    "Exemple"
   ],
   [
    [
     "Io",
     "sono",
     "Io sono Badis"
    ],
    [
     "Tu",
     "sei",
     "Tu sei francese"
    ],
    [
     "Lui / Lei",
     "è",
     "Lei è studentessa"
    ],
    [
     "Noi",
     "siamo",
     "Noi siamo qui"
    ],
    [
     "Voi",
     "siete",
     "Voi siete amici"
    ]
   ]
  ],
  "steps": [
   "Lis les 5 voyelles.",
   "Conjugue essere.",
   "Puis présente-toi."
  ],
  "check": "Tu prononces chaque voyelle, sans en manger."
 },
 "Russe": {
  "titre": "0. Fondations avant tout mot : les 33 lettres du cyrillique, complètes",
  "intro": "Ici, aucun mot avant l’alphabet. Tu apprends les 33 lettres dans l’ordre, majuscule et minuscule, son, équivalent français, geste à recopier. Les fausses amies sont signalées dans le tableau, mais les pièges détaillés viennent après les bases. Seulement après ce tableau et la lecture de syllabes, tu liras des mots, puis des phrases.",
  "table": [
   "Alphabet cyrillique complet : 33 lettres, dans l’ordre",
   [
    "N°",
    "Majuscule",
    "Minuscule",
    "Son",
    "Équivalent français",
    "Tracé / repère à recopier"
   ],
   [
    [
     "1",
     "А",
     "а",
     "a",
     "comme papa",
     "2 traits obliques + barre"
    ],
    [
     "2",
     "Б",
     "б",
     "b",
     "comme balle",
     "barre haute, ventre bas"
    ],
    [
     "3",
     "В",
     "в",
     "v",
     "FAUSSE AMIE : pas B",
     "comme un B latin, son V"
    ],
    [
     "4",
     "Г",
     "г",
     "g",
     "comme gare",
     "angle droit"
    ],
    [
     "5",
     "Д",
     "д",
     "d",
     "comme dame",
     "triangle sur pieds"
    ],
    [
     "6",
     "Е",
     "е",
     "ié",
     "comme hier",
     "barres horizontales"
    ],
    [
     "7",
     "Ё",
     "ё",
     "io",
     "comme yo",
     "Е + 2 points, toujours accentué"
    ],
    [
     "8",
     "Ж",
     "ж",
     "j",
     "comme jour",
     "étoile à 6 branches"
    ],
    [
     "9",
     "З",
     "з",
     "z",
     "comme zoo",
     "comme un 3"
    ],
    [
     "10",
     "И",
     "и",
     "i",
     "comme midi",
     "N latin inversé"
    ],
    [
     "11",
     "Й",
     "й",
     "ï bref",
     "comme paille",
     "И + petit arc"
    ],
    [
     "12",
     "К",
     "к",
     "k",
     "comme kilo",
     "comme K latin"
    ],
    [
     "13",
     "Л",
     "л",
     "l",
     "comme lune",
     "arche pointue"
    ],
    [
     "14",
     "М",
     "м",
     "m",
     "comme maman",
     "comme M latin"
    ],
    [
     "15",
     "Н",
     "н",
     "n",
     "FAUSSE AMIE : pas H",
     "comme H latin, son N"
    ],
    [
     "16",
     "О",
     "о",
     "o",
     "comme moto",
     "rond"
    ],
    [
     "17",
     "П",
     "п",
     "p",
     "comme papa",
     "portique"
    ],
    [
     "18",
     "Р",
     "р",
     "r",
     "FAUSSE AMIE : pas P",
     "comme P latin, son R roulé"
    ],
    [
     "19",
     "С",
     "с",
     "s",
     "FAUSSE AMIE : pas C",
     "comme C latin, son S"
    ],
    [
     "20",
     "Т",
     "т",
     "t",
     "comme table",
     "comme T latin"
    ],
    [
     "21",
     "У",
     "у",
     "ou",
     "comme loup",
     "comme Y latin"
    ],
    [
     "22",
     "Ф",
     "ф",
     "f",
     "comme fête",
     "rond barré vertical"
    ],
    [
     "23",
     "Х",
     "х",
     "kh",
     "comme Bach, gorge",
     "comme X latin"
    ],
    [
     "24",
     "Ц",
     "ц",
     "ts",
     "comme tsar",
     "portique + queue"
    ],
    [
     "25",
     "Ч",
     "ч",
     "tch",
     "comme tchat",
     "comme un 4"
    ],
    [
     "26",
     "Ш",
     "ш",
     "ch",
     "comme chat",
     "3 barres verticales"
    ],
    [
     "27",
     "Щ",
     "щ",
     "chtch long",
     "ch + tch fondus",
     "Ш + queue"
    ],
    [
     "28",
     "Ъ",
     "ъ",
     "signe dur",
     "aucun son seul",
     "sépare nettement"
    ],
    [
     "29",
     "Ы",
     "ы",
     "i gorge",
     "entre i et ou, gorge",
     "Ь + barre"
    ],
    [
     "30",
     "Ь",
     "ь",
     "signe mou",
     "adoucit avant lui",
     "petit ventre"
    ],
    [
     "31",
     "Э",
     "э",
     "è",
     "comme mère",
     "C inversé barré"
    ],
    [
     "32",
     "Ю",
     "ю",
     "iou",
     "comme you",
     "barre + rond"
    ],
    [
     "33",
     "Я",
     "я",
     "ia",
     "comme yaourt",
     "R latin inversé"
    ]
   ]
  ],
  "steps": [
   "Étape 1 : lis le tableau en entier, lettre par lettre, à voix haute. Ne saute aucune lettre : А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я.",
   "Étape 2 : recopie chaque lettre à la main, majuscule puis minuscule, en disant son son. Suis le tracé animé pour Д Ж Л Ф Ц Я, puis fais pareil pour les autres avec le repère du tableau.",
   "Étape 3 : lecture de syllabes, avant les mots : ма, па, да, на, ра, са, ва, ка ; мо, по, до, но, ро, со, во, ко ; му, пу, ду, ну, ру, су ; мы, ты, вы. Lis lentement, puis plus vite.",
   "Étape 4 : contrôle éclair des fausses amies, seulement maintenant : Р = R, С = S, В = V, Н = N, Х = Kh, У = Ou. Dis-les sans regarder le tableau.",
   "Étape 5 seulement : premiers mots, lettre par lettre, puis entiers : мама, папа, дом, да, нет, спасибо, привет. Les phrases de présentation viennent après les mots."
  ],
  "check": "Preuve avant les mots : tu peux réciter les 33 lettres dans l’ordre, donner le son de chacune, et lire ма, па, да, на sans confondre Р, С, В, Н."
 },
 "Japonais": {
  "titre": "0. Fondations avant tout mot : les 46 hiragana de base",
  "intro": "Aucun mot avant les signes. Cinq voyelles, puis chaque ligne, puis les signes spéciaux. Les mots viennent après le tableau complet.",
  "table": [
   "0. Fondations avant tout mot : les 46 hiragana de base",
   [
    "Ligne",
    "Signes",
    "Sons"
   ],
   [
    [
     "Voyelles",
     "あ い う え お",
     "a i u e o"
    ],
    [
     "K",
     "か き く け こ",
     "ka ki ku ke ko"
    ],
    [
     "S",
     "さ し す せ そ",
     "sa shi su se so"
    ],
    [
     "T",
     "た ち つ て と",
     "ta chi tsu te to"
    ],
    [
     "N",
     "な に ぬ ね の",
     "na ni nu ne no"
    ],
    [
     "H",
     "は ひ ふ へ ほ",
     "ha hi fu he ho"
    ],
    [
     "M",
     "ま み む め も",
     "ma mi mu me mo"
    ],
    [
     "Y",
     "や ゆ よ",
     "ya yu yo"
    ],
    [
     "R",
     "ら り る れ ろ",
     "ra ri ru re ro"
    ],
    [
     "W",
     "わ を ん",
     "wa wo n"
    ],
    [
     "Spéciaux",
     "が ざ だ ば ぱ",
     "ga za da ba pa (points)"
    ],
    [
     "Petits",
     "ゃ ゅ ょ っ",
     "ya yu yo combinés, っ double"
    ]
   ]
  ],
  "steps": [
   "Lis ligne par ligne, signe par signe.",
   "Écris chaque signe, ordre des traits.",
   "Lis des syllabes, puis seulement des mots."
  ],
  "check": "Tu lis les 46 signes de base avant こんにちは."
 },
 "Mandarin": {
  "titre": "0. Fondations avant les salutations : pinyin et tons",
  "intro": "Avant 你好, le pinyin (sons écrits en lettres latines) et les 4 tons : même syllabe, ton différent, sens différent.",
  "table": [
   "0. Fondations avant les salutations : pinyin et tons",
   [
    "Ton",
    "Courbe",
    "Exemple ma"
   ],
   [
    [
     "1er",
     "Haut et plat —",
     "mā 妈 maman"
    ],
    [
     "2e",
     "Monte ↗",
     "má 麻 chanvre"
    ],
    [
     "3e",
     "Descend puis remonte",
     "mǎ 马 cheval"
    ],
    [
     "4e",
     "Tombe sec ↘",
     "mà 骂 gronder"
    ],
    [
     "Neutre",
     "Léger, court",
     "ma 吗 question"
    ]
   ]
  ],
  "steps": [
   "Dis ma aux 4 tons.",
   "Trace la courbe de la main.",
   "Puis seulement 你好 nǐ hǎo."
  ],
  "check": "Tu distingues mā, má, mǎ, mà à l’oreille et à la voix."
 },
 "Médecine": {
  "titre": "0. Fondations avant les systèmes : cellule, tissu, organe",
  "intro": "Avant les grands systèmes, l’échelle du corps : cellule, tissu, organe, système. Et les directions : haut/bas, devant/derrière, droite/gauche.",
  "table": [
   "0. Fondations avant les systèmes : cellule, tissu, organe",
   [
    "Niveau",
    "Exemple",
    "Sens"
   ],
   [
    [
     "Cellule",
     "Neurone",
     "Plus petite unité vivante"
    ],
    [
     "Tissu",
     "Muscle",
     "Cellules semblables ensemble"
    ],
    [
     "Organe",
     "Cœur",
     "Tissus qui travaillent ensemble"
    ],
    [
     "Système",
     "Circulatoire",
     "Organes reliés, une fonction"
    ],
    [
     "Homéostasie",
     "37 °C stable",
     "Équilibre intérieur maintenu"
    ]
   ]
  ],
  "steps": [
   "Monte l’échelle à voix haute.",
   "Place cœur, muscle, neurone.",
   "Puis lis les grands systèmes."
  ],
  "check": "Tu sais où se situe un organe dans l’échelle."
 },
 "Anatomie": {
  "titre": "0. Fondations avant squelette et muscles : directions et plans",
  "intro": "Avant les noms d’os, les directions du corps et les plans de coupe. Sans eux, chaque description est floue.",
  "table": [
   "0. Fondations avant squelette et muscles : directions et plans",
   [
    "Terme",
    "Sens",
    "Exemple"
   ],
   [
    [
     "Antérieur",
     "Devant",
     "Poitrine"
    ],
    [
     "Postérieur",
     "Derrière",
     "Dos"
    ],
    [
     "Supérieur",
     "Vers le haut",
     "Tête"
    ],
    [
     "Inférieur",
     "Vers le bas",
     "Pieds"
    ],
    [
     "Plan sagittal",
     "Coupe droite/gauche",
     "Profil"
    ],
    [
     "Plan frontal",
     "Coupe devant/derrière",
     "Face"
    ]
   ]
  ],
  "steps": [
   "Pointe devant, derrière, haut, bas sur toi.",
   "Imagine les 2 coupes.",
   "Puis apprends os et muscles."
  ],
  "check": "Tu décris une position sans ambiguïté."
 },
 "Physiologie": {
  "titre": "0. Fondations avant la circulation : pression, débit, gaz",
  "intro": "Avant le trajet du sang : pression (pousse), débit (quantité par minute), oxygène et CO2, cavités et valves du cœur.",
  "table": [
   "0. Fondations avant la circulation : pression, débit, gaz",
   [
    "Mot",
    "Sens simple",
    "Repère"
   ],
   [
    [
     "Pression",
     "Force qui pousse le sang",
     "Artères > veines"
    ],
    [
     "Débit",
     "Volume par minute",
     "Cœur au repos ≈ 5 L/min"
    ],
    [
     "O2 / CO2",
     "Oxygène / gaz carbonique",
     "Poumons échangent"
    ],
    [
     "Oreillette",
     "Reçoit le sang",
     "2 en haut"
    ],
    [
     "Ventricule",
     "Éjecte le sang",
     "2 en bas"
    ],
    [
     "Valve",
     "Porte anti-retour",
     "Sens unique"
    ]
   ]
  ],
  "steps": [
   "Dis pression, débit, O2, CO2.",
   "Place oreillettes et ventricules.",
   "Puis suis la circulation."
  ],
  "check": "Tu sais pourquoi le sang avance dans un seul sens."
 },
 "Nutrition et performance": {
  "titre": "0. Fondations avant les objectifs : unités et macros",
  "intro": "Avant 2 800-3 100 kcal, les unités : kilocalorie, gramme, et les 3 macros. Sans elles, les chiffres ne veulent rien dire.",
  "table": [
   "0. Fondations avant les objectifs : unités et macros",
   [
    "Unité / macro",
    "Valeur",
    "Exemple"
   ],
   [
    [
     "1 kcal",
     "Énergie",
     "Étiquette des aliments"
    ],
    [
     "Protéines",
     "4 kcal/g",
     "Viande, œufs, lait"
    ],
    [
     "Glucides",
     "4 kcal/g",
     "Riz, pain, dattes"
    ],
    [
     "Lipides",
     "9 kcal/g",
     "Huile, beurre de cacahuète"
    ],
    [
     "Eau",
     "0 kcal",
     "Indispensable quand même"
    ]
   ]
  ],
  "steps": [
   "Lis une étiquette.",
   "Calcule 10 g de lipides = 90 kcal.",
   "Puis fixe ton objectif."
  ],
  "check": "Tu lis une étiquette sans te tromper d’unité."
 },
 "Renforcement physique": {
  "titre": "0. Fondations avant les séances : mouvements de base",
  "intro": "Avant séries et répétitions, les 5 mouvements : pousser, tirer, squat, charnière, gainage. Et la règle douleur : gêne musculaire oui, douleur articulaire non.",
  "table": [
   "0. Fondations avant les séances : mouvements de base",
   [
    "Mouvement",
    "Exemple sans matériel",
    "Zone"
   ],
   [
    [
     "Pousser",
     "Pompes",
     "Pecs, épaules, triceps"
    ],
    [
     "Tirer",
     "Rowing serviette",
     "Dos, biceps"
    ],
    [
     "Squat",
     "Squat au poids du corps",
     "Jambes, fessiers"
    ],
    [
     "Charnière",
     "Pont fessier",
     "Arrière des cuisses"
    ],
    [
     "Gainage",
     "Planche",
     "Abdos, dos"
    ]
   ]
  ],
  "steps": [
   "Nomme les 5 mouvements.",
   "Fais 3 répétitions lentes de chaque.",
   "Puis suis la séance."
  ],
  "check": "Tu sais classer chaque exercice dans sa famille."
 },
 "Architecture": {
  "titre": "0. Fondations avant le plan : point, ligne, échelle, symboles",
  "intro": "Avant de lire un plan : échelle, nord, murs, porte, fenêtre. Ces symboles d’abord, le projet ensuite.",
  "table": [
   "0. Fondations avant le plan : point, ligne, échelle, symboles",
   [
    "Symbole",
    "Sens",
    "À recopier"
   ],
   [
    [
     "Trait épais",
     "Mur porteur",
     "━━━"
    ],
    [
     "Arc",
     "Ouverture de porte",
     "Quart de cercle"
    ],
    [
     "Double trait fin",
     "Fenêtre",
     "═ dans le mur"
    ],
    [
     "N ↑",
     "Nord",
     "Orientation"
    ],
    [
     "1:50",
     "Échelle",
     "1 cm = 50 cm réels"
    ],
    [
     "Cote",
     "Mesure écrite",
     "3,20 m"
    ]
   ]
  ],
  "steps": [
   "Recopie les 6 symboles.",
   "Lis l’échelle à voix haute.",
   "Puis lis le plan entier."
  ],
  "check": "Tu lis murs, porte, fenêtre, nord, échelle avant tout projet."
 },
 "Jeu d’acteur": {
  "titre": "0. Fondations avant la scène : souffle, posture, articulation",
  "intro": "Avant un texte, l’instrument : respiration basse, posture ancrée, voyelles et consonnes nettes.",
  "table": [
   "0. Fondations avant la scène : souffle, posture, articulation",
   [
    "Base",
    "Geste",
    "Contrôle"
   ],
   [
    [
     "Souffle",
     "Ventre qui se gonfle",
     "Main sur le ventre"
    ],
    [
     "Posture",
     "Pieds ancrés, dos long",
     "Regard horizontal"
    ],
    [
     "Voyelles",
     "a e i o u pleines",
     "Bouche ouverte"
    ],
    [
     "Consonnes",
     "p t k nets",
     "Sans crier"
    ],
    [
     "Silence",
     "Pause tenue",
     "Ne pas combler"
    ]
   ]
  ],
  "steps": [
   "Respire bas 5 fois.",
   "Dis les voyelles lentement.",
   "Puis joue la scène."
  ],
  "check": "Ta voix porte sans forcer."
 },
 "Sciences nucléaires": {
  "titre": "0. Fondations avant la radioactivité : l’atome et sa notation",
  "intro": "Avant α β γ : proton, neutron, électron, et la notation ²³⁵U décomposée. Les symboles viennent après l’atome.",
  "table": [
   "0. Fondations avant la radioactivité : l’atome et sa notation",
   [
    "Particule",
    "Charge",
    "Place"
   ],
   [
    [
     "Proton",
     "+",
     "Noyau"
    ],
    [
     "Neutron",
     "0",
     "Noyau"
    ],
    [
     "Électron",
     "−",
     "Autour du noyau"
    ],
    [
     "²³⁵U",
     "235 = protons + neutrons",
     "U = uranium, 92 protons"
    ],
    [
     "Isotope",
     "Même élément, neutrons différents",
     "¹²C et ¹⁴C"
    ]
   ]
  ],
  "steps": [
   "Dessine un atome simple.",
   "Décompose ²³⁵U.",
   "Puis apprends α β γ."
  ],
  "check": "Tu lis une notation d’isotope sans panique."
 },
 "Intelligence artificielle": {
  "titre": "0. Fondations avant les modèles : données, token, contexte",
  "intro": "Avant de parler de modèle : donnée, token (morceau de texte), contexte (ce que l’IA voit), probabilité (elle prédit, elle ne sait pas).",
  "table": [
   "0. Fondations avant les modèles : données, token, contexte",
   [
    "Mot",
    "Sens simple",
    "Exemple"
   ],
   [
    [
     "Donnée",
     "Exemple appris",
     "Textes d’entraînement"
    ],
    [
     "Token",
     "Morceau de mot",
     "« bon » + « jour »"
    ],
    [
     "Contexte",
     "Ce qui est visible",
     "Ta question + l’historique"
    ],
    [
     "Probabilité",
     "Suite la plus probable",
     "Pas une certitude"
    ],
    [
     "Hallucination",
     "Réponse fausse assurée",
     "À vérifier toujours"
    ]
   ]
  ],
  "steps": [
   "Définis les 5 mots.",
   "Donne un exemple de chaque.",
   "Puis lis comment répond un modèle."
  ],
  "check": "Tu sais pourquoi une IA peut se tromper avec assurance."
 },
 "No-Code": {
  "titre": "0. Fondations avant le projet : page, bloc, champ, bouton",
  "intro": "Avant de construire : page, bloc, champ de formulaire, bouton, base de données, automatisation. Six briques, puis le projet.",
  "table": [
   "0. Fondations avant le projet : page, bloc, champ, bouton",
   [
    "Brique",
    "Rôle",
    "Exemple"
   ],
   [
    [
     "Page",
     "Écran",
     "Accueil"
    ],
    [
     "Bloc",
     "Morceau de page",
     "Titre, image"
    ],
    [
     "Champ",
     "Saisie",
     "Nom, e-mail"
    ],
    [
     "Bouton",
     "Action",
     "Envoyer"
    ],
    [
     "Base",
     "Données rangées",
     "Liste de clients"
    ],
    [
     "Automatisation",
     "Si… alors…",
     "E-mail après inscription"
    ]
   ]
  ],
  "steps": [
   "Nomme les 6 briques sur un écran connu.",
   "Dessine ta page en boîtes.",
   "Puis construis."
  ],
  "check": "Tu sais de quoi une page est faite avant de la fabriquer."
 },
 "E-commerce": {
  "titre": "0. Fondations avant l’offre : prix, coût, marge, conversion",
  "intro": "Avant de vendre : prix, coût complet, marge, taux de conversion. Les chiffres d’abord, la page ensuite.",
  "table": [
   "0. Fondations avant l’offre : prix, coût, marge, conversion",
   [
    "Mot",
    "Calcul",
    "Exemple"
   ],
   [
    [
     "Prix",
     "Ce que paie le client",
     "50 €"
    ],
    [
     "Coût complet",
     "Produit + envoi + frais",
     "32 €"
    ],
    [
     "Marge",
     "Prix − coût",
     "18 €"
    ],
    [
     "Conversion",
     "Acheteurs / visiteurs",
     "3 / 100 = 3 %"
    ],
    [
     "Panier moyen",
     "Total / commandes",
     "55 €"
    ]
   ]
  ],
  "steps": [
   "Calcule une marge.",
   "Calcule une conversion.",
   "Puis construis l’offre."
  ],
  "check": "Tu sais si une vente rapporte ou perd de l’argent."
 },
 "Entrepreneuriat": {
  "titre": "0. Fondations avant l’idée : problème, client, valeur, prix",
  "intro": "Avant de tester : problème précis, client précis, valeur promise, prix annoncé. Sans ces quatre cases, pas de test.",
  "table": [
   "0. Fondations avant l’idée : problème, client, valeur, prix",
   [
    "Case",
    "Question",
    "Exemple"
   ],
   [
    [
     "Problème",
     "Qui souffre de quoi ?",
     "Débutants perdus en arabe"
    ],
    [
     "Client",
     "Qui paie ?",
     "Adulte débutant"
    ],
    [
     "Valeur",
     "Quel résultat ?",
     "Lire en 4 semaines"
    ],
    [
     "Prix",
     "Combien, annoncé ?",
     "Première séance 15 €"
    ],
    [
     "Preuve",
     "Paiement ou compliment ?",
     "Paiement seulement"
    ]
   ]
  ],
  "steps": [
   "Remplis les 4 cases.",
   "Annonce un prix.",
   "Puis lance le test petit."
  ],
  "check": "Ton idée tient en 4 cases vérifiables."
 }
};

/* Zéro absolu hors Coran/arabe : première leçon = fondations seulement. */
FOUNDATIONS['Japonais'].intro='Zéro absolu : aucun mot japonais avant les signes. Le japonais utilise trois écritures : hiragana (mots japonais, grammaire, c’est par là qu’on commence), katakana (mots étrangers, plus tard), kanji (caractères de sens, encore plus tard). Cette première leçon ne contient que les hiragana : les 46 signes de base complets, leurs sons, leur tracé, la lecture de syllabes. Le mot merci et les phrases viendront dans la leçon suivante, quand les signes seront lus sans deviner.';
FOUNDATIONS['Japonais'].steps=['Étape 1 : les 5 voyelles あ い う え お (a i u e o). Dis-les, écris-les, dans cet ordre, trois fois.','Étape 2 : ligne par ligne, dans l’ordre du tableau : K, S, T, N, H, M, Y, R, W. Pour chaque signe : son à voix haute, tracé trait par trait en suivant l’animation, recopie à la main trois fois. Exceptions à repérer dès maintenant : し shi, ち chi, つ tsu, ふ fu.','Étape 3 : signes spéciaux seulement après les 46 : deux points が ざ だ ば, petit cercle ぱ, petits ゃ ゅ ょ combinés, petit っ qui double la consonne suivante, voyelle longue.','Étape 4 : lecture guidée de syllabes et de suites de signes, sans chercher de sens : かき, すし, たこ, なに, はな, みみ, やま, さくら. Lis signe par signe, puis entier.','Étape 5 : contrôle. Lis le tableau en désordre, ligne S puis ligne T. Seulement quand les 46 signes sont lus sans deviner, passe à la leçon suivante : premiers mots, dont ありがとう merci, décomposé signe par signe.'];
FOUNDATIONS['Japonais'].check='Preuve avant tout mot : tu lis les 46 hiragana de base ligne par ligne, tu écris les 5 voyelles et la ligne K de mémoire, et tu sais dire à quoi servent hiragana, katakana, kanji.';
FOUNDATIONS['Russe'].intro='Zéro absolu : aucun mot russe avant l’alphabet. '+FOUNDATIONS['Russe'].intro;
const LESSONS=COURSES;

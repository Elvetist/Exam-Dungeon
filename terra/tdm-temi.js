/* ===================== TERRA DI MEZZO: campagne, stanze e boss ===================== */
/* strat (Strategische Studien) = La Guerra dell'Anello; konf (Konfliktforschung) = Il viaggio della Compagnia */
Object.assign(CAMP_THEME,{strat:'guerra',konf:'compagnia'});
const TF=(t,a,b,l)=>[t,a,b,l];
THEMES.compagnia={label:'Il viaggio della Compagnia',mixBoss:TDM_MIX.compagnia,bosses:TDM_BOSSES.compagnia,mix:12,rooms:[
 {n:'La Contea',floor:TF('grass','#5f9a3c','#58913a','#3e6e28'),wall:['hills','#8fc8f0','#c8e8fa','#3e6e28'],deco:['hobbitholes','fences','flowers','oaks'],fx:'none'},
 {n:'Locanda di Brea',floor:F('wood','#7a4c2a','#704626','#3e2412'),wall:['logs','#7a4a26','#6a3e1e','#2e1a0c'],deco:['fireplace','tavtables','kegs','tavtorches','rug'],fx:'embers',dark:.15},
 {n:'Colle Vento',floor:TF('grass','#6a7a4a','#627244','#44502e'),wall:['hills','#141c36','#2a3460','#2e3a24'],deco:['ruins','campfire','stonesG'],fx:'none',dark:.3},
 {n:'Gran Burrone',floor:F('stone','#b8b09a','#aea690','#7a7462'),wall:['elvenhall','#d8d0b8','#c8c0a6','#7a7462'],deco:['waterfall','elvenarches','elflights','flowers'],fx:'sparkle'},
 {n:'Passo del Caradhras',floor:TF('snow','#e8eef4','#dce4ec','#a8b4c0'),wall:['mountains','#9aa8bc','#c8d4e2','#6a7888'],deco:['snowrocks','pines'],fx:'snow',tint:['#d0e0ff',.1]},
 {n:'Cancelli di Moria',floor:F('cobble','#5a5e66','#52565e','#34383e'),wall:['rock','#3e4248','#4a4e56','#22262a'],deco:['moriagate','darkpool','hollytrees'],fx:'drip',dark:.3},
 {n:'Miniere di Moria',floor:F('stone','#4a4640','#44403a','#2a2824'),wall:['dwarfhall','#4a4640','#3e3a34','#1e1c1a'],deco:['pillars','torches','bones','chasm'],fx:'dust',dark:.45},
 {n:'Ponte di Khazad-dûm',floor:F('stone','#4a3a34','#42342e','#241c18'),wall:['dwarfhall','#3a2e2a','#322824','#180f0c'],deco:['bridge','lava','pillars'],fx:'embers',dark:.3},
 {n:'Lothlórien',floor:TF('leaves','#4e7a4a','#467244','#2e4e2e'),wall:['forest','#1a2a3a','#2a4058','#1e3022'],deco:['mallorns','elflights','flowers'],fx:'sparkle',dark:.2,tint:['#c8e0ff',.08]},
 {n:'Il Grande Fiume',floor:TF('grass','#5a8a4a','#528244','#3a5e30'),wall:['forest','#8fc0e8','#bcdcf4','#2e4a2a'],deco:['river','boats','reeds'],fx:'none'},
 {n:'Paludi Morte',floor:TF('marsh','#4a5a40','#42523a','#2a3426'),wall:['forest','#6a7480','#8a949e','#2a3426'],deco:['marshpools','marshlights','deadtrees'],fx:'fog',dark:.2,tint:['#b0c0a0',.12]},
 {n:"La tana di Shelob",floor:F('dirt','#2e2a2a','#282424','#161414'),wall:['rock','#221e20','#2a2628','#100e0e'],deco:['bigwebs','bones','cocoons'],fx:'drip',dark:.5},
 {n:'Monte Fato',floor:TF('ash','#3a3030','#342a2a','#1e1616'),wall:['mordor','#5a1e14','#a83a1a','#1a1010'],deco:['lavaflow','ashrocks','eyetower'],fx:'embers',dark:.15,tint:['#ff5a2a',.08]}]};
THEMES.guerra={label:"La Guerra dell'Anello",mixBoss:TDM_MIX.guerra,bosses:TDM_BOSSES.guerra,mix:10,rooms:[
 {n:'Edoras',floor:TF('grass','#7a9a48','#729244','#4e6a2e'),wall:['hills','#8fc8f0','#c8e8fa','#4e6a2e'],deco:['goldenhall','horsebanners','fences','flowers'],fx:'none'},
 {n:"Meduseld, il Castello d'Oro",floor:F('wood','#8a6a3a','#806236','#4a361c'),wall:['logs','#7a5a2a','#6e4e24','#3a2810'],deco:['throne','horsebanners','hearthlong','pillarsW','carpet'],fx:'embers',dark:.1},
 {n:'Fosso di Helm',floor:F('stone','#6a6a68','#626260','#3e3e3c'),wall:['battlements','#2a3446','#4a5468','#3a3a38'],deco:['ladders','torches','arrowslits'],fx:'rain',dark:.3},
 {n:'Isengard',floor:TF('ash','#4a4846','#424040','#2a2828'),wall:['isentower','#6a7078','#8a9098','#2a2828'],deco:['pits','furnaces','stumps'],fx:'embers',dark:.2,tint:['#ff8a3d',.05]},
 {n:'Foresta di Fangorn',floor:TF('leaves','#3e5a30','#38522c','#22361c'),wall:['forest','#2a3a2a','#3a4e36','#1a2616'],deco:['oldtrees','moss','mushrooms'],fx:'spores',dark:.3},
 {n:'Osgiliath in rovina',floor:F('cobble','#8a8478','#827c70','#5a554c'),wall:['ruinedcity','#7a8494','#a0aab8','#5a554c'],deco:['ruins','river','rubble'],fx:'dust',dark:.15},
 {n:'Minas Tirith',floor:F('stone','#d8d4cc','#ccc8c0','#9a968e'),wall:['whitecity','#e8e4dc','#d8d4cc','#9a968e'],deco:['whitetree','fountain','banners'],fx:'none'},
 {n:'Campi del Pelennor',floor:TF('grass','#6a7a44','#627240','#46522c'),wall:['whitecity','#8a7a6a','#a89888','#46522c'],deco:['catapults','rubble','horsebanners'],fx:'embers',dark:.15,tint:['#ff8a3d',.06]},
 {n:'Sentieri dei Morti',floor:F('dirt','#2e3436','#282e30','#161a1c'),wall:['rock','#22282a','#2a3032','#101416'],deco:['ghostlights','bones','deadgate'],fx:'fog',dark:.5,tint:['#8affc8',.06]},
 {n:'Ithilien',floor:TF('leaves','#5a7a3a','#527236','#365024'),wall:['forest','#8fc0e8','#bcdcf4','#2e4a22'],deco:['ferns','flowers','waterfall'],fx:'none'},
 {n:'Il Nero Cancello',floor:TF('ash','#3a3634','#343030','#1e1c1a'),wall:['blackgate','#4a2a24','#7a3a2a','#141210'],deco:['ashrocks','spikes'],fx:'embers',dark:.25,tint:['#ff5a2a',.06]},
 {n:'Piana di Gorgoroth',floor:TF('ash','#3e3432','#382e2c','#201a18'),wall:['mordor','#4a1a12','#8a2a14','#141010'],deco:['ashpits','ashrocks','eyetower'],fx:'embers',dark:.2,tint:['#ff5a2a',.06]},
 {n:'Porti Grigi',floor:F('stone','#a8b0b8','#9ea6ae','#6e767e'),wall:['sea','#6a8aa8','#b8cce0'],deco:['elvenship','elflights'],fx:'none',tint:['#d0e0ff',.06]}]};
/* locanda al posto della taverna, armeria degli elfi */
Object.assign(TAVERN,{n:'Locanda',deco:['tavwall','fireplace','barshelf','board','tavtorches','rug','tavtables','kegs','bar','rounddoor']});
Object.assign(ARMORY,{n:'Armeria'});

/* ---- testi ---- */
const TDMT={
 it:{intro:'Ogni materia è una campagna, ogni capitolo un luogo della Terra di Mezzo con il suo boss. Muoviti con WASD, le frecce o il dito: i nemici che ti raggiungono ti interrogano.',hGoal:'Nemici',
  homeH:'Gran Burrone: scegli la tua campagna',homeP:'Ogni pergamena è una campagna, una per materia. Ogni capitolo è una tappa del viaggio, con un boss alla fine.',btnLook:"Personalizza l'eroe",
  lookH:'Il Consiglio di Elrond: prepara il tuo eroe',mapInfo:(d,n)=>`Scegli un capitolo. Sconfiggi i nemici e poi il boss. ${d}/${n} boss sconfitti.`,monLegend:(a,b,c,yn)=>`Nemici: ${a} (risposta multipla), ${b} (${yn?'sì/no':'una parola'}), ${c} (risposta aperta).`,
  mc:'Un orco ti sfida!',short:'Un mannaro ti sfida!',long:'Un Uruk-hai ti sfida!',hat:'Copricapo',outfit:'Vestito',cls:'Classe',race:'Razza',healed:'Recuperi un cuore!',
  perk:{ranger:'Ramingo: conosce le erbe che curano, ogni 5 risposte giuste di fila recupera un cuore.',elfarcher:'Arciere elfico: non manca mai il bersaglio, +50% di punti.',gondor:'Guerriero di Gondor: resistente, parte con 4 cuori invece di 3.',
   rohan:'Cavaliere di Rohan: a cavallo si muove più veloce e schiva meglio.',dwarfw:'Guerriero nanico: duro come la roccia, parte con 4 cuori.',wizard:'Stregone: saggio e paziente, +30% di tempo per rispondere.',burglar:'Scassinatore: trova tesori ovunque, mithril doppio.',
   elfwarrior:'Guerriero elfico: come i Galadhrim al Fosso di Helm, parte con 4 cuori invece di 3.',elfheal:'Guaritore elfico: le sue mani curano, ogni 5 risposte giuste di fila recupera un cuore.',dwarfchamp:'Campione dei Colli Ferrosi: colpi possenti, +50% di punti.',dwarfminer:'Minatore nanico: scava nelle profondità, mithril doppio.',gardener:'Giardiniere della Contea: conosce le erbe e cucina per tutti, ogni 5 risposte giuste di fila recupera un cuore.',hobbitarcher:'Arciere della Contea: piccolo e svelto, si muove più veloce e schiva meglio.'}},
 de:{intro:'Jedes Fach ist eine Kampagne, jedes Kapitel ein Ort in Mittelerde mit eigenem Boss. Bewege dich mit WASD, den Pfeiltasten oder dem Finger: Gegner, die dich erreichen, fragen dich ab.',hGoal:'Gegner',
  homeH:'Bruchtal: Wähle deine Kampagne',homeP:'Jede Schriftrolle ist eine Kampagne, eine pro Fach. Jedes Kapitel ist eine Etappe der Reise mit einem Boss am Ende.',btnLook:'Held anpassen',
  lookH:'Elronds Rat: Rüste deinen Helden aus',mapInfo:(d,n)=>`Wähle ein Kapitel. Besiege die Gegner und dann den Boss. ${d}/${n} Bosse besiegt.`,monLegend:(a,b,c,yn)=>`Gegner: ${a} (Multiple Choice), ${b} (${yn?'Ja/Nein':'ein Wort'}), ${c} (offene Antwort).`,
  mc:'Ein Ork fordert dich heraus!',short:'Ein Warg fordert dich heraus!',long:'Ein Uruk-hai fordert dich heraus!',hat:'Kopfbedeckung',outfit:'Kleidung',cls:'Klasse',race:'Volk',healed:'Du erhältst ein Herz zurück!',
  perk:{ranger:'Waldläufer: kennt heilende Kräuter, alle 5 richtigen Antworten in Folge gibt es ein Herz zurück.',elfarcher:'Elbischer Bogenschütze: verfehlt nie, +50 % Punkte.',gondor:'Krieger Gondors: zäh, startet mit 4 statt 3 Herzen.',
   rohan:'Reiter Rohans: zu Pferd schneller und weicht besser aus.',dwarfw:'Zwergenkrieger: hart wie Fels, startet mit 4 Herzen.',wizard:'Zauberer: weise und geduldig, +30 % Zeit zum Antworten.',burglar:'Meisterdieb: findet überall Schätze, doppeltes Mithril.',
   elfwarrior:'Elbenkrieger: wie die Galadhrim in Helms Klamm, startet mit 4 statt 3 Herzen.',elfheal:'Elbischer Heiler: seine Hände heilen, alle 5 richtigen Antworten in Folge gibt es ein Herz zurück.',dwarfchamp:'Kämpe der Eisenberge: wuchtige Hiebe, +50 % Punkte.',dwarfminer:'Zwergischer Bergmann: gräbt tief, doppeltes Mithril.',gardener:'Gärtner aus dem Auenland: kennt Kräuter und kocht für alle, alle 5 richtigen Antworten in Folge gibt es ein Herz zurück.',hobbitarcher:'Bogenschütze aus dem Auenland: klein und flink, schneller und weicht besser aus.'}},
 fr:{intro:'Chaque matière est une campagne, chaque chapitre un lieu de la Terre du Milieu avec son boss. Déplace-toi avec ZQSD/WASD, les flèches ou le doigt : les ennemis qui t’atteignent t’interrogent.',hGoal:'Ennemis',
  homeH:'Fondcombe : choisis ta campagne',homeP:'Chaque parchemin est une campagne, une par matière. Chaque chapitre est une étape du voyage, avec un boss à la fin.',btnLook:'Personnaliser le héros',
  lookH:'Le Conseil d’Elrond : prépare ton héros',mapInfo:(d,n)=>`Choisis un chapitre. Bats les ennemis, puis le boss. ${d}/${n} boss vaincus.`,monLegend:(a,b,c,yn)=>`Ennemis : ${a} (QCM), ${b} (${yn?'oui/non':'un mot'}), ${c} (réponse ouverte).`,
  mc:'Un orque te défie !',short:'Un warg te défie !',long:'Un Uruk-hai te défie !',hat:'Couvre-chef',outfit:'Tenue',cls:'Classe',race:'Peuple',healed:'Tu récupères un cœur !',
  perk:{ranger:'Rôdeur : connaît les herbes qui soignent, toutes les 5 bonnes réponses d’affilée il récupère un cœur.',elfarcher:'Archer elfe : ne rate jamais sa cible, +50 % de points.',gondor:'Guerrier du Gondor : résistant, commence avec 4 cœurs au lieu de 3.',
   rohan:'Cavalier du Rohan : à cheval, plus rapide et esquive mieux.',dwarfw:'Guerrier nain : dur comme la roche, commence avec 4 cœurs.',wizard:'Magicien : sage et patient, +30 % de temps pour répondre.',burglar:'Cambrioleur : trouve des trésors partout, mithril doublé.',
   elfwarrior:'Guerrier elfe : comme les Galadhrim au Gouffre de Helm, commence avec 4 cœurs au lieu de 3.',elfheal:'Guérisseur elfe : ses mains soignent, toutes les 5 bonnes réponses d’affilée il récupère un cœur.',dwarfchamp:'Champion des Monts du Fer : coups puissants, +50 % de points.',dwarfminer:'Mineur nain : creuse dans les profondeurs, mithril doublé.',gardener:'Jardinier de la Comté : connaît les herbes et cuisine pour tous, toutes les 5 bonnes réponses d’affilée il récupère un cœur.',hobbitarcher:'Archer de la Comté : petit et vif, plus rapide et esquive mieux.'}}};
for(const l of Object.keys(TDMT)){const {perk,...rest}=TDMT[l];Object.assign(T[l],rest)}
const tdmPerk=id=>((TDMT[lang]||TDMT.it).perk[id])||TDMT.it.perk[id]||'';
Object.assign(NM,{
 'Ramingo':['Waldläufer','Rôdeur'],'Arciere elfico':['Elbischer Bogenschütze','Archer elfe'],'Guerriero di Gondor':['Krieger Gondors','Guerrier du Gondor'],'Cavaliere di Rohan':['Reiter Rohans','Cavalier du Rohan'],
 'Guerriero nanico':['Zwergenkrieger','Guerrier nain'],'Stregone':['Zauberer','Magicien'],'Scassinatore':['Meisterdieb','Cambrioleur'],
 'Hobbit':['Hobbit','Hobbit'],'Elfo':['Elb','Elfe'],'Nano':['Zwerg','Nain'],'Uomo':['Mensch','Homme'],
 'Mantello da ramingo':['Waldläufermantel','Cape de rôdeur'],'Ramingo del Nord':['Waldläufer des Nordens','Rôdeur du Nord'],'Armatura del re':['Rüstung des Königs','Armure du roi'],
 'Tunica di Lórien':['Gewand aus Lórien','Tunique de Lórien'],'Armatura elfica':['Elbenrüstung','Armure elfique'],'Mantello elfico':['Elbenmantel','Cape elfique'],
 'Guardia della Cittadella':['Wache der Zitadelle','Garde de la Citadelle'],'Soldato di Gondor':['Soldat Gondors','Soldat du Gondor'],'Cavaliere di Dol Amroth':['Ritter von Dol Amroth','Chevalier de Dol Amroth'],
 'Guardia reale di Rohan':['Königliche Garde Rohans','Garde royale du Rohan'],'Maresciallo del Mark':['Marschall der Mark','Maréchal de la Marche'],
 'Cotta di maglia nanica':['Zwergisches Kettenhemd','Cotte de mailles naine'],'Guerriero di Erebor':['Krieger vom Erebor','Guerrier d’Erebor'],'Armatura dei Colli Ferrosi':['Rüstung der Eisenberge','Armure des Monts du Fer'],
 'Veste grigia':['Graues Gewand','Robe grise'],'Veste blu':['Blaues Gewand','Robe bleue'],'Veste bianca':['Weisses Gewand','Robe blanche'],
 'Gilet da hobbit':['Hobbitweste','Gilet de hobbit'],'Mantello da viaggio':['Reisemantel','Cape de voyage'],'Cotta di mithril':['Mithrilhemd','Cotte de mithril'],
 'Nessuno':['Keiner','Aucun'],'Cappuccio da ramingo':['Waldläuferkapuze','Capuche de rôdeur'],'Cappuccio elfico':['Elbenkapuze','Capuche elfique'],'Cappello a punta':['Spitzhut','Chapeau pointu'],
 'Diadema elfico':['Elbisches Diadem','Diadème elfique'],'Elmo nanico':['Zwergenhelm','Casque nain'],'Elmo di Rohan':['Helm Rohans','Casque du Rohan'],'Elmo di Gondor':['Helm Gondors','Casque du Gondor'],'Corona del re':['Königskrone','Couronne du roi'],
 'Spada da ramingo':['Waldläuferschwert','Épée de rôdeur'],'Arco da ramingo':['Waldläuferbogen','Arc de rôdeur'],'Arco elfico':['Elbenbogen','Arc elfique'],'Spada di Gondor':['Schwert Gondors','Épée du Gondor'],
 'Lancia di Rohan':['Speer Rohans','Lance du Rohan'],'Ascia nanica':['Zwergenaxt','Hache naine'],'Bastone dello stregone':['Zauberstab','Bâton de magicien'],'Pungolo':['Stich','Dard'],
 'Martello nanico':['Zwergenhammer','Marteau nain'],'Corno di Gondor':['Horn Gondors','Cor du Gondor'],'Lama elfica luminosa':['Leuchtende Elbenklinge','Lame elfique lumineuse'],'Spada del re':['Schwert des Königs','Épée du roi'],
 'Il viaggio della Compagnia':['Die Reise der Gefährten','Le voyage de la Communauté'],"La Guerra dell'Anello":['Der Ringkrieg','La Guerre de l’Anneau'],'Locanda':['Gasthaus','Auberge'],'Armeria':['Waffenkammer','Armurerie'],'Consiglio di Elrond':['Elronds Rat','Conseil d’Elrond'],
 'La Contea':['Das Auenland','La Comté'],'Locanda di Brea':['Gasthaus in Bree','Auberge de Bree'],'Colle Vento':['Wetterspitze','Mont Venteux'],'Gran Burrone':['Bruchtal','Fondcombe'],'Passo del Caradhras':['Pass am Caradhras','Col du Caradhras'],
 'Cancelli di Moria':['Tore von Moria','Portes de la Moria'],'Miniere di Moria':['Minen von Moria','Mines de la Moria'],'Ponte di Khazad-dûm':['Brücke von Khazad-dûm','Pont de Khazad-dûm'],'Lothlórien':['Lothlórien','Lothlórien'],
 'Il Grande Fiume':['Der Grosse Strom','Le Grand Fleuve'],'Paludi Morte':['Totensümpfe','Marais des Morts'],"La tana di Shelob":['Kankras Lauer','L’antre d’Arachné'],'Monte Fato':['Schicksalsberg','Montagne du Destin'],
 'Edoras':['Edoras','Edoras'],"Meduseld, il Castello d'Oro":['Meduseld, die Goldene Halle','Meduseld, le Château d’Or'],'Fosso di Helm':['Helms Klamm','Gouffre de Helm'],'Isengard':['Isengart','Isengard'],'Foresta di Fangorn':['Fangornwald','Forêt de Fangorn'],
 'Osgiliath in rovina':['Ruinen von Osgiliath','Ruines d’Osgiliath'],'Minas Tirith':['Minas Tirith','Minas Tirith'],'Campi del Pelennor':['Pelennor-Felder','Champs du Pelennor'],'Sentieri dei Morti':['Pfade der Toten','Chemins des Morts'],
 'Ithilien':['Ithilien','Ithilien'],'Il Nero Cancello':['Das Schwarze Tor','La Porte Noire'],'Piana di Gorgoroth':['Ebene von Gorgoroth','Plateau de Gorgoroth'],'Porti Grigi':['Graue Anfurten','Havres Gris']});

/* ---- musiche originali della Terra di Mezzo: ballata della locanda, viaggio, marcia di guerra ---- */
Object.assign(SONGS,{
 lounge:{bpm:100,spb:4,tracks:[
  {w:.25,v:.09,n:'D5:2 E5:2 F#5:4 A5:4 F#5:4 E5:2 D5:2 B4:4 D5:8 D5:2 E5:2 F#5:4 A5:4 B5:4 A5:2 F#5:2 E5:4 E5:8 G5:4 F#5:2 E5:2 D5:4 B4:4 A4:4 B4:2 D5:2 E5:8 F#5:2 E5:2 D5:4 B4:4 A4:4 D5:12 r:4'},
  {w:.5,v:.03,n:'F#4:16 D4:16 F#4:16 E4:16 D4:16 C#4:16 D4:16 F#4:16'},
  {w:'tri',v:.24,n:'D3:8 A2:8 G2:8 D3:8 D3:8 A2:8 A2:8 E3:8 G2:8 D3:8 A2:8 A2:8 G2:8 A2:8 D3:16'},
  {drum:1,v:.1,n:'k.......s.......'.repeat(8)}]},
 compagnia:{bpm:112,spb:4,tracks:[
  {w:.25,v:.11,n:'A4:4 C5:2 D5:2 E5:4 A5:4 G5:4 E5:2 D5:2 E5:8 A4:4 C5:2 D5:2 E5:4 G5:4 F5:4 E5:2 D5:2 C5:8 D5:4 F5:2 G5:2 A5:4 G5:4 F5:4 E5:4 D5:8 C5:2 D5:2 E5:4 G5:4 E5:4 A4:12 r:4'},
  {w:.5,v:.03,n:'E4:16 E4:16 E4:16 C4:16 D4:16 A3:16 E4:16 E4:16'},
  {w:'tri',v:.26,n:'A2:8 E2:8 G2:8 C3:8 A2:8 E2:8 F2:8 C3:8 D3:8 G2:8 F2:8 G2:8 C3:8 E2:8 A2:16'},
  {drum:1,v:.15,n:'k...s...k.k.s...'.repeat(8)}]},
 guerra:{bpm:96,spb:4,tracks:[
  {w:.5,v:.1,n:'D4:4 D4:2 F4:2 A4:8 G4:4 F4:2 E4:2 F4:8 D4:4 D4:2 F4:2 A4:4 D5:4 C5:4 A4:4 A4:8 Bb4:4 A4:2 G4:2 F4:4 G4:4 A4:4 F4:4 D4:8 E4:4 F4:2 G4:2 A4:4 C#5:4 D5:12 r:4'},
  {w:.25,v:.035,n:'A4:16 Bb4:16 A4:16 A4:16 G4:16 F4:16 E4:16 F4:16'},
  {w:'tri',v:.28,n:'D2:8 A1:8 Bb1:8 F2:8 D2:8 A1:8 F2:8 C2:8 G1:8 D2:8 D2:8 A1:8 A1:8 A1:8 D2:16'},
  {drum:1,v:.2,n:'k.s.k.s.k.s.ksss'.repeat(8)}]}});
if(SONGS.dungeon_boss)SONGS.compagnia_boss=SONGS.dungeon_boss;if(SONGS.castle_boss)SONGS.guerra_boss=SONGS.castle_boss;

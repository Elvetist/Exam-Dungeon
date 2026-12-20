/* ===================== TERRA DI MEZZO: l'eroe ===================== */
/* Classi della Terra di Mezzo. pk = potere del gioco base che la classe usa. */
const TDM_CLS=[
 {id:'ranger',n:'Ramingo',pk:'paladin',w:'rsword'},
 {id:'gondor',n:'Guerriero di Gondor',pk:'knight',w:'gsword'},
 {id:'rohan',n:'Cavaliere di Rohan',pk:'archer',w:'spear'},
 {id:'wizard',n:'Stregone',pk:'mage',w:'staff'},
 {id:'elfarcher',n:'Arciere elfico',pk:'barb',w:'ebow'},
 {id:'elfwarrior',n:'Guerriero elfico',pk:'knight',w:'elfsword'},
 {id:'elfheal',n:'Guaritore elfico',pk:'paladin',w:'elfstaff'},
 {id:'dwarfw',n:'Guerriero nanico',pk:'knight',w:'daxe'},
 {id:'dwarfchamp',n:'Campione dei Colli Ferrosi',pk:'barb',w:'daxe'},
 {id:'dwarfminer',n:'Minatore nanico',pk:'rogue',w:'pickaxe'},
 {id:'burglar',n:'Scassinatore',pk:'rogue',w:'sting'},
 {id:'gardener',n:'Giardiniere della Contea',pk:'paladin',w:'pan'},
 {id:'hobbitarcher',n:'Arciere della Contea',pk:'archer',w:'hbow'}];
const TDM_RACE_OF={ranger:['human'],gondor:['human'],rohan:['human'],wizard:['human'],elfarcher:['elf'],elfwarrior:['elf'],elfheal:['elf'],dwarfw:['dwarf'],dwarfchamp:['dwarf'],dwarfminer:['dwarf'],burglar:['hobbit'],gardener:['hobbit'],hobbitarcher:['hobbit']};
const perkOf=L=>(TDM_CLS.find(c=>c.id===L.cls)||TDM_CLS[0]).pk;
CLASSES.length=0;for(const c of TDM_CLS)CLASSES.push({id:c.id,n:c.n,w:c.w,body:['...CCCC...','..CCCCCC..','.SCCAACCS.','..CCCCCC..','..CC..CC..','..MM..MM..']});

/* ---- razze: hobbit, elfo, nano, uomo ---- */
RACES.length=0;RACES.push(
 {id:'hobbit',n:'Hobbit',head:['...RRRR...','..RRRRRR..','..RSSSSR..','..SESSES..','..SSSSSS..'],skin:SKIN},
 {id:'elf',n:'Elfo',head:['...RRRR...','..RRRRRR..','S.RSSSSR.S','.SSESSESS.','..SSSSSS..'],skin:['#f8dcc0','#f2c79b','#c9a07a','#b8c8d8']},
 {id:'dwarf',n:'Nano',head:['...RRRR...','..RRRRRR..','..RSSSSR..','..SESSES..','.RRRRRRRR.'],skin:SKIN},
 {id:'human',n:'Uomo',head:['...RRRR...','..RRRRRR..','..RSSSSR..','..SESSES..','..SSSSSS..'],skin:SKIN});
HEADS.hobbit={y:0,rows:FACE.map((r,i)=>i===2?'..SSSSSSSSSSSS..':r)};
RSKIN.hobbit=SKIN2;
/* l'hobbit e il nano sono più bassi (gambe corte); l'hobbit va a piedi nudi, il nano tiene gli stivali */
function tdmBody(rows,hand,L){
  if(L.race==='dwarf'){const r=rows.slice();r.splice(r.length-5,2);r.unshift('.'.repeat(HW),'.'.repeat(HW));return {rows:r,hand:[hand[0],hand[1]+2]}}
  if(L.race!=='hobbit')return {rows,hand};
  const r=rows.slice();const n=r.length;r.splice(n-5,2);
  const feet=(s,fn)=>{const a=[...s];const seg=[];for(let x=0;x<a.length;x++)if(a[x]!=='.'&&(x===0||a[x-1]==='.'))seg.push(x);return fn(a,seg).join('')};
  const m=r.length;
  r[m-2]=feet(r[m-2],(a,seg)=>{for(let x=0;x<a.length;x++)if(a[x]!=='.')a[x]='S';for(const x of seg)a[x]='R';return a});
  r[m-1]=feet(r[m-1],(a,seg)=>{for(let x=0;x<a.length;x++)if(a[x]!=='.')a[x]='S';const ends=[];for(let x=0;x<a.length;x++)if(a[x]==='S'&&(a[x+1]||'.')==='.')ends.push(x);
    if(seg[0]>0)a[seg[0]-1]='S';if(ends.length>1&&ends[1]+1<a.length)a[ends[1]+1]='S';for(const x of seg)a[x+1]='n';return a});
  r.unshift('.'.repeat(HW),'.'.repeat(HW));return {rows:r,hand:[hand[0],hand[1]+2]}}

/* ---- vestiti: tre per classe, il terzo si compra con le monete ---- */
const BO=JSON.parse(JSON.stringify(OUTFITS));
const emb=(rows,ch='L')=>rows.map((r,i)=>i===2||i===3?r.slice(0,7)+ch+ch+r.slice(9):i===4?r.slice(0,6)+ch+ch+ch+ch+r.slice(10):r);
const nomask=o=>{const c={...o};delete c.mask;return c};
for(const k of Object.keys(OUTFITS))delete OUTFITS[k];
Object.assign(OUTFITS,{
 ranger:[{n:'Mantello da ramingo',cape:1,rows:BO.archer[0].rows,pal:{C:'#4a5a3a',M:'#5a3a22',A:'#9aa0a8'}},
  {n:'Ramingo del Nord',rows:BO.rogue[1].rows,pal:{C:'#3e3a34',L:'#6a5a48',A:'#c0c8d0',D:'#2a2622'}},
  {n:'Armatura del re',c:60,cape:1,rows:emb(BO.knight[0].rows),pal:{C:'#1e2026',G:'#c8cfda',L:'#f4f4f0',D:'#3a3e48'}}],
 elfarcher:[{n:'Tunica di Lórien',back:QUIVER,rows:BO.archer[2].rows,pal:{C:'#5a7a5a',A:'#d8d0a0',M:'#6a5a3a'}},
  {n:'Armatura elfica',back:QUIVER,rows:BO.paladin[0].rows,pal:{C:'#7a5a22',G:'#d8b860',Y:'#f0d890'}},
  {n:'Mantello elfico',c:40,cape:1,back:QUIVER,rows:BO.archer[2].rows,pal:{C:'#7a8a7a',A:'#d8e0d0',D:'#56645a'}}],
 gondor:[{n:'Guardia della Cittadella',rows:emb(BO.knight[0].rows),pal:{C:'#1e2026',L:'#f4f4f0'}},
  {n:'Soldato di Gondor',rows:emb(BO.knight[1].rows),pal:{C:'#2a2c34',L:'#f4f4f0'}},
  {n:'Cavaliere di Dol Amroth',c:60,rows:emb(BO.knight[2].rows,'c'),pal:{C:'#2f4f8a',G:'#d8dee8',c:'#ffffff'}}],
 rohan:[{n:'Cavaliere di Rohan',rows:BO.paladin[1].rows,pal:{L:'#3e6a32',A:'#e0b84a',C:'#3e6a32'}},
  {n:'Guardia reale di Rohan',rows:BO.paladin[0].rows,pal:{C:'#3e6a32',G:'#b8a070'}},
  {n:'Maresciallo del Mark',c:60,cape:1,rows:BO.paladin[2].rows,pal:{C:'#8a2a22',D:'#6a1e18'}}],
 dwarfw:[{n:'Cotta di maglia nanica',rows:BO.knight[1].rows,pal:{C:'#6a3a22',A:'#e0b030'}},
  {n:'Guerriero di Erebor',rows:BO.barb[1].rows,pal:{C:'#5a4a3a',M:'#4a3020',Y:'#e0b030'}},
  {n:'Armatura dei Colli Ferrosi',c:60,rows:BO.knight[2].rows,pal:{C:'#8a2a22',G:'#9aa0a8',O:'#5a2a20'}}],
 wizard:[{n:'Veste grigia',rows:BO.mage[0].rows,pal:{C:'#8a8c92',A:'#5a5c62',Y:'#b8b8b8'}},
  {n:'Veste blu',rows:BO.mage[0].rows,pal:{C:'#3a5a9a',A:'#22325a',Y:'#c8c8d8'}},
  {n:'Veste bianca',c:60,rows:BO.mage[2].rows,pal:{C:'#eeeeea',A:'#c8c8c0',Y:'#ffffff',D:'#b8b8b0'}}],
 burglar:[{n:'Gilet da hobbit',rows:BO.rogue[1].rows,pal:{L:'#e8dcc0',C:'#c8a040',A:'#7a4a2a',D:'#4a6a3a'}},
  {n:'Mantello da viaggio',...nomask(BO.rogue[0]),pal:{C:'#5a6a3a',D:'#3e4a28'}},
  {n:'Cotta di mithril',c:80,rows:BO.knight[1].rows,pal:{q:'#eef4ff',z:'#a8b8d0',C:'#c8d4e8',M:'#7a5a3a'}}],
 elfwarrior:[{n:'Armatura dei Galadhrim',cape:1,rows:BO.paladin[0].rows,pal:{C:'#6a4a1a',G:'#d8b860',Y:'#f0d890',D:'#4a3410'}},
  {n:'Cotta elfica',rows:BO.knight[1].rows,pal:{C:'#4a6a5a',A:'#d8c070'}},
  {n:'Armatura di Gran Burrone',c:60,cape:1,rows:BO.knight[2].rows,pal:{C:'#3a5a7a',G:'#d8dee8'}}],
 elfheal:[{n:'Veste di Gran Burrone',rows:BO.mage[0].rows,pal:{C:'#5a6a9a',A:'#d8c070',Y:'#e8e0c0'}},
  {n:'Veste di Lórien',rows:BO.mage[0].rows,pal:{C:'#d8d8c8',A:'#a8b890',Y:'#f0e8c8'}},
  {n:'Manto della Stella del Vespro',c:50,rows:BO.mage[2].rows,pal:{C:'#2a3a6a',A:'#c8c8e8',Y:'#ffffff',D:'#1a2448'}}],
 dwarfchamp:[{n:'Armatura di Dáin',rows:BO.knight[0].rows,pal:{C:'#5a2a1a',G:'#a8a8b0'}},
  {n:'Guerriero dei Colli Ferrosi',rows:BO.barb[1].rows,pal:{C:'#6a2a20',M:'#4a2014',Y:'#e0b030'}},
  {n:'Armatura del Re sotto la Montagna',c:70,rows:BO.knight[2].rows,pal:{C:'#2a2a34',G:'#e0b030',O:'#8a6a20'}}],
 dwarfminer:[{n:'Grembiule da minatore',rows:BO.barb[1].rows,pal:{C:'#5a4030',M:'#3a2818',Y:'#c8a040'}},
  {n:'Tunica di Moria',rows:BO.rogue[1].rows,pal:{L:'#8a7a5a',C:'#5a5a62',A:'#c8a040',D:'#3a3a40'}},
  {n:'Cotta di mithril nanica',c:80,rows:BO.knight[1].rows,pal:{q:'#eef4ff',z:'#a8b8d0',C:'#c8d4e8',M:'#5a3a22'}}],
 gardener:[{n:'Panciotto da giardiniere',rows:BO.rogue[1].rows,pal:{L:'#e8dcc0',C:'#6a8a3a',A:'#7a4a2a',D:'#4a3a2a'}},
  {n:'Abiti da viaggio',...nomask(BO.rogue[0]),pal:{C:'#7a6a4a',D:'#4a3e2a'}},
  {n:'Abito della festa',c:40,rows:BO.rogue[1].rows,pal:{L:'#f4ecd8',C:'#c84a3a',A:'#e0b84a',D:'#2a4a6a'}}],
 hobbitarcher:[{n:'Casacca della Contea',back:QUIVER,rows:BO.archer[0].rows,pal:{C:'#5a7a3a',M:'#5a3a22',A:'#c8a070'}},
  {n:'Casacca della Terra di Buck',back:QUIVER,rows:BO.archer[2].rows,pal:{C:'#8a5a2a',A:'#e0c890',M:'#5a3a22'}},
  {n:'Mantello grigio di Lórien',c:40,cape:1,back:QUIVER,rows:BO.archer[2].rows,pal:{C:'#7a8a7a',A:'#d8e0d0',D:'#56645a'}}]});
const fitOf=L=>{const a=OUTFITS[L.cls]||OUTFITS.ranger;return a[L.outfit|0]||a[0]};
function tdmOutfits(){const arr=OUTFITS[look.cls]||OUTFITS.ranger;
  return `<div class="opt"><span>${esc(tr('outfit'))}</span><div class="sw">${arr.map((o,i)=>{const id=look.cls+'_fit'+i,own=!o.c||wallet.owned.includes(id);
    return `<button class="${(look.outfit|0)===i?'sel':''}" data-k="outfit" data-v="${i}"${o.c?` data-c="${o.c}" data-own="${id}"`:''}>${esc(nm(o.n))}${own?'':' · '+esc(tr('cost')(o.c))}</button>`}).join('')}</div></div>`}

/* ---- copricapi ---- */
HATS.length=0;HATS.push(...[['none','Nessuno',0],['rhood','Cappuccio da ramingo',0],['elfhood','Cappuccio elfico',15],['wizhat','Cappello a punta',15],['circlet','Diadema elfico',20],
 ['dwarfhelm','Elmo nanico',25],['rohanhelm','Elmo di Rohan',30],['gondorhelm','Elmo di Gondor',35],['galhelm','Elmo dei Galadhrim',30],['starcirclet','Diadema della Stella del Vespro',35],['minerhelm','Elmo da minatore',25],['dainhelm','Elmo di Dáin',30],['strawhat','Cappello di paglia',10],['crown','Corona del re',70]].map(([id,n,c])=>({id,n,c,r:[]})));
const HOOD=HATS2.hood.rows,CIRC=HATS2.circlet.rows;
for(const k of Object.keys(HATS2))delete HATS2[k];
Object.assign(HATS2,{none:null,
 rhood:{y:-1,rows:HOOD},elfhood:{y:-1,rows:HOOD},
 wizhat:{y:-6,rows:['.........HH.....','........HH......','.......HHH......','......HHHH......','......HHHHH.....','.....HHHHHHH....','....AAAAAAAA....','HHHHHHHHHHHHHHHH']},
 circlet:{y:2,rows:['...YYYYcYYYY....'.replace('c','u')]},
 dwarfhelm:{y:-2,rows:['......OOOO......','....OOOOOOOO....','...OOOOOOOOOO...','..OYYYYYYYYYYO..','..OO..OOOO..OO..','.......OO.......']},
 rohanhelm:{y:-4,rows:['........LLL.....','.......LLLLL....','......YLLLLLL...','....YYYYYYY.LL..','...YYGYYYYGYY.L.','...YYYYYYYYYY...','...YY......YY...','...Y........Y...']},
 gondorhelm:{y:-4,rows:['.......GG.......','......GGGG......','.L...GGGGGG...L.','.LL.GGGGGGGG.LL.','..LLGGGGGGGGLL..','...GGGGGGGGGG...','...GG......GG...','...G........G...','...G........G...']},
 galhelm:{y:-4,rows:['.......YY.......','......YYYY......','.....YYYYYY.....','....YYYYYYYY....','...YYLYYYYLYY...','...YY......YY...','...Y........Y...']},
 starcirclet:{y:1,rows:['.......w........','...LLLLuLLLL....']},
 minerhelm:{y:-4,rows:['......YYYY......','.....YwwwwY.....','......YYYY......','.....OOOOOO.....','....OOOOOOOO....','...OOOOOOOOOO...','..MMMMMMMMMMMM..'],},
 dainhelm:{y:-3,rows:['.......GG.......','.....GGGGGG.....','....GGGGGGGG....','...GYYYYYYYYG...','...GG.GGGG.GG...','...GG..GG..GG...']},
 strawhat:{y:-2,rows:['.....FFFFFF.....','....FFFFFFFF....','....WWWWWWWW....','.FFFFFFFFFFFFFF.']},
 crown:{y:-3,rows:['.L............L.','.LL..Y.YY.Y..LL.','..LL.YYYYYY.LL..','....YYcYYcYY....']}});

/* ---- armi ---- */
WEAPONS.length=0;WEAPONS.push(...[['rsword','Spada da ramingo',0,'#c8d0d8'],['rbow','Arco da ramingo',0,'#c8a070'],['ebow','Arco elfico',20,'#f0d890'],['gsword','Spada di Gondor',20,'#e8eef4'],
 ['spear','Lancia di Rohan',20,'#e0b84a'],['daxe','Ascia nanica',20,'#ff9a5a'],['staff','Bastone dello stregone',20,'#e8e8ff'],['sting','Pungolo',25,'#9fe0ff'],['elfsword','Spada elfica',20,'#d8f0ff'],['elfstaff','Bastone di Gran Burrone',25,'#e8f6ff'],['elfspear','Lancia elfica',30,'#d8f0ff'],['pickaxe','Piccone da minatore',20,'#c8cfda'],['greataxe','Ascia a due mani',40,'#ff9a5a'],['pan','Padella di Sam',15,'#9aa0a8'],['hbow','Arco corto da hobbit',20,'#c8a070'],
 ['hammer','Martello nanico',30,'#ffb070'],['horn','Corno di Gondor',35,'#f4ecd8'],['elfblade','Lama elfica luminosa',45,'#7fe8ff'],['kingsword','Spada del re',70,'#ffffff']].map(([id,n,c,col])=>({id,n,c,col,r:['..c..']})));
const BOW=WEAP2.bow.rows;
for(const k of Object.keys(WEAP2))delete WEAP2[k];
Object.assign(WEAP2,{
 rsword:{g:[1,8],rows:['.c.','cwc','cwc','cwc','cwc','cwc','cwc','MMM','.M.','.M.','.O.']},
 elfsword:{g:[1,8],rows:['.w.','wcw','wcw','wcw','wcw','wcw','wcw','YYY','Y.Y','.M.','.Y.']},
 elfstaff:{g:[2,8],rows:['.L.L.','L.w.L','L.u.L','.LuL.','..Y..','..L..','..L..','..L..','..L..','..L..','..L..','..Y..'],},
 elfspear:{g:[1,8],rows:['.w.','wcw','wcw','.c.','YLY','.L.','.L.','.L.','.L.','.L.','.L.','.L.','.Y.']},
 pickaxe:{g:[3,6],rows:['.GGGGG.','GG.W.GG','G..W..G','...W...','...W...','...W...','...M...','...W...'],},
 greataxe:{g:[3,9],rows:['GG.W.GG','GGGWGGG','GwGWGwG','GGGWGGG','GG.W.GG','...W...','...W...','...W...','...W...','...M...','...W...','...Y...']},
 pan:{g:[2,5],rows:['.ooo.','oOOOo','oOwOo','.ooo.','..M..','..M..','..M..']},
 hbow:{g:[1,4],rows:['.W.','W.w','W.w','.Ww','.Ww','.Ww','W.w','W.w','.W.']},
 rbow:{g:[1,5],rows:BOW},
 ebow:{g:[1,6],rows:['.Y.','W.w','W.w','W.w','.Ww','.Ww','.Yw','.Ww','.Ww','W.w','W.w','W.w','.Y.']},
 gsword:{g:[1,9],rows:['.c.','cwc','cwc','cwc','cwc','cwc','cwc','cwc','GGG','.M.','.M.','.G.']},
 spear:{g:[1,8],rows:['.c.','cwc','.c.','.Y.','AWA','.W.','.W.','.W.','.W.','.W.','.W.','.W.','.W.']},
 daxe:{g:[2,8],rows:['GG.GG','GGWGG','GwWwG','GGWGG','.GWG.','..W..','..W..','..W..','..M..','..W..','..Y..']},
 staff:{g:[2,7],rows:['.WW.','W..W','W.uW','..W.','..W.','..W.','..W.','..W.','..W.','..W.','..W.','..W.']},
 sting:{g:[1,6],rows:['.u.','uwu','uwu','uwu','uwu','YuY','.M.','.Y.']},
 hammer:{g:[2,7],rows:['GGGGG','GwGwG','GGGGG','..W..','..W..','..W..','..W..','..M..','..W..','..Y..']},
 horn:{g:[1,3],rows:['B...','BB..','.BBY','..BB','..YB','...B']},
 elfblade:{g:[1,8],rows:['.u.','uwu','uwu','uwu','uwu','uwu','uwu','YuY','.M.','.M.','.Y.']},
 kingsword:{g:[1,10],rows:['.c.','cwc','cwc','cwc','cwc','cwc','cwc','cwc','cwc','YYY','YrY','.M.','.M.','.Y.']}});

/* ---- colori: vestito della classe, cappucci, cappello dello stregone ---- */
function tdmPal(pal,L){
  const f=fitOf(L);if(f.pal)Object.assign(pal,f.pal);
  if(!(f.pal&&f.pal.D))pal.D=shade(pal.C,.62);pal.V=shade(pal.C,.75);
  pal.u='#9fe8ff';
  if(L.hat==='rhood')pal.V='#3e4a34';
  if(L.hat==='elfhood')pal.V='#8a9a88';
  if(L.hat==='wizhat'){pal.H=L.cls==='wizard'?pal.C:'#8a8c92';pal.A=shade(pal.H,.7)}}

/* ---- eroe salvato da una versione precedente: lo riporto su valori validi ---- */
if(!TDM_CLS.some(c=>c.id===look.cls)){look.cls='ranger';look.outfit=0}
if(!RACES.some(r=>r.id===look.race))look.race='human';
if(!WEAPONS.some(w=>w.id===look.weapon))look.weapon=clsOf(look).w;
if(!(look.hat in HATS2))look.hat='rhood';
tdmRaceFix();if(look.race==='hobbit')look.beard='none';
{const f=OUTFITS[look.cls];if(!f[look.outfit|0]||(f[look.outfit|0].c&&!wallet.owned.includes(look.cls+'_fit'+(look.outfit|0))))look.outfit=0}

/* ---- cavaliere di Rohan: in sella al suo cavallo, con mantello e gualdrappa a scelta ---- */
const TDM_COATS={white:{n:'Bianco',b:'#e8e4dc',B:'#8a8478',n2:'#c8c2b6'},bay:{n:'Baio',b:'#8a5230',B:'#2a1a12',n2:'#6e4024'},black:{n:'Morello',b:'#3a3434',B:'#141010',n2:'#2a2424'},
  grey:{n:'Grigio pomellato',b:'#b4b4b8',B:'#5a5a60',n2:'#94949a',dots:'#dcdce0'},chestnut:{n:'Sauro',b:'#b0602a',B:'#ecd2a0',n2:'#8e4a20'}};
const TDM_TACKS={red:{n:'Rossa',u:'#9a2a22',U:'#5a1612',Y:'#e0b84a'},green:{n:'Verde di Rohan',u:'#2e6a3a',U:'#1a4024',Y:'#e8e0c8'},blue:{n:'Blu',u:'#2a4a8a',U:'#182c56',Y:'#d8dce4'},black:{n:'Nera e oro',u:'#24242a',U:'#101014',Y:'#e0b84a'}};
const tdmHorseCache={};
function tdmHorse(L){const co=TDM_COATS[L.horse]?L.horse:'white',ta=TDM_TACKS[L.tack]?L.tack:'red',key=co+'/'+ta;if(tdmHorseCache[key])return tdmHorseCache[key];
  const C=TDM_COATS[co],K=TDM_TACKS[ta],G=Grid(35,27);
  G.ell(15,14,10.5,5.2,'b').tri([[20,12],[24,2],[29,9]],'b').ell(26.5,4,3,2.6,'b').tri([[25,2.5],[33.5,6.5],[28,9]],'b').rect(29,6,33,8,'b').pts([[25,0],[26,0],[27,1]],'b');
  if(C.dots)G.pts([[9,12],[12,15],[16,11],[19,15],[7,16],[22,13],[14,17],[24,10]],'d');
  G.line(20,11,24,1,'B',1).line(5,12,2,22,'B',1).line(4,12,3,20,'B').px(2,23,'B');
  for(const x of [7,10,19,22])G.rect(x,18,x+1,25,'b').rect(x,26,x+1,26,'B');
  G.ell(15,18,8,1.2,'n');
  // gualdrappa con bordo, sella di cuoio con pomo e paletta
  G.rect(8,9,21,15,'u').rect(9,8,20,8,'u').line(8,14,21,14,'Y').rect(8,16,21,16,'U');
  G.rect(9,6,20,8,'s').rect(9,5,10,5,'s').rect(19,4,20,5,'s').line(9,8,20,8,'S').rect(12,10,13,17,'S').px(12,18,'S');
  G.px(27,3,'e').pts([[31,6],[32,7]],'w').px(33,8,'B').line(29,7,22,8,'M');
  return tdmHorseCache[key]=hd(G.rows(),{b:C.b,B:C.B,n:C.n2,d:C.dots||C.b,e:'#10131a',w:'#ffffff',u:K.u,U:K.U,Y:K.Y,M:'#4a2a16',s:'#7a4a24',S:'#3a2210'})}
function tdmMount(c,L){if(L.cls!=='rohan'||L.ride==='none')return c;
  if(L.ride==='side'){/* a piedi, il cavallo accanto condotto per le briglie (come i soldati del treno) */
    const H=tdmHorse(L),hw=H.width,gap=-2,sx=hw+gap,out=document.createElement('canvas');out.width=c.width+2*sx;out.height=Math.max(c.height,H.height);const g=out.getContext('2d');
    const hy=out.height-H.height-1,cy=out.height-c.height;g.drawImage(H,0,hy);g.drawImage(c,sx,cy);
    g.fillStyle='#3a2210';const bx=hw-4,by=hy+8,tx=sx+3,ty=cy+c.height-9;for(let k=0;k<=10;k++){g.fillRect(Math.round(bx+(tx-bx)*k/10),Math.round(by+(ty-by)*k/10+Math.sin(k/10*Math.PI)*2),1,1)}
    out.trimW=sx+c.width;out.trimX=0;return out}
  /* il cavaliere in sella: busto sopra la sella, una gamba lungo il fianco, il resto del corpo nascosto dal cavallo */
  const H=tdmHorse(L),hw=H.width,hh=H.height,cut=Math.round(c.height*.7),seatX=15,seatY=7;
  const ox=Math.max(0,Math.round(c.width/2)-seatX),top=Math.max(0,cut-seatY);
  const out=document.createElement('canvas');out.width=Math.max(hw+ox,c.width);out.height=top+hh;const g=out.getContext('2d');
  const hx=ox,hy=top,rx=hx+seatX-Math.round(c.width/2),ry=hy+seatY-cut;
  g.drawImage(H,hx,hy);
  g.drawImage(c,0,0,c.width,cut,rx,ry,c.width,cut);
  // contorno scuro alla vita: separa bene il cavaliere dalla sella
  const tmp=document.createElement('canvas');tmp.width=c.width;tmp.height=1;const tg=tmp.getContext('2d');tg.drawImage(c,0,cut-1,c.width,1,0,0,c.width,1);
  const px=tg.getImageData(0,0,c.width,1).data;g.fillStyle='#10131a';for(let x=0;x<c.width;x++)if(px[x*4+3]>0)g.fillRect(rx+x,hy+seatY,1,1);
  // gamba con lo stivale lungo il fianco, con il suo contorno
  const legW=3,legX=Math.round(c.width/2)-4,lx=rx+legX-1,ly=hy+seatY+1,lh=c.height-cut-1;
  g.fillStyle='#10131a';g.fillRect(lx-1,ly,legW+2,lh+1);
  g.drawImage(c,legX,cut+1,legW,lh,lx,ly,legW,lh);
  out.trimW=out.width;out.trimX=0;return out}
/* scelta del cavallo nella personalizzazione (solo per il cavaliere di Rohan) */
const TDM_HT={it:['Cavallo','Gualdrappa'],de:['Pferd','Satteldecke'],fr:['Cheval','Tapis de selle']};
const TDM_RIDES={ride:'In sella',side:'Accanto al cavallo',none:'Senza cavallo'};
const TDM_RT={it:'Il cavallo',de:'Das Pferd',fr:'Le cheval'};
function tdmHorsePick(pick){if(look.cls!=='rohan')return'';if(!look.horse)look.horse='white';if(!look.tack)look.tack='red';if(!TDM_RIDES[look.ride])look.ride='ride';
  const r=pick('ride',Object.entries(TDM_RIDES).map(([id,n])=>({id,n})),TDM_RT[lang]);if(look.ride==='none')return r;
  return r+pick('horse',Object.entries(TDM_COATS).map(([id,o])=>({id,n:o.n})),TDM_HT[lang][0])+pick('tack',Object.entries(TDM_TACKS).map(([id,o])=>({id,n:o.n})),TDM_HT[lang][1])}
/* classi legate alle razze, come nei libri */
const TDM_ONLY={it:'Per questa classe solo: ',de:'Für diese Klasse nur: ',fr:'Pour cette classe seulement : '};
function tdmRaceFix(){const ok=TDM_RACE_OF[look.cls];if(!ok||ok.includes(look.race))return;look.race=ok[0];
  if(look.race==='dwarf'&&look.beard==='none')look.beard='long';if(look.race==='hobbit'&&look.hairSt==='short')look.hairSt='curly';if(look.race!=='dwarf'&&look.race!=='human')look.beard='none'}
function tdmRacePick(){return `<div class="opt"><span>${tr('race')}</span><div class="sw">${RACES.map(it=>`<button class="${look.race===it.id?'sel':''}" data-k="race" data-v="${it.id}">${esc(nm(it.n))}</button>`).join('')}</div></div>`}
/* prima la razza, poi le classi di quella razza */
const tdmClsOfRace=r=>CLASSES.filter(c=>(TDM_RACE_OF[c.id]||[r]).includes(r));
function tdmClsPick(){return `<div class="opt"><span>${tr('cls')}</span><div class="sw">${tdmClsOfRace(look.race).map(it=>`<button class="${look.cls===it.id?'sel':''}" data-k="cls" data-v="${it.id}">${esc(nm(it.n))}</button>`).join('')}</div></div>`}
function tdmClsFix(){const ok=tdmClsOfRace(look.race);if(!ok.length||ok.some(c=>c.id===look.cls))return;look.cls=ok[0].id;look.outfit=0;const w=ok[0].w;if(!wallet.owned.includes(w))wallet.owned.push(w);look.weapon=w}
Object.assign(NM,{'Bianco':['Schimmel','Blanc'],'Baio':['Brauner','Bai'],'Morello':['Rappe','Moreau'],'Grigio pomellato':['Apfelschimmel','Gris pommelé'],'Sauro':['Fuchs','Alezan'],
  'Rossa':['Rot','Rouge'],'Verde di Rohan':['Grün Rohans','Vert du Rohan'],'Blu':['Blau','Bleu'],'Nera e oro':['Schwarz und Gold','Noir et or']});
Object.assign(NM,{'Guerriero elfico':['Elbenkrieger','Guerrier elfe'],'Guaritore elfico':['Elbischer Heiler','Guérisseur elfe'],'Minatore nanico':['Zwergischer Bergmann','Mineur nain'],
  'Campione dei Colli Ferrosi':['Kämpe der Eisenberge','Champion des Monts du Fer'],'Giardiniere della Contea':['Gärtner aus dem Auenland','Jardinier de la Comté'],'Arciere della Contea':['Bogenschütze aus dem Auenland','Archer de la Comté'],
  'Spada elfica':['Elbenschwert','Épée elfique'],
  'Armatura dei Galadhrim':['Rüstung der Galadhrim','Armure des Galadhrim'],'Cotta elfica':['Elbisches Kettenhemd','Cotte elfique'],'Armatura di Gran Burrone':['Rüstung aus Bruchtal','Armure de Fondcombe'],
  'Veste di Gran Burrone':['Gewand aus Bruchtal','Robe de Fondcombe'],'Veste di Lórien':['Gewand aus Lórien','Robe de Lórien'],'Manto della Stella del Vespro':['Mantel des Abendsterns','Manteau de l’Étoile du Soir'],
  'Armatura di Dáin':['Dáins Rüstung','Armure de Dáin'],'Guerriero dei Colli Ferrosi':['Krieger der Eisenberge','Guerrier des Monts du Fer'],'Armatura del Re sotto la Montagna':['Rüstung des Königs unter dem Berge','Armure du Roi sous la Montagne'],
  'Grembiule da minatore':['Bergmannsschürze','Tablier de mineur'],'Tunica di Moria':['Gewand aus Moria','Tunique de la Moria'],'Cotta di mithril nanica':['Zwergisches Mithrilhemd','Cotte de mithril naine'],
  'Panciotto da giardiniere':['Gärtnerweste','Gilet de jardinier'],'Abiti da viaggio':['Reisekleidung','Habits de voyage'],'Abito della festa':['Festtagsgewand','Habit de fête'],
  'Casacca della Contea':['Auenland-Wams','Casaque de la Comté'],'Casacca della Terra di Buck':['Bockländer Wams','Casaque du Pays-de-Bouc'],'Mantello grigio di Lórien':['Grauer Mantel aus Lórien','Cape grise de Lórien']});
Object.assign(NM,{'Bastone di Gran Burrone':['Stab aus Bruchtal','Bâton de Fondcombe'],'Lancia elfica':['Elbenspeer','Lance elfique'],'Piccone da minatore':['Spitzhacke','Pioche de mineur'],
  'Ascia a due mani':['Zweihandaxt','Hache à deux mains'],'Padella di Sam':['Sams Bratpfanne','Poêle de Sam'],'Arco corto da hobbit':['Kurzer Hobbitbogen','Arc court de hobbit'],
  'Elmo dei Galadhrim':['Helm der Galadhrim','Casque des Galadhrim'],'Diadema della Stella del Vespro':['Diadem des Abendsterns','Diadème de l’Étoile du Soir'],'Elmo da minatore':['Bergmannshelm','Casque de mineur'],
  'Elmo di Dáin':['Dáins Helm','Casque de Dáin'],'Cappello di paglia':['Strohhut','Chapeau de paille']});
Object.assign(NM,{'In sella':['Im Sattel','En selle'],'Accanto al cavallo':['Neben dem Pferd','À côté du cheval'],'Senza cavallo':['Ohne Pferd','Sans cheval']});

/* ===================== TERRA DI MEZZO: l'eroe ===================== */
/* Classi della Terra di Mezzo. pk = potere del gioco base che la classe usa. */
const TDM_CLS=[
 {id:'ranger',n:'Ramingo',pk:'paladin',w:'rsword'},
 {id:'elfarcher',n:'Arciere elfico',pk:'barb',w:'ebow'},
 {id:'gondor',n:'Guerriero di Gondor',pk:'knight',w:'gsword'},
 {id:'rohan',n:'Cavaliere di Rohan',pk:'archer',w:'spear'},
 {id:'dwarfw',n:'Guerriero nanico',pk:'knight',w:'daxe'},
 {id:'wizard',n:'Stregone',pk:'mage',w:'staff'},
 {id:'burglar',n:'Scassinatore',pk:'rogue',w:'sting'}];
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
/* l'hobbit è più basso (gambe corte) e va a piedi nudi, con i piedi grandi e pelosi */
function tdmBody(rows,hand,L){if(L.race!=='hobbit')return {rows,hand};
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
  {n:'Cotta di mithril',c:80,rows:BO.knight[1].rows,pal:{q:'#eef4ff',z:'#a8b8d0',C:'#c8d4e8',M:'#7a5a3a'}}]});
const fitOf=L=>{const a=OUTFITS[L.cls]||OUTFITS.ranger;return a[L.outfit|0]||a[0]};
function tdmOutfits(){const arr=OUTFITS[look.cls]||OUTFITS.ranger;
  return `<div class="opt"><span>${esc(tr('outfit'))}</span><div class="sw">${arr.map((o,i)=>{const id=look.cls+'_fit'+i,own=!o.c||wallet.owned.includes(id);
    return `<button class="${(look.outfit|0)===i?'sel':''}" data-k="outfit" data-v="${i}"${o.c?` data-c="${o.c}" data-own="${id}"`:''}>${esc(nm(o.n))}${own?'':' · '+esc(tr('cost')(o.c))}</button>`}).join('')}</div></div>`}

/* ---- copricapi ---- */
HATS.length=0;HATS.push(...[['none','Nessuno',0],['rhood','Cappuccio da ramingo',0],['elfhood','Cappuccio elfico',15],['wizhat','Cappello a punta',15],['circlet','Diadema elfico',20],
 ['dwarfhelm','Elmo nanico',25],['rohanhelm','Elmo di Rohan',30],['gondorhelm','Elmo di Gondor',35],['crown','Corona del re',70]].map(([id,n,c])=>({id,n,c,r:[]})));
const HOOD=HATS2.hood.rows,CIRC=HATS2.circlet.rows;
for(const k of Object.keys(HATS2))delete HATS2[k];
Object.assign(HATS2,{none:null,
 rhood:{y:-1,rows:HOOD},elfhood:{y:-1,rows:HOOD},
 wizhat:{y:-6,rows:['.........HH.....','........HH......','.......HHH......','......HHHH......','......HHHHH.....','.....HHHHHHH....','....AAAAAAAA....','HHHHHHHHHHHHHHHH']},
 circlet:{y:2,rows:['...YYYYcYYYY....'.replace('c','u')]},
 dwarfhelm:{y:-2,rows:['......OOOO......','....OOOOOOOO....','...OOOOOOOOOO...','..OYYYYYYYYYYO..','..OO..OOOO..OO..','.......OO.......']},
 rohanhelm:{y:-4,rows:['........LLL.....','.......LLLLL....','......YLLLLLL...','....YYYYYYY.LL..','...YYGYYYYGYY.L.','...YYYYYYYYYY...','...YY......YY...','...Y........Y...']},
 gondorhelm:{y:-4,rows:['.......GG.......','......GGGG......','.L...GGGGGG...L.','.LL.GGGGGGGG.LL.','..LLGGGGGGGGLL..','...GGGGGGGGGG...','...GG......GG...','...G........G...','...G........G...']},
 crown:{y:-3,rows:['.L............L.','.LL..Y.YY.Y..LL.','..LL.YYYYYY.LL..','....YYcYYcYY....']}});

/* ---- armi ---- */
WEAPONS.length=0;WEAPONS.push(...[['rsword','Spada da ramingo',0,'#c8d0d8'],['rbow','Arco da ramingo',0,'#c8a070'],['ebow','Arco elfico',20,'#f0d890'],['gsword','Spada di Gondor',20,'#e8eef4'],
 ['spear','Lancia di Rohan',20,'#e0b84a'],['daxe','Ascia nanica',20,'#ff9a5a'],['staff','Bastone dello stregone',20,'#e8e8ff'],['sting','Pungiglione elfico',25,'#9fe0ff'],
 ['hammer','Martello nanico',30,'#ffb070'],['horn','Corno di Gondor',35,'#f4ecd8'],['elfblade','Lama elfica luminosa',45,'#7fe8ff'],['kingsword','Spada del re',70,'#ffffff']].map(([id,n,c,col])=>({id,n,c,col,r:['..c..']})));
const BOW=WEAP2.bow.rows;
for(const k of Object.keys(WEAP2))delete WEAP2[k];
Object.assign(WEAP2,{
 rsword:{g:[1,8],rows:['.c.','cwc','cwc','cwc','cwc','cwc','cwc','MMM','.M.','.M.','.O.']},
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
{const f=OUTFITS[look.cls];if(!f[look.outfit|0]||(f[look.outfit|0].c&&!wallet.owned.includes(look.cls+'_fit'+(look.outfit|0))))look.outfit=0}

/* ---- cavaliere di Rohan: cavallo condotto per le redini ---- */
const TDM_HORSE=(()=>{const G=Grid(26,22);
  G.ell(11,12,8.4,4.2,'b').tri([[15,10],[18,1],[22,7]],'b').ell(19.5,3,2.6,2.4,'b').tri([[18,2],[25,6],[21,7]],'b').rect(22,5,25,7,'b').pts([[18,0],[19,0],[20,0]],'b');
  G.line(15,9,18,0,'B',1).line(3,10,1,18,'B',1).px(2,10,'B');
  for(const x of [5,8,14,17])G.rect(x,15,x+1,20,'b').rect(x,21,x+1,21,'B');
  G.px(20,3,'e').pts([[23,5],[24,6]],'w').px(25,7,'B').rect(7,5,15,9,'u').rect(8,4,14,4,'u').line(7,7,15,7,'Y').rect(10,10,12,15,'U').rect(11,5,11,9,'Y');
  return hd(G.rows(),{b:'#e8e4dc',B:'#8a8478',e:'#10131a',w:'#ffffff',u:'#3e6a32',U:'#2a4a22',Y:'#e0b84a'})})();
function tdmMount(c,L){if(L.cls!=='rohan')return c;
  const hw=TDM_HORSE.width,ov=-1,W2=c.width+2*(hw-ov),out=document.createElement('canvas');out.width=W2;out.height=c.height;const g=out.getContext('2d');
  g.drawImage(TDM_HORSE,0,c.height-TDM_HORSE.height-1);const sx=hw-ov;g.drawImage(c,sx,0);
  g.fillStyle='#5a3a22';const hx=hw-3,hy=c.height-TDM_HORSE.height+9,tx=sx+3,ty=c.height-9;for(let i=0;i<=8;i++){g.fillRect(Math.round(hx+(tx-hx)*i/8),Math.round(hy+(ty-hy)*i/8+Math.sin(i/8*Math.PI)*2),1,1)}
  out.trimW=sx+c.width;out.trimX=0;return out}

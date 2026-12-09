/* ===================== STRATO MILITARE: il soldato ===================== */
/* Funzioni dell'esercito svizzero. pk = potere del gioco base che la funzione usa. beret = colore del berretto. */
const MIL_CLS=[
 {id:'fant',n:'Fanteria',pk:'knight',w:'stgw',beret:'#3d5a2a'},
 {id:'mech',n:'Truppe meccanizzate',pk:'knight',w:'stgw',beret:'#1c1d20'},
 {id:'art',n:'Artiglieria',pk:'barb',w:'stgw',beret:'#a3262b'},
 {id:'genio',n:'Genio',pk:'knight',w:'shovel',beret:'#1c1d20'},
 {id:'salv',n:'Truppe di salvataggio',pk:'paladin',w:'stgw',beret:'#d9772b'},
 {id:'dca',n:'Difesa contraerea',pk:'barb',w:'stinger',beret:'#1f2e58'},
 {id:'avi',n:'Forze aeree',pk:'archer',w:'pist',beret:'#1f2e58'},
 {id:'san',n:'Truppe sanitarie',pk:'paladin',w:'medkit',beret:'#6fa6d8'},
 {id:'log',n:'Logistica',pk:'rogue',w:'stgw',beret:'#6c2138'},
 {id:'treno',n:'Soldati del treno',pk:'archer',w:'stgw',beret:'#6c2138'},
 {id:'pm',n:'Polizia militare',pk:'rogue',w:'baton',beret:'#5b5f66'},
 {id:'cond',n:'Aiuto alla condotta',pk:'mage',w:'radio',beret:'#1c1d20'},
 {id:'cyber',n:'Cyber',pk:'mage',w:'laptop',beret:'#1c1d20'}];
const perkOf=L=>(MIL_CLS.find(c=>c.id===L.cls)||MIL_CLS[0]).pk;
CLASSES.length=0;for(const c of MIL_CLS)CLASSES.push({id:c.id,n:c.n,w:c.w,body:['...CCCC...','..CCCCCC..','.SCCAACCS.','..CCCCCC..','..CC..CC..','..oo..oo..']});

/* ---- uniformi: griglia 16x12 sotto la testa. C = stoffa (mimetica se camo), K = cinturone, o = scarponi ---- */
const UNI=['......SSSS......','...CCCCCCCCCC...','..CCCDDCCDDCCC..','.CC.CCCCCCCC.CC.','.CC.CCCCCCCC.CC.','.CC.KKKKKKKK.SS.','.SS.CCCCCCCC....','....CCCCCCCC....','....CCC..CCC....','....CCC..CCC....','....ooo..ooo....','...oooo..oooo...'];
const paint=(rows,marks)=>{const g=rows.map(r=>[...r]);for(const [y,x0,s] of marks)[...s].forEach((ch,i)=>{if(ch!==' ')g[y][x0+i]=ch});return g.map(r=>r.join(''))};
const CAMO={taz:{C:'#8b9567',T:'#4a6838',X:'#6d5133',J:'#26261f',f:[45,70,88],cw:2,ch:2},
 mbas:{C:'#b7a680',T:'#6e744f',X:'#8f7550',J:'#4b3a29',f:[42,68,90],cw:2,ch:3},
 snow:{C:'#e9edf0',T:'#c4cbd3',X:'#d3d9df',J:'#9ba5af',f:[62,82,95],cw:2,ch:2}};
const VEST=[[1,5,'uuuuuu'],[2,4,'uuuuuuuu'],[3,4,'uUUuuUUu'],[4,4,'uUUuuUUu']];
const SPECIAL={
 fant:{n:'Giubbotto tattico',camo:'taz',rows:paint(UNI,VEST)},
 mech:{n:'Tuta da carrista',pal:{C:'#3c4035'},rows:paint(UNI,[[1,7,'qq'],[2,7,'qq'],[3,7,'qq'],[4,7,'qq'],[2,4,'Y'],[5,4,'oooooooo']])},
 art:{n:'Con binocolo',camo:'taz',rows:paint(UNI,[[1,6,'K  K'],[2,6,'K  K'],[3,6,'gggg'],[4,6,'gssg']])},
 genio:{n:'Imbracatura e attrezzi',camo:'taz',rows:paint(UNI,[[1,4,'K      K'],[2,5,'K    K'],[3,6,'K  K'],[4,5,'MM  MM'],[6,4,'M      M']])},
 salv:{n:'Giubbotto ad alta visibilità',camo:'taz',rows:paint(UNI,[[1,5,'iiiiii'],[2,4,'iiiiiiii'],[3,4,'wwwwwwww'],[4,4,'iiiiiiii']])},
 dca:{n:'Mimetica invernale',camo:'snow',rows:paint(UNI,[[5,4,'CCCCCCCC'],[10,4,'CCC  CCC']])},
 avi:{n:'Tuta di volo',pal:{C:'#5d6751'},rows:paint(UNI,[[1,7,'qq'],[2,4,'Y'],[2,11,'r'],[3,7,'qq'],[4,7,'qq'],[5,4,'KKKKKKKK'],[7,4,'D'],[7,11,'D']])},
 san:{n:'Pettorina con croce rossa',camo:'taz',rows:paint(UNI,[[1,5,'wwwwww'],[2,4,'wwwrrwww'],[3,4,'wwrrrrww'],[4,4,'wwwrrwww']])},
 log:{n:'Tuta da lavoro',pal:{C:'#55603f'},rows:paint(UNI,[[1,7,'qq'],[3,7,'qq'],[4,7,'qq'],[2,4,'DD'],[2,10,'DD'],[7,4,'DD'],[7,10,'DD']])},
 treno:{n:'Mantella da cavaliere',camo:'taz',cape:1,rows:paint(UNI,[[1,3,'KK'],[1,11,'KK'],[10,4,'MMM'],[10,9,'MMM'],[11,3,'MMMM'],[11,9,'MMMM']])},
 pm:{n:'Giubbotto MP',camo:'taz',rows:paint(UNI,[[1,5,'oooooo'],[2,4,'oooooooo'],[3,4,'wwwwwwww'],[4,4,'oooooooo']])},
 cond:{n:'Con radio a spalla',camo:'taz',back:{y:-4,rows:Array.from({length:14},(_,i)=>i<12?'............K...':'...........KKK..')},rows:paint(UNI,[[1,11,'KK'],[2,11,'K'],[3,10,'K'],[4,9,'uu']])},
 cyber:{n:'Giacca softshell',pal:{C:'#3b404a'},rows:paint(UNI,[[1,7,'qq'],[2,4,'c'],[3,7,'qq'],[4,7,'qq'],[5,4,'KKKKKKKK']])}};
const DRESS=paint(UNI,[[1,7,'LL'],[2,7,'KK'],[3,7,'KK'],[4,5,'q    q'],[5,4,'CCCCCCCC'],[2,5,'D'],[2,10,'D'],[10,4,'ooo'],[10,9,'ooo']]);
const MBASR=paint(UNI,[[2,4,'CDDCCDDC'],[3,4,'CDDCCDDC'],[4,4,'CCCCCCCC'],[6,4,'D      D']]);
for(const k of Object.keys(OUTFITS))delete OUTFITS[k];
for(const c of MIL_CLS)OUTFITS[c.id]=[
 {n:'Tenuta da combattimento TAZ 90',camo:'taz',rows:UNI},
 SPECIAL[c.id],
 {n:"Tenuta d'uscita",c:40,pal:{C:'#6f7663'},rows:DRESS},
 {n:'MBAS (nuova mimetica)',c:80,camo:'mbas',rows:MBASR}];
const fitOf=L=>{const a=OUTFITS[L.cls]||OUTFITS.fant;return a[L.outfit|0]||a[0]};
function milPal(pal,L){
  Object.assign(pal,{K:'#2b2c26',N:'#4f5a3a',U:'#3b4430',g:'#383d46',h:'#6b727d',u:'#56603d',i:'#ff8a2a',j:'#c9b68c',s:'#a3abb6',
    T:'#4a6838',X:'#6d5133',J:'#26261f'});
  const f=fitOf(L);if(f.camo){const cm=CAMO[f.camo];Object.assign(pal,{C:cm.C,T:cm.T,X:cm.X,J:cm.J})}
  if(f.pal)Object.assign(pal,f.pal);
  pal.D=shade(pal.C,.62);pal.V=shade(pal.C,.75);
  if(L.hat==='beret')pal.H=(MIL_CLS.find(c=>c.id===L.cls)||MIL_CLS[0]).beret}
function milCamo(rows,L){const f=fitOf(L);if(!f.camo)return rows;const cm=CAMO[f.camo];
  const hsh=(a,b)=>{let h=(a*374761393+b*668265263+(f.camo==='mbas'?97:13))|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)%100};
  return rows.map((r,y)=>[...r].map((ch,x)=>{if(ch!=='C')return ch;const v=hsh(Math.floor((x+(Math.floor(y/cm.ch)%2))/cm.cw),Math.floor(y/cm.ch));
    return v<cm.f[0]?'C':v<cm.f[1]?'T':v<cm.f[2]?'X':'J'}).join(''))}
function milOutfits(){const arr=OUTFITS[look.cls]||OUTFITS.fant;
  return `<div class="opt"><span>${esc(tr('outfit'))}</span><div class="sw">${arr.map((o,i)=>{const own=!o.c||wallet.owned.includes('fit'+i);
    return `<button class="${(look.outfit|0)===i?'sel':''}" data-k="outfit" data-v="${i}"${o.c?` data-c="${o.c}" data-own="fit${i}"`:''}>${esc(nm(o.n))}${own?'':' · '+esc(tr('cost')(o.c))}</button>`}).join('')}</div></div>`}

/* ---- copricapi ---- */
HATS.length=0;HATS.push(...[['none','Nessuno',0],['beret','Berretto della funzione',0],['cap','Berretto con visiera',0],['wool','Berretto di lana',10],['helm','Elmo da combattimento',15],
 ['headset','Cuffie',20],['pilot','Casco da pilota',30],['mask','Maschera di protezione',35],['nvg','Elmo con visore notturno',50]].map(([id,n,c])=>({id,n,c,r:[]})));
for(const k of Object.keys(HATS2))delete HATS2[k];
Object.assign(HATS2,{none:null,
 beret:{y:-2,rows:['......HHHHHH....','....HHHHHHHHHH..','...HYYHHHHHHHHH.','...KKKKKKKKKK...']},
 cap:{y:-2,rows:['................','....CCCCCCCC....','...CCCCCCCCCC...','...CCCCCCCCCC...','..DDDDDDDDDDDD..']},
 wool:{y:-2,rows:['.......NN.......','....NNNNNNNN....','...NNNNNNNNNN...','...NUNUNUNUNU...','...NNNNNNNNNN...']},
 helm:{y:-3,rows:['......NNNN......','....NNNNNNNN....','...NNNNNNNNNN...','..NNNNNNNNNNNN..','..NNNNNNNNNNNN..','..UUUUUUUUUUUU..','..U..........U..','...K........K...','...K........K...','....K......K....']},
 headset:{y:-2,rows:['.....KKKKKK.....','....K......K....','...K........K...','...K........K...','..KK........KK..','.KKK........KKK.','.KKK........KKK.','..K..........K..','..K..........K..','...KK.....hh....']},
 pilot:{y:-3,rows:['......GGGG......','....GGGGGGGG....','...GGGGGGGGGG...','..GGGGGGGGGGGG..','..GGGGGGGGGGGG..','..GGKKKKKKKKGG..','..GKccccccccKG..','..GKccccccccKG..','..GG........GG..','..GG........GG..','...G........G...']},
 mask:{y:2,rows:['..KKKKKKKKKKKK..','..KKccKKKKccKK..','..KKccKKKKccKK..','...KKKKKKKKKK...','....KKKhhKKK....','.....KhhhhK.....','......KhhK......']},
 nvg:{y:-3,rows:['......NNNN......','....NNNNNNNN....','...NNNNggNNNN...','..NNNNggggNNNN..','..NNNggggggNNN..','..UUUgcggcgUUU..','..U..gcggcg..U..','...K........K...','...K........K...','....K......K....']}});

/* ---- armi e oggetti ---- */
WEAPONS.length=0;WEAPONS.push(...[['stgw',"Fucile d'assalto 90",0,'#ffd36a'],['pist','Pistola',10,'#ffe08a'],['shovel','Pala da genio',10,'#c9b68c'],['baton','Manganello',10,'#a3abb6'],
 ['medkit','Zaino sanitario',10,'#ff7a7a'],['radio','Radio da campo',15,'#8fe0a0'],['laptop','Computer portatile',15,'#7fe8ff'],['mg','Mitragliatrice',25,'#ffb03d'],
 ['sniper','Fucile di precisione',30,'#e8eef4'],['rocket','Lanciarazzi',40,'#ff7a3d'],['stinger','Missile contraereo',45,'#ffcc3d'],['flag','Bandiera svizzera',60,'#ff4a5a']].map(([id,n,c,col])=>({id,n,c,col,r:['..o..']})));
for(const k of Object.keys(WEAP2))delete WEAP2[k];
Object.assign(WEAP2,{
 stgw:{g:[1,7],rows:['.g..','.g..','.g..','ggg.','ggg.','gggj','gggj','.gg.','.gg.','ggg.','ggg.','ggg.']},
 pist:{g:[1,4],rows:['gg.','gg.','gg.','ggg','.g.','.g.']},
 shovel:{g:[1,8],rows:['sss','sss','sss','.s.','.M.','.M.','.M.','.M.','.M.','MMM']},
 baton:{g:[1,6],rows:['.K.','.K.','.K.','.K.','.K.','.K.','KKK','.K.','.K.']},
 medkit:{g:[2,0],rows:['.KKK.','.K.K.','rrrrr','rrwrr','rwwwr','rrwrr','rrrrr']},
 radio:{g:[1,6],rows:['.K..','.K..','.K..','.K..','uuu.','uhu.','uuu.','uuu.','uuu.']},
 laptop:{g:[1,3],rows:['KKKKK','KcccK','KcccK','KcccK','KKKKK']},
 mg:{g:[2,8],rows:['..g...','..g...','..g...','.ggg..','.ggg..','gggg..','gggguu','.gguu.','.gg...','.ggg..','.ggg..','.ggg..']},
 sniper:{g:[1,9],rows:['.g..','.g..','.g..','.g..','.g..','ggK.','ggK.','ggK.','ggg.','.gg.','ggg.','ggg.','ggg.']},
 rocket:{g:[2,8],rows:['.uuu.','uuuuu','uuuuu','.uuu.','..u..','.uuu.','.uuu.','.uuu.','.uug.','.uuu.','.uuu.','.uuu.']},
 stinger:{g:[2,8],rows:['.uuu.','.uuu.','.uuu.','.uuu.','.uuu.','KuuuK','.uuu.','.uuu.','.uug.','.uuu.','.uuu.','.KKK.']},
 flag:{g:[0,8],rows:['Krrr','Krwr','Kwww','Krwr','Krrr','K...','K...','K...','K...','K...','K...']}});

/* ---- soldato salvato da una versione precedente: lo riporto su valori validi ---- */
if(!MIL_CLS.some(c=>c.id===look.cls)){look.cls='fant';look.outfit=0}
look.race='human';
if(!WEAPONS.some(w=>w.id===look.weapon))look.weapon=clsOf(look).w;
if(!(look.hat in HATS2))look.hat='beret';
{const f=OUTFITS[look.cls];if(!f[look.outfit|0]||(f[look.outfit|0].c&&!wallet.owned.includes('fit'+(look.outfit|0))))look.outfit=0}

/* ---- soldati del treno: cavallo da soma (Franches-Montagnes) condotto per le redini ---- */
const HORSE=(()=>{const G=Grid(26,22);
  G.ell(11,12,8.4,4.2,'b').tri([[15,10],[18,1],[22,7]],'b').ell(19.5,3,2.6,2.4,'b').tri([[18,2],[25,6],[21,7]],'b').rect(22,5,25,7,'b').pts([[18,0],[19,0],[20,0]],'b');
  G.line(15,9,18,0,'B',1).line(3,10,1,18,'B',1).px(2,10,'B');
  for(const x of [5,8,14,17])G.rect(x,15,x+1,20,'b').rect(x,21,x+1,21,'B');
  G.px(20,3,'e').pts([[23,5],[24,6]],'w').px(25,7,'B').rect(7,5,15,9,'u').rect(8,4,14,4,'u').line(7,7,15,7,'K').rect(10,10,12,15,'K').rect(11,5,11,9,'U');
  return hd(G.rows(),{b:'#8a5530',B:'#2e1d10',e:'#10131a',w:'#f2efe6',u:'#56603d',U:'#3b4430',K:'#2b2c26'})})();
function milMount(c,L){if(L.cls!=='treno')return c;
  const hw=HORSE.width,ov=-1,W2=c.width+2*(hw-ov),out=document.createElement('canvas');out.width=W2;out.height=c.height;const g=out.getContext('2d');
  g.drawImage(HORSE,0,c.height-HORSE.height-1);const sx=hw-ov;g.drawImage(c,sx,0);
  g.fillStyle='#2b2c26';const hx=hw-3,hy=c.height-HORSE.height+9,tx=sx+3,ty=c.height-9;for(let i=0;i<=8;i++){g.fillRect(Math.round(hx+(tx-hx)*i/8),Math.round(hy+(ty-hy)*i/8+Math.sin(i/8*Math.PI)*2),1,1)}
  out.trimW=sx+c.width;out.trimX=0;return out}

/* ===================== STRATO MILITARE: il mondo ===================== */
const MILFLOOR={},MILWALL={};
/* ---- nemici (sprite HD con contorno automatico) ---- */
const MILMON={};
(()=>{let G;
 /* sagoma da tiro che cammina */
 G=Grid(18,18);G.ell(8.5,6.5,7.2,6.6,'w').ell(8.5,6.5,5.7,5.2,'a').ell(8.5,6.5,4.4,4,'w').ell(8.5,6.5,2.9,2.6,'a').ell(8.5,6.5,1.6,1.4,'r');
 G.pts([[4,4],[13,4]],'e').line(2,2,5,3,'a').line(15,2,12,3,'a');G.rect(8,13,9,14,'M').line(8,14,5,17,'M').line(9,14,12,17,'M').line(1,8,-1,11,'M').line(16,8,18,11,'M');
 MILMON.target={pal:{w:'#f2efe6',a:'#24262c',r:'#e03a3a',e:'#10131a',M:'#8a5a2c'},rows:G.rows()};
 /* drone quadricottero */
 G=Grid(18,13);G.ell(3.5,1.5,3.3,.9,'q').ell(14.5,1.5,3.3,.9,'q').pts([[3,2],[14,2]],'a').line(4,3,8,6,'g').line(13,3,9,6,'g');
 G.ell(8.5,7,4.2,2.6,'g').ell(8.5,6,3,1,'h').ell(8.5,9.6,1.7,1.4,'a').pts([[8,10],[9,10]],'r').line(5,8,3,12,'a').line(12,8,14,12,'a');
 MILMON.drone={pal:{q:'#d0d6e0',g:'#5a616c',h:'#7f8894',a:'#24262c',r:'#ff4a4a'},rows:G.rows()};
 /* soldato della forza rossa (maschera antigas, nessun volto) */
 MILMON.redsol={pal:{h:'#6a2a2a',a:'#26262b',c:'#ff6a3a',g:'#3d424b',r:'#a83a3a',R:'#7a2a2c',Y:'#ffcc3d'},rows:[
 '......hhhhh.......','.....hhhhhhh......','....hhhhhhhhh.....','....aaaaaaaaa.....','....accaaacca.....','....aaaaaaaaa.....','.....aaagaaa......','......agggga......',
 '...rrrrrrrrrr..g..','..rrrrrrrrrrrr.g..','..rr.rrYrrrr.rag..','..rr.rrrrrrr..ag..','..aa.rrrrrrr..g...','.....aaaaaaaa.....','.....rrrrrrrr.....','.....rrr..rrr.....','.....RRR..RRR.....','....aaaa..aaaa....']};
 /* cane robot */
 G=Grid(19,13);G.rect(3,5,13,8,'g').rect(4,5,12,5,'h').rect(7,6,9,7,'Y').rect(13,2,17,6,'g').rect(14,3,17,4,'r').line(3,5,0,1,'a');
 for(const x of [4,6,11,13])G.rect(x,9,x,12,'a').px(x,9,'h');G.pts([[3,12],[5,12],[10,12],[12,12]],'a');
 MILMON.robodog={pal:{g:'#555c68',h:'#7c8592',a:'#24262c',r:'#ff4a4a',Y:'#ffcc3d'},rows:G.rows()};
 /* virus informatico */
 G=Grid(17,17);for(let k=0;k<8;k++){const a=k*Math.PI/4;G.line(8+Math.cos(a)*5,8+Math.sin(a)*5,8+Math.cos(a)*7.6,8+Math.sin(a)*7.6,'V').px(8+Math.cos(a)*7.8,8+Math.sin(a)*7.8,'v')}
 G.ell(8,8,5.6,5.6,'v').pts([[6,7],[10,7]],'w').pts([[6,8],[10,8]],'e').line(4,5,7,6,'a').line(12,5,9,6,'a').pts([[5,11],[6,10],[7,11],[8,10],[9,11],[10,10],[11,11]],'a').pts([[3,3],[14,4],[2,13],[15,12],[11,2]],'c');
 MILMON.virus={pal:{v:'#3ad06a',V:'#1f8a44',e:'#10131a',a:'#0d3a1c',c:'#c8ffd8',w:'#ffffff'},rows:G.rows()};
 /* robot sentinella */
 G=Grid(18,18);G.rect(3,15,14,17,'a').pts([[5,16],[8,16],[11,16]],'h').rect(4,7,13,14,'g').rect(6,9,11,12,'h').pts([[7,10]],'r').pts([[9,10]],'Y').pts([[7,11],[10,11]],'c');
 G.rect(6,2,11,6,'g').rect(7,4,10,4,'r').line(8,0,8,1,'a').px(8,0,'r').rect(1,8,3,12,'g').rect(14,8,16,12,'g').rect(16,10,17,11,'a');
 MILMON.robot={pal:{g:'#8a929e',h:'#b0b8c4',a:'#2a2e36',r:'#ff4a4a',Y:'#ffcc3d',c:'#7fe8ff'},rows:G.rows()};
 /* elicottero drone */
 G=Grid(20,12);G.line(1,1,17,1,'q').rect(8,2,8,3,'a').ell(8,6,5.2,3,'g').ell(5,5.6,2.2,1.8,'c').line(12,6,18,4,'g',1).ell(18.5,3,1,1.6,'q').line(3,10,13,10,'a').pts([[5,9],[11,9]],'a').line(5,7,11,7,'h');
 MILMON.heli={pal:{q:'#d0d6e0',g:'#7a3a3a',h:'#a85050',a:'#24262c',c:'#9fe0ff'},rows:G.rows()};
 /* blindato leggero */
 G=Grid(21,13);G.rect(2,4,17,9,'g').rect(1,6,19,9,'g').rect(3,4,16,4,'h').rect(7,1,12,3,'g').line(12,2,20,2,'a').rect(15,5,17,6,'c').rect(2,7,18,7,'r');
 for(const x of [4,10,16])G.ell(x,10.5,2,2,'a').px(x,10,'h');
 MILMON.apc={pal:{g:'#6a6f5a',h:'#8a8f76',a:'#24262c',r:'#c83a3a',c:'#9fe0ff'},rows:G.rows()};
})();
/* ---- boss ---- */
(()=>{let G;
 /* carro armato */
 G=Grid(31,24);G.rect(2,17,28,22,'a');for(const x of [5,10,15,20,25])G.ell(x,19.5,2,2,'h').px(x,19,'G');G.line(2,17,28,17,'h');
 G.rect(3,12,27,16,'g').tri([[3,12],[0,16],[3,16]],'g').rect(4,14,26,14,'r').ell(16,9,7.5,3.4,'g').rect(14,5,18,6,'G').rect(12,9,20,9,'r').rect(0,8,9,9,'g').rect(0,7,1,10,'a').line(9,12,23,12,'G');
 BOSS3.tank={pal:{a:'#24262c',h:'#5a606a',g:'#6a6f52',G:'#8a8f70',r:'#ff4a3a'},rows:G.rows()};
 /* mech da combattimento */
 G=Grid(26,28);G.rect(10,0,15,4,'g').rect(11,2,14,2,'c').rect(6,6,19,16,'g').rect(3,5,22,8,'h').ell(12.5,11.5,3.6,2.4,'c').pts([[12,11],[13,11]],'w');
 G.rect(1,7,4,17,'g').rect(1,17,3,22,'a').rect(21,7,24,15,'g').rect(19,1,25,5,'h').pts([[20,2],[22,2],[24,2],[20,4],[22,4],[24,4]],'r');
 G.rect(8,17,17,18,'a').rect(7,19,10,25,'g').rect(15,19,18,25,'g').rect(7,21,10,21,'h').rect(15,21,18,21,'h').rect(5,26,11,27,'a').rect(14,26,20,27,'a').pts([[8,13],[17,13]],'r');
 BOSS3.mech={pal:{g:'#7c8590',h:'#a0a8b4',a:'#2a2e36',c:'#ff5a4a',r:'#ffcc3d',w:'#ffffff'},rows:G.rows()};
 /* generale rosso */
 G=Grid(28,27);G.rect(5,12,22,24,'r').rect(2,13,5,21,'r').rect(22,13,25,21,'r').ell(3.5,22,1.8,1.6,'f').ell(23.5,22,1.8,1.6,'f').rect(4,12,8,13,'Y').rect(19,12,23,13,'Y');
 G.rect(5,19,22,19,'a').rect(12,19,15,19,'Y').rect(13,12,14,24,'R').pts([[9,15],[10,15],[11,15],[9,16],[11,16]],'Y').pts([[10,16]],'c').pts([[17,15],[18,15]],'w').rect(7,25,12,26,'a').rect(15,25,20,26,'a');
 G.ell(13.5,7.5,5,3.8,'f').rect(8,0,19,3,'R').rect(6,4,21,4,'a').rect(12,1,15,2,'Y').rect(9,6,18,7,'a').pts([[10,6],[16,6]],'c').rect(10,9,17,10,'b').line(24,22,27,14,'M');
 BOSS3.general={pal:{R:'#6e1f24',r:'#a3343a',a:'#1e1e22',Y:'#ffcc3d',f:'#f0c49a',b:'#5a3a22',c:'#7fe8ff',w:'#ffffff',M:'#5a3a1e'},rows:G.rows()};
 /* supercomputer IA */
 G=Grid(28,25);G.rect(3,2,24,24,'g').rect(3,2,24,3,'h').rect(7,5,20,13,'a').ell(13.5,9,4.5,3.2,'c').ell(13.5,9,1.8,1.8,'r').px(13,8,'w');
 for(let y=15;y<=22;y+=2){G.rect(5,y,22,y,'h');for(let x=6;x<22;x+=3)G.px(x,y,['Y','u','r','c'][(x+y)%4])}G.line(0,24,4,20,'k').line(27,24,23,20,'k').line(1,24,1,16,'k');
 BOSS3.ai={pal:{g:'#4a505c',h:'#6a7280',a:'#10141c',c:'#38e0ff',r:'#ff3a3a',Y:'#ffcc3d',u:'#3ad06a',w:'#ffffff',k:'#202630'},rows:G.rows()};
 /* elicottero d'attacco */
 G=Grid(32,20);G.line(1,1,27,1,'q').rect(13,2,14,4,'a').ell(14,9,9,4,'g').ell(5,10,3.2,2.6,'g').ell(9,7,3.6,2,'c').rect(21,8,30,9,'g').rect(28,3,30,8,'g').ell(29,2.5,1.2,2,'q');
 G.rect(10,12,19,12,'a').rect(10,13,13,14,'h').rect(16,13,19,14,'h').pts([[10,14],[13,14],[16,14],[19,14]],'r').line(6,17,22,17,'a').pts([[9,16],[18,16]],'a').rect(3,12,4,14,'a').line(6,10,22,10,'h');
 BOSS3.gunship={pal:{q:'#d0d6e0',g:'#7a3434',h:'#a04a4a',a:'#24262c',c:'#9fe0ff',r:'#ffcc3d'},rows:G.rows()};
 /* sciame di droni */
 G=Grid(30,24);const dr=(x,y,s,k)=>{G.ell(x-3*s,y-2*s,2.4*s,.8*s,'q').ell(x+3*s,y-2*s,2.4*s,.8*s,'q').line(x-3*s,y-1*s,x,y,'g').line(x+3*s,y-1*s,x,y,'g').ell(x,y+.5*s,2.6*s,1.7*s,k).px(x,y+1.5*s,'r')};
 dr(15,12,2,'g');G.ell(15,13,2.4,1.6,'h').pts([[14,14],[16,14]],'r');dr(5,4,1,'g');dr(25,4,1,'g');dr(4,19,1,'g');dr(26,19,1,'g');dr(15,22,.9,'g');
 BOSS3.swarm={pal:{q:'#d0d6e0',g:'#4c535e',h:'#7f8894',r:'#ff4a4a'},rows:G.rows()};
})();
for(const k in MILMON){MON2[k]=MILMON[k];IMG[k]=hd(MILMON[k].rows,MILMON[k].pal)}
for(const k of ['tank','mech','general','ai','gunship','swarm'])IMG[k]=hd(BOSS3[k].rows,BOSS3[k].pal);
Object.assign(MONS,{
 target:{n:{it:['Una sagoma da tiro','Sagoma da tiro'],de:['Eine Zielscheibe','Zielscheibe'],fr:['Une cible','Cible']}},
 drone:{n:{it:['Un drone','Drone'],de:['Eine Drohne','Drohne'],fr:['Un drone','Drone']}},
 redsol:{n:{it:['Un soldato rosso','Soldato rosso'],de:['Ein roter Soldat','Roter Soldat'],fr:['Un soldat rouge','Soldat rouge']}},
 robodog:{n:{it:['Un cane robot','Cane robot'],de:['Ein Roboterhund','Roboterhund'],fr:['Un chien robot','Chien robot']}},
 virus:{n:{it:['Un virus informatico','Virus informatico'],de:['Ein Computervirus','Computervirus'],fr:['Un virus informatique','Virus informatique']}},
 robot:{n:{it:['Un robot sentinella','Robot sentinella'],de:['Ein Wachroboter','Wachroboter'],fr:['Un robot sentinelle','Robot sentinelle']}},
 heli:{n:{it:['Un elicottero drone','Elicottero drone'],de:['Ein Drohnenhelikopter','Drohnenhelikopter'],fr:['Un hélicoptère drone','Hélicoptère drone']}},
 apc:{n:{it:['Un blindato','Blindato'],de:['Ein Radschützenpanzer','Radschützenpanzer'],fr:['Un blindé','Blindé']}}});
Object.assign(DEF_MON,{mc:'target',short:'drone',long:'redsol'});
Object.assign(MON.mc,{img:'target',name:'Sagoma da tiro'});Object.assign(MON.short,{img:'drone',name:'Drone'});Object.assign(MON.long,{img:'redsol',name:'Soldato rosso'});
BOSSES.length=0;BOSSES.push({img:'tank',name:'Carro armato rosso'},{img:'mech',name:'Mech da combattimento'},{img:'general',name:'Generale Rosso'});
Object.assign(THEME_MON,{castle:{mc:'target',short:'drone',long:'redsol'},dungeon:{mc:'robodog',short:'virus',long:'robot'},ship:{mc:'drone',short:'heli',long:'apc'}});

/* ---- ambientazioni delle campagne ---- */
const CON=['concrete','#7a7c76','#72746e','#4c4e4a'],BUNK=['bunker','#8a8c84','#80827a','#3c3e3a'],ASPH=['asphalt','#4a4c50','#44464a','#2e3034'],GRAV=['gravel','#8a8270','#7a7262','#5a5448'];
const ALPS=(a='#7fb8e8',b='#b8dcf5')=>['alps',a,b,'#3a3c38'];
Object.assign(THEMES.castle,{label:'Caserma',mixBoss:{img:'general',name:'Generale Rosso del ripasso'},bosses:[{img:'tank',name:'Carro armato rosso'},{img:'mech',name:'Mech da combattimento'},{img:'general',name:'Generale Rosso'}],mix:0,rooms:[
 {n:"Piazza d'armi",floor:ASPH,wall:ALPS(),deco:['flagpole','trees','jeeps','tanktraps'],fx:'none'},
 {n:'Camerata',floor:CON,wall:BUNK,deco:['lamps','lockers','bunks','flagCH'],fx:'dust',dark:.15},
 {n:'Ufficio del comandante',floor:F('wood','#7a5a3a','#725236','#45301c'),wall:BUNK,deco:['lamps','flagCH','shelves','maptable','carpetH'],fx:'dust',dark:.1},
 {n:'Mensa',floor:F('tile','#9aa0a0','#8e9494','#5a6060'),wall:BUNK,deco:['lamps','table','counter'],fx:'embers',dark:.1},
 {n:'Armeria della caserma',floor:CON,wall:BUNK,deco:['lamps','rifles','rockets','ammo'],fx:'dust',dark:.15},
 {n:'Infermeria',floor:F('tile','#d8dcdc','#ccd2d2','#9aa2a2'),wall:['bunker','#c8ccc6','#c0c4be','#7a7e78'],deco:['lamps','crosswall','medbeds'],fx:'dust'},
 {n:'Poligono di tiro',floor:GRAV,wall:ALPS(),deco:['targets','sandbags','trees'],fx:'none'},
 {n:'Garage dei veicoli',floor:CON,wall:['metal','#6a7068','#5e645c','#33362f'],deco:['lamps','jeeps','fuel','tires'],fx:'dust',dark:.2},
 {n:'Percorso a ostacoli',floor:GRAV,wall:ALPS(),deco:['barbwire','tires','obstacle','sandbags','trees'],fx:'none'},
 {n:'Sala radio',floor:CON,wall:BUNK,deco:['lamps','radios','screens'],fx:'sparkle',dark:.25}]});
Object.assign(THEMES.dungeon,{label:'Fortezza alpina',mixBoss:{img:'ai',name:'Supercomputer del ripasso'},bosses:[{img:'mech',name:'Mech della fortezza'},{img:'ai',name:'Supercomputer IA'},{img:'tank',name:'Carro armato rosso'}],mix:11,rooms:[
 {n:'Ingresso della fortezza',floor:CON,wall:['rock','#6a6e72','#7a7e82','#3a3c40'],deco:['blastdoor','lamps','sandbags'],fx:'dust',dark:.25},
 {n:'Galleria di collegamento',floor:CON,wall:BUNK,deco:['pipes','lamps'],fx:'drip',dark:.3},
 {n:'Dormitorio sotterraneo',floor:CON,wall:BUNK,deco:['lamps','bunks','lockers'],fx:'dust',dark:.3},
 {n:'Deposito munizioni',floor:CON,wall:BUNK,deco:['lamps','ammo','crates'],fx:'dust',dark:.3},
 {n:'Centrale elettrica',floor:F('grating','#5a6068','#525860','#2e3238'),wall:BUNK,deco:['pipes','generator','lamps'],fx:'sparkle',dark:.3},
 {n:"Postazione d'artiglieria",floor:CON,wall:['rock','#6a6e72','#7a7e82','#3a3c40'],deco:['cannon','ammo','lamps'],fx:'dust',dark:.3},
 {n:'Centro operativo',floor:CON,wall:BUNK,deco:['screens','maptable','lamps','flagCH'],fx:'sparkle',dark:.3},
 {n:'Sala dei server',floor:F('grating','#4a5058','#444a52','#26292e'),wall:BUNK,deco:['servers','lamps'],fx:'sparkle',dark:.4},
 {n:'Infermeria sotterranea',floor:F('tile','#c8cccc','#bcc2c2','#8a9292'),wall:BUNK,deco:['lamps','crosswall','medbeds'],fx:'dust',dark:.2},
 {n:'Cisterna',floor:CON,wall:BUNK,deco:['water','pipes','lamps'],fx:'drip',dark:.35},
 {n:'Deposito viveri',floor:CON,wall:BUNK,deco:['lamps','crates','barrels'],fx:'dust',dark:.3},
 {n:'Posto di comando',floor:CON,wall:BUNK,deco:['maptable','screens','flagCH','lamps'],fx:'sparkle',dark:.3}]});
Object.assign(THEMES.ship,{label:'Base aerea',mixBoss:{img:'gunship',name:"Elicottero d'attacco del ripasso"},bosses:[{img:'gunship',name:"Elicottero d'attacco"},{img:'swarm',name:'Sciame di droni'},{img:'mech',name:'Mech da combattimento'}],mix:11,rooms:[
 {n:'Pista di decollo',floor:ASPH,wall:ALPS(),deco:['runway','planes'],fx:'none'},
 {n:'Hangar',floor:CON,wall:['metal','#7a8078','#6e746c','#3a3d36'],deco:['hangar','planes','lamps','tires'],fx:'dust',dark:.15},
 {n:'Torre di controllo',floor:CON,wall:ALPS(),deco:['screens','radios'],fx:'none'},
 {n:'Sala briefing',floor:F('wood','#7a5a3a','#725236','#45301c'),wall:BUNK,deco:['boardmap','table','lamps','flagCH'],fx:'dust',dark:.1},
 {n:'Officina',floor:CON,wall:['metal','#6a7068','#5e645c','#33362f'],deco:['crates','barrels','tires','lamps'],fx:'dust',dark:.2},
 {n:'Pista al tramonto',floor:ASPH,wall:ALPS('#c05a5a','#ffb070'),deco:['runway','planes'],fx:'none',tint:['#ff8a3d',.12]},
 {n:'Centrale radar',floor:GRAV,wall:ALPS(),deco:['radar','sandbags','trees'],fx:'none'},
 {n:'Elisuperficie',floor:ASPH,wall:ALPS(),deco:['helipad','trees'],fx:'none'},
 {n:'Deposito carburante',floor:CON,wall:['metal','#6a7068','#5e645c','#33362f'],deco:['fuel','lamps'],fx:'dust',dark:.2},
 {n:'Pista nella nebbia',floor:ASPH,wall:ALPS('#8a96a2','#b0bcc8'),deco:['runway'],fx:'fog',tint:['#c0c8d0',.15]},
 {n:'Rifugio antiaereo',floor:CON,wall:BUNK,deco:['sandbags','ammo','lamps'],fx:'dust',dark:.35},
 {n:'Pista nella tempesta',floor:ASPH,wall:ALPS('#2a3a50','#5a6a7a'),deco:['runway','planes'],fx:'rain',dark:.25},
 {n:'Pista di notte',floor:ASPH,wall:ALPS('#0e1a36','#2a3a5a'),deco:['runway','planes'],fx:'none',dark:.3}]});
/* bunker al posto della taverna, armeria con fucili e lanciarazzi */
Object.assign(TAVERN,{n:'Bunker',floor:F('concrete','#6e706a','#666862','#464844'),wall:['bunker','#7e8078','#767870','#383a36'],deco:['lamps','boardmap','flagCH','lockers','bunks','radios','ammo','sandbags'],fx:'dust',dark:.22,tint:['#ffd890',.05]});
Object.assign(ARMORY,{n:'Armeria',floor:F('concrete','#64665f','#5c5e58','#40423e'),wall:['bunker','#74766e','#6c6e66','#34362f'],deco:['lamps','rifles','rockets','flagCH','uniforms','ammo','armtable'],fx:'dust',dark:.22,tint:['#ffd890',.04]});

/* ---- pavimenti, pareti e decorazioni nuove ---- */
Object.assign(MILFLOOR,{
 concrete({R,rnd,fa,fb,fl}){R(fa,0,0,W,H);for(let i=0;i<500;i++)R(rnd()<.5?fb:shade(fa,1.06),rnd()*W,rnd()*H,1+rnd()*3,1);for(let y=0;y<H;y+=36)R(fl,0,y,W,1);for(let x=0;x<W;x+=48)R(fl,x,0,1,H);
   for(let i=0;i<8;i++){const x=rnd()*W,y=rnd()*H;for(let k=0;k<14;k++)R(shade(fa,.9),x+(rnd()-.5)*12,y+(rnd()-.5)*7,2,1)}},
 asphalt({R,rnd,fa,fb,fl}){R(fa,0,0,W,H);for(let i=0;i<1100;i++)R(rnd()<.5?fb:rnd()<.5?fl:shade(fa,1.15),rnd()*W,rnd()*H,1,1)},
 gravel({R,rnd,fa,fb,fl}){R(fa,0,0,W,H);for(let i=0;i<1300;i++)R(rnd()<.4?fb:rnd()<.5?fl:shade(fa,1.18),rnd()*W,rnd()*H,rnd()<.3?2:1,1)},
 grating({R,rnd,fa,fb,fl}){R(fl,0,0,W,H);for(let y=0;y<H;y+=16)for(let x=0;x<W;x+=16){R(((x+y)/16)%2?fa:fb,x+1,y+1,14,14);for(let k=3;k<14;k+=4)R(fl,x+1,y+k,14,1);R(shade(fa,1.15),x+1,y+1,14,1)}}});
Object.assign(MILWALL,{
 bunker({R,rnd,wa,wb,wl}){room.top=30;R(wl,0,0,W,30);for(let x=0,i=0;x<W;x+=40,i++){R(i%2?wa:wb,x+1,0,39,26);R(shade(wa,1.12),x+1,0,39,1);for(const [px,py] of [[4,4],[35,4],[4,22],[35,22]])R(shade(wa,.75),x+px,py,1,1);for(let k=0;k<6;k++)R(shade(wa,.9),x+4+rnd()*30,4+rnd()*18,2,1)}
   for(let x=0;x<W;x+=8){R('#e0b830',x,26,4,3);R('#26262a',x+4,26,4,3)}},
 metal({R,rnd,wa,wb,wl}){room.top=30;R(wl,0,0,W,30);for(let x=0;x<W;x+=4){R(wa,x,0,2,27);R(wb,x+2,0,2,27);R(shade(wa,1.2),x,0,1,27)}R(shade(wl,1.3),0,10,W,1);R(shade(wl,1.3),0,20,W,1);for(let x=0;x<W;x+=8){R('#e0b830',x,27,4,3);R('#26262a',x+4,27,4,3)}},
 alps({R,rnd,r,wa,wb,wl}){room.top=28;R(wa,0,0,W,28);R(wb,0,12,W,10);if(r.dark)for(let i=0;i<40;i++)R('#ffffff',rnd()*W,rnd()*12,1,1);
   const peaks=[[30,20],[90,24],[150,17],[205,25],[265,19],[320,22]];
   for(let x=0;x<W;x++){let h=0;for(const [px,ph] of peaks)h=Math.max(h,ph-Math.abs(x-px)*.55);if(h<=0)continue;const y0=26-h;R(r.dark?'#2a3448':'#7c8aa0',x,y0,1,h);R(r.dark?'#3a4660':'#9aa8bc',x,y0,1,Math.min(h,3));if(h>12)R(r.dark?'#c8d0e0':'#ffffff',x,y0,1,Math.min(4,h-12))}
   for(let x=0;x<W;x+=6){const h=4+rnd()*4|0;R('#2f5a34',x,26-h,5,h+2);R('#3f7a44',x+1,26-h,2,1)}R('#3a3c38',0,26,W,2);for(let x=2;x<W;x+=10)R('#8a8f99',x,22,1,6);R('#8a8f99',0,23,W,1)}});
function MILDECO({R,b,rnd,top,torch,line,barrel,crate,fl,wl}){
  const lamp=(x,y,rad=22)=>room.torches.push({x,y,lamp:rad});
  const bag=(x,y)=>{R('#a8946a',x,y,10,5);R('#c8b486',x+1,y,8,1);R('#7a6848',x,y+4,10,1);R('#8a7656',x+9,y+1,1,3)};
  const drum=(x,y,c='#4f5a3a')=>{R(c,x,y,10,12);R(shade(c,1.25),x+1,y,8,2);R('#26262a',x,y+3,10,1);R('#26262a',x,y+9,10,1);R(shade(c,.7),x+8,y+2,2,10)};
  const box=(x,y)=>{R('#4f5a3a',x,y,16,9);R('#66724c',x,y,16,1);R('#2e3424',x,y+8,16,1);R('#2e3424',x+7,y,1,9);R('#e0c860',x+2,y+3,4,1);R('#e0c860',x+10,y+3,4,1)};
  const rifle=(x,y)=>{R('#2a2e36',x,y,2,18);R('#2a2e36',x-1,y+11,1,7);R('#c9b68c',x+2,y+7,1,4);R('#4a505a',x,y,1,18)};
  const poly=(pts,col)=>{const ys=pts.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.ceil(Math.max(...ys));y++){const xs=[];for(let i=0;i<pts.length;i++){const [x1,y1]=pts[i],[x2,y2]=pts[(i+1)%pts.length];if((y1<=y&&y2>y)||(y2<=y&&y1>y))xs.push(x1+(y-y1)*(x2-x1)/(y2-y1))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)R(col,xs[i],y,xs[i+1]-xs[i]+1,1)}};
  const jet=(x,y)=>{const c='#8a929e',d='#6e7682';poly([[x+22,y-3],[x+40,y-26],[x+47,y-26],[x+44,y-3]],d);poly([[x+22,y+3],[x+40,y+26],[x+47,y+26],[x+44,y+3]],c);
    poly([[x+54,y-3],[x+62,y-13],[x+67,y-13],[x+65,y-3]],d);poly([[x+54,y+3],[x+62,y+13],[x+67,y+13],[x+65,y+3]],c);
    poly([[x,y],[x+10,y-4],[x+64,y-4],[x+68,y-2],[x+68,y+2],[x+64,y+4],[x+10,y+4]],c);R('#a8b0bc',x+10,y-4,54,1);R('#9fe0ff',x+9,y-2,9,3);R('#ffffff',x+10,y-2,3,1);
    for(const yy of [y-19,y+15]){R('#d52b1e',x+39,yy,6,6);R('#ffffff',x+41,yy+1,2,4);R('#ffffff',x+40,yy+2,4,2)}R('#3a3e46',x+66,y-2,3,4)};
  const tire=(x,y)=>{R('#1e1f22',x+2,y,10,7);R('#1e1f22',x,y+1,14,5);R('#3a3c40',x+3,y,8,1);R('#5a5d62',x+4,y+2,6,3);R('#2a2c30',x+5,y+3,4,1)};
  return{
   lamps(){for(const x of [60,160,260]){R('#2a2a2e',x-10,2,20,3);R('#fff6d0',x-9,4,18,2);lamp(x,5)}},
   flagCH(){const x=W/2+70,y=4;R('#26262a',x-10,y-1,20,20);R('#d52b1e',x-9,y,18,18);R('#ffffff',x-2,y+3,4,12);R('#ffffff',x-6,y+7,12,4)},
   flagpole(){const x=W-40;R('#c8ccd2',x,2,2,top+18);R('#8a8f99',x+1,2,1,top+18);R('#d52b1e',x+2,3,16,12);R('#ffffff',x+8,5,4,8);R('#ffffff',x+6,7,8,4);R('#5a5e66',x-3,top+18,8,3)},
   boardmap(){const x=W/2-36,y=4;R('#26262a',x-2,y-2,72,24);R('#c8d8b8',x,y,68,20);for(let i=0;i<60;i++)R(rnd()<.5?'#9ab890':'#b8a878',x+rnd()*66,y+rnd()*18,3,2);
     R('#5a8ad0',x+10,y+4,20,1);R('#5a8ad0',x+30,y+5,1,8);for(const [px,py,c] of [[12,6,'#2f5ad6'],[22,12,'#2f5ad6'],[44,6,'#d6302f'],[52,14,'#d6302f'],[58,9,'#d6302f']]){R(c,x+px,y+py,3,3)}line(x+15,y+8,x+42,y+8,'#2f5ad6')},
   lockers(){for(let i=0;i<5;i++){const x=12+i*13,y=top-24;R('#56604c',x,y,12,26);R('#6c7860',x,y,12,1);R('#3a4232',x+11,y,1,26);for(let k=0;k<3;k++)R('#3a4232',x+3,y+3+k*2,6,1);R('#c8ccd2',x+8,y+12,2,1)}},
   bunks(){for(const x of [14,W-56]){const y=top+14;R('#5a5e66',x,y,2,40);R('#5a5e66',x+40,y,2,40);for(const yy of [y+4,y+24]){R('#4f5a3a',x+2,yy,38,9);R('#66724c',x+2,yy,38,2);R('#e8e4d8',x+3,yy+1,8,3)}}},
   radios(){const x=W-110,y=top-6;R('#5a4a3a',x,y+8,70,8);R('#3a2e24',x,y+15,70,2);for(const [dx,w] of [[4,16],[24,20],[48,16]]){R('#56603d',x+dx,y-2,w,10);R('#3b4430',x+dx,y+7,w,1);R('#ffcc3d',x+dx+3,y+1,2,2);R('#8fe0a0',x+dx+7,y+1,w-10,3);R('#26262a',x+dx+w-3,y-10,1,8)}},
   ammo(){for(const [x,y] of [[W-40,H-30],[W-58,H-30],[W-49,H-39],[20,H-28],[36,H-28]])box(x,y)},
   sandbags(){for(const [x0,y0,n] of [[30,H-22,5],[W-80,top+50,4],[W/2-30,H-20,3]])for(let k=0;k<n;k++){bag(x0+k*10,y0);if(k<n-1)bag(x0+5+k*10,y0-4)}},
   rifles(){for(const x0 of [40,W/2-40,W-100]){R('#3a2e24',x0-4,6,68,2);R('#3a2e24',x0-4,24,68,2);for(let i=0;i<8;i++)rifle(x0+i*8,7)}},
   rockets(){for(const [x,y] of [[16,top+20],[16,top+30],[16,top+40]]){R('#56603d',x,y,30,4);R('#6c7850',x,y,30,1);R('#3b4430',x+28,y-2,7,8);R('#26262a',x+8,y+4,2,3)}R('#5a4a3a',12,top+16,2,34);R('#5a4a3a',50,top+16,2,34)},
   uniforms(){for(const x of [W-80,W-56,W-32]){const y=top+16;R('#5a5e66',x+5,y+26,2,6);R('#26262a',x+1,y+31,10,2);const cs=['#8b9567','#4a6838','#6d5133'];for(let j=0;j<22;j++)for(let i=0;i<12;i++)if(!(j>14&&(i===5||i===6))&&!(j<3&&(i<2||i>9)))R(cs[(i*7+j*3+((i>>1)+(j>>1))%3)%3],x+i,y+j,1,1);R('#4f5a3a',x+3,y-6,6,6);R('#3b4430',x+2,y-1,8,1)}},
   armtable(){const x=W/2-40,y=H/2+30;R('#3a2e24',x+4,y+12,3,8);R('#3a2e24',x+73,y+12,3,8);R('#6a5440',x,y,80,13);R('#7e6650',x,y,80,2);for(const dx of [8,30,52]){R('#2a2e36',x+dx,y+5,12,3);R('#2a2e36',x+dx+2,y+8,3,3)}R('#4f5a3a',x+66,y+3,10,6);R('#3b4430',x+66,y+8,10,1)},
   crosswall(){const x=W/2,y=6;R('#ffffff',x-9,y,18,18);R('#d52b1e',x-2,y+3,4,12);R('#d52b1e',x-6,y+7,12,4)},
   medbeds(){for(const [x,y] of [[24,top+16],[24,top+60],[W-70,top+16],[W-70,top+60]]){R('#8a8f99',x,y+12,2,6);R('#8a8f99',x+44,y+12,2,6);R('#c8ccd2',x,y,46,14);R('#ffffff',x+1,y+1,44,10);R('#b8d0e8',x+12,y+3,32,8);R('#e8eef4',x+2,y+2,8,6)}},
   targets(){for(const x of [50,110,170,230,290]){R('#6a4a2a',x-1,10,2,top-8);R('#f2efe6',x-7,4,14,14);R('#24262c',x-5,6,10,10);R('#f2efe6',x-4,7,8,8);R('#24262c',x-2,9,4,4);R('#e03a3a',x-1,10,2,2)}},
   trees(){for(const [x,y] of [[10,top+40],[W-20,top+70],[14,H-40],[W-24,H-34]]){for(let j=0;j<16;j++){const w=Math.max(2,Math.round(j*.8));R(j%4<2?'#2f5a34':'#26492a',x-w/2+4,y+j,w,1)}R('#5a3a1e',x+3,y+16,2,4)}},
   jeeps(){for(const [x,y] of [[30,H-44],[W-100,top+20]]){R('#4f5a3a',x,y+6,44,12);R('#5e6a46',x+6,y,24,8);R('#9fd0f0',x+9,y+1,8,5);R('#9fd0f0',x+19,y+1,8,5);R('#3b4430',x,y+11,44,1);R('#ffcc3d',x+42,y+8,2,2);
     for(const dx of [8,34]){R('#1e1f22',x+dx-4,y+14,9,8);R('#5a5e66',x+dx-1,y+17,3,2)}R('#ffffff',x+14,y+9,1,1)}},
   tanktraps(){for(let i=0;i<7;i++){const cx2=40+i*36,y=H-30;for(let j=0;j<10;j++){const w=Math.round(14*(j+1)/10);R(j<3?'#d8d4c8':'#b4b0a4',cx2-w/2,y+j,w,1);R('#8e8a80',cx2,y+j,Math.ceil(w/2),1)}}},
   barbwire(){for(const y of [top+40,H-50])for(let x=10;x<W-10;x+=6){for(let a=0;a<12;a++)R('#9aa0a8',x+3+Math.cos(a/2)*3,y+Math.sin(a/2)*3,1,1)}for(const y of [top+40,H-50])for(let x=10;x<W-10;x+=40){R('#5a3a1e',x,y-6,2,10)}},
   tires(){for(const [x,y] of [[W-50,H-30],[W-50,H-25],[W-50,H-20],[W-34,H-24],[W-34,H-19],[60,top+20],[60,top+25]])tire(x,y)},
   obstacle(){const x=W/2-30,y=top+30;R('#7a5a34',x,y,60,22);for(let k=0;k<60;k+=10)R('#5a3a1e',x+k,y,1,22);R('#8a6a3c',x,y,60,2);R('#5a3a1e',x+4,y+22,3,6);R('#5a3a1e',x+53,y+22,3,6)},
   fuel(){for(const [x,y,c] of [[20,top+6,'#4f5a3a'],[32,top+8,'#c83a3a'],[20,top+20,'#4f5a3a'],[W-30,H-30,'#4f5a3a'],[W-42,H-28,'#c83a3a'],[W-30,H-44,'#c83a3a']])drum(x,y,c)},
   pipes(){R('#6a717c',0,7,W,3);R('#8a929e',0,7,W,1);R('#4a505a',0,14,W,2);R('#5a606a',0,19,W,3);for(const x of [70,190,280]){R('#c83a3a',x-3,5,7,7);R('#ff6a5a',x-2,6,5,1)}for(let x=20;x<W;x+=50)R('#3a3e46',x,6,3,17)},
   blastdoor(){const x=W/2,y=13;R('#26262a',x-17,y-12,34,30);for(let j=-11;j<=11;j++){const w=Math.round(Math.sqrt(121-j*j)*1.4);R('#8a8f99',x-w,y+j,w*2,1)}R('#6a6f78',x-1,y-11,2,22);R('#c83a3a',x-4,y-1,8,2);
     for(let k=0;k<8;k++){R(k%2?'#e0b830':'#26262a',x-20+k*5,y+14,5,3)}},
   generator(){for(const x of [W/2-60,W/2+20]){const y=top+30;R('#56603d',x,y,40,26);R('#6c7850',x,y,40,2);R('#3b4430',x,y+25,40,1);for(let k=0;k<4;k++)R('#26262a',x+4,y+5+k*4,14,2);R('#26262a',x+24,y+6,12,12);R('#5a606a',x+28,y+10,4,4);R('#ffcc3d',x+30,y+20,3,2);R('#3ad06a',x+35,y+20,2,2)}},
   servers(){for(let i=0;i<6;i++){const x=24+i*48,y=top-22;R('#1a1d24',x,y,22,40);R('#2a2e36',x,y,22,1);for(let k=0;k<9;k++){R('#262a32',x+2,y+3+k*4,18,3);R(['#3ad06a','#ffcc3d','#38e0ff','#ff4a4a'][(i+k)%4],x+16,y+4+k*4,2,1);R('#3ad06a',x+13,y+4+k*4,1,1)}}},
   screens(){for(const x of [30,W/2-14,W-70]){R('#1a1d24',x,3,40,22);R('#163a5a',x+1,4,38,20);for(let k=0;k<5;k++)R('#7fe8ff',x+3,6+k*3,6+rnd()*26,1);R('#3ad06a',x+30,6,6,6);R('#1a1d24',x+18,25,4,4)}},
   cannon(){const x=W/2,y=top+30;R('#3b4430',x-26,y+8,52,16);R('#56603d',x-24,y+6,48,12);R('#6c7850',x-24,y+6,48,1);R('#2a2e36',x-4,y-26,8,34);R('#4a505a',x-3,y-26,2,34);R('#1e1f22',x-30,y+20,10,10);R('#1e1f22',x+20,y+20,10,10)},
   hangar(){const x=W/2-60;R('#26262a',x-2,0,124,30);for(let i=0;i<30;i++)R(i%2?'#9aa2a0':'#8a9290',x+i*4,1,4,28);R('#26262a',x+59,0,2,30);for(let k=0;k<15;k++)R(k%2?'#e0b830':'#26262a',x+k*8,27,8,3)},
   planes(){jet(W-96,H/2+6)},
   counter(){const x=30,y=top-4;R('#9aa2ae',x,y,90,12);R('#c8ccd2',x,y,90,2);R('#6e7682',x,y+11,90,2);for(const dx of [8,30,52,72]){R('#3a3e46',x+dx,y-3,12,6);R('#5a606a',x+dx,y-3,12,1)}},
   runway(){const y=H/2+6;R('#3e4044',0,y-22,W,44);for(let x=0;x<W;x+=30)R('#f2efe6',x+6,y-1,16,2);R('#f2efe6',0,y-21,W,1);R('#f2efe6',0,y+20,W,1);for(let x=10;x<W;x+=40){R('#ffcc3d',x,y-24,2,2);R('#ffcc3d',x,y+22,2,2)}},
   helipad(){const x=W/2,y=H/2+16;for(let a=0;a<64;a++){const t=a/64*Math.PI*2;R('#f2efe6',x+Math.cos(t)*30,y+Math.sin(t)*20,2,2)}R('#f2efe6',x-10,y-10,4,20);R('#f2efe6',x+6,y-10,4,20);R('#f2efe6',x-6,y-2,12,4)},
   radar(){const x=W-60;R('#8a8f99',x,4,2,top+10);R('#c8ccd2',x-14,2,30,3);R('#c8ccd2',x-10,0,22,1);R('#a0a8b4',x-12,5,26,2);R('#ff4a4a',x,0,2,2);R('#56603d',x-12,top+12,26,12);R('#6c7850',x-12,top+12,26,1)}}}

/* ---- testi ---- */
const MILT={
 it:{intro:'Ogni materia è una campagna, ogni capitolo una nuova zona con il suo boss. Muoviti con WASD, le frecce o il dito: i nemici che ti raggiungono ti interrogano.',hGoal:'Nemici',
  homeH:'Il bunker: scegli la tua campagna',homeP:'Ogni ordine sulla bacheca è una campagna, una per materia. Ogni capitolo è una missione con un boss alla fine.',btnLook:'Equipaggia il soldato',
  lookH:"L'armeria: equipaggia il tuo soldato",mapInfo:(d,n)=>`Scegli un capitolo. Sconfiggi i nemici e poi il boss. ${d}/${n} boss sconfitti.`,monLegend:(a,b,c)=>`Nemici: ${a} (risposta multipla), ${b} (una parola), ${c} (risposta aperta).`,
  mc:'Una sagoma da tiro ti sfida!',short:'Un drone ti sfida!',long:'Un soldato rosso ti sfida!',hat:'Copricapo',outfit:'Uniforme',cls:'Funzione',healed:'Recuperi un cuore!',
  perk:{fant:'Fanteria: resistente, parte con 4 cuori invece di 3.',mech:'Truppe meccanizzate: protette dalla corazza, partono con 4 cuori.',genio:'Genio: costruisce ripari, parte con 4 cuori.',
   art:'Artiglieria: colpi potenti, +50% di punti.',dca:'Difesa contraerea: non sbaglia un bersaglio, +50% di punti.',avi:'Forze aeree: si muove più veloce e schiva meglio.',
   treno:'Soldati del treno: con i cavalli si muove più veloce e schiva meglio.',san:'Truppe sanitarie: ogni 5 risposte giuste di fila recupera un cuore.',salv:'Truppe di salvataggio: ogni 5 risposte giuste di fila recupera un cuore.',
   log:'Logistica: sa procurarsi tutto, monete doppie.',pm:'Polizia militare: sequestra il doppio, monete doppie.',cond:'Aiuto alla condotta: comunicazioni rapide, +30% di tempo per rispondere.',cyber:'Cyber: analizza tutto, +30% di tempo per rispondere.'}},
 de:{intro:'Jedes Fach ist eine Kampagne, jedes Kapitel ein neues Gebiet mit eigenem Boss. Bewege dich mit WASD, den Pfeiltasten oder dem Finger: Gegner, die dich erreichen, fragen dich ab.',hGoal:'Gegner',
  homeH:'Der Bunker: Wähle deine Kampagne',homeP:'Jeder Befehl am Brett ist eine Kampagne, eine pro Fach. Jedes Kapitel ist ein Einsatz mit einem Boss am Ende.',btnLook:'Soldat ausrüsten',
  lookH:'Das Zeughaus: Rüste deinen Soldaten aus',mapInfo:(d,n)=>`Wähle ein Kapitel. Besiege die Gegner und dann den Boss. ${d}/${n} Bosse besiegt.`,monLegend:(a,b,c)=>`Gegner: ${a} (Multiple Choice), ${b} (ein Wort), ${c} (offene Antwort).`,
  mc:'Eine Zielscheibe fordert dich heraus!',short:'Eine Drohne fordert dich heraus!',long:'Ein roter Soldat fordert dich heraus!',hat:'Kopfbedeckung',outfit:'Uniform',cls:'Funktion',healed:'Du erhältst ein Herz zurück!',
  perk:{fant:'Infanterie: zäh, startet mit 4 statt 3 Herzen.',mech:'Mechanisierte Truppen: gepanzert, starten mit 4 Herzen.',genio:'Genie: baut Deckungen, startet mit 4 Herzen.',
   art:'Artillerie: starke Treffer, +50 % Punkte.',dca:'Fliegerabwehr: trifft jedes Ziel, +50 % Punkte.',avi:'Luftwaffe: bewegt sich schneller und weicht besser aus.',
   treno:'Trainsoldaten: mit den Pferden schneller unterwegs und weichen besser aus.',san:'Sanitätstruppen: alle 5 richtigen Antworten in Folge gibt es ein Herz zurück.',salv:'Rettungstruppen: alle 5 richtigen Antworten in Folge gibt es ein Herz zurück.',
   log:'Logistik: organisiert alles, doppelte Münzen.',pm:'Militärpolizei: beschlagnahmt doppelt, doppelte Münzen.',cond:'Führungsunterstützung: schnelle Verbindungen, +30 % Zeit zum Antworten.',cyber:'Cyber: analysiert alles, +30 % Zeit zum Antworten.'}},
 fr:{intro:'Chaque matière est une campagne, chaque chapitre une nouvelle zone avec son boss. Déplace-toi avec ZQSD/WASD, les flèches ou le doigt : les ennemis qui t’atteignent t’interrogent.',hGoal:'Ennemis',
  homeH:'Le bunker : choisis ta campagne',homeP:'Chaque ordre du tableau est une campagne, une par matière. Chaque chapitre est une mission avec un boss à la fin.',btnLook:'Équiper le soldat',
  lookH:'L’arsenal : équipe ton soldat',mapInfo:(d,n)=>`Choisis un chapitre. Bats les ennemis, puis le boss. ${d}/${n} boss vaincus.`,monLegend:(a,b,c)=>`Ennemis : ${a} (QCM), ${b} (un mot), ${c} (réponse ouverte).`,
  mc:'Une cible te défie !',short:'Un drone te défie !',long:'Un soldat rouge te défie !',hat:'Couvre-chef',outfit:'Uniforme',cls:'Fonction',healed:'Tu récupères un cœur !',
  perk:{fant:'Infanterie : résistante, commence avec 4 cœurs au lieu de 3.',mech:'Troupes mécanisées : blindées, commencent avec 4 cœurs.',genio:'Génie : construit des abris, commence avec 4 cœurs.',
   art:'Artillerie : coups puissants, +50 % de points.',dca:'DCA : ne rate aucune cible, +50 % de points.',avi:'Forces aériennes : se déplacent plus vite et esquivent mieux.',
   treno:'Soldats du train : avec les chevaux, plus rapides et esquivent mieux.',san:'Troupes sanitaires : toutes les 5 bonnes réponses d’affilée, elles récupèrent un cœur.',salv:'Troupes de sauvetage : toutes les 5 bonnes réponses d’affilée, elles récupèrent un cœur.',
   log:'Logistique : se procure tout, pièces doublées.',pm:'Police militaire : saisit le double, pièces doublées.',cond:'Aide au commandement : liaisons rapides, +30 % de temps pour répondre.',cyber:'Cyber : analyse tout, +30 % de temps pour répondre.'}}};
for(const l of Object.keys(MILT)){const {perk,...rest}=MILT[l];Object.assign(T[l],rest)}
const milPerk=id=>((MILT[lang]||MILT.it).perk[id])||MILT.it.perk[id]||'';
Object.assign(NM,{
 'Fanteria':['Infanterie','Infanterie'],'Truppe meccanizzate':['Mechanisierte Truppen','Troupes mécanisées'],'Artiglieria':['Artillerie','Artillerie'],'Genio':['Genie','Génie'],
 'Truppe di salvataggio':['Rettungstruppen','Troupes de sauvetage'],'Difesa contraerea':['Fliegerabwehr','Défense contre avions'],'Forze aeree':['Luftwaffe','Forces aériennes'],
 'Truppe sanitarie':['Sanitätstruppen','Troupes sanitaires'],'Logistica':['Logistik','Logistique'],'Soldati del treno':['Trainsoldaten','Soldats du train'],'Polizia militare':['Militärpolizei','Police militaire'],
 'Aiuto alla condotta':['Führungsunterstützung','Aide au commandement'],'Cyber':['Cyber','Cyber'],
 'Tenuta da combattimento TAZ 90':['Kampfanzug TAZ 90','Tenue de combat TAZ 90'],"Tenuta d'uscita":['Ausgangsanzug','Tenue de sortie'],'MBAS (nuova mimetica)':['MBAS (neues Tarnmuster)','MBAS (nouveau camouflage)'],
 'Giubbotto tattico':['Taktische Weste','Gilet tactique'],'Tuta da carrista':['Panzerkombi','Combinaison de tankiste'],'Con binocolo':['Mit Feldstecher','Avec jumelles'],'Imbracatura e attrezzi':['Gurtzeug und Werkzeug','Harnais et outils'],
 'Giubbotto ad alta visibilità':['Warnweste','Gilet haute visibilité'],'Mimetica invernale':['Wintertarnung','Camouflage hiver'],'Tuta di volo':['Fliegerkombi','Combinaison de vol'],'Pettorina con croce rossa':['Leibchen mit rotem Kreuz','Chasuble à croix rouge'],
 'Tuta da lavoro':['Arbeitskombi','Combinaison de travail'],'Mantella da cavaliere':['Reitermantel','Cape de cavalier'],'Giubbotto MP':['MP-Weste','Gilet PM'],'Con radio a spalla':['Mit Funkgerät am Rücken','Avec radio dorsale'],'Giacca softshell':['Softshelljacke','Veste softshell'],
 'Nessuno':['Keiner','Aucun'],'Berretto della funzione':['Béret der Truppengattung','Béret de la fonction'],'Berretto con visiera':['Mütze mit Schild','Casquette'],'Berretto di lana':['Wollmütze','Bonnet en laine'],'Elmo da combattimento':['Gefechtshelm','Casque de combat'],
 'Cuffie':['Gehörschutz-Headset','Casque audio'],'Casco da pilota':['Pilotenhelm','Casque de pilote'],'Maschera di protezione':['Schutzmaske','Masque de protection'],'Elmo con visore notturno':['Helm mit Nachtsichtgerät','Casque à vision nocturne'],
 "Fucile d'assalto 90":['Sturmgewehr 90','Fusil d’assaut 90'],'Pistola':['Pistole','Pistolet'],'Pala da genio':['Genie-Schaufel','Pelle du génie'],'Manganello':['Schlagstock','Matraque'],'Zaino sanitario':['Sanitätsrucksack','Sac sanitaire'],
 'Radio da campo':['Funkgerät','Radio de campagne'],'Computer portatile':['Laptop','Ordinateur portable'],'Mitragliatrice':['Maschinengewehr','Mitrailleuse'],'Fucile di precisione':['Präzisionsgewehr','Fusil de précision'],
 'Lanciarazzi':['Panzerfaust','Lance-roquettes'],'Missile contraereo':['Fliegerabwehrlenkwaffe','Missile antiaérien'],'Bandiera svizzera':['Schweizer Fahne','Drapeau suisse'],
 'Caserma':['Kaserne','Caserne'],'Fortezza alpina':['Alpenfestung','Forteresse alpine'],'Base aerea':['Flugplatz','Base aérienne'],'Bunker':['Bunker','Bunker'],'Armeria':['Zeughaus','Arsenal'],
 'Carro armato rosso':['Roter Panzer','Char rouge'],'Mech da combattimento':['Kampfmech','Mech de combat'],'Generale Rosso':['Roter General','Général Rouge'],'Generale Rosso del ripasso':['Roter General der Wiederholung','Général Rouge de la révision'],
 'Mech della fortezza':['Festungsmech','Mech de la forteresse'],'Supercomputer IA':['KI-Supercomputer','Superordinateur IA'],'Supercomputer del ripasso':['Supercomputer der Wiederholung','Superordinateur de la révision'],
 "Elicottero d'attacco":['Kampfhelikopter','Hélicoptère d’attaque'],'Sciame di droni':['Drohnenschwarm','Essaim de drones'],"Elicottero d'attacco del ripasso":['Kampfhelikopter der Wiederholung','Hélicoptère d’attaque de la révision'],
 "Piazza d'armi":['Waffenplatz','Place d’armes'],'Camerata':['Schlafsaal','Dortoir'],'Ufficio del comandante':['Büro des Kommandanten','Bureau du commandant'],'Mensa':['Kantine','Cantine'],'Armeria della caserma':['Zeughaus der Kaserne','Arsenal de la caserne'],
 'Infermeria':['Krankenabteilung','Infirmerie'],'Poligono di tiro':['Schiessplatz','Stand de tir'],'Garage dei veicoli':['Fahrzeughalle','Garage des véhicules'],'Percorso a ostacoli':['Hindernisbahn','Parcours d’obstacles'],'Sala radio':['Funkraum','Salle radio'],
 'Ingresso della fortezza':['Festungseingang','Entrée de la forteresse'],'Galleria di collegamento':['Verbindungsstollen','Galerie de liaison'],'Dormitorio sotterraneo':['Unterirdischer Schlafsaal','Dortoir souterrain'],'Deposito munizioni':['Munitionsdepot','Dépôt de munitions'],
 'Centrale elettrica':['Stromzentrale','Centrale électrique'],"Postazione d'artiglieria":['Artilleriestellung','Position d’artillerie'],'Centro operativo':['Operationszentrale','Centre d’opérations'],'Sala dei server':['Serverraum','Salle des serveurs'],
 'Infermeria sotterranea':['Unterirdische Krankenabteilung','Infirmerie souterraine'],'Cisterna':['Zisterne','Citerne'],'Deposito viveri':['Verpflegungsdepot','Dépôt de vivres'],'Posto di comando':['Kommandoposten','Poste de commandement'],
 'Pista di decollo':['Startpiste','Piste de décollage'],'Hangar':['Hangar','Hangar'],'Torre di controllo':['Kontrollturm','Tour de contrôle'],'Sala briefing':['Briefingraum','Salle de briefing'],'Officina':['Werkstatt','Atelier'],
 'Pista al tramonto':['Piste bei Sonnenuntergang','Piste au coucher du soleil'],'Centrale radar':['Radarstation','Station radar'],'Elisuperficie':['Helikopterlandeplatz','Hélisurface'],'Deposito carburante':['Treibstofflager','Dépôt de carburant'],
 'Pista nella nebbia':['Piste im Nebel','Piste dans le brouillard'],'Rifugio antiaereo':['Luftschutzraum','Abri antiaérien'],'Pista nella tempesta':['Piste im Sturm','Piste dans la tempête'],'Pista di notte':['Piste bei Nacht','Piste de nuit'],
 'Sagoma da tiro':['Zielscheibe','Cible'],'Drone':['Drohne','Drone'],'Soldato rosso':['Roter Soldat','Soldat rouge']});

/* ---- piastrine di riconoscimento (dogtag) da raccogliere nei livelli ---- */
IMG.tag=(()=>{const R=['...c.c...','..c...c..','...c.c...','.ooooooo.','oSSShSSso','oSwSSSSso','oSwkkkSso','oSSSSSSso','oSkkkkSso','oSSSSSSso','ossssssso','.ooooooo.'],
  P={o:'#23262b',S:'#cfd4da',s:'#8f969e',w:'#ffffff',k:'#7a818a',h:'#23262b',c:'#b7bdc4'},c=document.createElement('canvas');c.width=9;c.height=R.length;const g=c.getContext('2d');
  R.forEach((r,y)=>[...r].forEach((k,x)=>{if(P[k]){g.fillStyle=P[k];g.fillRect(x,y,1,1)}}));return c})();
function milTag(g,t){const x=Math.round(g.x),y=Math.round(g.y+Math.sin(t*3+g.x)),k=.5+.5*Math.sin(t*5+g.x);
  const r=cx.createRadialGradient(x,y,1,x,y,12);r.addColorStop(0,`rgba(255,212,80,${.5+.35*k})`);r.addColorStop(.6,`rgba(255,200,60,${.18+.15*k})`);r.addColorStop(1,'rgba(255,200,60,0)');
  cx.fillStyle=r;cx.beginPath();cx.arc(x,y,12,0,7);cx.fill();
  cx.drawImage(IMG.tag,x-4,y-6);
  if(k>.6){cx.globalAlpha=Math.min(1,(k-.6)*3);cx.drawImage(IMG.coin,x+2,y-9,5,5);cx.globalAlpha=1}}
/* ---- musiche militari: marce, tromba, corno delle Alpi (stesso motore chiptune) ---- */
Object.assign(SONGS,{"lounge":{"bpm":80,"spb":4,"tracks":[{"w":0.25,"v":0.08,"n":"r:8 A4:2 D5:2 F5:4 E5:6 D5:2 C5:4 A4:4 Bb4:6 A4:2 G4:4 F4:4 E4:8 r:8 r:8 A4:2 D5:2 A5:4 G5:6 F5:2 E5:4 D5:4 C5:4 E5:4 D5:4 C#5:4 D5:12 r:4"},{"w":0.5,"v":0.035,"n":"F4:16 E4:16 D4:16 C#4:16 F4:16 D4:16 E4:16 F4:16"},{"w":"tri","v":0.26,"n":"D2:8 A2:8 C2:8 G2:8 Bb1:8 F2:8 A1:8 E2:8 D2:8 A2:8 G1:8 D2:8 A1:8 A1:8 D2:8 A1:8"},{"drum":1,"v":0.18,"n":"k.......s..ss...k.......s..ss...k.......s..ss...k.......s..ss...k.......s..ss...k.......s..ss...k.......s..ss...k.......s.ssssss"}]},"castle":{"bpm":116,"spb":4,"tracks":[{"w":0.25,"v":0.14,"n":"F4:2 Bb4:2 D5:2 F5:2 F5:4 D5:4 Eb5:2 C5:2 A4:2 F4:2 C5:4 A4:4 Bb4:2 D5:2 F5:2 Bb5:2 A5:2 G5:2 F5:2 Eb5:2 D5:4 C5:4 Bb4:8 G5:2 G5:2 F5:2 Eb5:2 D5:4 Bb4:4 C5:2 C5:2 D5:2 Eb5:2 F5:8 Bb5:3 A5:1 G5:3 F5:1 Eb5:4 C5:4 Bb4:4 F4:4 Bb4:8"},{"w":"tri","v":0.3,"n":"Bb2:4 F2:4 Bb2:4 F2:4 F2:4 C3:4 F2:4 C3:4 Bb2:4 F2:4 Bb2:4 F2:4 F2:4 C3:4 Bb2:8 Eb2:4 Bb2:4 Bb2:4 F2:4 F2:4 C3:4 F2:4 C3:4 Eb2:4 Bb2:4 F2:4 C3:4 Bb2:4 F2:4 Bb2:8"},{"w":0.5,"v":0.05,"n":"r:2 D4:2 r:2 F4:2 r:2 D4:2 r:2 F4:2 r:2 C4:2 r:2 A3:2 r:2 C4:2 r:2 A3:2 r:2 D4:2 r:2 F4:2 r:2 D4:2 r:2 F4:2 r:2 C4:2 r:2 D4:2 r:2 C4:2 r:2 D4:2 r:2 G4:2 r:2 Eb4:2 r:2 G4:2 r:2 Eb4:2 r:2 C4:2 r:2 A3:2 r:2 C4:2 r:2 A3:2 r:2 G4:2 r:2 C4:2 r:2 G4:2 r:2 C4:2 r:2 D4:2 r:2 F4:2 r:2 D4:2 r:2 F4:2"},{"drum":1,"v":0.45,"n":"k.h.s.hsk.h.s.ssk.h.s.hsk.h.s.ssk.h.s.hsk.h.s.ssk.h.s.hsk.h.s.ssk.h.s.hsk.h.s.ssk.h.s.hsk.h.s.ssk.h.s.hsk.h.s.ssk.s.s.s.ssssk..."}]},"dungeon":{"bpm":84,"spb":3,"tracks":[{"w":"tri","v":0.24,"n":"G4:3 C5:3 E5:3 G5:6 E5:3 F#5:3 G5:3 E5:3 C5:9 E5:3 G5:3 C6:3 Bb5:6 G5:3 A5:3 F#5:3 E5:3 D5:3 C5:6"},{"w":0.125,"v":0.045,"n":"C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 C4:1 E4:1 G4:1 Bb3:1 D4:1 F4:1 Bb3:1 D4:1 F4:1 Bb3:1 D4:1 F4:1 D4:1 F#4:1 A4:1 D4:1 F#4:1 A4:1 D4:1 F#4:1 A4:1 G3:1 B3:1 D4:1 G3:1 B3:1 D4:1 G3:1 B3:1 D4:1"},{"w":"tri","v":0.3,"n":"C2:9 G1:9 C2:9 C2:9 C2:9 Bb1:9 D2:9 G1:9"},{"drum":1,"v":0.3,"n":"k........k........k........k........k........k........k........k.....sss"}]},"ship":{"bpm":138,"spb":4,"tracks":[{"w":0.25,"v":0.13,"n":"E5:4 B4:2 E5:2 G5:4 F#5:4 E5:2 D5:2 B4:4 D5:8 C5:4 E5:2 G5:2 C6:4 B5:4 A5:2 G5:2 F#5:4 D5:8 E5:2 E5:2 G5:2 B5:2 E6:4 D6:4 B5:2 A5:2 G5:4 B5:8 C6:4 B5:2 A5:2 G5:4 E5:4 F#5:4 D#5:4 B4:8"},{"w":0.125,"v":0.035,"n":"E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 C4:1 E4:1 G4:1 C5:1 C4:1 E4:1 G4:1 C5:1 C4:1 E4:1 G4:1 C5:1 C4:1 E4:1 G4:1 C5:1 D4:1 F#4:1 A4:1 D5:1 D4:1 F#4:1 A4:1 D5:1 D4:1 F#4:1 A4:1 D5:1 D4:1 F#4:1 A4:1 D5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 E4:1 G4:1 B4:1 E5:1 C4:1 E4:1 G4:1 C5:1 C4:1 E4:1 G4:1 C5:1 C4:1 E4:1 G4:1 C5:1 C4:1 E4:1 G4:1 C5:1 B3:1 D#4:1 F#4:1 B4:1 B3:1 D#4:1 F#4:1 B4:1 B3:1 D#4:1 F#4:1 B4:1 B3:1 D#4:1 F#4:1 B4:1"},{"w":"tri","v":0.3,"n":"E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 C2:2 C3:2 C2:2 C3:2 C2:2 C3:2 C2:2 C3:2 D2:2 D3:2 D2:2 D3:2 D2:2 D3:2 D2:2 D3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 E2:2 E3:2 C2:2 C3:2 C2:2 C3:2 C2:2 C3:2 C2:2 C3:2 B2:2 B3:2 B2:2 B3:2 B2:2 B3:2 B2:2 B3:2"},{"drum":1,"v":0.5,"n":"k.h.s.hkk.h.s.hhk.h.s.hkk.h.s.hhk.h.s.hkk.h.s.hhk.h.s.hkk.h.s.hhk.h.s.hkk.h.s.hhk.h.s.hkk.h.s.hhk.h.s.hkk.h.s.hhk.h.s.hkk.h.s.hh"}]},"castle_boss":{"bpm":150,"spb":4,"tracks":[{"w":0.25,"v":0.15,"n":"C5:2 C5:1 C5:1 C5:2 Eb5:2 G5:4 F5:2 Eb5:2 D5:2 D5:1 D5:1 D5:2 F5:2 Ab5:4 G5:2 F5:2 Eb5:2 G5:2 C6:4 Bb5:2 Ab5:2 G5:4 F5:2 Eb5:2 D5:2 B4:2 C5:8"},{"w":0.5,"v":0.12,"n":"C2:2 C2:2 C2:2 C2:2 C2:2 C2:2 C2:2 C2:2 G1:2 G1:2 G1:2 G1:2 G1:2 G1:2 G1:2 G1:2 Ab1:2 Ab1:2 Ab1:2 Ab1:2 Ab1:2 Ab1:2 Ab1:2 Ab1:2 G1:2 G1:2 G1:2 G1:2 G1:2 G1:2 G1:2 G1:2"},{"drum":1,"v":0.55,"n":"k.ssk.s.k.ssksssk.ssk.s.k.ssksssk.ssk.s.k.ssksssk.ssk.s.k.ssksss"}]},"dungeon_boss":{"bpm":144,"spb":4,"tracks":[{"w":0.125,"v":0.14,"n":"D5:3 A4:1 D5:2 F5:2 E5:4 A4:4 F5:3 E5:1 D5:2 C5:2 D5:4 A5:4 Bb5:3 A5:1 G5:2 F5:2 E5:2 F5:2 G5:4 A5:4 C#5:4 E5:4 A4:4"},{"w":0.5,"v":0.12,"n":"D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 D2:2 Bb1:2 Bb1:2 Bb1:2 Bb1:2 Bb1:2 Bb1:2 Bb1:2 Bb1:2 A1:2 A1:2 A1:2 A1:2 A1:2 A1:2 A1:2 A1:2"},{"drum":1,"v":0.55,"n":"k..sk..sk.k.s.ssk..sk..sk.k.s.ssk..sk..sk.k.s.ssk..sk..sk.k.s.ss"}]},"ship_boss":{"bpm":164,"spb":4,"tracks":[{"w":0.25,"v":0.11,"n":"E5:2 G5:2 B5:4 A5:2 G5:2 F#5:4 E5:2 G5:2 B5:4 C6:4 B5:4 A5:2 G5:2 F#5:2 E5:2 D5:4 F#5:4 E5:2 B4:2 D#5:4 E5:8"},{"w":"tri","v":0.32,"n":"E2:1 E3:1 E2:1 E3:1 E2:1 E3:1 E2:1 E3:1 E2:1 E3:1 E2:1 E3:1 E2:1 E3:1 E2:1 E3:1 C2:1 C3:1 C2:1 C3:1 C2:1 C3:1 C2:1 C3:1 C2:1 C3:1 C2:1 C3:1 C2:1 C3:1 C2:1 C3:1 D2:1 D3:1 D2:1 D3:1 D2:1 D3:1 D2:1 D3:1 D2:1 D3:1 D2:1 D3:1 D2:1 D3:1 D2:1 D3:1 B1:1 B2:1 B1:1 B2:1 B1:1 B2:1 B1:1 B2:1 B1:1 B2:1 B1:1 B2:1 B1:1 B2:1 B1:1 B2:1"},{"drum":1,"v":0.5,"n":"k.hsk.hsk.hsk.ssk.hsk.hsk.hsk.ssk.hsk.hsk.hsk.ssk.hsk.hsk.hsk.ss"}]},"win":{"bpm":150,"spb":4,"once":1,"tracks":[{"w":0.25,"v":0.16,"n":"G4:2 C5:2 E5:2 G5:6 E5:2 G5:10"},{"w":"tri","v":0.3,"n":"C3:6 G3:6 C3:12"},{"drum":1,"v":0.4,"n":"s.ss....k..............."}]},"lose":{"bpm":90,"spb":4,"once":1,"tracks":[{"w":0.5,"v":0.13,"n":"G4:6 E4:3 C4:9"},{"w":"tri","v":0.3,"n":"C3:9 C2:9"}]}});SONGS.default=SONGS.castle;

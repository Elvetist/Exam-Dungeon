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
  lookH:"L'armeria: equipaggia il tuo soldato",mapInfo:(d,n)=>`Scegli un capitolo. Sconfiggi i nemici e poi il boss. ${d}/${n} boss sconfitti.`,monLegend:(a,b,c,yn)=>`Nemici: ${a} (risposta multipla), ${b} (${yn?'sì/no':'una parola'}), ${c} (risposta aperta).`,
  mc:'Una sagoma da tiro ti sfida!',short:'Un drone ti sfida!',long:'Un soldato rosso ti sfida!',hat:'Copricapo',outfit:'Uniforme',cls:'Funzione',healed:'Recuperi un cuore!',
  perk:{fant:'Fanteria: resistente, parte con 4 cuori invece di 3.',mech:'Truppe meccanizzate: protette dalla corazza, partono con 4 cuori.',genio:'Genio: costruisce ripari, parte con 4 cuori.',
   art:'Artiglieria: colpi potenti, +50% di punti.',dca:'Difesa contraerea: non sbaglia un bersaglio, +50% di punti.',avi:'Forze aeree: si muove più veloce e schiva meglio.',
   treno:'Soldati del treno: con i cavalli si muove più veloce e schiva meglio.',san:'Truppe sanitarie: ogni 5 risposte giuste di fila recupera un cuore.',salv:'Truppe di salvataggio: ogni 5 risposte giuste di fila recupera un cuore.',
   log:'Logistica: sa procurarsi tutto, monete doppie.',pm:'Polizia militare: sequestra il doppio, monete doppie.',cond:'Aiuto alla condotta: comunicazioni rapide, +30% di tempo per rispondere.',cyber:'Cyber: analizza tutto, +30% di tempo per rispondere.'}},
 de:{intro:'Jedes Fach ist eine Kampagne, jedes Kapitel ein neues Gebiet mit eigenem Boss. Bewege dich mit WASD, den Pfeiltasten oder dem Finger: Gegner, die dich erreichen, fragen dich ab.',hGoal:'Gegner',
  homeH:'Der Bunker: Wähle deine Kampagne',homeP:'Jeder Befehl am Brett ist eine Kampagne, eine pro Fach. Jedes Kapitel ist ein Einsatz mit einem Boss am Ende.',btnLook:'Soldat ausrüsten',
  lookH:'Das Zeughaus: Rüste deinen Soldaten aus',mapInfo:(d,n)=>`Wähle ein Kapitel. Besiege die Gegner und dann den Boss. ${d}/${n} Bosse besiegt.`,monLegend:(a,b,c,yn)=>`Gegner: ${a} (Multiple Choice), ${b} (${yn?'Ja/Nein':'ein Wort'}), ${c} (offene Antwort).`,
  mc:'Eine Zielscheibe fordert dich heraus!',short:'Eine Drohne fordert dich heraus!',long:'Ein roter Soldat fordert dich heraus!',hat:'Kopfbedeckung',outfit:'Uniform',cls:'Funktion',healed:'Du erhältst ein Herz zurück!',
  perk:{fant:'Infanterie: zäh, startet mit 4 statt 3 Herzen.',mech:'Mechanisierte Truppen: gepanzert, starten mit 4 Herzen.',genio:'Genie: baut Deckungen, startet mit 4 Herzen.',
   art:'Artillerie: starke Treffer, +50 % Punkte.',dca:'Fliegerabwehr: trifft jedes Ziel, +50 % Punkte.',avi:'Luftwaffe: bewegt sich schneller und weicht besser aus.',
   treno:'Trainsoldaten: mit den Pferden schneller unterwegs und weichen besser aus.',san:'Sanitätstruppen: alle 5 richtigen Antworten in Folge gibt es ein Herz zurück.',salv:'Rettungstruppen: alle 5 richtigen Antworten in Folge gibt es ein Herz zurück.',
   log:'Logistik: organisiert alles, doppelte Münzen.',pm:'Militärpolizei: beschlagnahmt doppelt, doppelte Münzen.',cond:'Führungsunterstützung: schnelle Verbindungen, +30 % Zeit zum Antworten.',cyber:'Cyber: analysiert alles, +30 % Zeit zum Antworten.'}},
 fr:{intro:'Chaque matière est une campagne, chaque chapitre une nouvelle zone avec son boss. Déplace-toi avec ZQSD/WASD, les flèches ou le doigt : les ennemis qui t’atteignent t’interrogent.',hGoal:'Ennemis',
  homeH:'Le bunker : choisis ta campagne',homeP:'Chaque ordre du tableau est une campagne, une par matière. Chaque chapitre est une mission avec un boss à la fin.',btnLook:'Équiper le soldat',
  lookH:'L’arsenal : équipe ton soldat',mapInfo:(d,n)=>`Choisis un chapitre. Bats les ennemis, puis le boss. ${d}/${n} boss vaincus.`,monLegend:(a,b,c,yn)=>`Ennemis : ${a} (QCM), ${b} (${yn?'oui/non':'un mot'}), ${c} (réponse ouverte).`,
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
/* ---- un boss diverso per ogni capitolo (militare) ---- */
/* SERGENTE ISTRUTTORE ROSSO: berretto a visiera, megafono, urlo */
(()=>{const G=Grid(30,28);
  G.ell(14,18,9,6.5,'U');G.rect(7,22,21,23,'x');G.rect(13,22,15,23,'Y');   // busto e cinturone
  G.pts([[9,15],[10,15],[9,16],[11,16]],'Y');G.pts([[10,16]],'R');    // medaglie
  G.ell(6,13,3,2,'U').ell(22,13,3,2,'U');G.rect(4,12,8,12,'R').rect(20,12,24,12,'R');   // spalline
  G.ell(4.5,17,2.6,4,'U');G.ell(4.5,21.5,2.1,1.8,'K');                // braccio sinistro e pugno
  G.ell(23.5,15,2.6,3.5,'U');G.ell(24,12,1.8,1.6,'K');                // braccio destro
  G.tri([[24,11],[29,7],[29,16]],'S');G.rect(28,8,29,15,'s');         // megafono
  G.rect(9,24,12,27,'P').rect(16,24,19,27,'P');G.rect(9,27,12,27,'x').rect(16,27,19,27,'x');   // gambe
  G.rect(12,11,16,13,'K');                                              // collo taurino
  G.ell(14,8,4.4,3.7,'K');                                              // testa
  G.line(10,6,13,7,'x').line(18,6,15,7,'x');G.pts([[12,7],[16,7]],'x');   // sopracciglia e occhi
  G.ell(14,10.5,2.1,1.6,'M');G.rect(13,9,15,9,'w');                   // bocca urlante
  G.pts([[11,9],[12,9],[16,9],[17,9]],'H');                           // baffi
  G.ell(14,3,5.2,2.3,'U');G.rect(9,4,19,4,'R');G.rect(8,5,20,5,'x');  // berretto a visiera
  G.pts([[4,6],[3,7],[5,4],[24,4],[25,3],[23,6]],'Y');                // grida
  BOSS3.bs_sergeant={pal:{U:'#7a3832',R:'#d6302a',K:'#e8b890',M:'#5a1010',w:'#ffffff',H:'#5a3a20',Y:'#ffcc3d',S:'#d0d4da',s:'#8a9098',P:'#4a3a34',x:'#1a1414'},rows:G.rows()}})();
/* ROBOT DELL'ISPEZIONE: corpo rettangolare, occhio-lente, cartellina e penna, righello */
(()=>{const G=Grid(28,30);
  G.rect(10,25,12,28,'D').rect(16,25,18,28,'D');G.rect(9,29,13,29,'x').rect(15,29,19,29,'x');   // gambe
  G.rect(7,12,21,24,'M');G.rect(7,12,21,13,'R');G.rect(7,23,21,24,'R');   // corpo con fasce rosse
  G.rect(10,15,18,21,'P');G.pts([[11,16],[17,16]],'r');G.px(13,16,'q');G.px(15,16,'y');   // pannello e lucine
  G.line(11,18,17,18,'x');G.line(11,20,17,20,'x');                    // griglia
  G.pts([[8,14],[20,14],[8,22],[20,22]],'o');                         // rivetti
  G.rect(4,13,6,18,'D');                                              // braccio sinistro
  G.rect(0,15,7,26,'W');G.rect(1,17,6,25,'A');G.rect(2,14,5,16,'S');  // cartellina
  for(const y of [19,21,23]){G.line(3,y,5,y,'x');G.px(2,y,'r')}       // righe e spunte
  G.line(7,17,7,24,'b');G.px(7,25,'x');                               // penna
  G.rect(22,13,24,17,'D');                                            // braccio destro
  G.rect(25,1,26,24,'Y');for(let y=2;y<24;y+=2)G.px(25,y,'x');        // righello
  G.rect(23,16,26,18,'S');                                            // mano sul righello
  G.rect(12,10,16,11,'D');                                            // collo
  G.rect(8,2,20,9,'M');G.rect(8,2,20,2,'R');                          // testa
  G.line(14,0,14,1,'x');G.px(14,0,'r');                               // antennina
  G.ell(14,5.5,3.3,2.9,'S');G.ell(14,5.5,2.3,2,'x');G.ell(14,5.5,1.3,1.1,'r');G.px(13,5,'w');   // occhio-lente
  G.line(9,3,11,4,'x').line(19,3,17,4,'x');                           // sopracciglia metalliche
  G.line(10,8,18,8,'x');                                              // bocca a fessura
  BOSS3.bs_inspector={pal:{M:'#8a9098',D:'#5a6068',P:'#4a5058',R:'#b8302a',r:'#ff3a3a',q:'#6fe36a',y:'#ffd23a',o:'#2a2e34',x:'#1a1a20',w:'#ffffff',W:'#7a5030',A:'#eeeadc',S:'#c4ccd6',b:'#3a6ad8',Y:'#e8c040'},rows:G.rows()}})();
/* PENTOLONE DEL RANCIO: pentola con faccia, braccia, mestolo, minestra verde */
(()=>{const G=Grid(30,27);
  G.pts([[9,26],[11,25],[13,26],[16,25],[18,26],[20,25]],'F');G.pts([[10,26],[12,26],[17,26],[19,26],[15,26]],'Y');   // fuocherello
  G.rect(9,23,11,25,'x').rect(18,23,20,25,'x');                       // piedini
  G.ell(14.5,16,10.5,7.5,'M');G.rect(4,10,25,16,'M');                 // pentola
  G.rect(4,19,25,20,'R');                                             // fascia rossa
  G.rect(2,9,27,10,'S');                                              // bordo
  G.ell(14.5,8.5,10,1.8,'V');G.pts([[8,8],[13,9],[19,8],[22,9]],'g'); // minestra
  G.ell(10,6,1.8,1.6,'V').ell(17,5,2.2,2,'V');G.ell(20,2,1.2,1.1,'V');G.ell(13,2.5,1,1,'V');   // bolle
  G.pts([[9,5],[16,4],[20,1]],'q');
  G.ell(1.5,14,1.6,2.5,'M');G.ell(1.5,17.5,1.6,1.4,'D');              // braccio sinistro
  G.ell(27.5,13,1.6,2.2,'M');                                         // braccio destro
  G.line(28,13,23,1,'W',1);G.ell(22,2,2.6,1.8,'S');G.ell(22,1.6,1.6,0.8,'V');   // mestolo
  G.rect(27,11,29,13,'D');                                            // mano sul mestolo
  G.rect(9,12,12,14,'w').rect(17,12,20,14,'w');G.rect(11,13,12,14,'r').rect(17,13,18,14,'r');   // occhi
  G.line(8,11,12,12,'x').line(21,11,17,12,'x');                       // sopracciglia
  G.rect(11,16,18,18,'m');G.pts([[11,16],[13,16],[15,16],[17,16],[12,18],[14,18],[16,18],[18,18]],'w');   // bocca dentata
  G.pts([[6,15],[23,15]],'o');                                        // rivetti
  BOSS3.bs_cauldron={pal:{M:'#8a9098',D:'#5a6068',S:'#c4ccd6',R:'#b8302a',V:'#7bb83a',g:'#4a7a20',q:'#c8f080',w:'#ffffff',r:'#e02020',m:'#3a1010',x:'#1a1a20',o:'#3a3e44',W:'#6a4a2a',F:'#e8502a',Y:'#ffcc3d'},rows:G.rows()}})();
/* TORRETTA AUTOMATICA: treppiede, doppia canna, sensore rosso, cassetta munizioni */
(()=>{const G=Grid(31,26);
  G.line(14,16,6,25,'D',1).line(15,16,24,25,'D',1).line(15,16,15,25,'D');   // treppiede
  G.pts([[5,25],[6,25],[24,25],[25,25],[14,25],[16,25]],'x');
  G.rect(11,14,19,17,'M');                                            // perno
  G.rect(6,5,22,14,'O');G.rect(6,5,22,6,'R');G.rect(8,12,20,12,'R');  // corpo
  G.rect(22,7,30,8,'S').rect(22,11,30,12,'S');G.pts([[30,7],[30,8],[30,11],[30,12]],'x');   // doppia canna
  G.rect(22,6,24,13,'M');                                             // culatta
  G.ell(16,9,2.6,2.2,'x');G.ell(16,9,1.6,1.3,'r');G.px(15,8,'w');     // sensore rosso
  G.line(12,7,14,8,'x');                                              // ciglio
  G.rect(10,2,14,4,'M');G.line(12,0,12,1,'x');G.px(12,0,'r');         // antenna radar
  G.pts([[8,8],[8,10],[20,8]],'o');
  G.rect(0,13,6,18,'O');G.rect(0,13,6,13,'D');G.rect(2,15,4,16,'Y');  // cassetta munizioni
  for(let i=0;i<5;i++)G.px(5+i,12-i%2,'Y');                           // nastro di cartucce
  BOSS3.bs_turret={pal:{O:'#6b6a44',R:'#b8302a',M:'#8a9098',D:'#5a6068',S:'#c4ccd6',Y:'#e8c040',x:'#1a1a20',r:'#ff3a3a',w:'#ffffff',o:'#2a2a20'},rows:G.rows()}})();
/* DOTTORE PAZZO: camice insanguinato, occhiali tondi, mannaia alzata */
(()=>{const G=Grid(30,31);
  G.rect(7,13,19,26,'A').tri([[7,15],[5,26],[7,26]],'A').tri([[19,15],[21,26],[19,26]],'A');   // camice
  G.line(13,13,13,26,'a');G.pts([[12,16],[12,20],[12,24]],'x');      // apertura e bottoni
  G.pts([[9,17],[10,17],[10,18],[16,21],[17,21],[16,22],[8,23],[18,15],[15,25],[14,18]],'R');   // macchie
  G.rect(4,14,6,21,'A');G.ell(5,22.5,1.6,1.4,'K');G.line(4,23,1,27,'c');G.px(1,27,'S');   // braccio e siringa
  G.rect(19,8,21,14,'A');G.ell(20.5,6.5,1.6,1.5,'K');                  // braccio alzato
  G.rect(20,2,21,6,'W');G.rect(20,0,28,4,'S');G.rect(28,0,28,4,'w');G.rect(20,4,28,4,'s');G.px(22,1,'x');G.pts([[25,2],[26,3],[27,1],[24,3]],'R');   // mannaia: manico e lama
  G.rect(9,27,11,29,'P').rect(15,27,17,29,'P');G.rect(8,30,11,30,'x').rect(15,30,18,30,'x');   // gambe
  G.ell(13,8,3.8,3.4,'K');                                              // testa
  G.ell(13,4.5,5,2.2,'H');G.pts([[8,3],[9,2],[11,1],[14,1],[17,2],[18,3],[7,5],[19,5],[8,7],[18,7]],'H');   // capelli arruffati
  G.rect(10,7,11,8,'c').rect(15,7,16,8,'c');G.pts([[12,7],[14,7]],'x');G.pts([[10,7],[15,7]],'w');   // occhiali
  G.line(10,10,16,10,'x');G.pts([[11,10],[13,10],[15,10]],'w');G.pts([[10,9],[16,9]],'x');   // ghigno
  G.rect(11,12,15,12,'A');                                              // colletto
  BOSS3.bs_doctor={pal:{A:'#eeeee8',a:'#b8b8b0',R:'#b0202a',K:'#f0c8a0',H:'#d8d8d8',c:'#9fe8ff',w:'#ffffff',S:'#c4ccd6',s:'#7a828c',W:'#5a3a1e',P:'#4a4e56',x:'#1a1a20'},rows:G.rows()}})();
/* BERSAGLIO CORAZZATO: cerchi rosso-bianchi, gambe meccaniche, occhi arrabbiati, buchi */
(()=>{const G=Grid(28,31);
  G.line(10,20,6,25,'D',1).line(6,25,8,29,'D',1).line(17,20,21,25,'D',1).line(21,25,19,29,'D',1);   // gambe meccaniche
  G.pts([[6,25],[21,25]],'S');G.rect(5,30,10,30,'x').rect(17,30,22,30,'x');   // ginocchia e piedi
  G.line(3,11,0,15,'D',1).line(24,11,27,15,'D',1);G.pts([[0,16],[1,16],[27,16],[26,16]],'S');   // braccine
  G.ell(13.5,11,11,10.5,'R');G.ell(13.5,11,8.6,8.2,'A');G.ell(13.5,11,6.3,6,'R');G.ell(13.5,11,4,3.8,'A');G.ell(13.5,11,1.8,1.7,'R');   // cerchi
  G.rect(7,7,10,9,'w').rect(17,7,20,9,'w');G.rect(9,8,10,9,'x').rect(17,8,18,9,'x');   // occhi
  G.line(6,5,10,6,'x').line(21,5,17,6,'x');                           // sopracciglia
  G.rect(10,15,17,16,'m');G.pts([[10,15],[12,15],[14,15],[16,15],[11,16],[13,16],[15,16],[17,16]],'w');   // denti
  G.pts([[5,13],[21,4],[19,17],[4,6],[14,2]],'x');G.pts([[6,13],[22,4],[20,17]],'k');   // buchi di proiettile
  BOSS3.bs_target={pal:{R:'#d6302a',A:'#eeeadc',D:'#5a6068',S:'#a8b0ba',w:'#ffffff',x:'#1a1a20',m:'#4a1010',k:'#6a6060'},rows:G.rows()}})();
/* RAGNO MECCANICO: corpo tondo, occhio rosso, sei zampe, antenne */
(()=>{const G=Grid(32,25);
  const leg=(a,b,c)=>{G.line(a[0],a[1],b[0],b[1],'D',1).line(b[0],b[1],c[0],c[1],'D',1);G.px(b[0],b[1],'S');G.px(c[0],c[1],'x')};
  for(const s of [1,-1]){const X=x=>s>0?x:31-x;
    leg([X(10),9],[X(4),3],[X(1),13]);leg([X(10),13],[X(3),10],[X(1),21]);leg([X(11),15],[X(7),17],[X(5),24])}
  G.line(13,6,10,1,'x').line(18,6,21,1,'x');G.pts([[10,0],[21,0]],'r');   // antenne
  G.ell(15.5,11,7.5,6,'M');G.ell(15.5,8,5.5,2,'P');                   // corpo
  G.line(9,15,22,15,'R');G.pts([[10,10],[21,10],[12,6],[19,6]],'o');  // fascia rossa e rivetti
  G.ell(15.5,11,3,2.6,'x');G.ell(15.5,11,2,1.6,'r');G.px(14,10,'w');  // occhio
  G.line(12,7,14,8,'x').line(19,7,17,8,'x');                          // cipiglio
  G.pts([[13,17],[14,18],[18,17],[17,18]],'S');                       // chele
  BOSS3.bs_mechspider={pal:{M:'#8a9098',P:'#a8b0ba',D:'#5a6068',S:'#c4ccd6',R:'#b8302a',r:'#ff3a3a',w:'#ffffff',x:'#1a1a20',o:'#3a3e44'},rows:G.rows()}})();
/* DISTURBATORE RADIO: antenne storte, altoparlante, onde e scintille */
(()=>{const G=Grid(30,30);
  G.rect(10,25,12,28,'D').rect(17,25,19,28,'D');G.rect(9,29,13,29,'x').rect(16,29,20,29,'x');   // gambe
  G.rect(7,13,22,24,'O');G.rect(7,13,22,14,'R');                      // corpo
  G.ell(14.5,19,4.2,3.8,'x');G.ell(14.5,19,3,2.7,'S');G.ell(14.5,19,1.6,1.4,'x');G.pts([[11,19],[18,19],[14,16],[15,22]],'o');   // altoparlante
  G.pts([[8,16],[21,16]],'r');G.pts([[8,18],[21,18]],'q');            // lucine
  G.rect(4,14,6,20,'D').rect(23,14,25,20,'D');G.rect(3,20,6,22,'S').rect(23,20,26,22,'S');   // braccia
  G.line(11,5,10,2,'x').line(10,2,7,1,'x');G.px(7,0,'r');              // antenne storte
  G.line(13,5,13,0,'x');G.px(13,0,'Y');
  G.line(16,5,17,2,'x').line(17,2,20,2,'x');G.px(21,1,'r');
  G.line(19,5,23,3,'x');G.px(24,3,'Y');
  G.line(9,5,6,4,'x');G.px(5,4,'Y');
  G.rect(8,5,21,12,'M');G.rect(8,5,21,5,'R');                         // testa
  G.ell(11.5,8,2,1.8,'x');G.ell(11.5,8,1.2,1,'r');G.rect(16,8,18,9,'x');G.px(17,8,'r');   // occhi storti
  G.line(10,11,19,11,'x');G.pts([[11,10],[13,11],[15,10],[17,11]],'x'); // bocca a zig-zag
  for(const s of [1,-1]){const X=x=>s>0?x:29-x;                       // onde di disturbo
    G.pts([[X(1),15],[X(0),17],[X(0),18],[X(1),20]],'c');G.pts([[X(3),17],[X(2),18]],'c')}
  G.pts([[2,6],[3,7],[2,8],[3,9]],'Y');G.pts([[27,8],[26,9],[27,10],[26,11]],'Y');G.pts([[25,24],[26,25],[4,25],[3,24]],'Y');   // scintille
  BOSS3.bs_jammer={pal:{O:'#6b6a44',R:'#b8302a',M:'#8a9098',D:'#5a6068',S:'#c4ccd6',x:'#1a1a20',o:'#3a3e44',r:'#ff3a3a',q:'#6fe36a',c:'#7fd8f0',Y:'#ffd23a'},rows:G.rows()}})();
/* TALPA PERFORATRICE: corazza rossa, trivella a spirale, cingoli */
(()=>{const G=Grid(32,25);
  G.rect(2,18,23,23,'x');for(const x of [5,10,15,20])G.ell(x,20.5,2,2,'S');   // cingoli e ruote
  G.ell(13,12,11,7,'O');G.rect(3,15,23,17,'O');                        // corpo
  G.line(4,14,22,14,'R',1);G.pts([[8,8],[12,6],[18,7]],'o');          // fascia rossa e rivetti
  G.ell(9,9,3,2.2,'c');G.pts([[8,8],[9,8]],'w');                       // oblò
  G.pts([[17,9],[19,9]],'r');G.line(16,8,18,8,'x').line(20,8,19,8,'x');   // occhi cattivi
  G.tri([[23,6],[23,19],[31,12.5]],'T');for(let i=0;i<4;i++)G.line(24+i*2,7+i,25+i*2,18-i,'s');   // trivella a spirale
  G.rect(4,2,5,7,'x');G.ell(4.5,0.5,1.8,1.2,'H');G.ell(7,1,1.2,1,'H'); // scarico e fumo
  G.pts([[22,19],[23,20],[24,21],[21,20]],'B');                       // artigli
  BOSS3.bs_mole={pal:{O:'#6b6a44',R:'#c0302a',o:'#2a2a20',c:'#7fd0e8',w:'#ffffff',r:'#ff4a3a',x:'#1a1a18',S:'#8a8e96',T:'#c8ccd4',s:'#6a6e76',H:'#9a9a9a',B:'#d8d0b8'},rows:G.rows()}})();
/* SABOTATORE NOTTURNO: passamontagna, visore notturno verde, tronchesi, candelotto finto */
(()=>{const G=Grid(28,30);
  G.rect(9,25,12,28,'N').rect(15,25,18,28,'N');G.rect(8,29,12,29,'x').rect(15,29,19,29,'x');   // gambe
  G.rect(8,13,19,24,'N');G.rect(8,21,19,22,'L');G.pts([[10,21],[17,21]],'Y');   // tuta e cinturone
  G.rect(9,17,11,19,'L').rect(16,17,18,19,'L');                       // tasche
  G.rect(8,14,9,16,'R');                                              // fascia rossa al braccio
  G.rect(4,13,6,19,'N');G.ell(5,20.5,1.7,1.5,'B');                  // braccio sinistro
  G.rect(0,20,5,25,'R');G.line(0,21,5,21,'W').line(0,24,5,24,'W');G.pts([[1,22],[3,22],[2,23],[4,23]],'r');   // candelotto finto
  G.line(2,19,1,16,'W');G.pts([[0,15],[2,15],[1,14],[1,15]],'Y');            // miccia
  G.rect(20,10,22,16,'N');G.ell(21,9,1.6,1.5,'B');                    // braccio alzato
  G.line(20,8,24,2,'S',1);G.line(21,9,26,5,'S');G.line(22,10,27,7,'R',1);G.line(19,9,22,4,'R');   // tronchesi
  G.ell(13.5,8,4.3,4,'B');G.rect(11,12,16,12,'B');                    // testa in passamontagna
  G.rect(10,6,12,8,'G').rect(15,6,17,8,'G');G.px(11,7,'q');G.px(16,7,'q');G.rect(13,7,14,7,'G');   // visore notturno
  G.line(9,6,18,6,'x');
  G.rect(12,10,15,10,'K');G.pts([[12,10],[15,10]],'w');               // bocca nel passamontagna
  BOSS3.bs_saboteur={pal:{N:'#4a5268',L:'#68708a',B:'#33333d',G:'#4a6a3a',q:'#7aff6a',K:'#e8b890',w:'#ffffff',x:'#141418',R:'#c0302a',r:'#ff8a3a',Y:'#ffd23a',S:'#c4ccd6',W:'#d8d0b8'},rows:G.rows()}})();
/* ROBOT ARTIFICIERE: tozzo, casco antibomba, braccio a pinza, lucine */
(()=>{const G=Grid(31,27);
  G.rect(2,21,22,26,'x');for(const x of [5,10,15,20])G.ell(x,23.5,2,2,'S');   // cingoli
  G.rect(3,12,22,20,'O');G.rect(3,17,22,18,'Y');for(let x=3;x<=22;x+=3)G.pts([[x,17],[x+1,18]],'x');   // corpo e strisce di pericolo
  G.pts([[5,14],[7,14],[9,14]],'r');G.pts([[6,15],[8,15]],'q');G.px(10,15,'y');   // lucine
  G.ell(3,14,2.2,2.5,'M');                                            // spalla sinistra
  G.line(22,13,26,8,'S',1);G.ell(22,13,2,2,'M');G.px(26,8,'D');       // braccio a pinza
  G.line(26,8,24,3,'S',1).line(27,8,30,3,'S',1);G.pts([[24,2],[30,2]],'S');   // pinza
  G.ell(12.5,7,6.5,5.5,'O');G.rect(6,10,19,12,'O');                   // casco antibomba
  G.rect(8,5,17,9,'c');G.rect(8,5,17,5,'C');G.line(8,9,17,9,'C');     // visiera
  G.rect(10,7,11,8,'r').rect(14,7,15,8,'r');G.line(9,6,11,7,'x').line(16,6,14,7,'x');   // occhi cattivi
  G.rect(6,11,19,11,'R');                                             // bordo rosso
  G.line(12,1,12,0,'x');G.pts([[11,0],[13,0]],'R');G.px(12,0,'r');    // lampeggiante
  BOSS3.bs_bombbot={pal:{O:'#6b6a44',R:'#b8302a',M:'#8a9098',D:'#5a6068',S:'#a8b0ba',Y:'#e8c040',x:'#1a1a18',r:'#ff3a3a',q:'#6fe36a',y:'#ffd23a',c:'#5aa0b8',C:'#3a6a80'},rows:G.rows()}})();
/* TRASFORMATORE IMPAZZITO: cassone grigio, isolatori, faccia, scariche elettriche */
(()=>{const G=Grid(30,28);
  G.rect(5,25,8,27,'x').rect(21,25,24,27,'x');                        // piedi
  G.rect(2,11,4,23,'D').rect(25,11,27,23,'D');for(let y=12;y<23;y+=2){G.line(2,y,4,y,'x');G.line(25,y,27,y,'x')}   // alette di raffreddamento
  G.rect(5,8,24,25,'M');G.rect(5,8,24,9,'R');G.rect(5,24,24,25,'R');  // cassone
  for(const x of [9,15,21]){G.line(x,3,x,7,'S');G.ell(x,7,2.2,0.9,'I').ell(x,5,1.8,0.8,'I').ell(x,3,1.4,0.7,'I');G.px(x,1,'S')}   // isolatori
  G.rect(9,12,12,14,'y').rect(17,12,20,14,'y');G.rect(10,13,11,14,'x').rect(18,13,19,14,'x');   // occhi
  G.line(8,11,12,12,'x').line(21,11,17,12,'x');                       // sopracciglia
  G.rect(10,17,19,19,'m');for(let x=10;x<=19;x+=2)G.pts([[x,17],[x+1,19]],'w');   // denti
  G.tri([[14.5,20],[12,24],[17,24]],'Y');G.pts([[14,21],[15,22],[14,23]],'x');   // cartello di pericolo
  G.pts([[12,1],[11,2],[12,3],[18,0],[17,1],[18,2],[24,2],[25,3],[24,4],[26,5],[5,3],[4,4],[5,5],[3,6]],'y');   // scariche gialle
  G.pts([[0,9],[1,10],[0,11],[29,14],[28,15],[29,16],[1,25],[0,26],[28,24],[29,25]],'c');   // scariche azzurre
  BOSS3.bs_transformer={pal:{M:'#8a9098',D:'#5a6068',S:'#c4ccd6',R:'#b8302a',I:'#c8a070',Y:'#e8c040',y:'#ffe85a',c:'#7fe0ff',x:'#1a1a20',m:'#2a2a30',w:'#ffffff'},rows:G.rows()}})();
/* OBICE SEMOVENTE: canna lunga, cingoli e ruote, fumo */
(()=>{const G=Grid(32,24);
  G.rect(1,18,24,23,'x');for(const x of [4,9,14,19])G.ell(x,20.5,2,2,'S');G.ell(23,19.5,1.5,1.5,'S');   // cingoli e ruote
  G.rect(2,13,25,17,'O');G.line(2,15,25,15,'R');G.pts([[4,14],[23,14],[4,16],[23,16]],'o');   // scafo
  G.line(16,8,27,3,'S',1).line(16,9,27,4,'S',1).line(16,10,27,5,'s',1);G.rect(26,2,29,6,'M');G.pts([[29,4],[29,5]],'x');   // canna e freno di bocca
  G.ell(12,10,7,4.2,'O');G.rect(5,10,19,13,'O');                      // torretta
  G.rect(6,8,12,10,'x');G.pts([[8,9],[11,9]],'r');G.line(6,7,9,8,'x').line(13,7,11,8,'x');   // feritoia con occhi
  G.line(5,12,19,12,'R');
  G.rect(3,5,4,8,'D');                                                // scarico
  G.ell(30.5,1,1.5,1.2,'H').ell(28,0.5,1.2,0.8,'H');G.ell(31,4.5,1,1,'H');G.ell(4,2.5,1.4,1.3,'H');G.px(2,1,'H');   // fumo
  BOSS3.bs_howitzer={pal:{O:'#6b6a44',R:'#b8302a',M:'#8a9098',D:'#5a6068',S:'#a8b0ba',H:'#c8c8c8',s:'#6a7078',x:'#1a1a18',r:'#ff3a3a',o:'#2a2a20'},rows:G.rows()}})();
/* VERME INFORMATICO: segmenti a pixel verdi e neri, occhi rossi, codice binario */
(()=>{const G=Grid(30,28);
  const seg=[[3,24,1],[7,23,2],[11,22,2],[15,20,2],[18,17,2],[20,13,2]];
  seg.forEach(([x,y,r],i)=>{G.rect(x-r,y-r,x+r,y+r,i%2?'N':'V');G.px(x,y,i%2?'q':'k')});
  G.rect(15,1,27,10,'V');G.rect(15,1,27,1,'N');                       // testa
  G.pts([[16,3],[26,3],[16,9],[26,9],[21,2]],'k');
  G.rect(17,3,19,5,'x').rect(23,3,25,5,'x');G.rect(18,4,19,5,'r').rect(23,4,24,5,'r');   // occhi rossi
  G.rect(17,7,25,9,'x');G.pts([[17,7],[19,7],[21,7],[23,7],[25,7],[18,9],[20,9],[22,9],[24,9]],'w');   // bocca
  const one=(x,y)=>G.pts([[x,y],[x,y+1],[x,y+2],[x-1,y]],'q');
  const zero=(x,y)=>{G.rect(x,y,x+2,y+3,'q');G.rect(x+1,y+1,x+1,y+2,'.')};
  one(2,2);zero(5,5);one(9,1);zero(2,11);one(8,14);zero(25,17);one(28,13);zero(24,22);one(11,8);
  BOSS3.bs_worm={pal:{V:'#3aa040',N:'#1e3a24',k:'#9aff7a',q:'#6aff6a',x:'#0e140e',r:'#ff3030',w:'#e8ffe8'},rows:G.rows()}})();
/* ROBOT NBC: tuta gialla, maschera antigas, bombola verde che perde */
(()=>{const G=Grid(30,30);
  G.ell(26,5,3,2.5,'U').ell(23,2.5,2.4,2,'U').ell(27.5,1.5,2,1.4,'U');G.pts([[25,4],[22,2],[28,1]],'g');   // nuvola tossica
  G.rect(19,11,24,23,'V');G.rect(20,9,23,10,'D');G.line(22,8,24,6,'S');G.pts([[20,14],[20,18]],'q');G.rect(19,16,24,16,'R');   // bombola
  G.rect(9,25,12,28,'Y').rect(16,25,19,28,'Y');G.rect(8,29,12,29,'x').rect(16,29,20,29,'x');   // gambe e stivali
  G.rect(8,13,20,24,'Y');G.rect(8,20,20,21,'R');G.line(14,13,14,19,'D');   // tuta e cintura
  G.rect(4,14,6,20,'Y');G.ell(5,21.5,1.7,1.5,'x');                  // braccio sinistro
  G.rect(22,14,24,20,'Y');G.ell(23,21.5,1.6,1.5,'x');                 // braccio destro
  G.ell(14,7.5,5.5,5,'Y');                                            // cappuccio
  G.ell(14,8,4,3.4,'K');                                              // maschera antigas
  G.ell(12,7,1.5,1.4,'c').ell(16,7,1.5,1.4,'c');G.pts([[12,7],[16,7]],'r');   // lenti con occhi rossi
  G.rect(13,10,15,12,'S');G.pts([[13,12],[15,12],[14,11]],'o');       // filtro
  G.line(15,12,19,14,'x');                                            // tubo
  BOSS3.bs_nbcbot={pal:{Y:'#d8b830',R:'#b8302a',D:'#8a7420',K:'#3a3e44',c:'#9fe8ff',r:'#ff3030',S:'#a8b0ba',o:'#1a1a20',x:'#1a1a20',V:'#4a8a3a',q:'#b8f080',U:'#9ed05a',g:'#6a9a30'},rows:G.rows()}})();
/* DRONE SUBACQUEO: sottomarino con elica, luci, periscopio, bolle */
(()=>{const G=Grid(32,22);
  G.ell(1.5,10,1,2.6,'S').ell(1.5,16,1,2.6,'S');       // elica
  G.rect(3,12,5,14,'D');                                              // mozzo
  G.ell(16,13,11,5,'M');G.line(6,12,26,12,'R');                       // scafo con fascia rossa
  G.tri([[7,9],[11,9],[7,6]],'D').tri([[7,17],[11,17],[7,20]],'D');   // pinne
  G.rect(13,5,19,9,'M');G.rect(13,5,19,5,'R');                        // torretta
  G.line(17,5,17,1,'D');G.line(17,1,20,1,'D');G.px(21,1,'c');         // periscopio
  G.pts([[11,14],[15,14],[19,14]],'c');G.pts([[11,15],[15,15],[19,15]],'C');   // oblò
  G.ell(25,13,1.8,1.6,'x');G.ell(25,13,1,0.9,'r');G.px(24,12,'w');G.line(23,10,25,11,'x');   // occhio-telecamera
  G.pts([[28,9],[29,8],[30,9],[28,17],[29,18],[30,17]],'y');G.pts([[27,10],[27,16]],'y');   // luci
  G.pts([[1,4],[3,2],[5,5],[9,1],[24,3],[29,2],[30,5]],'b');G.ell(6,2,1,1,'b');G.ell(27,5,1,0.9,'b');   // bolle
  BOSS3.bs_subdrone={pal:{M:'#7a8088',D:'#4a5058',S:'#c4ccd6',R:'#b8302a',c:'#9fe8ff',C:'#5aa0b8',x:'#1a1a20',r:'#ff3a3a',w:'#ffffff',y:'#ffe85a',b:'#a8e0ff'},rows:G.rows()}})();
/* ORSO DELLE ALPI: in piedi, arrabbiato, zaino militare rubato, scatolette */
(()=>{const G=Grid(28,30);
  G.rect(5,9,22,18,'O');G.rect(5,9,22,10,'R');G.pts([[7,12],[20,12]],'o');   // zaino dietro
  G.ell(9.5,27,3,2.5,'F').ell(18.5,27,3,2.5,'F');G.pts([[7,29],[9,29],[11,29],[16,29],[18,29],[20,29]],'B');   // gambe e artigli
  G.ell(14,19,8,8,'F');G.ell(14,20.5,5,5.5,'L');                      // corpo e pancia
  G.line(9,13,10,24,'D',1).line(19,13,17,24,'D',1);                   // spallacci
  G.ell(4,16,2.5,4.2,'F').ell(24,16,2.5,4.2,'F');                     // braccia
  G.rect(1,19,5,24,'S').rect(23,19,27,24,'S');G.rect(1,20,5,22,'R').rect(23,20,27,22,'R');   // scatolette
  G.ell(3,19.5,2,1.6,'F').ell(25,19.5,2,1.6,'F');G.pts([[2,19],[4,19],[24,19],[26,19]],'B');   // zampe
  G.ell(9.5,3.5,2,1.8,'F').ell(18.5,3.5,2,1.8,'F');G.pts([[9.5,3.5],[18.5,3.5]],'N');   // orecchie
  G.ell(14,8,5.2,4.6,'F');                                            // testa
  G.ell(14,10.5,2.8,1.9,'N');G.rect(13,9,15,9,'x');                   // muso e naso
  G.rect(11,11,17,12,'m');G.pts([[11,11],[17,11],[12,12],[16,12]],'w');   // ringhio
  G.pts([[11,7],[17,7]],'r');G.line(9,5,12,6,'x').line(19,5,16,6,'x');   // occhi e sopracciglia
  BOSS3.bs_bear={pal:{F:'#7a4a2c',L:'#a87048',N:'#c89a70',B:'#eee4c8',O:'#6b6a44',R:'#b8302a',o:'#2a2a20',D:'#4a4a30',S:'#a8b0ba',x:'#1a1210',m:'#4a1010',w:'#ffffff',r:'#ff3a3a'},rows:G.rows()}})();
/* COMANDANTE VALANGA: mimetica da neve, giacca rossa, colbacco, sci e mitragliatrice giocattolo */
(()=>{const G=Grid(30,30);
  G.line(3,6,3,27,'D');G.ell(3,25,1.5,0.6,'D');                       // racchetta
  G.rect(0,28,25,28,'R');G.pts([[26,27],[27,26],[0,28]],'R');G.rect(4,29,24,29,'.');   // sci
  G.rect(9,21,12,27,'T').rect(15,21,18,27,'T');G.pts([[10,22],[12,24],[9,26],[16,23],[17,25],[15,26],[11,27]],'X');   // pantaloni mimetici
  G.rect(8,13,19,22,'R');G.rect(8,19,19,19,'x');G.px(13,19,'Y');G.pts([[13,15],[13,17]],'Y');   // giacca rossa
  G.rect(8,12,19,13,'A');G.rect(8,22,19,22,'A');                      // bordi di pelliccia
  G.ell(6,15,2,3,'T');G.ell(4.5,18,1.6,1.4,'K');G.pts([[6,14],[5,16]],'X');   // braccio sinistro sulla racchetta
  G.ell(21,16,2,3,'T');G.pts([[21,15]],'X');                         // braccio destro
  G.rect(14,16,26,17,'G');G.rect(26,16,28,16,'G');G.px(29,16,'q');G.ell(18,19,1.8,1.6,'G');G.rect(12,16,14,18,'G');   // mitragliatrice giocattolo
  G.ell(21.5,17,1.4,1.3,'K');
  G.ell(13.5,8,3.8,3.4,'K');                                          // testa
  G.ell(13.5,3.5,5.2,2.4,'H');G.rect(8,4,9,8,'H').rect(18,4,19,8,'H');G.px(13,2,'R');   // colbacco di pelliccia
  G.pts([[11,7],[16,7]],'x');G.line(10,6,12,7,'x').line(17,6,15,7,'x');   // occhi
  G.rect(11,10,16,10,'A');G.pts([[10,11],[17,11]],'A');G.px(13.5,9,'p'); // baffoni e naso rosso
  G.pts([[0,2],[2,0],[25,3],[27,1],[28,6],[24,8]],'b');               // fiocchi di neve
  BOSS3.bs_avalanche={pal:{T:'#e8eef4',X:'#a8b8c8',R:'#c8302a',A:'#f8f8f0',x:'#1a1a20',Y:'#ffcc3d',K:'#e8b890',G:'#4a4e56',q:'#ff8a2a',H:'#d8d0c0',D:'#5a6068',p:'#e86060',b:'#ffffff'},rows:G.rows()}})();
/* CACCIA NEMICO: visto dall'alto, ali a freccia, abitacolo con occhi, missili sotto le ali */
(()=>{const G=Grid(30,26);
  G.tri([[15,6],[0,19],[15,19]],'M').tri([[14,6],[29,19],[14,19]],'M');   // ali a freccia
  G.rect(0,18,2,19,'R').rect(27,18,29,19,'R');                          // estremità rosse
  G.tri([[15,17],[8,25],[15,25]],'M').tri([[14,17],[21,25],[14,25]],'M');   // impennaggi
  G.rect(8,24,10,25,'R').rect(19,24,21,25,'R');
  for(const [x,y0,y1] of [[4,13,18],[8,10,17],[25,13,18],[21,10,17]]){G.rect(x,y0,x+1,y1,'W');G.rect(x,y0,x+1,y0,'R');G.pts([[x-1,y1],[x+2,y1]],'s')}   // missili
  G.ell(14.5,12,3.3,12.5,'F');                                          // fusoliera
  G.rect(10,10,10,14,'x').rect(19,10,19,14,'x');                        // prese d'aria
  G.ell(14.5,1.6,1.6,2,'R');                                           // muso rosso
  G.ell(14.5,7.5,4,5,'F');
  G.ell(14.5,7,3.2,3.6,'c');                                              // abitacolo
  G.rect(12,6,13,7,'w').rect(16,6,17,7,'w');G.pts([[13,7],[16,7]],'r');G.pts([[12,5],[13,6],[17,5],[16,6]],'x');   // occhi cattivi
  G.line(13,9,16,9,'x');G.pts([[14,9],[15,9]],'w');G.pts([[12,8],[17,8]],'x');   // ghigno sul vetro
  G.line(14,13,14,20,'R').line(15,13,15,20,'R');                        // fascia rossa
  G.pts([[13,25],[14,25],[15,25],[16,25]],'o');                         // fiamma ugello
  BOSS3.bs_fighter={pal:{F:'#a4aab2',M:'#7a8089',R:'#c8302a',W:'#e8e8e0',s:'#5a5e66',c:'#7fd0e8',r:'#ff3a2a',x:'#1a1a20',w:'#ffffff',o:'#ffb030'},rows:G.rows()}})();
/* DIRIGIBILE SPIA: involucro rosso-grigio, gondola, telecamera, antenna, eliche */
(()=>{const G=Grid(30,25);
  G.tri([[6,7],[0,1],[0,9]],'R').tri([[6,13],[0,19],[0,11]],'R').rect(0,1,1,19,'R');G.line(1,2,1,18,'D');      // pinne di coda
  G.ell(15,10,13.5,7.5,'G');                                            // involucro
  G.only((x,y)=>x>=9&&x<=11||x>=19&&x<=20,'G','R');                     // fasce rosse
  G.line(4,10,26,10,'g');                                               // cucitura
  G.ell(24,8,2.4,2,'w');G.rect(24,8,25,9,'r');G.px(25,9,'x');G.line(21,5,25,6,'x');   // occhio cattivo
  G.line(14,2,14,0,'x');G.pts([[13,0],[15,0]],'r');                     // antenna
  G.rect(10,17,20,20,'D');G.rect(12,18,13,19,'c').rect(16,18,17,19,'c');G.pts([[12,18],[17,18]],'w');   // gondola e finestrini
  G.line(9,17,11,16,'x').line(21,17,19,16,'x');                         // cavi
  G.rect(14,21,16,22,'S');G.px(15,23,'r');G.pts([[14,23],[16,23]],'x'); // telecamera
  G.rect(8,18,9,19,'S');G.line(7,15,7,22,'b');                          // elica sinistra
  G.rect(21,18,22,19,'S');G.line(23,15,23,22,'b');                      // elica destra
  BOSS3.bs_blimp={pal:{G:'#9a9ea6',g:'#6a6e76',R:'#b8302a',D:'#5a4a3e',S:'#7a7e86',Y:'#ffcc3d',c:'#7fd0e8',b:'#d8dce4',r:'#ff3a2a',x:'#1a1a20',w:'#ffffff'},rows:G.rows()}})();
/* UFFICIALE OMBRA: impermeabile lungo, cappello, occhiali scuri, valigetta, ombra */
(()=>{const G=Grid(26,30);
  G.ell(12,28,11,1.8,'z');                                              // ombra a terra
  G.rect(7,12,17,27,'C').tri([[7,14],[4,27],[7,27]],'C').tri([[17,14],[20,27],[17,27]],'C');   // impermeabile
  G.line(12,13,12,27,'k');G.pts([[11,16],[11,20],[13,16],[13,20]],'x'); // abbottonatura
  G.rect(6,19,18,20,'B');G.rect(11,19,13,20,'Y');                       // cintura
  G.ell(6,14,2.6,2,'C').ell(18,14,2.6,2,'C');                            // spalle
  G.rect(3,14,6,22,'C');G.ell(4.5,23,1.5,1.3,'K');                       // braccio sinistro
  G.rect(18,14,21,20,'C');G.ell(20,21,1.4,1.2,'K');                      // braccio destro
  G.rect(17,22,24,27,'V');G.rect(19,21,22,21,'x');G.rect(17,24,24,24,'v');G.px(20,25,'Y').px(21,25,'Y');   // valigetta
  G.rect(9,27,11,28,'x').rect(13,27,15,28,'x');                          // scarpe
  G.tri([[8,9],[12,14],[9,14]],'C').tri([[16,9],[12,14],[15,14]],'C');  // bavero alzato
  G.ell(12,8,3.4,3.4,'K');                                               // viso
  G.rect(12,12,12,14,'R');                                               // cravatta
  G.rect(8,6,16,8,'k');G.rect(9,7,11,8,'x').rect(13,7,15,8,'x');G.pts([[10,7],[14,7]],'r');   // occhiali scuri
  G.line(10,10,14,11,'x');                                               // ghigno storto
  G.rect(4,4,20,5,'H');G.ell(12,2.5,4.5,2.6,'H');G.rect(8,3,16,3,'R');   // cappello con nastro
  BOSS3.bs_shadow={pal:{C:'#4a4f5c',B:'#2e3038',H:'#2a2c34',K:'#c8b4a0',R:'#b8302a',V:'#6a4a2e',v:'#4a3020',Y:'#ffcc3d',k:'#121216',x:'#0e0e12',r:'#ff4a3a',z:'#141418'},rows:G.rows()}})();
/* ROBOT SALDATORE: robot tozzo con maschera da saldatore, bombola sulla schiena, tubi, torcia con scintille, chiave inglese */
(()=>{const G=Grid(31,30);
  G.rect(3,6,6,20,'G');G.rect(4,5,5,5,'G');G.rect(4,4,5,4,'x');G.pts([[4,9],[5,9],[4,15],[5,15]],'g');   // bombola del gas sulla schiena
  G.rect(8,26,12,29,'P').rect(17,26,21,29,'P');G.rect(7,29,13,29,'x').rect(16,29,22,29,'x');G.rect(8,26,12,26,'x').rect(17,26,21,26,'x');   // gambe e stivali
  G.rect(7,12,23,25,'M');G.rect(7,12,23,13,'L');                       // corpo e bordo superiore
  for(let x=7;x<=23;x++)if((x>>1)%2)G.rect(x,24,x,25,'Y');else G.rect(x,24,x,25,'x');   // fascia di pericolo gialla e nera
  G.rect(7,17,23,18,'R');                                               // fascia rossa
  G.ell(11,15,1.6,1.4,'w');G.px(11,15,'x');G.px(12,14,'r');            // manometro
  G.rect(15,14,21,15,'m');G.pts([[16,14],[18,14],[20,14]],'q');        // lucine di stato
  G.rect(11,20,19,23,'m');G.pts([[12,21],[14,21],[16,21],[18,21],[13,22],[15,22],[17,22]],'q');   // griglia di raffreddamento
  G.pts([[8,14],[22,14],[8,22],[22,22],[8,19],[22,19]],'x');            // bulloni
  G.pts([[20,20],[21,21],[19,22],[21,19]],'s');                         // bruciature
  G.ell(5,14,2.8,2.8,'M').ell(25,14,2.8,2.8,'M');G.pts([[5,14],[25,14]],'x');   // spalle snodate
  G.rect(3,17,6,22,'M');G.rect(3,19,6,19,'x');G.rect(2,23,6,24,'S');G.rect(1,25,3,28,'S');G.rect(4,26,6,27,'S');G.px(2,28,'x');   // braccio con chiave inglese
  G.rect(24,17,27,21,'M');G.rect(24,19,27,19,'x');G.rect(26,21,29,23,'S');G.rect(29,21,30,22,'x');   // braccio con torcia
  G.line(6,6,9,11,'H');G.pts([[24,16],[25,16],[26,16]],'H');                          // tubi del gas
  G.pts([[30,19],[28,18],[30,16],[27,17],[29,14],[26,20],[30,24],[28,25]],'Y');G.pts([[29,18],[28,17],[30,20]],'w');G.pts([[29,20],[30,21]],'o');   // scintille e fiamma
  G.rect(10,2,20,11,'M');G.rect(9,4,21,10,'M');G.rect(9,10,21,11,'L');  // testa
  G.rect(11,4,19,8,'K');G.rect(12,5,18,7,'o');G.pts([[13,6],[17,6]],'Y');G.rect(11,4,19,4,'s');   // maschera con bagliore
  G.pts([[9,6],[21,6]],'S');G.pts([[9,7],[21,7]],'x');                  // cerniere della maschera
  G.rect(14,0,16,1,'R');G.px(15,0,'r');G.pts([[12,0],[18,0]],'Y');      // lampeggiante
  G.pts([[11,9],[13,9],[15,9],[17,9],[19,9]],'x');                      // presa d'aria
  BOSS3.bs_welder={pal:{M:'#7c8086',L:'#9aa0a8',R:'#c0302a',m:'#3a3d42',q:'#ff8a3a',P:'#5a5e64',S:'#b8bec6',s:'#4a4c50',x:'#1a1a1e',K:'#22252a',o:'#ff9a2a',Y:'#ffd23a',w:'#ffffff',r:'#ff4a3a',G:'#3f7a4a',g:'#d8d8d8',H:'#2a2c30'},rows:G.rows()}})();
/* BOMBARDIERE: dall'alto, quattro motori, portellone aperto con bombe */
(()=>{const G=Grid(32,28);
  G.rect(0,10,31,15,'M').ell(0.5,12.5,1.5,2.5,'M').ell(31,12.5,1.5,2.5,'M');   // ali dritte
  G.rect(0,13,2,15,'R').rect(29,13,31,15,'R');
  G.rect(9,23,22,25,'M');G.rect(9,24,10,25,'R').rect(21,24,22,25,'R');  // stabilizzatori
  G.ell(15.5,13.5,4.2,13.5,'F');                                        // fusoliera
  for(const x of [4,9,22,27]){G.ell(x,10,1.6,3,'D');G.line(x-3,7,x+3,7,'b');G.px(x,7,'x')}   // motori ed eliche
  G.rect(13,13,18,20,'x');                                              // portellone aperto
  for(const [x,y] of [[14,14],[17,14],[14,18],[17,18]]){G.rect(x,y,x,y+1,'Y');G.px(x,y+1,'q')}   // bombe
  G.rect(12,13,12,20,'R').rect(19,13,19,20,'R');                        // portelloni rossi
  G.ell(15.5,5,4,4.5,'F');G.ell(15.5,4.5,3.2,3,'c');                                             // muso vetrato
  G.rect(13,4,14,5,'w').rect(17,4,18,5,'w');G.pts([[14,5],[17,5]],'r');G.pts([[13,3],[14,3],[17,3],[18,3]],'x');   // occhi
  G.line(14,7,17,7,'x');                                                // bocca
  G.rect(15,0,16,1,'R');                                                // punta
  G.ell(15.5,24.5,1.5,1.8,'c');G.px(15,25,'x').px(16,25,'x');           // torretta di coda
  BOSS3.bs_bomber={pal:{F:'#6b6a44',M:'#5a5a3c',D:'#4a4a44',R:'#b8302a',b:'#c8ccd4',Y:'#c8b050',q:'#b8302a',c:'#7fd0e8',r:'#ff3a2a',x:'#1a1a18'},rows:G.rows()}})();
/* RADAR MOBILE CORAZZATO: parabola enorme su cingoli, onde radar, lucine */
(()=>{const G=Grid(30,28);
  G.rect(2,22,25,27,'x');for(const x of [5,10,15,20,23])G.ell(x,24.5,1.8,1.8,'S');   // cingoli
  G.rect(3,16,24,21,'O');G.rect(18,12,25,21,'O');                        // scafo e cabina
  G.line(3,19,24,19,'R');                                                // fascia rossa
  G.rect(20,13,24,15,'c');G.rect(21,14,21,15,'r').rect(23,14,23,15,'r');G.line(20,13,22,14,'x').line(24,13,23,14,'x');   // finestrino con occhi
  G.pts([[5,17],[8,17],[11,17],[14,17]],'o');                            // rivetti
  G.rect(10,10,12,16,'S');G.rect(8,15,14,16,'S');                        // albero
  G.ell(9,7,7,6.5,'P');G.ell(10,7,5,5,'p');                              // parabola
  G.line(9,7,13,4,'k');G.ell(13.5,3.5,1.4,1.4,'r');                      // illuminatore
  G.pts([[17,2],[18,3],[18,4],[17,5]],'q');G.pts([[20,0],[21,1],[22,2],[22,3],[22,4],[22,5],[21,6]],'q');   // onde
  G.pts([[26,1],[27,3],[27,5],[26,7]],'q');
  G.px(25,11,'r').px(19,11,'e').px(3,15,'r');G.line(25,11,25,12,'k');   // lucine
  BOSS3.bs_radar={pal:{O:'#5e6440',R:'#b8302a',S:'#8a8e96',P:'#c4c8d0',p:'#9aa0aa',k:'#3a3e46',c:'#7fd0e8',o:'#2a2a20',r:'#ff3a2a',e:'#ffdd44',q:'#7fff7a',x:'#1a1a18'},rows:G.rows()}})();
/* ELICOTTERO DA TRASPORTO: bimotore a rotori in tandem, visto di lato */
(()=>{const G=Grid(32,25);
  G.line(0,3,15,3,'b').line(16,1,31,1,'b');                              // pale dei rotori
  G.rect(3,4,8,8,'O').rect(23,2,27,8,'O');G.rect(5,3,6,3,'x').rect(25,1,25,1,'x');   // piloni
  G.rect(2,8,26,18,'O');G.ell(26,13,5,5.5,'O');G.tri([[2,9],[0,8],[2,15]],'O');   // fusoliera
  G.rect(3,6,6,8,'O');
  G.ell(27,12,3,2.6,'c');G.rect(26,11,26,12,'r').rect(29,11,29,12,'r');G.pts([[25,10],[26,10],[28,10],[29,10]],'x');   // vetrata con occhi
  G.line(26,15,29,15,'x');G.pts([[27,15],[28,15]],'w');                  // bocca
  G.line(2,13,23,13,'R');                                                // fascia rossa
  for(const x of [6,10,14])G.rect(x,10,x+1,11,'c');                      // oblò
  G.rect(16,10,20,17,'D');G.line(16,13,20,13,'k');                       // portellone
  G.rect(5,16,12,18,'D');G.rect(4,15,13,15,'D');                         // sponsons/motori
  G.rect(6,19,7,20,'x').rect(21,19,22,20,'x');G.ell(6.5,21,1.5,1.5,'x').ell(21.5,21,1.5,1.5,'x');   // carrello
  G.pts([[7,21],[22,21]],'S');
  BOSS3.bs_transport={pal:{O:'#6b6a44',D:'#55553a',R:'#b8302a',b:'#c8ccd4',c:'#7fd0e8',S:'#8a8e96',r:'#ff3a2a',k:'#2a2a20',x:'#1a1a18',w:'#ffffff'},rows:G.rows()}})();
/* AUTOCISTERNA CORAZZATA: cisterna blindata, simbolo infiammabile, fiamma allo scarico */
(()=>{const G=Grid(32,25);
  G.rect(1,17,30,19,'x');                                                // telaio
  G.ell(11,11,10.5,6.5,'T');G.rect(1,6,20,17,'T');                       // cisterna
  G.ell(1.5,11.5,1.4,5.5,'S');                                           // fondo cisterna
  G.only((x,y)=>y===6||y===16||x===8||x===15,'T','S');                   // piastre di blindatura
  G.pts([[3,8],[3,14],[10,8],[10,14],[17,8],[17,14]],'o');               // rivetti
  G.tri([[11,8],[14,11],[11,14]],'Y').tri([[11,8],[8,11],[11,14]],'Y');  // rombo pericolo
  G.pts([[11,10],[10,11],[11,11],[12,11],[11,12],[10,12],[12,12]],'R');G.px(11,9,'R');   // fiamma nel simbolo
  G.rect(22,7,30,17,'C');G.rect(21,10,22,17,'C');                        // cabina
  G.rect(24,8,29,11,'c');G.rect(25,9,25,10,'r').rect(28,9,28,10,'r');G.line(24,8,26,9,'x').line(29,8,27,9,'x');   // parabrezza con occhi
  G.rect(29,13,31,16,'S');for(const y of [14,15])G.line(29,y,31,y,'k');  // griglia/paraurti
  G.line(23,13,28,13,'R');                                               // fascia rossa
  G.rect(20,4,21,9,'k');                                                 // scarico
  G.ell(20.5,1.8,1.8,2,'f');G.pts([[20,2],[21,2],[20,1],[21,3]],'e');G.pts([[19,0],[22,0]],'f');   // fiamma
  for(const x of [4,9,18,27]){G.ell(x,21,2.6,2.6,'l');G.ell(x,21,1.3,1.3,'b');G.px(x,21,'x')}   // ruote
  BOSS3.bs_tanker={pal:{l:'#34342f',b:'#9a9ea6',T:'#7a7e72',S:'#5a5e56',C:'#6b6a44',R:'#c8302a',Y:'#ffcc3d',c:'#7fd0e8',k:'#2a2a28',o:'#2a2a20',r:'#ff3a2a',x:'#1a1a18',f:'#ff8a20',e:'#ffdd44'},rows:G.rows()}})();
/* DRONE INVISIBILE: ala volante nera, sfumata ai bordi, luci rosse */
(()=>{const G=Grid(30,22);
  G.tri([[15,1],[0,14],[15,14]],'N').tri([[14,1],[29,14],[14,14]],'N');  // ala
  G.tri([[0,14],[7,18],[7,14]],'N').tri([[29,14],[22,18],[22,14]],'N');  // bordo d'uscita a W
  G.tri([[7,14],[11,20],[15,14]],'N').tri([[22,14],[18,20],[14,14]],'N');
  G.only((x,y)=>(x<6||x>23)&&(x+y)%2===0,'N','m');                       // bordi trasparenti
  G.only((x,y)=>(x<3||x>26)&&(x+y)%2===1,'N','l');
  G.ell(14.5,9,3.5,6,'D');                                               // dorso
  G.line(10,12,5,15,'l').line(19,12,24,15,'l');                          // riflessi
  G.rect(12,7,13,7,'r').rect(16,7,17,7,'r');G.pts([[11,6],[18,6]],'x');G.pts([[12,8],[17,8]],'q');   // visori rossi
  G.line(13,10,16,10,'q');                                               // fessura
  G.pts([[1,13],[28,13],[14,1],[15,1]],'r');                             // luci di posizione
  G.pts([[11,19],[18,19]],'q');
  BOSS3.bs_stealth={pal:{N:'#2a2c38',D:'#1e2028',m:'#4a5068',l:'#6a7290',r:'#ff2a2a',q:'#a01818',x:'#0a0a0e'},rows:G.rows()}})();
/* BOMBA PLANANTE: bomba con alette, faccia cattiva, scintille dalla coda */
(()=>{const G=Grid(30,24);
  G.tri([[7,12],[0,5],[4,12]],'F').tri([[7,12],[0,19],[4,12]],'F');      // impennaggi
  G.rect(3,11,8,13,'F');
  G.tri([[8,0],[12,0],[19,7]],'W').tri([[8,0],[19,7],[12,7]],'W').tri([[8,23],[12,23],[19,17]],'W').tri([[8,23],[19,17],[12,17]],'W'); // alette plananti
  G.ell(17,12,10.5,6.5,'B');                                             // corpo
  G.only((x,y)=>x>=10&&x<=11,'B','R');                                   // fascia rossa
  G.ell(26,12,2,3.5,'S');                                                // ogiva
  G.rect(18,9,19,10,'w').rect(23,9,24,10,'w');G.pts([[19,10],[23,10]],'r');G.line(17,7,20,9,'x').line(25,7,22,9,'x');   // occhi
  G.rect(18,13,25,15,'M');for(const x of [18,20,22,24])G.px(x,13,'w');for(const x of [19,21,23,25])G.px(x,15,'w');   // bocca dentata
  G.pts([[14,8],[13,15],[15,16]],'o');                                   // rivetti
  G.pts([[1,11],[0,13],[2,9],[1,15],[0,10]],'e');G.pts([[2,12],[1,12],[0,8],[2,16]],'f');   // scintille
  BOSS3.bs_glidebomb={pal:{B:'#5e6440',F:'#4a4e34',W:'#7a8089',R:'#c8302a',S:'#8a8e96',M:'#5a1010',w:'#ffffff',r:'#ff2a2a',x:'#1a1a18',o:'#2a2a20',e:'#ffdd44',f:'#ff8a20'},rows:G.rows()}})();
/* CACCIA NOTTURNO: visto di fronte, nero-blu, visori verdi, luci di posizione */
(()=>{const G=Grid(32,24);
  G.tri([[9,0],[11,0],[12,11]],'N').tri([[22,0],[20,0],[19,11]],'N');   // derive verticali
  G.rect(9,0,11,2,'N').rect(20,0,22,2,'N');G.pts([[10,0],[21,0]],'r');
  G.tri([[16,11],[0,15],[16,16]],'N').tri([[15,11],[31,15],[15,16]],'N');   // ali
  G.rect(0,15,2,16,'N').rect(29,15,31,16,'N');G.pts([[0,15],[1,15]],'r');G.pts([[30,15],[31,15]],'q');   // luci di posizione
  for(const x of [5,26]){G.ell(x,18.5,1.5,1.5,'S');G.px(x,18,'R')}       // missili (di fronte)
  for(const x of [9,22])G.ell(x,17.5,1.2,1.2,'S');
  G.ell(10,14,3,3,'D').ell(21,14,3,3,'D');G.ell(10,14,1.8,1.8,'x').ell(21,14,1.8,1.8,'x');   // prese d'aria
  G.ell(15.5,13,5,6,'N');                                                // fusoliera
  G.ell(15.5,8,3.6,3.2,'c');                                             // tettuccio
  G.ell(15.5,9,2,1.6,'H');G.rect(14,8,17,8,'q');G.pts([[14,8],[17,8]],'g');   // casco con visori verdi
  G.ell(15.5,15.5,2.4,2.4,'D');G.ell(15.5,15.5,1,1,'x');                 // muso radar
  G.line(13,19,18,19,'x');G.pts([[14,19],[16,19]],'w');                  // ghigno
  G.rect(14,20,17,22,'D');G.rect(15,23,16,23,'x');                       // carrello
  BOSS3.bs_nightfighter={pal:{N:'#262a40',D:'#3a4060',S:'#8a8e96',R:'#c8302a',c:'#3a5878',H:'#1a1c28',g:'#9aff6a',q:'#3ae04a',r:'#ff2a2a',x:'#0e0e14',w:'#ffffff'},rows:G.rows()}})();
for(const k of ["bs_sergeant", "bs_inspector", "bs_cauldron", "bs_turret", "bs_doctor", "bs_target", "bs_mechspider", "bs_jammer", "bs_mole", "bs_saboteur", "bs_bombbot", "bs_transformer", "bs_howitzer", "bs_worm", "bs_nbcbot", "bs_subdrone", "bs_bear", "bs_avalanche", "bs_fighter", "bs_blimp", "bs_shadow", "bs_welder", "bs_bomber", "bs_radar", "bs_transport", "bs_tanker", "bs_stealth", "bs_glidebomb", "bs_nightfighter"])IMG[k]=hd(BOSS3[k].rows,BOSS3[k].pal);
THEMES.castle.bosses=[{img:"bs_sergeant",name:"Sergente istruttore rosso"},{img:"bs_inspector",name:"Robot dell'ispezione"},{img:"general",name:"Generale Rosso"},{img:"bs_cauldron",name:"Pentolone del rancio"},{img:"bs_turret",name:"Torretta automatica"},{img:"bs_doctor",name:"Dottore pazzo"},{img:"bs_target",name:"Bersaglio corazzato"},{img:"tank",name:"Carro armato rosso"},{img:"bs_mechspider",name:"Ragno meccanico"},{img:"bs_jammer",name:"Disturbatore radio"}];
THEMES.dungeon.bosses=[{img:"mech",name:"Mech della fortezza"},{img:"bs_mole",name:"Talpa perforatrice"},{img:"bs_saboteur",name:"Sabotatore notturno"},{img:"bs_bombbot",name:"Robot artificiere"},{img:"bs_transformer",name:"Trasformatore impazzito"},{img:"bs_howitzer",name:"Obice semovente"},{img:"ai",name:"Supercomputer IA"},{img:"bs_worm",name:"Verme informatico"},{img:"bs_nbcbot",name:"Robot NBC"},{img:"bs_subdrone",name:"Drone subacqueo"},{img:"bs_bear",name:"Orso delle Alpi"},{img:"bs_avalanche",name:"Comandante Valanga"}];
THEMES.ship.bosses=[{img:"bs_fighter",name:"Caccia nemico"},{img:"gunship",name:"Elicottero d'attacco"},{img:"bs_blimp",name:"Dirigibile spia"},{img:"bs_shadow",name:"Ufficiale ombra"},{img:"bs_welder",name:"Robot saldatore"},{img:"bs_bomber",name:"Bombardiere"},{img:"bs_radar",name:"Radar mobile corazzato"},{img:"bs_transport",name:"Elicottero da trasporto"},{img:"bs_tanker",name:"Autocisterna corazzata"},{img:"bs_stealth",name:"Drone invisibile"},{img:"bs_glidebomb",name:"Bomba planante"},{img:"swarm",name:"Sciame di droni"},{img:"bs_nightfighter",name:"Caccia notturno"}];
Object.assign(NM,{"Sergente istruttore rosso":["Roter Drillsergeant","Sergent instructeur rouge"],"Robot dell'ispezione":["Inspektionsroboter","Robot d'inspection"],"Pentolone del rancio":["Lebender Suppenkessel","Marmite de la soupe"],"Torretta automatica":["Automatischer Geschützturm","Tourelle automatique"],"Dottore pazzo":["Verrückter Doktor","Docteur fou"],"Bersaglio corazzato":["Gepanzerte Zielscheibe","Cible blindée"],"Ragno meccanico":["Mechanische Spinne","Araignée mécanique"],"Disturbatore radio":["Funkstörer","Brouilleur radio"],"Talpa perforatrice":["Bohrmaulwurf","Taupe foreuse"],"Sabotatore notturno":["Nächtlicher Saboteur","Saboteur nocturne"],"Robot artificiere":["Entschärfungsroboter","Robot démineur"],"Trasformatore impazzito":["Durchgedrehter Transformator","Transformateur fou"],"Obice semovente":["Panzerhaubitze","Obusier automoteur"],"Verme informatico":["Computerwurm","Ver informatique"],"Robot NBC":["ABC-Roboter","Robot NBC"],"Drone subacqueo":["Unterwasserdrohne","Drone sous-marin"],"Orso delle Alpi":["Alpenbär","Ours des Alpes"],"Comandante Valanga":["Kommandant Lawine","Commandant Avalanche"],"Caccia nemico":["Feindlicher Kampfjet","Chasseur ennemi"],"Dirigibile spia":["Spionage-Luftschiff","Dirigeable espion"],"Ufficiale ombra":["Schattenoffizier","Officier de l'ombre"],"Robot saldatore":["Schweissroboter","Robot soudeur"],"Bombardiere":["Bomber","Bombardier"],"Radar mobile corazzato":["Gepanzertes Mobilradar","Radar mobile blindé"],"Elicottero da trasporto":["Transporthelikopter","Hélicoptère de transport"],"Autocisterna corazzata":["Gepanzerter Tankwagen","Camion-citerne blindé"],"Drone invisibile":["Tarnkappendrohne","Drone furtif"],"Bomba planante":["Gleitbombe","Bombe planante"],"Caccia notturno":["Nachtjäger","Chasseur de nuit"]});

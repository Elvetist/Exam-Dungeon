/* ===================== TERRA DI MEZZO: Le Cronache delle Ere (mgesch) e Le Forge di Mordor (moek) ===================== */
/* decorazioni nuove dei due mondi (disegnate in pixel, originali) */
{const baseDeco=TDMDECO;TDMDECO=function(o){const d=baseDeco(o),{R,b,rnd,top,line}=o;
  const lamp=(x,y,rad=14,col='#ffe2a8')=>room.torches.push({x,y,lamp:rad,col}),fire=(x,y,big)=>room.torches.push(big?{x,y,big:1}:{x,y});
  const disc=(x,y,rx,ry,c)=>tdmDisc(R,x,y,rx,ry,c),poly=(p,c)=>tdmPoly(R,p,c),alpha=(a,f)=>{b.globalAlpha=a;f();b.globalAlpha=1};
  const side=()=>{const s=rnd();return s<.5?10+rnd()*70:W-80+rnd()*70};
  const smoke=(x,y,n=5)=>alpha(.35,()=>{for(let k=0;k<n;k++)disc(x+Math.sin(k*1.3)*3+k,y-k*5,3+k*.8,2+k*.4,'#8a8a8a')});
  const pole=(x,y,h,c='#5a3a1e')=>{R('#00000030',x-2,y,6,2);R(c,x,y-h,2,h);R(shade(c,1.3),x,y-h,1,h)};
  const tatter=(x,y,c)=>{R(c,x,y,10,12);for(let k=0;k<10;k+=2)R(c,x+k,y+12,1,2+((k*7)%3));R(shade(c,1.25),x,y,10,1);R(shade(c,.7),x+3,y+4,4,3)};
  return Object.assign(d,{
   /* lance e spade piantate nel terreno, resti di una grande battaglia */
   spears(){for(let i=0;i<16;i++){const x=side(),y=top+14+rnd()*(H-top-30),l=8+rnd()*8,dx=(rnd()-.5)*5;R('#0003',x-2,y,5,2);line(x,y,x+dx,y-l,rnd()<.5?'#6a4a2a':'#5a5a60');R('#c8ccd4',x+dx-1,y-l-2,2,3);if(rnd()<.3)R('#8a2a1e',x+dx-2,y-l+3,4,2)}},
   /* stendardi stracciati su pali */
   oldbanners(){const cs=['#6a1e1a','#2a3a5a','#4a4a2a','#1e1e24'];for(const [x,k] of [[30,0],[W-36,1],[96,2],[W-104,3]]){const y=top+(k>1?14:30);pole(x,y,28);tatter(x+2,y-27,cs[k])}},
   /* gigli gialli dei Campi Iridati */
   irises(){for(let i=0;i<40;i++){const x=10+rnd()*(W-20),y=top+10+rnd()*(H-top-20);if(Math.abs(x-W/2)<50&&Math.abs(y-H/2)<30)continue;R('#3e6a30',x,y,1,4);R('#4e7a3a',x+1,y+1,1,3);R('#ffd23d',x-1,y-1,3,1);R('#ffe880',x,y-2,1,1);R('#d8a020',x,y,1,1)}},
   /* fuochi tra le rovine (Amon Sûl brucia) */
   burning(){for(const [x,y] of [[34,top+2],[W-44,top+4],[120,top-2],[W-130,top]]){fire(x,y,1);smoke(x,y-8,6)}for(let i=0;i<14;i++){const x=side(),y=top+6+rnd()*40;R('#ff8a2a',x,y,1,1);R('#ffcc3d',x,y-1,1,1)}},
   /* carri da guerra dei Carrieri */
   chariots(){for(const [x,y,dr] of [[18,top+38,1],[W-70,top+22,-1],[W-60,H-30,-1]]){R('#0004',x-2,y+8,52,3);R('#5a3a1e',x+(dr>0?0:22),y-6,26,10);R('#7a5230',x+(dr>0?0:22),y-6,26,2);R('#3a2412',x+(dr>0?24:20),y+2,3,2);
     disc(x+(dr>0?12:34),y+5,6,6,'#3a2412');disc(x+(dr>0?12:34),y+5,4,4,'#6a4a2a');R('#3a2412',x+(dr>0?11:33),y+1,2,8);R('#3a2412',x+(dr>0?8:30),y+4,8,2);
     line(x+(dr>0?26:22),y-2,x+(dr>0?44:4),y-4,'#4a2e16');R('#c8a040',x+(dr>0?0:44),y-8,2,4)}},
   /* tende dell'accampamento */
   tents(){for(const [x,y,c] of [[60,top+10,'#8a6a40'],[W-120,top+14,'#7a4a2a'],[140,top+6,'#6a5a3a'],[W-50,top+40,'#8a5a30']]){R('#0004',x-14,y+1,30,3);poly([[x-14,y],[x,y-18],[x+14,y]],c);poly([[x-14,y],[x,y-18],[x-2,y]],shade(c,1.2));poly([[x-3,y],[x,y-8],[x+3,y]],'#1a1210');R('#3a2412',x,y-22,1,5);R('#a82a1e',x+1,y-22,4,2)}},
   /* il Lago Specchio sotto le montagne (Azanulbizar) */
   mirrormere(){const x=W/2,y=top+16;disc(x,y,58,10,'#2a3a4a');disc(x,y,54,8,'#3a5a7a');disc(x-10,y-2,30,3,'#5a7a9a');for(let k=0;k<7;k++)R('#ffffff',x-40+k*13,y-3+((k*5)%4),2,1);R('#c8d8f0',x-2,y-1,1,1);R('#ffe9a0',x+6,y+1,1,1)},
   /* navi dei Corsari con le vele nere */
   blacksails(){for(const [x0,y,s] of [[24,20,1],[W-118,24,.85]]){const L=90*s;poly([[x0,y-6],[x0+8,y+2],[x0+L-8,y+2],[x0+L,y-8],[x0+L-6,y-5],[x0+10,y-4]],'#3a2414');R('#5a3a1e',x0+8,y-3,L-16,1);R('#8a2a1e',x0+10,y-1,L-20,1);
     for(const mx of [x0+L*.35,x0+L*.68]){R('#2a1a10',mx,y-34*s,2,30*s);poly([[mx+2,y-32*s],[mx+18*s,y-22*s],[mx+2,y-10*s]],'#141016');poly([[mx-1,y-30*s],[mx-14*s,y-20*s],[mx-1,y-12*s]],'#1e1a22');R('#8a2a1e',mx+2,y-33*s,8,2)}lamp(x0+L-8,y-8,10,'#ffb070')}},
   /* ponti di corda e passerelle della Città dei Goblin */
   ropebridges(){for(const [y,x0,x1] of [[top-6,0,W*.45],[top+4,W*.55,W],[top-14,W*.3,W*.75]]){for(let x=x0;x<x1;x+=3){const s=Math.sin((x-x0)/(x1-x0)*Math.PI)*4;R('#6a4a2a',x,y+s,3,2);R('#3a2412',x,y+s+2,1,1)}line(x0,y-5,x1,y-5,'#8a6a40')}for(let i=0;i<6;i++){const x=20+rnd()*(W-40);fire(x,top-10-rnd()*8)}},
   /* la torre in rovina di Dol Guldur */
   darktower(){const x=W/2+70;poly([[x-14,top],[x-10,4],[x+10,2],[x+15,top]],'#141416');poly([[x-10,4],[x-6,-2],[x-2,4]],'#141416');poly([[x+4,3],[x+9,-3],[x+10,2]],'#141416');for(let y=10;y<top-4;y+=8)R('#2a3a2a',x-3,y,2,3);
     alpha(.4,()=>{disc(x,top-4,40,6,'#5a7a5a');disc(x-30,top+2,30,4,'#5a7a5a')});lamp(x-2,14,10,'#9aff9a')},
   /* pipistrelli nel cielo */
   bats(){for(let i=0;i<12;i++){const x=10+rnd()*(W-20),y=4+rnd()*(top-8);R('#1a1218',x-3,y,7,1);R('#1a1218',x-4,y-1,2,1);R('#1a1218',x+3,y-1,2,1);R('#1a1218',x,y+1,1,1);R('#ff3a2a',x,y,1,1)}},
   /* campi coltivati a file (Nurn) */
   slavefields(){for(let r=0;r<6;r++){const y=top+6+r*7;for(let x=8;x<W-8;x+=2){if(Math.abs(x-W/2)<46&&r>2)continue;R(r%2?'#4a3a22':'#5a4a2a',x,y,2,3);if((x+r*5)%6==0){R('#7a8a3a',x,y-2,1,2);R('#b8a040',x,y-3,1,1)}}}},
   /* sacchi di grano accatastati */
   grainsacks(){for(const [x,y] of [[20,H-34],[W-46,H-40],[W-60,top+40],[36,top+46]])for(let k=0;k<5;k++){const sx=x+(k%3)*9+(k>2?4:0),sy=y-(k>2?6:0);R('#0003',sx,sy+6,9,2);disc(sx+4,sy+3,5,4,'#b89a60');R('#d8bc80',sx+2,sy,4,1);R('#7a5a30',sx+3,sy-1,3,1)}},
   /* la torre pallida di Minas Morgul */
   morgultower(){const x=W/2;poly([[x-12,top],[x-8,8],[x-4,0],[x+4,0],[x+8,8],[x+12,top]],'#4a5a52');R('#6a8a7a',x-4,2,2,top-4);for(let y=10;y<top-2;y+=7)R('#9affc8',x+1,y,2,3);R('#9affc8',x-1,0,2,2);
     alpha(.3,()=>disc(x,top-6,30,10,'#9affc8'));lamp(x,6,16,'#9affc8')},
   /* bancarelle del mercato */
   stalls(){for(const [x,y,c] of [[14,top+20,'#8a2a1e'],[W-62,top+16,'#2a4a6a'],[W-70,H-34,'#6a5a2a'],[20,H-32,'#5a2a4a']]){R('#0004',x-2,y+16,52,3);R('#6a4a2a',x,y+2,48,12);R('#8a6a3a',x,y+2,48,2);for(let k=0;k<48;k+=8)R(k%16?c:shade(c,1.4),x+k,y-6,8,6);R('#3a2412',x,y-6,2,22);R('#3a2412',x+46,y-6,2,22);
     for(let k=0;k<5;k++)disc(x+6+k*9,y+1,3,2,['#c8a040','#a83a2a','#8aa040','#d8d0b8','#6a8ac8'][k])}},
   /* carretti carichi */
   carts(){for(const [x,y] of [[16,top+36],[W-64,top+30],[W/2-120,H-30]]){R('#0004',x-2,y+10,50,3);R('#6a4a2a',x,y,40,6);for(let k=0;k<3;k++){R('#8a6a3a',x+2+k*13,y-9,11,9);R('#5a3a1e',x+2+k*13,y-9,11,1);R('#5a3a1e',x+7+k*13,y-9,1,9)}disc(x+8,y+7,5,5,'#3a2412');disc(x+32,y+7,5,5,'#3a2412');disc(x+8,y+7,2,2,'#8a6a3a');disc(x+32,y+7,2,2,'#8a6a3a');line(x+40,y+2,x+52,y+6,'#4a2e16')}},
   /* le Torri dei Denti ai lati */
   teeth(){for(const x of [8,W-36]){poly([[x,top+4],[x+4,0],[x+24,0],[x+28,top+4]],'#1a1616');R('#2e2828',x+6,4,3,top);for(let y=8;y<top;y+=9)R('#ff6a2a',x+16,y,2,3);R('#2e2828',x+2,0,24,3);for(let k=0;k<24;k+=6)R('#1a1616',x+2+k,-2,3,3);fire(x+17,2)}},
   /* rovi spinosi del Morgai */
   thorns(){for(let i=0;i<18;i++){const x=side(),y=top+10+rnd()*(H-top-26);R('#0003',x-6,y+1,14,2);for(let k=0;k<7;k++){const a=k*.9+rnd(),l=4+rnd()*6;line(x,y,x+Math.cos(a)*l,y-Math.abs(Math.sin(a))*l,'#2a1e18')}R('#5a2a2a',x-1,y-3,2,1)}},
   /* incudini incandescenti */
   anvils(){for(const [x,y] of [[70,top+30],[W-96,top+34],[W/2+70,H-34]]){R('#0004',x-8,y+8,26,3);R('#2a2a30',x,y+2,10,6);R('#3e3e46',x-6,y-2,22,4);R('#5a5a64',x-6,y-2,22,1);R('#e0401a',x-2,y-3,12,1);R('#ffcc3d',x+2,y-3,4,1);for(let k=0;k<4;k++)R('#ffcc3d',x+4+(rnd()-.5)*14,y-6-rnd()*8,1,1);lamp(x+4,y-2,10,'#ff8a3d')}}})}}

/* ---- musiche originali: cronaca solenne e martellare delle forge ---- */
Object.assign(SONGS,{
 cronache:{bpm:88,spb:4,tracks:[
  {w:.5,v:.1,n:'E4:4 G4:4 B4:8 A4:4 G4:2 F#4:2 E4:8 D4:4 E4:4 G4:4 B4:4 C5:8 B4:8 A4:4 C5:4 E5:8 D5:4 C5:2 B4:2 A4:8 G4:4 A4:4 B4:4 G4:4 E4:12 r:4'},
  {w:.25,v:.035,n:'B3:16 G3:16 C4:16 B3:16 A3:16 E4:16 D4:16 B3:16'},
  {w:'tri',v:.28,n:'E2:8 B1:8 E2:8 G2:8 C2:8 G2:8 E2:8 B1:8 A1:8 E2:8 C2:8 A1:8 G1:8 D2:8 E2:16'},
  {drum:1,v:.16,n:'k.......k...s...'.repeat(8)}]},
 forge:{bpm:104,spb:4,tracks:[
  {w:.5,v:.09,n:'C4:2 C4:2 Eb4:4 C4:2 G4:2 F4:4 Eb4:2 D4:2 C4:8 C4:2 C4:2 Eb4:4 G4:2 Ab4:2 G4:4 F4:2 Eb4:2 D4:8 Eb4:2 F4:2 G4:4 Ab4:4 G4:4 F4:2 Eb4:2 D4:4 B3:4 C4:12 r:4'},
  {w:.25,v:.03,n:'G3:16 Ab3:16 G3:16 G3:16 C4:16 C4:16 G3:16 G3:16'},
  {w:'tri',v:.3,n:'C2:4 C2:4 G1:4 C2:4 Ab1:4 Ab1:4 G1:8 C2:4 C2:4 G1:4 C2:4 F1:4 G1:4 C2:8 Ab1:4 Ab1:4 F1:4 F1:4 G1:4 G1:4 C2:8 C2:16'},
  {drum:1,v:.22,n:'k.sk..s.k.sk.sss'.repeat(8)}]}});
if(SONGS.castle_boss)SONGS.cronache_boss=SONGS.castle_boss;if(SONGS.dungeon_boss)SONGS.forge_boss=SONGS.dungeon_boss;

/* ---- le due campagne ---- */
Object.assign(CAMP_THEME,{mgesch:'cronache',moek:'forge'});
TDM_BOSSES.cronache=[{img:'tr_baraddur',name:'Capitano di Barad-dûr'},{img:'tr_gladden',name:'Capo orco dei Monti Brumosi'},{img:'tr_hilltroll',name:'Troll delle colline di Rhudaur'},{img:'tr_carndum',name:'Capitano di Carn Dûm'},
  {img:'tr_wainrider',name:'Signore dei Carrieri'},{img:'tr_scatha',name:'Scatha il Verme'},{img:'tr_balchoth',name:'Capo dei Balchoth'},{img:'tr_smaug',name:'Smaug il Dorato'},
  {img:'tr_azog',name:'Azog il Profanatore'},{img:'tr_corsair',name:'Capitano dei Corsari di Umbar'},{img:'tr_goblinking',name:'Il Grande Goblin'},{img:'tr_necro',name:'Il Negromante di Dol Guldur'},{img:'tr_bolg',name:'Bolg del Nord'}];
TDM_MIX.cronache={img:'tr_ancalagon',name:'Ancalagon il Nero del ripasso'};
TDM_BOSSES.forge=[{img:'tf_easterling',name:'Capo dei mercenari Esterling'},{img:'tf_quartermaster',name:'Il Furiere delle lance'},{img:'tf_overseer',name:'Sorvegliante di Nurn'},{img:'tf_gatekeeper',name:'Guardiano dei lasciapassare'},
  {img:'tf_gorbag',name:'Gorbag'},{img:'tf_planner',name:'Il Grande Pianificatore'},{img:'tf_shagrat',name:'Shagrat'},{img:'tf_variag',name:'Mercante dei Variaghi di Khand'},
  {img:'tf_caravan',name:'Carovaniere di Rhûn'},{img:'tf_forgemaster',name:'Mastro delle Forge di Udûn'},{img:'tf_castellan',name:'Castellano delle Torri dei Denti'},{img:'tf_tracker',name:'Orco segugio del Morgai'},{img:'tf_lugburz',name:'Capitano Uruk di Lugbúrz'}];
TDM_MIX.forge={img:'tf_nazgul',name:'Nazgûl ispettore del ripasso'};
THEMES.cronache={label:'Le Cronache delle Ere',mixBoss:TDM_MIX.cronache,bosses:TDM_BOSSES.cronache,mix:12,rooms:[
 {n:'Dagorlad, la Piana della Battaglia',floor:TF('ash','#5a524a','#524a42','#34302a'),wall:['mordor','#3a2a24','#6a3a24','#241c18'],deco:['spears','oldbanners','ashrocks'],fx:'dust',dark:.15},
 {n:'I Campi Iridati',floor:TF('marsh','#4e6a40','#46623a','#2e4228'),wall:['mountains','#7a8aa0','#b0c0d4','#4a5a4a'],deco:['river','reeds','irises'],fx:'none',dark:.1},
 {n:'Amon Sûl in fiamme',floor:TF('grass','#5a6a40','#52623a','#3a4628'),wall:['hills','#1a1430','#4a2a3a','#2e3424'],deco:['ruins','burning','stonesG'],fx:'embers',dark:.3,tint:['#ff8a3d',.06]},
 {n:'La caduta di Fornost',floor:F('cobble','#8a8a90','#828288','#5a5a60'),wall:['battlements','#5a6478','#8a94a8','#4a4a50'],deco:['rubble','oldbanners','pines'],fx:'snow',dark:.15,tint:['#d0e0ff',.06]},
 {n:"L'accampamento dei Carrieri",floor:F('dirt','#8a7a5a','#827252','#5a4e38'),wall:['hills','#c8a070','#f0d8a0','#6a5a3a'],deco:['chariots','tents','campfire'],fx:'dust'},
 {n:'Le Montagne Grigie',floor:TF('snow','#d8e0e8','#ccd4dc','#9aa4b0'),wall:['mountains','#6a7488','#a8b4c4','#5a6474'],deco:['snowrocks','bones','pines'],fx:'snow',dark:.1,tint:['#c8d8ff',.08]},
 {n:'I Campi di Celebrant',floor:TF('grass','#6a9a44','#62923e','#44682c'),wall:['hills','#8fc8f0','#c8e8fa','#44682c'],deco:['river','horsebanners','spears','flowers'],fx:'none'},
 {n:'Erebor, la Montagna Solitaria',floor:F('stone','#6a5e4e','#625646','#3e362c'),wall:['dwarfhall','#5a4e40','#4e4436','#2a241c'],deco:['gold','chests','pillars','torches'],fx:'sparkle',dark:.3},
 {n:'Azanulbizar',floor:TF('grass','#5a6a4a','#526244','#3a4632'),wall:['mountains','#5a6478','#8a96aa','#3a4632'],deco:['mirrormere','spears','stonesG'],fx:'none',dark:.2},
 {n:'Pelargir, il porto del Sud',floor:F('wood','#7a5a3a','#725234','#443020'),wall:['sea','#4a6a88','#9ab8d4'],deco:['blacksails','barrels','crates'],fx:'none',dark:.1},
 {n:'La Città dei Goblin',floor:F('dirt','#3a3430','#342e2a','#1e1a18'),wall:['rock','#2a2624','#342e2a','#141210'],deco:['ropebridges','bones','crates','gold','candles'],fx:'drip',dark:.5},
 {n:'Dol Guldur',floor:TF('leaves','#2e3a2a','#283426','#182216'),wall:['forest','#1a2220','#2a3430','#121a14'],deco:['darktower','deadtrees','bigwebs'],fx:'fog',dark:.45,tint:['#9aff9a',.05]},
 {n:'La Battaglia dei Cinque Eserciti',floor:TF('grass','#5a6a44','#52623e','#3a4630'),wall:['mountains','#4a4a5a','#7a7a8a','#3a4630'],deco:['bats','spears','oldbanners'],fx:'embers',dark:.2}]};
THEMES.forge={label:'Le Forge di Mordor',mixBoss:TDM_MIX.forge,bosses:TDM_BOSSES.forge,mix:12,rooms:[
 {n:'Durthang, la fortezza perduta',floor:F('stone','#4a4644','#42403e','#2a2826'),wall:['battlements','#2a2224','#4a3030','#2e2a28'],deco:['rubble','oldbanners','torches'],fx:'dust',dark:.3},
 {n:'Gli arsenali di Cirith Gorgor',floor:F('cobble','#4a4440','#423c38','#2a2624'),wall:['blackgate','#3a2420','#6a3424','#141210'],deco:['racks','crates','barrels','torches'],fx:'embers',dark:.3},
 {n:'I campi di Nurn',floor:F('dirt','#5a4a34','#52442e','#342a1e'),wall:['mordor','#4a2a1e','#8a4a24','#2a1e16'],deco:['slavefields','grainsacks'],fx:'dust',dark:.1,tint:['#ff8a3d',.04]},
 {n:'Carach Angren, la Bocca di Ferro',floor:TF('ash','#3e3634','#38302e','#201a18'),wall:['blackgate','#4a2a24','#7a3a2a','#141210'],deco:['table','candles','spikes'],fx:'embers',dark:.25},
 {n:'Minas Morgul',floor:F('stone','#3e4a44','#38443e','#222a26'),wall:['rock','#1e2622','#2a3430','#101614'],deco:['morgultower','ghostlights'],fx:'fog',dark:.45,tint:['#9affc8',.06]},
 {n:'Le sale dei piani di Barad-dûr',floor:F('stone','#2e2a2a','#282424','#161414'),wall:['dwarfhall','#2a2222','#241e1e','#100c0c'],deco:['maptable','shelves','candles','torches'],fx:'none',dark:.4},
 {n:'La Torre di Cirith Ungol',floor:F('stone','#4a4240','#423a38','#2a2422'),wall:['rock','#2a2222','#342a2a','#141010'],deco:['cells','bones','torches'],fx:'drip',dark:.4},
 {n:'Il mercato del Lago Núrnen',floor:F('cobble','#6a5e4e','#625646','#3e362c'),wall:['sea','#2a2a3a','#5a4a4a'],deco:['stalls','barrels'],fx:'none',dark:.15,tint:['#ff8a3d',.04]},
 {n:'Le carovane di Rhûn',floor:F('dirt','#8a7650','#826e4a','#5a4c34'),wall:['hills','#c89a60','#f0d090','#6a5434'],deco:['carts','tents','campfire'],fx:'dust'},
 {n:'Le forge di Udûn',floor:TF('ash','#3a3030','#342a2a','#1e1616'),wall:['mordor','#5a1e14','#a83a1a','#1a1010'],deco:['furnaces','anvils','lavaflow'],fx:'embers',dark:.2,tint:['#ff5a2a',.06]},
 {n:'Le Torri dei Denti',floor:TF('ash','#3a3634','#343030','#1e1c1a'),wall:['blackgate','#3a2a24','#6a3a2a','#141210'],deco:['teeth','spikes'],fx:'embers',dark:.25},
 {n:'Le strade del Morgai',floor:TF('ash','#3e3430','#382e2a','#201a18'),wall:['mordor','#3a1e18','#6a2a18','#141010'],deco:['thorns','ashrocks'],fx:'dust',dark:.2},
 {n:'Barad-dûr',floor:TF('ash','#2e2828','#282222','#161212'),wall:['mordor','#4a1a12','#8a2a14','#141010'],deco:['ashpits','eyetower','oldbanners'],fx:'embers',dark:.25,tint:['#ff5a2a',.07]}]};
Object.assign(THEME_MON,{cronache:{mc:'tm_easterling',short:'tm_bat',long:'tm_corsair'},forge:{mc:'tm_forgeorc',short:'tm_snaga',long:'tm_whipper'}});
Object.assign(MONS,{
 tm_easterling:{n:{it:['Un esterling','Esterling'],de:['Ein Ostling','Ostling'],fr:['Un Oriental','Oriental']}},
 tm_bat:{n:{it:['Un pipistrello gigante','Pipistrello gigante'],de:['Eine Riesenfledermaus','Riesenfledermaus'],fr:['Une chauve-souris géante','Chauve-souris géante']}},
 tm_corsair:{n:{it:['Un corsaro di Umbar','Corsaro di Umbar'],de:['Ein Korsar von Umbar','Korsar von Umbar'],fr:['Un corsaire d’Umbar','Corsaire d’Umbar']}},
 tm_forgeorc:{n:{it:['Un orco delle forge','Orco delle forge'],de:['Ein Schmiedeork','Schmiedeork'],fr:['Un orque des forges','Orque des forges']}},
 tm_snaga:{n:{it:['Uno snaga','Snaga'],de:['Ein Snaga','Snaga'],fr:['Un snaga','Snaga']}},
 tm_whipper:{n:{it:['Un sorvegliante con la frusta','Sorvegliante con la frusta'],de:['Ein Aufseher mit Peitsche','Aufseher mit Peitsche'],fr:['Un surveillant au fouet','Surveillant au fouet']}}});
Object.assign(NM,{'Esterling':['Ostling','Oriental'],'Pipistrello gigante':['Riesenfledermaus','Chauve-souris géante'],'Corsaro di Umbar':['Korsar von Umbar','Corsaire d’Umbar'],
 'Orco delle forge':['Schmiedeork','Orque des forges'],'Snaga':['Snaga','Snaga'],'Sorvegliante con la frusta':['Aufseher mit Peitsche','Surveillant au fouet'],
 'Le Cronache delle Ere':['Die Chroniken der Zeitalter','Les Chroniques des Âges'],'Le Forge di Mordor':['Die Schmieden Mordors','Les Forges du Mordor'],
 'Dagorlad, la Piana della Battaglia':['Dagorlad, die Schlachtebene','Dagorlad, la Plaine de la Bataille'],'I Campi Iridati':['Die Schwertelfelder','Les Champs aux Iris'],
 'Amon Sûl in fiamme':['Amon Sûl in Flammen','Amon Sûl en flammes'],'La caduta di Fornost':['Der Fall von Fornost','La chute de Fornost'],
 "L'accampamento dei Carrieri":['Das Lager der Wagenfahrer','Le camp des Gens-des-Chariots'],'Le Montagne Grigie':['Das Graue Gebirge','Les Montagnes Grises'],
 'I Campi di Celebrant':['Das Feld von Celebrant','Le Champ du Celebrant'],'Erebor, la Montagna Solitaria':['Erebor, der Einsame Berg','Erebor, la Montagne Solitaire'],
 'Azanulbizar':['Azanulbizar','Azanulbizar'],'Pelargir, il porto del Sud':['Pelargir, der Hafen des Südens','Pelargir, le port du Sud'],'La Città dei Goblin':['Die Stadt der Bilwisse','La cité des Gobelins'],
 'Dol Guldur':['Dol Guldur','Dol Guldur'],'La Battaglia dei Cinque Eserciti':['Die Schlacht der Fünf Heere','La Bataille des Cinq Armées'],
 'Durthang, la fortezza perduta':['Durthang, die verlorene Festung','Durthang, la forteresse perdue'],'Gli arsenali di Cirith Gorgor':['Die Waffenlager von Cirith Gorgor','Les arsenaux de Cirith Gorgor'],
 'I campi di Nurn':['Die Felder von Nurn','Les champs de Nurn'],'Carach Angren, la Bocca di Ferro':['Carach Angren, der Isenmund','Carach Angren, la Bouche de Fer'],
 'Minas Morgul':['Minas Morgul','Minas Morgul'],'Le sale dei piani di Barad-dûr':['Die Planungssäle von Barad-dûr','Les salles des plans de Barad-dûr'],
 'La Torre di Cirith Ungol':['Der Turm von Cirith Ungol','La Tour de Cirith Ungol'],'Il mercato del Lago Núrnen':['Der Markt am Núrnen-See','Le marché du lac Núrnen'],
 'Le carovane di Rhûn':['Die Karawanen von Rhûn','Les caravanes du Rhûn'],'Le forge di Udûn':['Die Schmieden von Udûn','Les forges d’Udûn'],
 'Le Torri dei Denti':['Die Türme der Zähne','Les Tours des Dents'],'Le strade del Morgai':['Die Wege im Morgai','Les chemins du Morgai'],'Barad-dûr':['Barad-dûr','Barad-dûr'],
 'Capitano di Barad-dûr':['Hauptmann von Barad-dûr','Capitaine de Barad-dûr'],'Capo orco dei Monti Brumosi':['Orkhäuptling des Nebelgebirges','Chef orque des Monts Brumeux'],
 'Troll delle colline di Rhudaur':['Bergtroll von Rhudaur','Troll des collines du Rhudaur'],'Capitano di Carn Dûm':['Hauptmann von Carn Dûm','Capitaine de Carn Dûm'],
 'Signore dei Carrieri':['Herr der Wagenfahrer','Seigneur des Gens-des-Chariots'],'Scatha il Verme':['Scatha der Wurm','Scatha le Ver'],'Capo dei Balchoth':['Häuptling der Balchoth','Chef des Balchoth'],
 'Smaug il Dorato':['Smaug der Goldene','Smaug le Doré'],'Azog il Profanatore':['Azog der Schänder','Azog le Profanateur'],'Capitano dei Corsari di Umbar':['Hauptmann der Korsaren von Umbar','Capitaine des Corsaires d’Umbar'],
 'Il Grande Goblin':['Der Grosse Bilwiss','Le Grand Gobelin'],'Il Negromante di Dol Guldur':['Der Geisterbeschwörer von Dol Guldur','Le Nécromancien de Dol Guldur'],'Bolg del Nord':['Bolg aus dem Norden','Bolg du Nord'],
 'Ancalagon il Nero del ripasso':['Ancalagon der Schwarze der Wiederholung','Ancalagon le Noir de la révision'],
 'Capo dei mercenari Esterling':['Anführer der Ostling-Söldner','Chef des mercenaires orientaux'],'Il Furiere delle lance':['Der Speer-Quartiermeister','Le Fourrier des lances'],
 'Sorvegliante di Nurn':['Aufseher von Nurn','Surveillant de Nurn'],'Guardiano dei lasciapassare':['Wächter der Passierscheine','Gardien des laissez-passer'],'Gorbag':['Gorbag','Gorbag'],
 'Il Grande Pianificatore':['Der Grosse Planer','Le Grand Planificateur'],'Shagrat':['Schagrat','Shagrat'],'Mercante dei Variaghi di Khand':['Händler der Variags von Khand','Marchand des Variags du Khand'],
 'Carovaniere di Rhûn':['Karawanenführer aus Rhûn','Caravanier du Rhûn'],'Mastro delle Forge di Udûn':['Schmiedemeister von Udûn','Maître des forges d’Udûn'],
 'Castellano delle Torri dei Denti':['Kastellan der Türme der Zähne','Châtelain des Tours des Dents'],'Orco segugio del Morgai':['Spürork im Morgai','Orque pisteur du Morgai'],
 'Capitano Uruk di Lugbúrz':['Uruk-Hauptmann von Lugbúrz','Capitaine uruk de Lugbúrz'],'Nazgûl ispettore del ripasso':['Nazgûl-Inspektor der Wiederholung','Nazgûl inspecteur de la révision']});

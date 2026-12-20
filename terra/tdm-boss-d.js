/* boss delle Cronache delle Ere (Militärgeschichte I) */
/* SMAUG IL DORATO: drago rosso-oro accucciato sul tesoro di Erebor, pancia tempestata di gemme, fumo dalle narici */
(()=>{const G=Grid(40,32);
  const cv=(x0,y0,cx,cy,x1,y1,r0,r1,k)=>{for(let i=0;i<=40;i++){const t=i/40,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1,r=r0+(r1-r0)*t;if(r<1)G.px(x,y,k);else G.ell(x,y,r,r,k)}};
  G.ell(20,28.5,19.5,4.2,'Y');G.ell(20,30.5,19,2.4,'y');              // mucchio d'oro
  G.pts([[3,28],[6,30],[9,27],[13,30],[17,29],[24,30],[28,27],[31,30],[35,28],[38,30],[11,31],[26,31]],'z');
  G.pts([[5,27],[10,29],[15,27],[22,28],[27,29],[33,27],[37,29],[19,31]],'S');   // riflessi delle monete
  G.rect(35,22,37,24,'Y');G.rect(36,25,36,26,'y');G.rect(34,26,38,26,'y');G.px(36,23,'b');   // calice
  cv(30,22,40,20,37,27,2.6,0.6,'R');G.pts([[38,22],[39,24],[38,26]],'r');   // coda arrotolata
  G.ell(30,23.5,3,3,'r');G.pts([[27,26],[29,26],[31,26]],'t');        // zampa posteriore lontana
  G.tri([[17,15],[27,0],[33,15]],'W');G.tri([[21,15],[30,3],[36,13]],'w');   // ali semichiuse
  G.line(18,15,27,0,'r').line(27,0,23,15,'r').line(27,0,29,15,'r').line(30,3,35,13,'r');   // ossa delle ali
  G.pts([[20,15],[25,15],[31,15],[34,13],[36,12]],'.');               // bordo delle ali
  G.ell(24,19.5,9.5,5.5,'R');G.ell(24,17,7,2.4,'O');                  // corpo e dorso lucente
  G.ell(21,22.5,7,2.4,'B');                                           // pancia
  G.pts([[16,22],[18,23],[20,22],[22,23],[24,22],[26,23],[19,21],[23,21],[17,24],[25,24]],'b');
  G.pts([[17,23],[21,24],[23,22],[25,21],[20,23]],'g');G.pts([[18,22],[22,21],[24,24],[26,22]],'p');G.pts([[19,24],[21,22],[23,24]],'e');   // gemme incastonate
  for(let x=19;x<=32;x+=3)G.px(x,13+(x>27?1:0),'D').px(x+1,14,'D'); // creste del dorso
  cv(17,18,11,17,8,11,3.2,2.3,'R');G.line(9,12,15,18,'O');           // collo
  G.ell(6.5,9.5,4,3,'R');G.rect(0,9,5,11,'R');G.rect(1,12,6,12,'r'); // testa e muso
  G.line(0,11,5,11,'x');G.pts([[1,12],[3,12],[5,12]],'t');            // fauci e denti
  G.line(7,7,11,3,'t').line(9,7,13,5,'t');G.pts([[5,6],[6,6]],'D');  // corna e cresta
  G.px(6,8,'e');G.px(5,8,'x');G.px(1,9,'x');                          // occhio e narice
  G.ell(1.5,6.5,1.5,1.2,'s').ell(3.5,3.5,1.6,1.3,'S').ell(1.5,1,1.2,1,'s');   // fumo
  G.ell(13,24,2.2,3,'R');G.pts([[11,27],[13,27],[15,27]],'t');        // zampa anteriore
  BOSS3.tr_smaug={pal:{R:'#b8342a',r:'#862220',D:'#5a1414',O:'#e8743a',B:'#e8b060',W:'#9a3a2a',w:'#7a2a22',Y:'#f0c040',y:'#c89428',z:'#8a6418',S:'#fff4b0',b:'#4ac0ff',g:'#50e070',p:'#e050c0',e:'#ffe84a',t:'#f4ecd8',s:'#9a9690',x:'#1a0a08'},rows:G.rows()}})();
/* AZOG IL PROFANATORE: grande orco dalla pelle scura, elmo di ferro, armatura di cuoio e ferro, ascia pesante */
(()=>{const G=Grid(34,32);
  G.rect(10,23,13,29,'L').rect(19,23,22,29,'L');G.rect(10,26,13,27,'I').rect(19,26,22,27,'I');   // gambe e schinieri
  G.rect(8,30,13,31,'x').rect(19,30,24,31,'x');                       // stivali
  G.rect(8,19,24,24,'A');G.pts([[9,24],[12,24],[15,24],[18,24],[21,24],[24,24]],'.');G.line(8,19,24,19,'a');   // gonna di cuoio
  G.ell(16,14,8.5,6.5,'A');G.rect(10,10,22,18,'I');G.line(10,13,22,13,'i').line(10,16,22,16,'i');G.line(16,10,16,18,'i');   // corazza di ferro
  G.pts([[11,11],[21,11],[11,17],[21,17],[13,14],[19,14]],'s');      // borchie
  G.rect(8,19,24,20,'a');G.rect(15,19,17,20,'s');                     // cinturone
  G.ell(7,10,3.4,2.6,'I').ell(25,10,3.4,2.6,'I');G.pts([[5,8],[8,8],[24,8],[27,8]],'s');   // spallacci
  G.ell(5,15,2.4,4,'O').ell(4.5,20,2.4,2.2,'O');                      // braccio sinistro e pugno
  G.ell(27,13,2.4,3.6,'O').ell(28,8,2.2,2,'O');                       // braccio destro alzato
  G.line(29,9,29,0,'W',1);G.tri([[30,0],[34,1],[30,6]],'s');G.tri([[30,1],[34,1],[34,6]],'s');G.line(31,1,33,5,'S');   // ascia pesante
  G.ell(16,6.5,4.6,3.8,'O');G.ell(16,9,4,1.6,'O');                    // testa e mascellone
  G.pts([[11,6],[10,5],[21,6],[22,5]],'O');                           // orecchie
  G.line(13,6,15,6,'x').line(17,6,19,6,'x');G.pts([[14,6],[18,6]],'e');   // occhi
  G.line(13,9,19,9,'x');G.pts([[13,8],[19,8]],'t');                   // bocca e zanne
  G.rect(11,1,21,4,'I');G.rect(10,4,22,4,'i');G.rect(15,0,17,0,'i');G.line(16,1,16,4,'s');   // elmo di ferro
  G.pts([[12,2],[20,2]],'s');G.rect(15,4,17,6,'i');                   // rivetti e paranaso
  G.line(13,7,14,10,'c');                                             // cicatrice
  BOSS3.tr_azog={pal:{O:'#5e4a3c',A:'#5a3e2a',a:'#3a281a',L:'#3e342e',I:'#5c606a',i:'#3a3c44',s:'#a8acb6',S:'#e0e4ea',W:'#5a3a22',e:'#ffcc30',t:'#e8e0c8',c:'#7a5a50',x:'#140e0c'},rows:G.rows()}})();
/* CAPITANO DEI CORSARI DI UMBAR: uomo del Sud col fazzoletto scuro, scimitarra, mantello nero e rosso, vela nera alle spalle */
(()=>{const G=Grid(30,32);
  G.rect(25,0,25,25,'W');G.rect(21,3,29,3,'W');G.tri([[20,4],[29,4],[29,18]],'V');G.tri([[20,4],[29,18],[21,16]],'V');G.ell(25,11,4.2,6,'V');   // albero e vela nera
  G.pts([[23,6],[26,7],[24,10],[27,12]],'v');G.line(21,15,28,17,'v');
  G.tri([[14,8],[2,27],[24,27]],'C');G.rect(8,11,21,13,'C');G.tri([[14,10],[16,27],[24,27]],'c');G.tri([[14,10],[2,27],[7,27]],'c');G.pts([[5,27],[8,27],[12,27],[16,27],[21,27]],'.');   // mantello nero foderato di rosso
  G.rect(11,21,13,27,'P').rect(16,21,18,27,'P');                      // gambe
  G.rect(10,25,13,30,'B').rect(16,25,19,30,'B');G.rect(9,31,13,31,'B').rect(16,31,20,31,'B');G.rect(10,25,13,25,'b').rect(16,25,19,25,'b');   // stivali col risvolto
  G.rect(10,12,19,21,'T');G.line(14,12,12,21,'t');G.rect(10,19,19,20,'R');G.px(14,20,'Y');   // camicia e fascia rossa
  G.pts([[11,14],[12,16],[17,14]],'t');                               // pieghe
  G.rect(19,13,21,17,'T');G.rect(21,16,22,18,'K');                    // braccio destro abbassato
  G.line(10,13,6,10,'T',1);G.ell(5,9,1.4,1.3,'K');                    // braccio sinistro alzato
  G.line(5,8,2,2,'S',1);G.line(2,2,4,0,'S');G.px(1,4,'S');G.rect(4,8,7,8,'Y');   // scimitarra
  G.ell(14.5,7.5,3.4,3.6,'K');                                        // viso
  G.pts([[13,7],[16,7]],'x');G.line(12,6,16,6,'k');G.line(12,10,16,10,'k');G.pts([[13,9],[16,9]],'k');   // occhi, barba e baffi
  G.ell(14.5,4,4,2.4,'D');G.rect(10,4,19,5,'D');G.pts([[12,3],[16,2]],'d');   // fazzoletto
  G.line(19,5,21,8,'D').line(20,5,22,7,'D');                          // nodo che pende
  G.px(11,8,'Y');                                                     // orecchino d'oro
  BOSS3.tr_corsair={pal:{C:'#1e1a22',c:'#9a1e22',V:'#222028',v:'#3a3642',W:'#5a3e24',P:'#3a3040',B:'#2a1e16',b:'#5a3e2a',T:'#d8ccb4',t:'#a89a84',R:'#b02a2a',K:'#9a6a44',D:'#2e2a3a',d:'#4a4458',S:'#d8dee6',Y:'#f0c040',x:'#140e0c',k:'#1e1410'},rows:G.rows()}})();
/* IL GRANDE GOBLIN: goblin enorme con testa grossa, corona di ferro rozza, pancione e frusta, seduto su un sasso */
(()=>{const G=Grid(34,30);
  G.ell(17,27,15,3,'Q');G.rect(3,26,31,29,'Q');G.ell(17,26,14,1.4,'q');G.pts([[6,28],[14,29],[24,28],[29,27]],'x');   // sasso piatto
  G.ell(10,24,3,2.4,'g').ell(24,24,3,2.4,'g');G.rect(6,26,12,26,'g').rect(22,26,28,26,'g');G.pts([[6,26],[8,26],[26,26],[28,26]],'x');   // gambe accovacciate e piedoni
  G.ell(17,19,9,7,'g');G.ell(17,21,6.6,4.6,'G');G.px(17,22,'x');      // corpo e pancione
  G.rect(9,23,25,24,'L');G.pts([[10,24],[13,24],[21,24],[24,24]],'.');   // perizoma
  G.ell(7,17,2.4,3.6,'g').ell(5,21,2,2,'g');                          // braccio sinistro
  G.line(4,20,1,10,'W');G.line(1,10,4,4,'W').line(4,4,9,3,'W');G.pts([[10,3],[11,4]],'W');   // frusta
  G.ell(27,16,2.4,3.4,'g');G.ell(29,12,2,2,'g');G.line(29,13,30,1,'I',1);G.ell(30.5,1.5,2,1.5,'i');G.px(30,1,'r');   // scettro rozzo
  G.ell(17,9,8,6.5,'g');G.ell(17,12.5,6,2.6,'g');                     // testa enorme
  G.tri([[9,7],[1,5],[9,11]],'g');G.tri([[25,7],[33,5],[25,11]],'g');G.pts([[3,6],[31,6]],'G');   // orecchie a punta
  G.ell(17,10,2,1.8,'G');                                             // nasone
  G.ell(13,8,1.6,1.3,'y').ell(21,8,1.6,1.3,'y');G.pts([[13,8],[21,8]],'x');G.line(11,6,15,7,'x').line(23,6,19,7,'x');   // occhi
  G.line(11,13,23,13,'x');G.pts([[12,12],[14,12],[20,12],[22,12],[16,14],[18,14]],'w');   // bocca larga e denti
  G.rect(10,2,24,4,'I');G.pts([[10,1],[10,0],[13,1],[17,0],[17,1],[21,1],[24,1],[24,0]],'I');G.line(10,4,24,4,'i');   // corona di ferro
  G.pts([[12,3],[17,3],[22,3]],'r');                                  // pietre rosse
  BOSS3.tr_goblinking={pal:{g:'#9aa08a',G:'#b8bca6',Q:'#6a6a72',q:'#8a8a94',L:'#5a4430',W:'#4a3020',I:'#6a6460',i:'#3e3a38',r:'#d03030',y:'#ffe04a',w:'#f0ecd8',x:'#1a1410'},rows:G.rows()}})();
/* IL NEGROMANTE DI DOL GULDUR: ombra nera fumosa, occhi gialli, mani artigliate, nebbia verde e torre in rovina */
(()=>{const G=Grid(32,32);
  G.rect(23,6,30,28,'T');G.pts([[23,5],[24,4],[25,5],[27,3],[28,4],[30,5],[30,2],[29,1]],'T');G.rect(29,0,30,5,'T');   // torre in rovina
  G.line(23,10,30,10,'t').line(23,16,30,16,'t').line(23,22,30,22,'t');G.pts([[26,7],[28,13],[25,19],[29,25]],'t');   // giunti di pietra
  G.rect(26,12,27,14,'x');G.px(26,11,'x');                            // finestra
  G.ell(14,15,8,9,'K');G.tri([[14,0],[7,10],[21,10]],'K');            // massa d'ombra
  G.tri([[6,18],[14,30],[22,18]],'K');                                // coda di fumo
  for(const [x,y,r] of [[8,6,2],[20,5,2],[5,13,2.4],[23,12,2],[6,22,2],[22,21,2.4],[17,2,1.4],[10,2,1.2]])G.ell(x,y,r,r,'K');   // sbuffi
  G.pts([[10,8],[18,6],[7,15],[21,15],[11,22],[17,24],[13,27],[9,12],[20,10]],'k');   // vortici di fumo
  G.line(8,13,2,10,'K',1);G.line(2,9,0,6,'F').line(1,10,0,10,'F').line(2,11,0,13,'F');   // mano artigliata sinistra
  G.line(19,15,24,19,'K',1);G.line(25,19,27,18,'F').line(25,20,27,21,'F').line(24,21,25,23,'F');   // mano artigliata destra
  G.ell(14,10,3.6,2.4,'x');G.rect(11,9,12,10,'y').rect(16,9,17,10,'y');G.pts([[11,9],[17,9]],'Y');   // occhi gialli
  G.ell(15,29,15,2.6,'g');G.ell(8,27.5,5,1.6,'g');G.ell(24,27,6,1.5,'n');G.pts([[3,28],[9,30],[19,29],[27,30],[13,28]],'n');   // nebbia verdastra
  BOSS3.tr_necro={pal:{K:'#1a1620',k:'#2e2838',x:'#050308',y:'#ffd21a',Y:'#fff6a0',F:'#8a8498',T:'#5a5a52',t:'#3e3e38',g:'#4a7a4a',n:'#7ab070'},rows:G.rows()}})();
/* BOLG DEL NORD: orco gigantesco in armatura di piastre annerite, scudo e lancia, pipistrelli attorno */
(()=>{const G=Grid(34,32);
  const bat=(x,y)=>{G.tri([[x,y],[x-4,y-2],[x-3,y+2]],'b').tri([[x,y],[x+4,y-2],[x+3,y+2]],'b');G.ell(x,y,1.2,1.2,'b');G.pts([[x-1,y-1],[x+1,y-1]],'b');G.px(x,y,'r')};
  G.rect(28,0,28,31,'W');G.tri([[27,4],[29,4],[28,0]],'S');G.rect(27,5,29,5,'P');   // lancia
  G.rect(10,23,13,29,'P').rect(18,23,21,29,'P');G.rect(9,30,13,31,'p').rect(18,30,22,31,'p');   // gambe corazzate
  G.rect(9,19,22,24,'P');G.line(9,21,22,21,'p');G.pts([[10,24],[13,24],[16,24],[19,24],[22,24]],'.');   // falda di piastre
  G.ell(15.5,14,8,6.5,'P');G.rect(9,10,22,18,'P');G.line(9,13,22,13,'p').line(9,16,22,16,'p');G.pts([[11,11],[20,11],[11,14],[20,14]],'s');   // corazza
  G.ell(7,10,3.4,2.6,'P').ell(24,10,3.4,2.6,'P');G.pts([[5,7],[7,6],[24,6],[26,7]],'s');   // spallacci chiodati
  G.ell(25,15,2.4,3.4,'O');G.ell(26.5,17,1.6,1.6,'O');                // braccio sulla lancia
  G.ell(5,17,5,6.5,'H');G.ell(5,17,3.6,5,'h');G.ell(5,17,1.3,1.3,'s');G.pts([[5,12],[5,22],[2,17],[8,17]],'s');   // scudo
  G.ell(15.5,6.5,4.6,3.8,'O');G.ell(15.5,9,4,1.6,'O');                // testa
  G.rect(10,1,21,5,'P');G.rect(9,5,22,5,'p');G.tri([[10,2],[7,0],[11,0]],'p').tri([[21,2],[24,0],[20,0]],'p');   // elmo con corna di ferro
  G.rect(15,5,16,7,'p');G.pts([[13,6],[18,6]],'e');G.line(12,6,13,6,'x').line(18,6,19,6,'x');   // paranaso e occhi
  G.line(13,9,18,9,'x');G.pts([[13,8],[18,8]],'t');                   // zanne
  bat(4,2);bat(31,22);
  BOSS3.tr_bolg={pal:{P:'#2e2c32',p:'#1a181e',s:'#6a6872',S:'#c8ccd4',O:'#5a5040',W:'#4a3020',H:'#3a3238',h:'#4e2a28',e:'#ff5a2a',t:'#e8e0c8',x:'#0a0808',b:'#3a2e3a',r:'#ff3a3a'},rows:G.rows()}})();
/* ANCALAGON IL NERO: il drago più grande di tutti, nero, ali spiegate, occhi rossi e fuoco tra le zanne */
(()=>{const G=Grid(48,36);
  const cv=(x0,y0,cx,cy,x1,y1,r0,r1,k)=>{for(let i=0;i<=40;i++){const t=i/40,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1,r=r0+(r1-r0)*t;if(r<1)G.px(x,y,k);else G.ell(x,y,r,r,k)}};
  G.tri([[21,18],[15,0],[6,14]],'m');G.tri([[21,18],[6,14],[13,22]],'m');G.line(21,18,15,0,'B').line(15,0,6,14,'B').line(15,0,11,20,'B');   // ala lontana
  G.pts([[7,15],[9,18],[12,21]],'.');
  G.tri([[24,19],[40,0],[47,22]],'M');G.tri([[24,19],[47,22],[33,26]],'M');   // ala vicina spiegata
  G.line(24,19,40,0,'B',1).line(40,0,47,22,'B').line(40,0,41,24,'B').line(40,0,35,25,'B');   // ossa dell'ala
  G.pts([[44,22],[45,23],[38,24],[39,25],[34,25],[47,21]],'.');G.pts([[41,1],[42,3]],'N');
  cv(32,28,44,26,46,34,3,0.6,'K');G.tri([[45,33],[47,35],[44,35]],'k');   // coda con punta
  G.ell(34,30,2.6,3.6,'k');G.pts([[32,34],[34,34],[36,34]],'t');      // zampa posteriore lontana
  G.ell(27,26,11,6.5,'K');G.ell(26,29,8,2.8,'N');for(let x=20;x<=32;x+=3)G.px(x,29,'k');   // corpo e ventre a scaglie
  for(let x=20;x<=36;x+=3)G.px(x,19+(x>30?1:0),'k').px(x+1,20,'k'); // creste del dorso
  cv(20,24,12,22,11,14,4,2.8,'K');G.line(13,16,19,24,'N');            // collo possente
  G.ell(8,12,5,3.6,'K');G.rect(0,12,6,14,'K');G.rect(1,15,7,16,'K');  // testa e muso
  G.line(0,14,6,14,'x');G.rect(0,15,6,15,'f');G.pts([[1,14],[3,14],[5,14],[2,16],[4,16]],'t');   // fauci con fuoco e zanne
  G.line(9,9,15,4,'t').line(11,10,17,7,'t');G.pts([[6,9],[7,9]],'k');   // corna
  G.rect(7,11,8,11,'r');G.px(6,10,'x');G.px(1,12,'x');                // occhio rosso e narice
  G.ell(2.5,19,2.6,2.6,'F');G.ell(1,22,1.4,1.6,'F');G.ell(4,22.5,1,1,'F');G.ell(2.5,18.5,1.4,1.4,'f');G.pts([[1,16],[2,17],[3,17]],'f');G.px(2,18,'y');   // fiamme
  G.ell(17,30,2.8,4,'K');G.pts([[14,34],[16,34],[18,34],[20,34]],'t');   // zampa anteriore
  G.ell(26,32,2.8,3,'K');G.pts([[24,35],[26,35],[28,35]],'t');        // zampa posteriore
  BOSS3.tr_ancalagon={pal:{K:'#2c2832',k:'#18161c',N:'#46404e',M:'#3a3242',m:'#262230',B:'#5a5264',r:'#ff2a1a',F:'#ff7a1a',f:'#ffd23a',t:'#e8e0d0',x:'#050406',y:'#fff6c0'},rows:G.rows()}})();
/* ---- nemici comuni ---- */
(()=>{let G;
 /* pipistrello gigante: ali spiegate, occhi rossi */
 G=Grid(19,19);G.tri([[9,8],[0,3],[2,13]],'b').tri([[9,8],[18,3],[16,13]],'b');G.tri([[8,9],[3,13],[6,15]],'b').tri([[10,9],[15,13],[12,15]],'b');
 G.line(9,8,0,3,'B').line(2,6,5,13,'B').line(9,8,18,3,'B').line(16,6,13,13,'B');G.pts([[2,13],[4,12],[16,13],[14,12],[6,15],[12,15]],'.');
 G.ell(9,10,2.4,3.6,'f');G.ell(9,6,2.2,2,'f');G.tri([[7,5],[7,2],[8,5]],'f').tri([[11,5],[11,2],[10,5]],'f');
 G.pts([[8,6],[10,6]],'r');G.pts([[8,8],[10,8]],'w');G.pts([[8,14],[10,14]],'B');
 TDMMON.tm_bat={pal:{b:'#4a3a4e',B:'#2a2030',f:'#5a4a52',r:'#ff3a2a',w:'#f0e8d0'},rows:G.rows()};
 /* corsaro di Umbar: fazzoletto in testa, scimitarra */
 G=Grid(19,19);G.rect(6,14,7,17,'P').rect(10,14,11,17,'P').rect(5,17,7,18,'B').rect(10,17,12,18,'B');
 G.rect(5,8,12,14,'T').rect(5,12,12,13,'R').line(8,8,7,14,'t').ell(3.5,10,1.4,2,'T').ell(14,9.5,1.4,2,'T');
 G.ell(8.5,5,3,3,'K').rect(5,1,12,3,'D').ell(8.5,2,3.4,1.6,'D').line(12,3,14,6,'D').pts([[7,5],[10,5]],'x').line(7,7,10,7,'k').px(6,6,'Y');
 G.px(14,11,'K').line(15,11,17,5,'S',0).line(16,11,18,6,'S').pts([[18,5],[17,4]],'S').rect(14,12,16,12,'Y');
 TDMMON.tm_corsair={pal:{P:'#3a3040',B:'#2a1e16',T:'#d8ccb4',t:'#a89a84',R:'#b02a2a',K:'#9a6a44',D:'#2e2a3a',S:'#d8dee6',Y:'#f0c040',x:'#140e0c',k:'#1e1410'},rows:G.rows()};
})();
for(const k of ['tr_smaug','tr_azog','tr_corsair','tr_goblinking','tr_necro','tr_bolg','tr_ancalagon'])IMG[k]=hd(BOSS3[k].rows,BOSS3[k].pal);
for(const k of ['tm_bat','tm_corsair']){MON2[k]=TDMMON[k];IMG[k]=hd(TDMMON[k].rows,TDMMON[k].pal)}

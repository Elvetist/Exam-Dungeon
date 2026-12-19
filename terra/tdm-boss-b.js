/* boss della Guerra dell'Anello (strat) */
/* CAPOBRANCO DEI MANNARI: enorme lupo mannaro con un orco in sella */
(()=>{const G=Grid(32,28);
  G.line(27,15,31,10,'D',1);G.ell(30.5,9,1.4,1.8,'D');                    // coda ritta
  G.rect(11,19,12,26,'D').rect(23,19,24,26,'D');                          // zampe lontane
  G.ell(18,16,10,5.5,'F');G.ell(18,19.5,6.5,1.6,'N');                     // corpo e pancia
  G.pts([[15,12],[16,11],[20,12],[21,11],[24,13],[25,12],[13,13]],'D');   // pelo ispido sul dorso
  G.rect(13,20,15,26,'F').rect(25,19,27,26,'F');                          // zampe vicine
  G.pts([[12,27],[14,27],[16,27],[24,27],[26,27],[28,27]],'w');           // artigli
  G.ell(10,13,4.5,5.5,'D');                                               // criniera
  G.ell(6.5,13,4.2,3.6,'F');                                              // testa
  G.tri([[6,10],[7.5,5],[10,10]],'F');G.pts([[8,8],[8,9]],'p');           // orecchio
  G.rect(0,12,4,13,'F');G.px(0,12,'x');                                   // muso
  G.rect(0,14,5,15,'m');G.pts([[1,14],[3,14],[5,14],[2,15],[4,15]],'w');  // fauci con zanne
  G.rect(1,16,6,16,'F');                                                  // mandibola
  G.line(4,10,7,11,'x');G.pts([[5,12],[6,12]],'Y');G.px(6,12,'x');        // sopracciglio e occhio
  // orco in sella
  G.rect(14,9,22,10,'R');G.pts([[15,11],[21,11]],'R');                    // sella
  G.rect(17,11,18,15,'L');G.rect(16,15,18,16,'x');                        // gamba e stivale
  G.rect(16,4,21,9,'I');G.rect(16,8,21,8,'L');G.pts([[17,5],[20,5],[18,7]],'i');   // corazza
  G.ell(18.5,2.6,2.3,2.1,'O');G.rect(16,0,21,1,'I');G.px(18,0,'.');G.px(19,0,'.');   // testa ed elmo
  G.px(17,2,'r');G.px(16,3,'w');                                          // occhio e zanna
  G.line(16,5,13,3,'O',1);                                                // braccio alzato
  G.line(13,3,10,0,'S');G.line(12,3,9,1,'S');G.px(13,4,'L');              // scimitarra
  BOSS3.tg_warg={pal:{F:'#7a6a58',D:'#4e4238',N:'#9e8c74',w:'#f2ead6',m:'#3a1010',x:'#16120e',p:'#c07070',Y:'#ffcc33',R:'#8a3a22',L:'#5a4028',I:'#4a4a52',i:'#7a7a84',O:'#7c8a46',r:'#ff3a2a',S:'#c8ccd4'},rows:G.rows()}})();
/* VERMILINGUO: consigliere pallido in tunica nera, capelli unti, sussurra con le mani giunte */
(()=>{const G=Grid(26,30);
  for(let y=13;y<=29;y++){const hw=5+(y-13)*0.28;G.rect(Math.round(13-hw),y,Math.round(13+hw),y,'K')}   // tunica
  G.line(13,14,13,29,'J');G.rect(8,22,18,22,'J');                         // piega e cintura
  G.ell(13,13,6.5,2.2,'F');G.pts([[7,13],[9,14],[17,14],[19,13]],'f');    // collo di pelliccia
  G.ell(6,17,2,4,'K').ell(20,17,2,4,'K');                                 // maniche
  G.rect(11,17,15,18,'P');G.pts([[13,17],[13,18]],'p');              // mani giunte che si sfregano
  G.ell(13,8,4,4.5,'P');                                                  // testa pallida
  G.ell(13,4,4.6,2.4,'H');G.rect(8,5,9,13,'H');G.rect(17,5,18,13,'H');    // capelli unti fino alle spalle
  G.pts([[10,4],[11,3],[14,3]],'h');G.pts([[8,13],[18,13],[8,12],[18,12]],'.');
  G.line(10,7,12,8,'x').line(16,7,14,8,'x');                              // sopracciglia furbe
  G.pts([[11,9],[15,9]],'x');G.pts([[11,10],[15,10]],'U');   // occhi e occhiaie
  G.px(13,10,'p');G.line(11,12,14,12,'x');G.pts([[15,11],[10,11]],'x');                // naso e ghigno storto
  G.pts([[21,5],[23,5],[22,3],[24,2],[25,4]],'s');                        // sussurri
  BOSS3.tg_wormtongue={pal:{K:'#2a2632',J:'#18161e',F:'#6a5a50',f:'#4a3e38',P:'#d6caa8',p:'#a89878',H:'#1c1c24',h:'#4a4e5a',x:'#14121a',U:'#b0a6b8',s:'#9be07a'},rows:G.rows()}})();
/* URUK-HAI CON LA TORCIA: berserker che corre con la torcia accesa, mano bianca sull'elmo */
(()=>{const G=Grid(28,30);
  G.line(10,21,6,28,'O',1);G.rect(4,28,8,29,'x');                         // gamba posteriore
  G.line(15,21,19,27,'O',1);G.rect(18,28,22,29,'x');                      // gamba anteriore
  G.rect(8,19,17,21,'L');G.rect(9,20,16,20,'x');G.rect(12,20,13,20,'Y');  // cintura e gonnellino
  G.ell(12.5,15,5,5,'O');G.pts([[10,14],[14,14],[11,17],[14,17]],'o');    // busto muscoloso
  G.ell(8,11,2.6,2,'I').ell(17,11,2.6,2,'I');                             // spallacci
  G.line(7,12,3,17,'O',1);G.line(3,17,1,22,'S',1);G.px(1,23,'S');         // braccio con lama
  G.line(18,12,21,7,'O',1);                                               // braccio con la torcia
  G.line(22,7,24,12,'W',1);G.rect(21,5,23,6,'k');                         // torcia
  G.ell(22.5,3,2.4,2.8,'f');G.ell(22.5,3.5,1.4,1.8,'Y');G.pts([[22,0],[24,1],[20,2],[25,3]],'f');   // fiamma
  G.ell(12.5,7,3.6,3.6,'O');                                              // testa
  G.rect(9,3,16,6,'I');G.px(12,2,'I');G.px(13,2,'I');                     // elmo
  G.pts([[11,4],[12,4],[13,4],[14,4],[11,3],[12,3],[13,3],[14,3],[15,3],[10,5],[11,5],[13,5]],'w');   // mano bianca dipinta
  G.pts([[11,7],[14,7]],'r');G.line(10,6,12,7,'x');G.line(15,6,13,7,'x'); // occhi furiosi
  G.rect(11,9,14,10,'m');G.pts([[11,9],[14,9],[12,10]],'w');              // ringhio
  BOSS3.tg_berserker={pal:{O:'#6a5a4a',o:'#4a3e32',I:'#2e2e36',L:'#4a3424',Y:'#c09030',S:'#b8bcc4',x:'#141214',W:'#6a4a2a',k:'#3a3a3a',f:'#ff6a20',r:'#ff3a2a',m:'#3a1010',w:'#f4f4ee'},rows:G.rows()}})();
/* STREGONE BIANCO: veste bianca, barba lunga, bastone nero con globo, palantír che brilla */
(()=>{const G=Grid(28,32);
  G.rect(22,4,23,31,'T');G.ell(22.5,2.6,2,2,'T');G.ell(22.5,2.6,1.2,1.2,'o');   // bastone nero col globo
  for(let y=12;y<=31;y++){const hw=5+(y-12)*0.3;G.rect(Math.round(13-hw),y,Math.round(13+hw),y,'W')}   // veste
  G.line(13,14,13,31,'V');G.rect(8,20,18,20,'V');                         // pieghe e cintura
  G.ell(7,16,2.4,4.6,'W').ell(20,15,2.2,3.6,'W');                         // maniche
  G.rect(21,13,23,14,'K');                                                // mano sul bastone
  G.ell(6,21,3,2.6,'q');G.ell(6,21,1.8,1.5,'f');G.px(5,20,'Y');           // palantír
  G.pts([[4,23],[5,23],[8,23],[8,22]],'K');                               // dita sotto la sfera
  G.ell(13,7,3.6,4,'K');                                                  // viso
  G.ell(13,4,4.5,2.6,'H');G.rect(8,5,9,14,'H');G.rect(17,5,18,14,'H');    // capelli bianchi
  G.tri([[9,9],[17,9],[13,22]],'B');G.ell(13,11,4,2.4,'B');               // barba lunghissima
  G.line(10,6,12,7,'x').line(16,6,14,7,'x');G.pts([[11,8],[15,8]],'x');   // sopracciglia e occhi
  G.line(12,12,14,12,'x');                                                // bocca severa
  G.pts([[2,18],[3,24],[9,19],[1,21]],'f');                               // riflessi di fuoco
  BOSS3.tg_whitewizard={pal:{W:'#e6e6ee',V:'#b4b4c4',H:'#f6f6f2',B:'#d8d8d4',K:'#e0c0a0',T:'#26242c',o:'#ffffff',q:'#2a1a30',f:'#ff7a20',Y:'#ffe060',x:'#1a1418'},rows:G.rows()}})();
/* HUORN FURIOSO: albero vivo arrabbiato, rami come braccia, occhi che brillano nella corteccia */
(()=>{const G=Grid(30,30);
  G.ell(15,6,11,6,'V');G.ell(7,8,5,4,'G');G.ell(23,7,5,4,'G');G.ell(15,3,6,3,'G');   // chioma
  G.pts([[6,4],[11,2],[19,1],[25,5],[14,8],[4,9],[26,10]],'v');
  G.rect(10,9,19,25,'T');G.ell(14.5,24,6,3,'T');                          // tronco
  G.line(11,10,11,22,'D');G.line(18,11,18,23,'D');G.pts([[13,22],[16,21],[12,15],[17,17]],'D');   // venature
  G.line(10,13,3,9,'T',1);G.line(4,9,1,4,'T');G.line(5,10,2,12,'T');G.line(2,5,0,3,'T');   // braccio sinistro
  G.line(19,13,26,10,'T',1);G.line(26,10,29,5,'T');G.line(26,11,29,14,'T');G.line(28,6,29,3,'T');   // braccio destro
  G.pts([[0,2],[1,3],[29,2],[28,3],[29,15]],'V');                          // foglioline sui rami
  G.line(8,26,4,29,'T',1);G.line(21,26,25,29,'T',1);G.line(14,27,14,29,'T',1);   // radici
  G.ell(12,15,1.8,1.3,'x').ell(17,15,1.8,1.3,'x');G.pts([[12,15],[17,15]],'e');G.pts([[11,15],[18,15]],'e');   // occhi
  G.line(10,12,13,14,'D',1);G.line(19,12,16,14,'D',1);                    // sopracciglia di corteccia
  G.ell(14.5,20,2.6,1.8,'x');G.pts([[13,19],[15,19],[14,21],[16,21]],'B');   // bocca nodosa
  BOSS3.tg_huorn={pal:{V:'#3a6a2a',G:'#4e8a34',v:'#2a4a20',T:'#6a4a2e',D:'#3e2a18',x:'#140e08',e:'#e8ff60',B:'#a8865a'},rows:G.rows()}})();
/* BESTIA ALATA: drago oscuro con ali membranose e cavaliere nero incappucciato */
(()=>{const G=Grid(34,28);
  G.tri([[14,13],[2,0],[0,18]],'M');G.tri([[20,13],[32,0],[34,18]],'M'); // ali
  G.line(14,13,2,0,'B').line(2,0,0,18,'B').line(13,14,4,18,'B').line(20,13,32,0,'B').line(32,0,33,18,'B').line(21,14,30,18,'B');   // ossa delle ali
  G.pts([[1,18],[3,17],[6,18],[31,17],[33,18],[28,18]],'.');              // bordi frastagliati
  G.line(20,21,29,25,'A',1);G.line(29,25,33,23,'A');G.tri([[32,22],[34,22],[33,25]],'A');   // coda
  G.ell(12,24,2,2.4,'A').ell(20,24,2,2.4,'A');G.pts([[10,27],[12,27],[14,27],[18,27],[20,27],[22,27]],'w');   // zampe artigliate
  G.ell(16,19,6,5,'A');G.ell(15,21,3,2.4,'N');                            // corpo
  G.line(13,15,8,8,'A',1);G.line(9,9,7,6,'A',1);                          // collo
  G.ell(6,6,3,2.2,'A');G.rect(0,5,4,6,'A');G.rect(0,7,4,8,'m');G.rect(1,9,5,9,'A');   // testa e fauci aperte
  G.pts([[1,7],[3,7],[2,8],[4,8]],'w');G.px(6,5,'r');G.line(8,4,10,2,'A');G.line(7,4,8,1,'A');   // denti, occhio e corna
  G.rect(16,12,20,13,'R');                                                // sella
  G.ell(18,10,2.6,3,'K');G.tri([[15.5,13],[20.5,13],[18,6]],'K');         // cavaliere incappucciato
  G.ell(18,6,2.2,2.3,'K');G.ell(17.4,6.6,1.2,1.3,'x');                    // cappuccio vuoto
  G.line(16,9,13,7,'K',1);G.line(13,7,12,3,'S');                          // braccio con spada
  BOSS3.tg_fellbeast={pal:{M:'#4a3654',B:'#6e5c78',A:'#5a5662',N:'#7a7480',w:'#ece6d6',m:'#3a0e12',r:'#ff4030',R:'#5a2a22',K:'#18161c',x:'#050406',S:'#a8acb4'},rows:G.rows()}})();
/* ARIETE GROND: tronco nero con testa di lupo infuocata, ruote, troll che spinge */
(()=>{const G=Grid(34,26);
  G.rect(4,17,23,18,'W');G.ell(7,21,3,3,'W').ell(19,21,3,3,'W');G.ell(7,21,1,1,'x').ell(19,21,1,1,'x');   // carro e ruote
  G.line(9,16,9,8,'W');G.line(17,16,17,8,'W');G.line(9,8,17,8,'W');       // telaio
  G.line(10,8,10,12,'C');G.line(16,8,16,12,'C');                          // catene
  G.rect(6,12,26,15,'R');G.rect(6,12,26,12,'r');                          // il tronco nero
  for(const x of [11,15,20,24])G.rect(x,12,x,15,'I');                     // anelli di ferro
  G.ell(5,13.5,4.5,3.8,'I');G.tri([[3,11],[4,7],[6,11]],'I');G.tri([[6,11],[8,7],[9,11]],'I');   // testa di lupo con orecchie
  G.rect(0,13,3,14,'I');G.rect(0,15,4,16,'m');G.pts([[0,15],[2,15],[1,16],[3,16]],'f');G.rect(0,17,4,17,'I');   // muso e fauci infuocate
  G.pts([[4,12],[5,12]],'f');G.px(5,12,'Y');G.line(3,11,6,12,'x');        // occhio di brace
  G.ell(5,3.5,2.6,2.6,'f');G.ell(5,4,1.4,1.4,'Y');G.pts([[4,0],[6,0],[7,2],[2,3],[3,5],[8,4]],'f');   // fiamme
  G.ell(29.5,14,4,5.5,'T');                                               // troll curvo che spinge
  G.rect(26,20,27,25,'T').rect(30,20,31,25,'T');G.rect(25,25,28,25,'x').rect(30,25,33,25,'x');   // gambe
  G.rect(26,17,32,18,'L');                                                // perizoma
  G.ell(27,8,3,2.8,'T');G.px(30,6,'T');                                   // testa
  G.line(27,12,25,13,'t',1);G.rect(25,12,26,15,'t');                      // braccia sul tronco
  G.px(26,7,'r');G.line(25,6,27,7,'x');G.line(25,10,28,10,'x');G.px(25,9,'w');G.px(28,9,'w');   // occhio, bocca, zanne
  BOSS3.tg_grond={pal:{R:'#2a2830',r:'#3e3c46',I:'#5a5e68',W:'#5a3e26',C:'#8a8a90',T:'#6a7068',t:'#545a52',L:'#4a3424',x:'#141216',m:'#2a0c08',f:'#ff6a1a',Y:'#ffe050',w:'#f0ead8'},rows:G.rows()}})();
/* MÛMAK: olifante gigante da guerra con quattro zanne e torre sulla schiena */
(()=>{const G=Grid(34,32);
  G.rect(13,23,16,31,'D').rect(26,23,29,31,'D');                          // zampe lontane
  G.ell(21,19,11,7,'E');                                                  // corpo
  G.rect(10,23,14,31,'E').rect(23,23,27,31,'E');G.rect(10,31,14,31,'n').rect(23,31,27,31,'n');   // zampe vicine
  G.line(31,18,33,25,'E');                                                // coda
  G.rect(13,11,29,12,'R');G.pts([[13,13],[17,13],[21,13],[25,13],[29,13],[15,14],[19,14],[23,14],[27,14]],'Y');   // gualdrappa
  G.rect(15,4,27,10,'W');G.rect(15,4,27,4,'V');                          // torre di legno
  for(const x of [15,19,23,27])G.rect(x,2,x+1,4,'W');                      // merli
  G.rect(17,6,18,8,'x');G.rect(21,6,22,8,'x');G.rect(25,6,26,8,'x');       // feritoie
  G.line(24,2,24,0,'k');G.rect(25,0,28,1,'r');                            // stendardo
  G.ell(18,1.6,1,1,'K');G.ell(21.5,1.6,1,1,'K');                          // arcieri
  G.ell(8,13,5,5,'E');                                                    // testa
  G.line(8,18,6,23,'T',1);G.line(6,23,5,24,'T');G.line(9,18,8,20,'T');    // zanne di dietro
  G.line(3,16,2,22,'E',1);G.line(2,22,2,26,'E',1);G.pts([[3,27],[4,26]],'E');   // proboscide
  G.line(5,18,1,20,'T',1);G.line(1,20,0,16,'T',1);G.line(6,18,4,20,'T');  // zanne davanti
  G.ell(12.5,13,3.4,5,'A');G.line(11,10,11,16,'D');                       // orecchio
  G.pts([[5,12],[6,12]],'x');G.px(5,12,'r');G.line(4,11,7,11,'x');         // occhio
  BOSS3.tg_mumak={pal:{E:'#8a7a6e',D:'#625448',A:'#76665a',n:'#3a302a',T:'#f0e6c8',R:'#a8302a',Y:'#e0b040',W:'#7a5432',V:'#9a7048',k:'#3a2a1a',r:'#d83030',K:'#8a5a3a',x:'#141010'},rows:G.rows()}})();
/* RE DEI MORTI: re fantasma verde e trasparente, corona e spada */
(()=>{const G=Grid(28,30);
  for(let y=13;y<=26;y++){const hw=5.5+(y-13)*0.32;G.rect(Math.round(13-hw),y,Math.round(13+hw),y,'G')}   // mantello spettrale
  G.pts([[8,26],[9,26],[12,26],[13,25],[17,26],[18,26],[6,25],[20,25],[10,25],[15,26]],'.');   // orlo sfrangiato
  G.pts([[7,27],[11,27],[11,28],[16,27],[19,27],[15,28],[15,29],[9,28]],'g');   // scie di nebbia
  G.rect(9,13,17,21,'A');G.line(13,13,13,21,'D');G.rect(9,17,17,17,'D');  // corazza consumata
  G.ell(7,15,2.4,3.4,'G');G.ell(19,14,2.2,3,'G');                         // maniche
  G.rect(21,1,22,15,'S');G.rect(19,15,24,15,'C');G.ell(21.5,17,1.4,1.4,'A');   // spada alzata
  G.ell(13,8,4,4.4,'P');                                                  // teschio fantasma
  G.rect(10,7,11,8,'x').rect(15,7,16,8,'x');G.pts([[11,8],[15,8]],'e');   // orbite con lucine
  G.px(13,9,'x');G.rect(11,11,15,11,'x');G.pts([[11,11],[13,11],[15,11]],'P');   // naso e denti
  G.ell(13,13,3,1.6,'H');G.pts([[11,14],[13,15],[15,14]],'H');           // barba sfilacciata
  G.rect(9,3,17,4,'C');G.pts([[9,2],[9,1],[11,2],[13,1],[13,0],[15,2],[17,2],[17,1]],'C');   // corona
  G.pts([[2,4],[4,10],[24,20],[3,20],[25,6],[1,14]],'g');                 // fuochi fatui
  BOSS3.tg_deadking={pal:{G:'#5ec08a',A:'#7ed8a2',D:'#3a8a62',P:'#c8ffd8',H:'#a0e8bc',S:'#b0ffd0',C:'#d8f080',x:'#0c2a1c',e:'#f0fff0',g:'#8affb0'},rows:G.rows()}})();
/* CAPITANO DEGLI HARADRIM: guerriero del sud in rosso e oro, elmo-turbante, lancia */
(()=>{const G=Grid(28,30);
  G.rect(23,0,23,29,'W');G.tri([[22,4],[24,4],[23,0]],'S');G.rect(22,5,24,5,'R');   // lancia
  G.rect(9,24,11,28,'B').rect(14,24,16,28,'B');G.rect(8,29,11,29,'x').rect(14,29,17,29,'x');   // gambe
  G.rect(8,19,17,24,'R');G.rect(8,19,17,19,'Y');G.pts([[9,24],[11,24],[13,24],[15,24],[17,24]],'Y');   // gonna a lamelle
  G.rect(8,11,17,18,'R');G.line(8,13,17,13,'Y');G.line(8,16,17,16,'Y');G.rect(12,11,13,18,'Y');   // corazza
  G.pts([[10,12],[15,12],[10,15],[15,15],[10,17],[15,17]],'r');           // borchie
  G.ell(7,11,2.6,2,'Y').ell(18,11,2.6,2,'Y');                             // spallacci d'oro
  G.rect(19,12,21,16,'K');G.rect(21,13,23,15,'K');                        // braccio sulla lancia
  G.ell(5,18,4,5,'R');G.ell(5,18,2.6,3.4,'Y');G.ell(5,18,1,1.2,'r');      // scudo tondo
  G.ell(12.5,7,3.4,3.4,'K');                                              // viso scuro
  G.rect(9,7,16,10,'R');G.rect(9,7,16,7,'Y');                             // velo rosso
  G.pts([[11,6],[14,6]],'w');G.pts([[11,6],[14,6]],'x');G.line(10,5,15,5,'k');   // occhi dipinti
  G.ell(12.5,3,4.4,2.6,'T');G.rect(8,3,17,4,'T');G.pts([[10,2],[13,1],[15,3]],'t');   // turbante
  G.rect(12,0,13,1,'Y');G.rect(9,4,16,4,'Y');                             // punta e fascia d'oro
  BOSS3.tg_harad={pal:{R:'#b8282a',r:'#6a1010',Y:'#e8b838',K:'#7a4a2a',B:'#2a1e1a',T:'#c84a2a',t:'#e07040',W:'#6a4a2a',S:'#d0d6de',x:'#140e0c',w:'#ffffff',k:'#1a1010'},rows:G.rows()}})();
/* BOCCA DI SAURON: elmo nero a punte che copre tutto tranne un'enorme bocca ghignante */
(()=>{const G=Grid(28,30);
  for(let y=14;y<=29;y++){const hw=6+(y-14)*0.3;G.rect(Math.round(14-hw),y,Math.round(14+hw),y,'K')}   // veste nera
  G.rect(9,14,19,22,'A');G.line(14,14,14,22,'k');G.pts([[10,16],[18,16],[10,20],[18,20]],'i');   // corazza
  G.ell(8,14,3.2,2.2,'A').ell(20,14,3.2,2.2,'A');G.pts([[5,12],[6,11],[22,11],[23,12]],'A');   // spallacci con punte
  G.ell(6,19,2.2,3.6,'K');G.ell(22,19,2.2,3.6,'K');                       // maniche
  G.rect(11,21,17,26,'M');G.rect(9,21,10,22,'M').rect(18,21,19,22,'M');G.pts([[12,23],[14,22],[16,23],[13,25],[15,25]],'n');   // cotta di mithril mostrata
  G.pts([[8,21],[8,22],[20,21],[20,22]],'P');                             // mani che la reggono
  G.ell(14,7,5.6,5.6,'H');                                                // elmo enorme
  G.pts([[14,0],[10,1],[18,1],[7,3],[21,3],[13,1],[15,1],[9,2],[19,2]],'H');   // punte
  G.line(9,5,19,5,'h');G.pts([[10,4],[14,3],[18,4]],'h');                 // decorazioni rosse
  G.rect(9,9,19,13,'H');                                                  // guanciali
  G.ell(14,11,4.6,2.4,'L');G.rect(10,10,18,12,'m');                       // bocca spalancata
  G.rect(10,10,18,10,'w');G.rect(10,12,18,12,'w');G.pts([[10,11],[18,11]],'w');   // denti
  G.pts([[11,11],[13,11],[15,11],[17,11]],'x');                           // gengive
  BOSS3.tg_mouth={pal:{K:'#1c1a22',A:'#34323c',k:'#121016',i:'#5a5a66',H:'#26242c',h:'#a02020',L:'#a85050',m:'#3a0c0e',w:'#f6eed8',x:'#6a1818',M:'#d8e2ee',n:'#9aa6b8',P:'#3a3040'},rows:G.rows()}})();
/* TROLL CORAZZATO DI MORDOR: olog-hai in armatura nera con mazza enorme */
(()=>{const G=Grid(32,30);
  G.line(25,20,28,3,'W',1);G.ell(28,3,3.4,3,'I');G.pts([[28,0],[31,3],[25,2],[30,6],[26,6],[31,0],[24,4]],'S');   // mazza chiodata
  G.rect(9,23,13,28,'T').rect(17,23,21,28,'T');G.rect(8,29,13,29,'x').rect(17,29,22,29,'x');   // gambe
  G.rect(10,25,12,26,'A').rect(18,25,20,26,'A');                          // schinieri
  G.ell(15,17,8,7,'T');                                                   // corpo
  G.rect(9,11,21,21,'A');G.rect(9,21,21,22,'L');G.line(15,11,15,20,'a');G.pts([[11,14],[19,14],[11,18],[19,18]],'i');   // corazza
  G.ell(6,11,3.6,2.8,'A').ell(24,11,3.6,2.8,'A');G.pts([[4,8],[6,8],[24,8],[26,8]],'S');   // spallacci chiodati
  G.ell(4.5,17,2.6,4.6,'T');G.ell(4.5,22,2.6,2.2,'t');                     // braccio e pugnone
  G.ell(25.5,16,2.4,3.6,'T');G.ell(25.5,20,2.4,2,'t');                     // braccio sulla mazza
  G.ell(15,6,4.6,4,'T');                                                  // testa
  G.rect(10,2,20,5,'A');G.px(15,1,'A');G.px(15,0,'S');                    // elmo
  G.rect(11,5,19,5,'x');G.pts([[12,5],[18,5]],'e');                       // fessura e occhi
  G.rect(12,8,18,9,'m');G.pts([[12,8],[18,8]],'w');G.pts([[13,7],[17,7]],'w');   // fauci con zanne
  BOSS3.tg_olog={pal:{T:'#5e6a5a',t:'#4a5446',A:'#2c2c34',a:'#16161c',i:'#5a5e6a',S:'#b8bcc6',L:'#5a3a22',W:'#4a3220',I:'#3a3a42',x:'#121214',e:'#ff5a1a',m:'#2a0c0c',w:'#ece4cc'},rows:G.rows()}})();
/* RE STREGONE DI ANGMAR: armatura nera, corona a punte sopra un cappuccio vuoto, flagello infuocato */
(()=>{const G=Grid(30,32);
  for(let y=12;y<=31;y++){const hw=5.5+(y-12)*0.35;G.rect(Math.round(14-hw),y,Math.round(14+hw),y,'K')}   // mantello a brandelli
  G.pts([[7,31],[8,31],[8,30],[12,31],[16,31],[19,31],[20,31],[20,30],[24,31],[4,31],[23,30]],'.');
  G.rect(9,13,19,22,'A');G.line(14,13,14,22,'a');G.rect(9,22,19,22,'a');G.pts([[10,15],[18,15],[10,19],[18,19]],'i');   // corazza
  G.ell(8,13,3.2,2.2,'A').ell(20,13,3.2,2.2,'A');G.pts([[5,11],[7,10],[21,10],[23,11]],'A');   // spallacci a punte
  G.ell(6,18,2.2,3.6,'K');G.rect(4,21,7,22,'A');                          // braccio e guanto
  G.ell(22,17,2.2,3.4,'K');G.rect(22,19,25,20,'A');                       // braccio col flagello
  G.rect(25,15,26,20,'W');G.line(26,15,27,10,'C');G.line(27,10,26,7,'C'); // manico e catena
  G.ell(26,5,2.4,2.4,'I');G.pts([[26,2],[29,5],[23,5],[26,8],[28,3],[24,3]],'S');   // palla chiodata
  G.pts([[27,1],[29,2],[25,0],[29,7],[23,2]],'f');G.px(28,0,'Y');          // fuoco
  G.ell(14,8.6,4.6,4.8,'K');G.tri([[9,9],[19,9],[14,15]],'K');            // cappuccio
  G.ell(14,9.4,2.8,3.2,'x');G.pts([[13,9],[15,9]],'v');                     // vuoto con bagliore
  G.rect(10,1,18,2,'C');G.pts([[10,0],[12,0],[14,0],[16,0],[18,0]],'C');  // corona a punte sospesa
  BOSS3.tg_witchking={pal:{K:'#1a1820',A:'#2e2c36',a:'#141218',i:'#5a5a68',C:'#8a8e98',W:'#3a2a1a',I:'#3a3a42',S:'#b8bcc6',x:'#030304',v:'#4a4a6a',f:'#ff6a1a',Y:'#ffe050'},rows:G.rows()}})();
/* SIGNORE OSCURO DEL RIPASSO: armatura nera a punte, mazza enorme, anello d'oro luminoso */
(()=>{const G=Grid(32,34);
  G.rect(4,10,6,29,'W');G.ell(5,6,3.6,4.4,'I');G.pts([[5,1],[1,5],[9,5],[2,9],[8,9],[5,11],[1,2],[9,2]],'S');   // mazza
  for(let y=13;y<=33;y++){const hw=6+(y-13)*0.35;G.rect(Math.round(16-hw),y,Math.round(16+hw),y,'K')}   // mantello
  G.rect(11,25,14,33,'A').rect(18,25,21,33,'A');G.rect(10,33,14,33,'a').rect(18,33,22,33,'a');G.rect(15,26,17,33,'.');   // gambe
  G.rect(10,13,22,25,'A');G.line(16,13,16,24,'a');G.rect(10,23,22,24,'a');G.pts([[12,16],[20,16],[12,20],[20,20]],'i');   // corazza
  G.tri([[13,15],[19,15],[16,21]],'a');G.px(16,17,'f');                   // emblema
  G.ell(8,13,3.6,2.6,'A').ell(24,13,3.6,2.6,'A');                          // spallacci
  G.pts([[5,10],[6,9],[8,10],[10,10],[26,10],[24,10],[27,9],[22,10]],'S'); // punte sugli spallacci
  G.ell(7,19,2.4,4,'A');G.rect(5,22,8,24,'A');                            // braccio sulla mazza
  G.ell(25,19,2.4,4,'A');G.ell(25.5,24,2.6,2.2,'A');                       // braccio col pugno
  G.pts([[24,24],[25,24],[26,24]],'Y');G.px(25,24,'q');                   // l'anello d'oro
  G.pts([[22,23],[28,23],[23,26],[28,26],[25,21],[25,27],[22,25],[29,25]],'q');   // bagliore dell'anello
  G.ell(16,8,4,4.4,'A');G.rect(12,8,20,12,'A');                           // elmo
  G.pts([[16,0],[16,1],[13,2],[19,2],[12,3],[20,3],[11,1],[21,1],[14,1],[18,1]],'S');G.rect(12,4,20,4,'a');   // corona di punte
  G.rect(13,8,19,8,'x');G.pts([[14,8],[18,8]],'f');G.rect(15,9,17,12,'x');   // fessure degli occhi
  BOSS3.tg_darklord={pal:{K:'#201e28',A:'#3c3a48',a:'#1a1820',i:'#6a6878',S:'#a8aab4',W:'#4a3420',I:'#4a4852',f:'#ff7a20',x:'#050406',Y:'#ffd640',q:'#fff4a0'},rows:G.rows()}})();

for(const k of ['tg_warg','tg_wormtongue','tg_berserker','tg_whitewizard','tg_huorn','tg_fellbeast','tg_grond','tg_mumak','tg_deadking','tg_harad','tg_mouth','tg_olog','tg_witchking','tg_darklord'])IMG[k]=hd(BOSS3[k].rows,BOSS3[k].pal);
TDM_BOSSES.guerra=[{img:'tg_warg',name:'Capobranco dei mannari'},{img:'tg_wormtongue',name:'Vermilinguo'},{img:'tg_berserker',name:'Uruk-hai con la torcia'},{img:'tg_whitewizard',name:'Stregone bianco'},{img:'tg_huorn',name:'Huorn furioso'},{img:'tg_fellbeast',name:'Bestia alata'},{img:'tg_grond',name:'Ariete Grond'},{img:'tg_mumak',name:'Mûmak'},{img:'tg_deadking',name:'Re dei Morti'},{img:'tg_harad',name:'Capitano degli Haradrim'},{img:'tg_mouth',name:'Bocca di Sauron'},{img:'tg_olog',name:'Troll corazzato di Mordor'},{img:'tg_witchking',name:'Re Stregone di Angmar'}];
TDM_MIX.guerra={img:'tg_darklord',name:'Signore Oscuro del ripasso'};
Object.assign(NM,{'Capobranco dei mannari':['Anführer der Warge','Chef de meute des Wargs'],'Vermilinguo':['Schlangenzunge','Langue-de-Serpent'],'Uruk-hai con la torcia':['Uruk-hai mit der Fackel','Uruk-hai à la torche'],'Stregone bianco':['Weisser Zauberer','Magicien blanc'],'Huorn furioso':['Wütender Huorn','Huorn furieux'],'Bestia alata':['Geflügeltes Untier','Bête ailée'],'Ariete Grond':['Rammbock Grond','Bélier Grond'],'Mûmak':['Mûmak','Mûmak'],'Re dei Morti':['König der Toten','Roi des Morts'],'Capitano degli Haradrim':['Hauptmann der Haradrim','Capitaine des Haradrim'],'Bocca di Sauron':['Mund Saurons','Bouche de Sauron'],'Troll corazzato di Mordor':['Gepanzerter Troll aus Mordor','Troll cuirassé du Mordor'],'Re Stregone di Angmar':['Hexenkönig von Angmar',"Roi-Sorcier d'Angmar"],'Signore Oscuro del ripasso':['Dunkler Herrscher der Wiederholung','Seigneur des Ténèbres de la révision']});

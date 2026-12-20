/* boss delle Cronache delle Ere (grandi battaglie della Terra di Mezzo) */
/* CAPITANO DI BARAD-DÛR: armatura nera a piastre bordata di rosso, elmo chiuso con cresta a punte, mazza ferrata, stendardo nero */
(()=>{const G=Grid(30,30);
  G.rect(25,0,25,29,'W');G.px(25,0,'S');                                  // asta dello stendardo
  G.rect(26,1,29,9,'K');G.pts([[26,10],[28,10],[29,10]],'K');G.px(27,10,'.');   // drappo nero
  G.rect(27,3,28,3,'R');G.rect(27,5,28,5,'R');G.tri([[26,7],[29,7],[27.5,9]],'R');G.rect(27,2,28,7,'R');G.rect(27,4,28,4,'K');G.rect(27,6,28,6,'K');   // simbolo rosso: torre spezzata
  G.rect(9,23,12,28,'A').rect(15,23,18,28,'A');G.rect(8,29,12,29,'a').rect(15,29,19,29,'a');   // gambe
  G.rect(9,25,12,25,'R').rect(15,25,18,25,'R');                           // ginocchiere bordate
  G.rect(8,19,19,23,'A');G.rect(8,19,19,19,'R');G.pts([[9,23],[11,23],[13,23],[15,23],[17,23],[19,23]],'a');G.line(13,20,13,23,'a');G.line(14,20,14,23,'a');   // falde
  G.rect(8,10,19,18,'A');G.rect(8,10,19,10,'R');G.line(13,11,13,18,'a');G.line(14,11,14,18,'i');G.rect(8,18,19,18,'R');   // corazza
  G.pts([[10,13],[17,13],[10,16],[17,16]],'i');                           // rivetti
  G.ell(7,11,3,2.4,'A').ell(20,11,3,2.4,'A');G.line(4,12,10,12,'R').line(17,12,23,12,'R');   // spallacci bordati
  G.pts([[5,8],[6,8],[21,8],[22,8]],'S');                                 // punte sugli spallacci
  G.rect(20,13,22,17,'A');G.rect(22,15,24,17,'a');G.px(24,16,'A');        // braccio sull'asta
  G.ell(5,15,2.2,3.4,'A');G.rect(3,18,6,19,'a');                          // braccio con la mazza
  G.rect(4,7,5,20,'W');G.ell(4.5,4.5,3,3.2,'I');G.pts([[4,0],[0,4],[8,4],[1,1],[8,1],[1,7],[8,7]],'S');G.pts([[3,4],[5,3]],'i');   // mazza ferrata
  G.ell(14,6,4,4.2,'A');G.rect(10,6,18,9,'A');G.rect(10,9,18,9,'R');      // elmo chiuso
  G.rect(11,6,17,6,'x');G.pts([[12,6],[16,6]],'e');G.rect(13,7,14,9,'x');G.pts([[12,8],[16,8]],'a');   // fessure con occhi
  G.pts([[14,0],[12,1],[16,1],[10,2],[18,2],[13,1],[15,1]],'S');G.line(10,3,18,3,'R');   // cresta a punte
  BOSS3.tr_baraddur={pal:{A:'#2c2a32',a:'#16141a',i:'#55525e',R:'#b0221e',K:'#1a181e',W:'#4a3220',I:'#3a3842',S:'#b4b8c2',x:'#060507',e:'#ff4a2a'},rows:G.rows()}})();
/* CAPO ORCO DEI MONTI BRUMOSI: orco ingobbito con arco nero teso, faretra, mantello di pelli, tra le canne */
(()=>{const G=Grid(30,30);
  G.ell(18,28.5,12,1.6,'P');G.rect(0,29,29,29,'P');                       // fango della palude
  G.tri([[17,8],[27,10],[26,27]],'F');G.tri([[17,8],[26,27],[15,25]],'F');G.pts([[16,26],[19,27],[22,27],[25,26]],'f');G.line(21,11,22,25,'f');   // mantello di pelli
  G.rect(23,3,25,13,'Q');G.rect(23,3,25,3,'q');G.pts([[23,1],[24,0],[25,1],[23,2],[25,2],[24,2]],'w');   // faretra con piume
  G.rect(14,22,15,27,'O').rect(19,22,20,27,'O');G.rect(12,28,15,28,'k').rect(18,28,21,28,'k');   // gambe storte
  G.ell(18,16.5,5,5,'L');G.rect(14,20,22,22,'L');G.line(14,21,22,21,'l');G.pts([[16,14],[20,14],[18,18]],'l');G.line(15,12,21,20,'l');   // corpo ingobbito in cuoio
  for(let y=1;y<=23;y++){const x=Math.round(5-Math.sin((y-1)/22*Math.PI)*3.5);G.px(x,y,'B');if(y>4&&y<20)G.px(x+1,y,'B')}   // arco nero ricurvo
  G.line(5,1,13,11,'c').line(13,11,5,23,'c');                             // corda tesa
  G.line(16,14,8,12,'O',1);G.ell(4,12,1.3,1.3,'O');G.line(5,12,8,12,'O');  // braccio teso che regge l'arco
  G.ell(15,9,4.2,3.8,'O');G.ell(15.5,10,3,2.2,'o');                       // testa protesa in avanti
  G.tri([[17,7],[22,4],[18,10]],'O');                                     // orecchio a punta
  G.rect(12,5,18,6,'H');G.pts([[13,4],[14,4],[15,4],[16,4]],'H');G.px(19,6,'H');   // elmo di cuoio
  G.rect(13,8,14,8,'y');G.line(12,7,15,7,'k');G.px(11,9,'k');G.rect(12,11,15,11,'k');G.pts([[12,10],[14,11]],'w');   // occhio giallo e zanne
  G.ell(13.5,11.5,1.4,1.2,'O');G.line(13,11,17,14,'O',1);                 // mano che tende la corda e braccio
  G.line(1,11,12,11,'W');G.tri([[0,11],[2,10],[2,12]],'S');G.pts([[12,10],[12,12]],'w');   // freccia incoccata
  for(const [x,h] of [[1,8],[3,6],[28,9],[10,5],[8,7],[29,6]]){G.line(x,28,x,28-h,'G');G.rect(x,27-h,x,29-h,'g')}   // canne di palude
  BOSS3.tr_gladden={pal:{O:'#7a8c46',o:'#6a7a3a',L:'#8a5e34',l:'#5a3a1e',F:'#5e5a52',f:'#46423c',H:'#4a3a2a',Q:'#5a3a22',q:'#3a2416',k:'#140e0a',y:'#ffd23a',w:'#ece4cc',B:'#1e1a20',c:'#c8c0a8',W:'#7a5a34',S:'#b8bcc4',G:'#7a8a4a',g:'#8a6a3a',P:'#3a4a34'},rows:G.rows()}})();
/* TROLL DELLE COLLINE DI RHUDAUR: troll massiccio bruno-verdastro, pelli addosso, scudo di legno rozzo e martello di pietra */
(()=>{const G=Grid(32,30);
  G.ell(11,25.5,3.4,3.2,'T').ell(21,25.5,3.4,3.2,'T');                   // gambe
  G.rect(7,28,14,29,'T').rect(18,28,25,29,'T');G.pts([[8,29],[10,29],[19,29],[21,29]],'x');   // piedoni
  G.ell(16,16.5,8.5,7.6,'T');G.ell(16,19,5.5,4.2,'U');                   // busto e pancione
  G.tri([[8,10],[24,10],[16,18]],'P');G.pts([[11,13],[14,11],[19,12],[21,11]],'p');   // pelle sulle spalle
  G.rect(9,22,23,24,'P');G.pts([[10,24],[13,24],[17,24],[21,24]],'.');G.pts([[12,23],[19,22],[15,23]],'p');   // gonnellino di pelli
  G.ell(26,14,2.8,4.6,'Q');G.ell(26.5,8.8,2.4,2.2,'Q');                  // braccio alzato
  G.line(27,9,26,1,'W',1);G.rect(23,0,31,4,'R');G.rect(23,0,31,0,'r');G.pts([[24,3],[29,2],[31,4],[23,4]],'x');G.px(27,4,'.');   // martello di pietra legato
  G.line(26,1,28,4,'L');
  G.ell(16,7.5,5.2,4.4,'T');G.ell(16,10.5,4.8,1.8,'T');                  // testone
  G.pts([[10,6],[9,5],[22,6],[23,5]],'T');                                // orecchie
  G.line(12,5,15,6,'x').line(20,5,17,6,'x');G.pts([[14,7],[18,7]],'y');   // sopracciglia e occhietti
  G.ell(16,8.5,1.6,1.3,'U');G.line(12,11,20,11,'x');G.pts([[13,10],[19,10],[15,11]],'w');   // nasone e zanne
  G.pts([[13,3],[16,2],[19,3],[15,3]],'h');                               // ciuffi di capelli
  G.rect(1,12,10,25,'d');G.pts([[1,12],[10,12],[1,25],[10,25],[4,11],[7,11],[3,26],[8,26]],'d');   // scudo rozzo di assi
  G.line(3,11,3,26,'D').line(6,11,6,26,'D').line(9,12,9,25,'D');          // assi
  G.line(1,22,10,14,'D',1);G.pts([[2,15],[5,18],[8,23],[4,24]],'L');      // traversa e chiodi
  G.pts([[1,12],[10,13],[0,19],[10,24]],'.');
  BOSS3.tr_hilltroll={pal:{T:'#7a6e48',U:'#655a3a',Q:'#706644',P:'#8e6e4a',p:'#6a5034',h:'#3a3020',W:'#5a3e22',R:'#8a8478',r:'#a8a296',L:'#c8b080',D:'#5a3c20',d:'#7a5634',x:'#221c12',y:'#ffb83a',w:'#e8e0c8'},rows:G.rows()}})();
/* CAPITANO DI CARN DÛM: uomo di Angmar barbuto e feroce, elmo di ferro a punte, mantello rosso scuro, ascia lunga, catene al collo */
(()=>{const G=Grid(30,30);
  for(let y=11;y<=28;y++){const hw=6+(y-11)*0.4;G.rect(Math.round(15-hw),y,Math.round(15+hw),y,'M')}   // mantello rosso scuro
  G.pts([[8,28],[12,28],[17,28],[21,28],[7,27],[22,27]],'.');G.line(9,14,6,27,'m').line(21,14,24,27,'m');
  G.rect(10,23,13,28,'B').rect(16,23,19,28,'B');G.rect(9,29,13,29,'x').rect(16,29,20,29,'x');   // gambe e stivali
  G.rect(10,12,19,23,'C');G.pts([[11,13],[13,14],[15,13],[17,14],[12,16],[14,17],[16,16],[18,17],[11,19],[13,20],[15,19],[17,20]],'c');   // cotta di maglia
  G.rect(10,21,19,22,'L');G.rect(14,21,15,22,'I');                        // cinturone
  G.ell(9,12,2.6,2,'F').ell(20,12,2.6,2,'F');                             // pelliccia sulle spalle
  G.line(11,14,15,17,'I').line(19,14,15,17,'I');G.pts([[12,15],[14,16],[16,16],[18,15]],'i');G.px(15,18,'I');   // catene al collo
  G.ell(21,17,2,3.6,'C');G.rect(20,20,22,21,'P');                         // braccio destro
  G.line(7,14,4,19,'C',1);G.rect(3,19,5,21,'P');G.rect(13,17,17,18,'P');G.line(9,15,13,17,'C',1);   // braccia che stringono l'asta
  G.line(7,29,22,4,'W',1);                                                // asta dell'ascia lunga
  G.tri([[20,3],[27,0],[27,9]],'S');G.line(27,0,27,9,'s');G.line(21,4,26,2,'s');G.rect(21,4,23,6,'I');   // lama
  G.ell(15,7,3.6,3.8,'P');                                                // volto
  G.ell(15,10.5,3.6,2.8,'H');G.rect(12,8,18,9,'H');G.rect(13,13,17,13,'H');G.px(15,14,'H');   // barba folta
  G.rect(13,10,17,10,'m');G.pts([[14,10],[16,10]],'w');                   // bocca che ringhia
  G.pts([[13,7],[17,7]],'x');G.pts([[13,6],[17,6]],'e');G.line(12,5,14,6,'x').line(18,5,16,6,'x');   // occhi feroci
  G.px(15,8,'p');
  G.ell(15,3.5,4.2,2.4,'I');G.rect(11,4,19,5,'I');G.rect(14,4,15,8,'I');G.line(11,5,19,5,'i');   // elmo di ferro col nasale
  G.pts([[15,0],[12,1],[18,1],[10,3],[20,3],[15,1]],'s');                 // punte dell'elmo
  BOSS3.tr_carndum={pal:{M:'#6a1a1e',m:'#4a1014',B:'#3a2a20',x:'#140e0c',C:'#5a5e66',c:'#7a7e88',L:'#4a3020',I:'#3e4048',i:'#8a8e98',F:'#4a3a2e',W:'#5a3e22',S:'#c4c8d0',s:'#8a8e98',P:'#c8a080',p:'#a07858',H:'#2a1e16',e:'#e8e0d0',w:'#ece4cc'},rows:G.rows()}})();
/* SIGNORE DEI CARRIERI: guerriero esterling in piedi su un carro da guerra a due ruote trainato da un cavallo, con lancia */
(()=>{const G=Grid(44,30);
  // cavallo (a sinistra, al galoppo)
  G.line(21,16,24,22,'h',1);                                              // coda
  G.rect(8,19,9,26,'n').rect(17,19,18,26,'n');                            // zampe lontane
  G.line(5,19,2,24,'H',1);G.line(2,24,3,27,'H',1);G.line(19,19,21,26,'H',1);   // zampe vicine
  G.pts([[2,28],[3,28],[21,27],[22,27],[8,27],[9,27],[17,27],[18,27]],'x');   // zoccoli
  G.ell(13,16.5,8,4.2,'H');                                               // corpo
  G.tri([[3,7],[8,5],[11,17]],'H').tri([[3,7],[11,17],[6,18]],'H');       // collo
  G.ell(3.5,9,2.8,3.2,'H').ell(1.6,12,2,1.6,'H');                         // testa
  G.pts([[5,5],[6,4],[6,5]],'H');G.px(3,8,'x');G.px(1,13,'x');            // orecchio, occhio, narice
  G.line(6,5,11,14,'h',1);                                                // criniera
  G.rect(9,14,17,15,'Y');G.line(3,9,9,15,'L');G.line(1,11,4,9,'L');       // bardatura e briglie
  G.line(18,16,26,19,'W',1);                                              // timone del carro
  // carro
  G.ell(31,23,5.6,5.6,'D');G.ell(31,23,4.2,4.2,'.');                     // ruota (cerchione)
  for(const [dx,dy] of [[1,0],[0,1],[0.7,0.7],[0.7,-0.7]])G.line(31-dx*4.5,23-dy*4.5,31+dx*4.5,23+dy*4.5,'d');
  G.ell(31,23,1.3,1.3,'Y');
  G.rect(24,15,40,20,'R');G.rect(24,15,40,15,'Y');G.rect(24,20,40,20,'Y');G.pts([[27,17],[31,18],[35,17],[39,18]],'Y');G.pts([[26,18],[33,16],[37,19]],'r');   // cassa del carro
  G.tri([[24,15],[22,18],[24,20]],'R');                                   // prua
  // guerriero esterling
  G.rect(30,8,36,14,'R');G.line(30,10,36,10,'Y').line(30,12,36,12,'Y');G.line(33,8,33,14,'Y');   // corazza a scaglie
  G.ell(29.5,9,1.8,1.5,'Y').ell(36.5,9,1.8,1.5,'Y');                     // spallacci
  G.line(29,10,26,12,'K',1);G.rect(25,11,26,13,'K');                      // braccio che regge le redini
  G.line(26,12,8,15,'L');                                                 // redini
  G.line(37,10,38,4,'K',1);                                               // braccio alzato
  G.line(42,14,34,0,'W');G.tri([[33,0],[35,0],[33.5,-3]],'S');G.tri([[32,2],[35,0],[33,0]],'S');G.rect(36,3,37,3,'r');   // lancia
  G.ell(33,5,2.6,2.8,'K');                                                // volto
  G.pts([[32,5]],'x');G.line(31,7,34,7,'B');G.rect(31,6,34,6,'B');        // occhio e barba
  G.ell(33,2.6,3,1.8,'Y');G.rect(30,3,36,3,'Y');G.px(33,0,'r');G.rect(35,3,37,6,'y');   // elmo d'oro a cupola con paranuca
  BOSS3.tr_wainrider={pal:{H:'#8a5a32',h:'#3a2414',n:'#6a4426',x:'#1a120c',L:'#5a2a1a',W:'#5a3e22',D:'#6a4a2a',d:'#4a3220',R:'#a8282a',r:'#5a1012',Y:'#e0b040',y:'#a8802a',K:'#b07a50',B:'#1e1614',S:'#d0d6de'},rows:G.rows()}})();
/* SCATHA IL VERME: drago senza ali, lungo corpo serpentino arrotolato, scaglie grigio-azzurre gelide, cresta di spine, fiato di brina */
(()=>{const G=Grid(40,30);
  tdmCurve(G,22,25,38,29,37,17,3.2,0.8,'T');                              // coda che si arrotola
  tdmCurve(G,37,17,36,11,31,13,0.9,0.5,'T');
  G.ell(24,23,11,5.5,'T');G.ell(24,25,8,2.6,'V');                         // spire a terra
  tdmCurve(G,30,21,33,10,22,7,4.2,3.4,'T');                               // collo che si solleva
  tdmCurve(G,30,21,33,10,22,7,2.2,1.8,'V');                               // ventre chiaro del collo
  for(const y of [22,24,26])G.only((x,yy)=>yy===y,'V','v');               // placche del ventre
  G.ell(19,8,4.5,3.6,'T');G.rect(9,7,17,9,'T');G.rect(8,8,9,9,'T');      // testa allungata e muso
  G.rect(9,10,17,11,'m');G.rect(10,12,18,13,'T');G.rect(10,12,16,12,'V');G.pts([[9,9],[11,9],[13,9],[15,9],[11,12],[13,12],[15,12]],'w');G.px(9,10,'w');   // fauci aperte con zanne
  G.px(9,7,'x');G.pts([[17,6],[18,6]],'c');G.line(15,5,19,6,'x');         // narice e occhio di ghiaccio
  G.tri([[20,5],[25,1],[22,7]],'H').tri([[18,5],[20,0],[21,6]],'H');      // corna
  for(const [x,y] of [[24,6],[27,8],[30,9],[33,12],[34,16],[34,20],[30,18],[16,18],[20,17],[26,17],[13,22],[36,22]])G.tri([[x-1,y+1],[x+1,y+1],[x+0.5,y-2]],'H');   // cresta di spine
  G.pts([[20,22],[26,21],[30,24],[17,24],[22,25],[33,23],[27,10],[29,14]],'s');   // riflessi delle scaglie
  // fiato di brina
  G.ell(4,11,3.6,2.4,'F');G.ell(1.5,10,1.6,2.6,'F');G.ell(3.5,11,2,1.2,'f');
  G.pts([[1,6],[4,7],[0,15],[3,15],[6,14],[2,4]],'f');
  BOSS3.tr_scatha={pal:{T:'#6e8496',V:'#a8bccb',v:'#90a6b6',H:'#d4e4ee',m:'#2a1a26',w:'#f4f8fc',x:'#141a22',c:'#7ff0ff',s:'#9ab4c8',F:'#cfeaff',f:'#f4fcff'},rows:G.rows()}})();
/* CAPO DEI BALCHOTH: barbaro dell'Est con pitture di guerra, capelli legati, collana di zanne, lancia e scudo rotondo di pelle */
(()=>{const G=Grid(28,30);
  G.rect(23,0,23,29,'W');G.tri([[22,4],[24,4],[23,0]],'S');G.pts([[22,5],[24,5],[22,6],[24,7]],'F');   // lancia con nappe di pelo
  G.rect(9,23,11,28,'K').rect(14,23,16,28,'K');G.rect(8,29,11,29,'L').rect(14,29,17,29,'L');G.rect(9,26,11,27,'L').rect(14,26,16,27,'L');   // gambe con fasce di cuoio
  G.rect(8,19,17,24,'F');G.pts([[9,24],[12,24],[15,24],[17,24]],'.');G.pts([[10,21],[14,20],[16,22]],'f');   // gonnellino di pelliccia
  G.rect(8,11,17,18,'K');G.rect(8,18,17,19,'L');G.line(8,12,12,17,'L');G.px(13,18,'Y');   // torso nudo con tracolla
  G.line(10,14,11,14,'R').line(14,14,15,14,'R');G.line(11,16,14,16,'R');  // pitture sul petto
  G.ell(8,11.5,2.4,1.8,'F').ell(17,11.5,2.4,1.8,'F');                     // pelliccia sulle spalle
  G.line(10,11,12.5,13.5,'w').line(15,11,12.5,13.5,'w');G.pts([[10,12],[11,13],[12,14],[13,14],[14,13],[15,12]],'w');G.pts([[11,12],[14,12]],'L');   // collana di zanne
  G.rect(18,12,20,16,'K');G.rect(20,13,23,15,'K');                        // braccio sulla lancia
  G.ell(5,18,4.4,5,'F');G.ell(5,18,3.2,3.8,'f');G.ell(5,18,1.1,1.2,'I');G.pts([[5,13],[5,23],[1,18],[9,18]],'L');   // scudo rotondo di pelli
  G.ell(12.5,7,3.4,3.6,'K');                                              // volto
  G.rect(9,6,16,6,'R');G.line(11,8,11,10,'R').line(14,8,14,10,'R');       // pitture di guerra
  G.pts([[11,6],[14,6]],'w');G.pts([[11,6],[14,6]],'x');G.line(10,5,12,5,'k').line(13,5,15,5,'k');   // occhi
  G.rect(11,10,14,10,'k');G.pts([[12,10]],'w');                           // bocca
  G.ell(12.5,3.6,3.8,2.4,'H');G.rect(9,4,10,8,'H');                       // capelli
  G.rect(14,0,15,2,'H');G.rect(14,2,15,2,'Y');G.line(15,0,18,1,'H').line(18,1,19,5,'H',1);G.rect(18,3,20,3,'Y');   // crocchia e coda legata
  BOSS3.tr_balchoth={pal:{K:'#b0784a',R:'#c0281e',F:'#7a6248',f:'#9a8064',L:'#4a3020',I:'#c8ccd4',H:'#1a1410',Y:'#e0b040',W:'#6a4a2a',S:'#d0d6de',x:'#140e0c',w:'#f0e8d0',k:'#3a1a10'},rows:G.rows()}})();
/* nemico comune: soldato esterling a piedi (elmo a cupola con paranuca, scaglie rosso-oro, scudo rettangolare, spada corta) */
(()=>{const G=Grid(19,19);
  G.rect(7,15,8,17,'B').rect(11,15,12,17,'B').rect(6,18,8,18,'x').rect(11,18,13,18,'x');   // gambe
  G.rect(6,8,13,14,'y');G.line(6,9,13,9,'Y').line(6,11,13,11,'Y').line(6,13,13,13,'Y');G.pts([[7,10],[9,10],[11,10],[13,10],[8,12],[10,12],[12,12],[7,8],[9,8],[11,8],[13,8]],'R');G.rect(6,14,13,14,'r');G.line(6,8,6,16,'k');   // corazza a scaglie
  G.rect(14,9,15,12,'K');G.px(15,13,'K');                                 // braccio con la spada
  G.rect(15,12,17,12,'Y');G.line(16,11,16,5,'S');G.line(17,11,17,6,'s');G.px(16,13,'L');   // spada corta
  G.ell(9.5,5,2.8,2.6,'K');                                               // volto
  G.pts([[8,5],[10,5]],'x');G.rect(8,7,11,7,'k');                          // occhi e barba
  G.ell(9.5,2.4,3.6,2.2,'Y');G.rect(6,3,13,3,'y');G.rect(9,0,10,0,'r');G.rect(12,3,13,7,'y');   // elmo a cupola con paranuca
  G.rect(0,8,5,16,'R');G.rect(0,8,5,8,'Y');G.rect(0,16,5,16,'Y');G.rect(0,8,0,16,'Y');G.rect(5,8,5,16,'Y');G.rect(2,10,3,14,'Y');G.rect(1,12,4,12,'Y');   // scudo rettangolare
  TDMMON.tm_easterling={pal:{R:'#a8282a',r:'#6a1414',Y:'#e0b040',y:'#a8802a',K:'#b07a50',B:'#5a4030',x:'#140e0c',k:'#1e1614',L:'#5a3a22',S:'#d0d6de',s:'#9aa0aa'},rows:G.rows()};
})();

for(const k of ['tr_baraddur','tr_gladden','tr_hilltroll','tr_carndum','tr_wainrider','tr_scatha','tr_balchoth'])IMG[k]=hd(BOSS3[k].rows,BOSS3[k].pal);
for(const k of ['tm_easterling']){MON2[k]=TDMMON[k];IMG[k]=hd(TDMMON[k].rows,TDMMON[k].pal)}

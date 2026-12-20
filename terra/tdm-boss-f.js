/* boss delle Forge di Mordor (economia di Mordor) */
/* MERCANTE DEI VARIAGHI DI KHAND: turbante, barba nera, bilancia d'oro in una mano, ascia nell'altra, borse di monete */
(()=>{const G=Grid(30,30);
  for(let y=11;y<=26;y++){const hw=4.6+(y-11)*0.25;G.rect(Math.round(15-hw),y,Math.round(15+hw),y,'R')}   // veste
  G.line(15,12,15,26,'r');G.rect(9,26,21,26,'Y');                     // piega e orlo d'oro
  G.rect(10,18,20,19,'O');G.px(15,18,'Y');G.line(14,20,13,24,'O');    // fascia arancio
  G.rect(11,27,13,29,'B').rect(17,27,19,29,'B');G.rect(10,29,13,29,'b').rect(16,29,19,29,'b');   // stivali
  G.line(11,13,5,12,'R',1);G.ell(4.5,12,1.3,1.2,'F');                 // braccio con la bilancia
  G.line(4,6,4,12,'Y');G.line(0,7,8,7,'Y');G.px(4,5,'Y');              // asta e giogo
  G.line(0,8,0,12,'y').line(8,8,8,10,'y');                            // fili (piatto sinistro più basso)
  G.rect(0,13,2,13,'Y');G.px(1,14,'Y');G.rect(7,11,9,11,'Y');G.px(8,12,'Y');   // piatti
  G.pts([[1,12],[0,12]],'C');                                         // moneta sul piatto
  G.line(19,13,23,17,'R',1);G.ell(23.5,17.5,1.3,1.3,'F');             // braccio con l'ascia
  G.line(24,4,24,25,'W');                                             // manico
  G.tri([[25,3],[29,1],[29,10]],'S').tri([[25,3],[25,8],[29,10]],'S');G.line(29,1,29,10,'s');   // lama
  G.ell(15,6.5,3.4,3.6,'F');G.px(11,7,'F');                           // testa
  G.tri([[11,9],[18,9],[14,15]],'K');G.rect(11,9,17,10,'K');          // barba nera
  G.line(11,8,15,8,'K');G.pts([[12,6]],'k');G.px(13,6,'w');G.line(11,5,14,5,'k');G.px(10,7,'F');   // baffi, occhio, sopracciglio, naso
  G.ell(15.5,3.4,4.6,2.6,'T');G.ell(16.5,1.5,3,1.5,'T');              // turbante
  G.line(11,4,20,2,'t');G.line(12,2,19,4,'t');G.ell(16,2.5,1,1,'G');  // pieghe e gemma
  G.line(20,4,22,9,'T',1);                                            // lembo del turbante
  G.ell(5,26,3,3,'L');G.rect(4,22,6,23,'L');G.line(3,23,7,23,'l');G.pts([[4,26],[6,27]],'Y');   // borsa di monete
  G.ell(26.5,27,2.6,2.4,'L');G.line(25,25,28,25,'l');G.px(26,27,'Y'); // seconda borsa
  G.pts([[9,29],[1,29],[22,29],[23,28],[0,24]],'C');                  // monete sparse
  BOSS3.tf_variag={pal:{R:'#9a2a2a',r:'#6a1a1e',O:'#e08a2a',Y:'#f0c040',y:'#a88a30',C:'#ffe070',B:'#4a3020',b:'#2a1a10',F:'#b07a52',K:'#1a1416',k:'#140c0a',w:'#f0e8d8',T:'#ece4d0',t:'#bcae94',G:'#3ad0d0',W:'#6a4a2a',S:'#c8ccd4',s:'#f4f6fa',L:'#8a6a3e',l:'#5a4226'},rows:G.rows()}})();
/* CAROVANIERE DI RHÛN: bue che tira un carro carico di casse e sacchi, il carovaniere a cassetta con le redini */
(()=>{const G=Grid(44,30);
  G.line(7,17,20,18,'W');                                             // stanga (dietro il bue)
  G.rect(4,22,6,27,'D').rect(14,22,16,27,'D');                        // zampe lontane del bue
  G.rect(6,22,8,28,'X').rect(16,22,18,28,'X');G.rect(6,29,8,29,'k').rect(16,29,18,29,'k');   // zampe vicine e zoccoli
  G.ell(12,18.5,7.6,5,'X');G.ell(8,14.6,3.6,2.6,'X');G.ell(12,21.5,5,1.6,'Z');   // corpo, gobba, ventre chiaro
  G.ell(3.6,19,3.2,3.4,'X');G.rect(0,20,3,23,'X');G.rect(0,22,2,23,'Z');   // testa bassa e muso
  G.line(2,16,0,13,'H').line(5,16,8,13,'H');G.px(0,12,'H');G.px(8,12,'H');   // corna larghe
  G.px(2,18,'k');G.px(0,22,'k');G.line(19,16,20,23,'D');G.px(20,24,'k');   // occhio, narice, coda
  G.rect(5,15,7,19,'J');G.line(6,15,6,22,'j');                        // giogo
  G.rect(18,16,42,22,'W');G.line(18,19,42,19,'w');G.pts([[22,17],[30,17],[38,17],[26,21],[34,21]],'w');   // cassone
  G.ell(31,24.5,5,5,'k');G.ell(31,24.5,3.8,3.8,'W');G.ell(31,24.5,2.8,2.8,'.');   // ruota
  G.line(31,20,31,29,'W').line(26,24,36,24,'W').line(28,21,34,28,'W').line(34,21,28,28,'W');G.ell(31,24.5,1,1,'J');   // raggi e mozzo
  G.rect(28,8,35,15,'C');G.rect(28,8,35,8,'c');G.line(28,8,35,15,'c').line(35,8,28,15,'c');   // cassa grande
  G.rect(36,10,42,15,'C');G.rect(36,10,42,10,'c');G.line(39,10,39,15,'c');   // cassa piccola
  G.ell(39,7,3,2.6,'A');G.px(39,4,'a');G.line(38,5,40,5,'a');         // sacco
  G.ell(25.5,13,2.6,2.6,'A');G.px(25,10,'a');                         // sacchetto
  G.rect(35,3,38,5,'V');G.ell(41,3,1.5,1.5,'V');G.px(42,2,'v');        // rotolo di stoffa e anfora
  G.rect(19,12,24,15,'P');G.rect(18,15,25,16,'P');                    // carovaniere seduto: gambe
  G.rect(19,7,24,12,'E');G.line(19,9,24,9,'e');                       // tunica
  G.line(19,9,15,12,'E',1);G.pts([[14,12],[14,13]],'F');              // braccio con le redini
  G.line(13,12,4,17,'k');                                             // redini
  G.ell(21.5,4.5,2.4,2.5,'F');G.pts([[20,4]],'k');G.rect(19,6,22,7,'K');   // testa e barba
  G.ell(21.8,2.4,3,1.6,'M');G.rect(19,1,24,2,'M');G.px(22,0,'m');     // berretto di pelliccia
  BOSS3.tf_caravan={pal:{X:'#5a5450',D:'#3a3634',Z:'#8a827a',H:'#e8dcc0',J:'#4a3a2a',j:'#2a2018',W:'#7a5432',w:'#4e341e',C:'#b08a52',c:'#6a4e2a',A:'#cbb68a',a:'#8a7650',V:'#3a6ab0',v:'#e0c060',P:'#4a4a62',E:'#b04a2a',e:'#e0a040',F:'#c08860',K:'#3a2a20',M:'#6a5a4a',m:'#9a8a7a',k:'#1a120c'},rows:G.rows()}})();
/* MASTRO DELLE FORGE DI UDÛN: troll fabbro col grembiule di cuoio, martellone alzato, incudine con lama incandescente */
(()=>{const G=Grid(36,30);
  G.ell(22,25.5,3.2,3.4,'T').ell(30,25.5,3.2,3.4,'U');                // gambe
  G.rect(18,28,25,29,'U').rect(27,28,34,29,'U');                      // piedi
  G.ell(26,16,8,8.4,'T');                                             // busto
  G.tri([[19,11],[29,11],[18,26]],'L').tri([[29,11],[31,26],[18,26]],'L');G.rect(19,11,28,13,'L');   // grembiule di cuoio
  G.line(20,11,24,5,'l').line(28,11,25,5,'l');G.line(18,18,32,18,'l');G.pts([[22,21],[27,23],[24,15]],'l');   // lacci e bruciature
  G.ell(26,7,4.6,4.2,'T');G.ell(25,10,4,1.6,'T');                     // testa e mascellone
  G.pts([[21,4],[20,3],[31,5],[32,4]],'T');                           // orecchie
  G.line(22,5,25,6,'k');G.px(23,6,'y');G.ell(21.6,8,1.4,1.2,'U');     // sopracciglio, occhio, nasone
  G.line(22,10,27,10,'k');G.pts([[22,9],[26,9]],'w');                 // bocca e zanne
  G.line(19,12,14,8,'T',2);G.ell(13,7.5,1.8,1.8,'U');                 // braccio alzato
  G.line(13,8,9,2,'W',1);G.rect(3,0,11,4,'I');G.rect(3,0,11,0,'i');G.rect(3,4,11,4,'J');   // martellone
  G.line(19,16,13,19,'T',1);G.ell(12,19,1.4,1.3,'U');                  // braccio con le tenaglie
  G.line(11,19,6,19,'J');                                             // tenaglie
  G.rect(0,20,12,22,'I');G.tri([[0,20],[0,22],[-3,21]],'I');G.rect(0,20,12,20,'i');   // incudine
  G.rect(4,23,8,25,'J');G.rect(1,26,11,28,'I');G.rect(1,28,11,28,'J');
  G.line(1,19,9,19,'O');G.pts([[2,19],[5,19],[8,19]],'o');G.px(0,19,'O');   // lama incandescente
  G.pts([[3,17],[6,16],[1,15],[9,15],[4,13],[11,17],[7,12],[0,12],[13,14],[2,10]],'o');G.pts([[5,14],[8,13],[10,16],[1,17]],'O');   // scintille
  BOSS3.tf_forgemaster={pal:{T:'#7e6e5e',U:'#64564a',L:'#6a4026',l:'#3e2414',W:'#6a4a2a',I:'#4a4c56',i:'#8a8e9a',J:'#2e3038',O:'#ff7a1a',o:'#ffe060',y:'#ff3a1a',w:'#e8e0c8',k:'#1e1814'},rows:G.rows()}})();
/* CASTELLANO DELLE TORRI DEI DENTI: guerriero corazzato con elmo altissimo, alabarda, mazzo di chiavi, torre nera dietro */
(()=>{const G=Grid(30,32);
  G.rect(20,3,29,31,'N');G.rect(20,1,22,3,'N').rect(25,1,27,3,'N');   // torre e merli
  for(let y=6;y<31;y+=4){G.line(20,y,29,y,'n');for(let x=21+(y%8?2:0);x<29;x+=4)G.line(x,y-3,x,y-1,'n')}   // conci
  G.rect(25,9,26,13,'x');G.px(25,11,'r');G.px(26,10,'r');             // feritoia accesa
  for(let y=10;y<=28;y++){const hw=4+(y-10)*0.35;G.rect(Math.round(13-hw),y,Math.round(14+hw),y,'C')}   // mantello
  G.pts([[8,28],[11,28],[16,28],[19,28]],'.');
  G.rect(10,23,12,29,'A').rect(15,23,17,29,'A');G.rect(9,30,12,31,'a').rect(15,30,18,31,'a');   // gambe e sabatons
  G.rect(9,11,18,22,'A');G.rect(9,11,18,12,'B');G.line(13,13,13,21,'a').line(9,17,18,17,'a');   // corazza
  G.rect(9,21,18,22,'L');G.px(13,21,'Y');                             // cintura
  G.ell(8,12,2.2,1.8,'B').ell(19,12,2.2,1.8,'B');                      // spallacci
  G.ell(18.5,23.5,1.4,1.4,'.');G.ell(18.5,23,1.8,1.8,'Y');G.ell(18.5,23,1,1,'.');   // anello delle chiavi
  G.line(17,24,17,27,'Y').line(19,25,19,28,'Y').line(20,24,21,27,'Y');G.pts([[16,27],[20,28],[22,27]],'Y');   // chiavi
  G.line(8,13,5,16,'A',1);G.ell(4.5,16.5,1.3,1.3,'B');                 // braccio con l'alabarda
  G.line(4,1,4,31,'W');G.line(4,0,4,2,'S');                           // asta e punta
  G.tri([[3,4],[0,3],[0,10]],'S').tri([[3,4],[3,9],[0,10]],'S');G.line(0,3,0,10,'s');G.tri([[5,5],[7,7],[5,7]],'S');   // scure e becco
  G.line(19,13,21,18,'A',1);G.ell(21,19,1.3,1.3,'B');                  // altro braccio
  G.ell(13.5,8,3.2,3,'A');G.rect(10,8,17,10,'A');                     // elmo: calotta e guanciali
  G.tri([[11,7],[16,7],[13.5,-1]],'A');G.line(13,0,13,6,'B');         // cimiero altissimo
  G.rect(10,7,17,7,'B');G.line(10,8,13,8,'x');G.pts([[11,8],[12,8]],'r');   // visiera e occhi
  G.pts([[14,1],[15,3],[16,5]],'a');                                  // ombra sul cimiero
  BOSS3.tf_castellan={pal:{N:'#2a2830',n:'#16141a',x:'#0a080c',r:'#ff4a2a',C:'#5a1a1e',A:'#5a5e6a',a:'#34363e',B:'#8a8e9a',L:'#3a2a1a',Y:'#d8b040',W:'#5a3e24',S:'#c8ccd4',s:'#eef0f4'},rows:G.rows()}})();
/* ORCO SEGUGIO DEL MORGAI: magro e curvo, annusa il terreno col naso lungo, arco in spalla, sacco di provviste rubate */
(()=>{const G=Grid(32,26);
  G.line(21,15,23,20,'h',1).line(23,20,22,24,'h',1);G.rect(20,24,24,25,'k');   // gamba dietro
  G.line(16,15,17,20,'g',1).line(17,20,15,24,'g',1);G.rect(13,24,17,25,'k');   // gamba avanti
  G.ell(17,11,7.5,4.2,'g');G.ell(19,15,4,1.6,'R');G.pts([[16,16],[19,17],[22,16]],'R');   // schiena curva e perizoma
  G.pts([[12,7],[15,6],[18,6],[21,7]],'h');                           // vertebre sporgenti
  G.line(11,12,8,15,'g',2);                                           // collo proteso in basso
  G.ell(6.5,16.5,3.8,3.4,'g');G.tri([[8,13],[13,10],[10,16]],'g');G.px(11,12,'h');   // testa e orecchio a punta
  G.line(4,18,1,23,'G',1);G.px(0,24,'G');G.px(1,24,'G');              // naso lunghissimo fino a terra
  G.ell(5.5,15.5,1.2,1,'y');G.px(5,15,'k');G.line(4,14,7,14,'k');     // occhio e sopracciglio
  G.line(6,19,8,19,'k');G.px(7,20,'w');                               // bocca e zanna
  G.pts([[3,25],[4,25],[0,25],[6,25]],'d');G.pts([[3,22],[4,20],[3,24]],'c');   // terra e sbuffi d'annusata
  G.line(12,13,11,19,'h',1).line(11,19,9,24,'h');G.pts([[8,25],[9,25],[10,25]],'h');   // braccio penzolante
  G.line(10,5,24,8,'W');G.line(10,5,13,2,'W').line(24,8,27,6,'W');    // arco corto sulla schiena
  G.line(13,2,27,6,'s');                                              // corda
  G.ell(23,7,4,3.6,'S');G.rect(19,3,22,4,'S');G.line(19,3,21,5,'J');  // sacco rubato
  G.line(25,3,28,1,'B',1);G.ell(29,1.5,1.5,1.5,'H');G.ell(26,4,1.4,1.1,'P');G.px(30,3,'H');   // prosciutto con l'osso, pagnotta
  BOSS3.tf_tracker={pal:{g:'#7a7a52',G:'#9a8e62',h:'#5a5a3a',R:'#4a3a2a',y:'#ffd23a',k:'#1a1410',w:'#e8e0c8',d:'#4a3a2a',c:'#c8b89a',W:'#6a4a2a',s:'#c8c0a8',S:'#9a8060',J:'#5a4630',B:'#a8502a',H:'#f0e8d8',P:'#d8a050'},rows:G.rows()}})();
/* CAPITANO URUK DI LUGBÚRZ: uruk nero in armatura pesante, scudo con l'occhio rosso, spada larga */
(()=>{const G=Grid(30,30);
  G.rect(12,22,14,28,'A').rect(18,22,20,28,'A');G.rect(11,28,15,29,'a').rect(18,28,22,29,'a');   // gambe
  G.rect(11,10,22,22,'A');G.rect(11,10,22,11,'B');G.rect(11,20,22,21,'L');G.pts([[13,13],[20,13],[16,16],[13,18],[20,18]],'B');   // corazza borchiata
  G.ell(10.5,11,2.6,2,'B').ell(22.5,11,2.6,2,'B');G.pts([[9,9],[23,9]],'s');   // spallacci chiodati
  G.line(23,12,25,16,'u',1);G.ell(25.5,16.5,1.6,1.4,'a');              // braccio della spada
  G.rect(25,0,27,15,'S');G.line(26,0,26,14,'s');G.tri([[25,0],[27,0],[26,-2]],'S');   // spada larga
  G.rect(22,15,29,16,'Y');G.rect(25,17,26,19,'W');G.px(26,20,'Y');    // elsa
  G.ell(16.5,6,3.8,3.8,'u');G.rect(13,6,20,9,'u');                    // testa
  G.ell(16.5,4,4,2.4,'a');G.rect(12,4,21,4,'a');G.rect(13,4,14,8,'a');G.px(16,0,'a');   // elmo con nasale
  G.pts([[15,6],[18,6]],'y');G.line(14,8,19,8,'k');G.pts([[14,7],[19,7]],'w');   // occhi e zanne
  G.ell(7.5,17,6.5,8.5,'D');G.ell(7.5,17,5.6,7.6,'E');                 // scudo
  G.ell(7.5,17,3.4,1.8,'r');G.ell(7.5,17,2.2,1.4,'O');G.line(7,15,7,19,'k').line(8,15,8,19,'k');   // occhio rosso senza palpebre
  G.pts([[4,16],[11,16],[3,18],[12,18]],'R');
  G.pts([[2,11],[13,11],[2,23],[13,23],[7,9],[7,25]],'B');            // borchie
  BOSS3.tf_lugburz={pal:{u:'#2e2a2c',A:'#2a2a30',a:'#1a1a1e',B:'#5a5c66',L:'#4a2a1a',D:'#4a4c56',E:'#1e1c20',r:'#d01818',R:'#801010',O:'#ffa020',k:'#100808',y:'#ff6a1a',w:'#f0e8d8',S:'#c4c8d0',s:'#f0f2f6',Y:'#a88a30',W:'#4a3020'},rows:G.rows()}})();
/* NAZGÛL ISPETTORE: spettro senza volto in mantello nero logoro, enorme registro aperto e penna d'oca */
(()=>{const G=Grid(36,34);
  for(let y=9;y<=31;y++){const hw=5+(y-9)*0.42;G.rect(Math.round(19-hw),y,Math.round(19+hw),y,'C')}   // mantello
  for(const [x,l] of [[9,2],[12,1],[15,3],[19,1],[23,2],[26,3],[29,1]])G.rect(x,32,x+1,31+l,'C');   // brandelli
  G.pts([[8,31],[11,31],[14,31],[18,31],[22,31],[25,31],[28,31],[30,31]],'.');
  G.line(19,12,17,30,'K').line(23,12,27,30,'K').line(15,14,11,29,'K');   // pieghe
  G.ell(19,10,6,2.6,'C');                                             // spalle
  G.ell(19,6.5,4.4,4.6,'J');G.tri([[20,-1],[15,4],[23,4]],'J');       // cappuccio
  G.ell(18.4,7.4,2.8,3,'x');                                          // vuoto senza volto
  G.pts([[17,7],[19,7]],'e');G.pts([[17,6],[19,6]],'f');               // fiammelle pallide
  G.line(14,12,9,17,'C',1);G.ell(8,18,1.6,1.4,'g');                    // braccio che regge il registro
  G.tri([[1,14],[9,13],[9,23]],'P').tri([[1,14],[9,23],[1,22]],'P');  // pagina sinistra
  G.tri([[9,13],[18,14],[18,22]],'Q').tri([[9,13],[18,22],[9,23]],'Q');   // pagina destra
  G.line(9,13,9,23,'B');G.rect(1,22,9,23,'b');G.rect(9,22,18,23,'b');G.line(0,14,0,22,'b').line(19,14,19,22,'b');   // dorso e copertina
  for(const y of [16,18,20])G.line(2,y,7,y,'t'),G.line(11,y,16,y,'t');   // righe di conti
  G.line(11,15,14,15,'t');G.px(15,20,'r');G.line(12,21,16,19,'r');    // un segno rosso: sbagliato!
  G.ell(8.5,18,1.4,1.3,'g');
  G.line(24,12,27,16,'C',1);G.ell(27.5,16.5,1.4,1.4,'g');              // braccio con la penna
  G.line(26,18,32,6,'H');G.line(31,6,34,1,'H',1);G.pts([[33,4],[32,3],[30,7],[34,3],[35,1],[31,9]],'h');   // penna d'oca
  G.px(25,19,'x');G.pts([[24,21],[24,23]],'x');                       // goccia d'inchiostro
  G.pts([[3,10],[33,22],[5,27],[31,27]],'f');                         // lucine spettrali
  BOSS3.tf_nazgul={pal:{C:'#24222c',K:'#3a3846',J:'#2e2c38',x:'#08060c',e:'#e8f8ff',f:'#9adcd0',g:'#6a6e7a',P:'#e8dcb8',Q:'#d8caa0',t:'#8a7a5a',r:'#d02020',B:'#5a2a1a',b:'#7a3a22',H:'#e8e4dc',h:'#a8a49c'},rows:G.rows()}})();
/* ---- nemici comuni ---- */
(()=>{let G;
 /* snaga: orchetto piccolo e veloce che corre con un sacco in spalla */
 G=Grid(19,19);
 G.line(8,13,4,16,'g',2).rect(1,17,5,18,'k');                         // gamba avanti
 G.line(11,13,14,15,'g',2).line(14,15,15,17,'g',1).rect(14,18,17,18,'k');   // gamba dietro
 G.ell(9.5,10.5,3.6,3.2,'R');G.rect(7,12,12,13,'R');G.pts([[8,13],[11,13]],'.');   // straccio
 G.ell(6.5,6,3.8,3.4,'g');G.line(3,5,0,3,'g',1);G.line(9,3,11,0,'g');  // testa e orecchie
 G.ell(4.5,5.5,1.2,1,'y');G.px(4,5,'k');G.line(3,8,6,8,'k');G.px(4,9,'w');G.px(2,6,'G');   // occhio, bocca, zanna, naso
 G.line(8,10,3,12,'g',1).px(2,12,'G');                               // braccio avanti
 G.ell(13.5,6,4.4,4,'S');G.rect(10,2,12,3,'J');G.line(11,9,16,9,'J');G.pts([[14,5],[13,7]],'s');   // sacco in spalla
 G.line(10,9,10,6,'g',1);                                            // mano sul sacco
 G.line(17,11,18,11,'d').line(16,13,18,13,'d');                      // linee di velocità
 TDMMON.tm_snaga={pal:{g:'#8a8a5a',R:'#4a3a2a',y:'#ffd23a',k:'#1a1410',w:'#e8e0c8',S:'#a88a5e',s:'#c8aa7a',J:'#5a4630',d:'#d8d0c0',G:'#6a6a42'},rows:G.rows()};
 /* sorvegliante: orco grosso con una lunga frusta */
 G=Grid(19,19);
 G.rect(8,14,9,17,'L').rect(12,14,13,17,'L').rect(7,18,9,18,'k').rect(12,18,14,18,'k');   // gambe
 G.rect(7,8,14,14,'A');G.rect(7,12,14,12,'B');G.px(10,12,'Y');      // giubba e cintura
 G.ell(10.5,4.6,3.4,3.2,'g');G.line(7,4,5,2,'g').line(14,4,16,2,'g');   // testa e orecchie
 G.pts([[9,4],[12,4]],'y');G.line(8,3,10,3,'k').line(11,3,13,3,'k');G.line(9,6,12,6,'k');G.pts([[9,5],[12,5]],'w');   // faccia
 G.rect(15,9,16,13,'g');                                             // braccio a riposo
 G.line(7,9,5,6,'g',1);G.ell(4.5,5,1.3,1.2,'L');                      // braccio alzato con l'impugnatura
 G.line(4,5,3,2,'W',1);                                              // manico
 const lash=(x0,y0,cx,cy,x1,y1)=>{for(let i=0;i<=30;i++){const t=i/30,u=1-t;G.px(u*u*x0+2*u*t*cx+t*t*x1,u*u*y0+2*u*t*cy+t*t*y1,'V')}};
 lash(3,2,-3,4,2,10);lash(2,10,7,15,1,17);                           // frusta a S che schiocca
 G.pts([[0,16],[0,18],[1,18],[0,15]],'w');G.px(2,18,'w');            // schiocco
 TDMMON.tm_whipper={pal:{g:'#6a7a4a',A:'#5a4636',B:'#2a1e14',Y:'#c8a040',L:'#4a3e34',y:'#ff6a2a',k:'#1a1012',w:'#fff4c0',W:'#6a4020',V:'#a86a3a'},rows:G.rows()};
})();
for(const k of ['tf_variag','tf_caravan','tf_forgemaster','tf_castellan','tf_tracker','tf_lugburz','tf_nazgul'])IMG[k]=hd(BOSS3[k].rows,BOSS3[k].pal);
for(const k of ['tm_snaga','tm_whipper']){MON2[k]=TDMMON[k];IMG[k]=hd(TDMMON[k].rows,TDMMON[k].pal)}

/* boss delle Forge di Mordor (Militärökonomie I) */
/* CAPO DEI MERCENARI ESTERLING: armatura a scaglie rosso-oro, barba nera, spada ricurva, sacchetto di monete */
(()=>{const G=Grid(28,30);
  tdmCurve(G,21,12,27,6,23,0,0.5,0.5,'S');tdmCurve(G,22,12,28,6,24,0,0.5,0.5,'s');   // lama ricurva
  G.rect(19,12,23,12,'Y');G.px(21,13,'Y');                                // elsa d'oro
  G.rect(9,24,11,28,'B').rect(14,24,16,28,'B');G.rect(8,29,11,29,'x').rect(14,29,17,29,'x');   // gambe e stivali
  G.rect(8,19,17,24,'R');G.pts([[8,24],[10,24],[12,24],[14,24],[16,24]],'Y');   // gonna a scaglie
  G.rect(8,11,17,18,'R');                                                 // corazza a scaglie
  G.only((x,y)=>y>=11&&y<=24&&y%2===0&&(x+(y%4?1:0))%2===0,'R','r');G.only((x,y)=>y>=11&&y<=24&&y%2===1&&(x+(y%4===1?1:0))%2===0,'R','t');                   // scaglie
  G.line(12,11,13,11,'Y').rect(12,12,13,18,'Y');                          // bordo d'oro centrale
  G.rect(8,19,17,19,'L');G.px(12,19,'Y');G.px(13,19,'Y');                 // cintura con fibbia
  G.ell(7,11,2.6,2,'Y').ell(18,11,2.6,2,'Y');G.pts([[6,11],[8,11],[17,11],[19,11]],'y');   // spallacci d'oro
  G.ell(6,15,2,3.6,'R');G.ell(6.5,19,1.6,1.4,'F');                         // braccio che tiene la borsa
  G.ell(8,22.5,3,3,'P');G.rect(7,19,9,19,'p');G.pts([[6,21],[9,23],[7,24]],'p');G.px(8,20,'Y');G.pts([[7,22],[9,22],[8,23]],'Y');G.px(8,22,'y');   // grosso sacchetto di monete
  G.pts([[5,25],[4,27],[6,28],[3,29]],'Y');G.pts([[4,26],[5,28]],'y');      // monete che cadono
  G.rect(18,12,20,15,'R');G.ell(21,13,1.4,1.4,'F');                       // braccio con la spada
  G.ell(12.5,7,3.4,3.6,'F');                                              // viso
  G.rect(9,9,16,11,'H');G.tri([[10,11],[15,11],[12.5,15]],'H');G.pts([[12,13],[13,14]],'Y');   // barba nera con anellini d'oro
  G.line(10,9,15,9,'H');G.rect(11,10,14,10,'m');G.px(13,10,'Y');          // bocca avida col dente d'oro
  G.line(9,6,11,6,'x').line(14,6,16,6,'x');G.pts([[10,7],[15,7]],'Y');      // sopracciglia e occhi che brillano d'oro
  G.px(12,8,'f');
  G.ell(12.5,4,4.2,2.4,'Y');G.rect(8,4,17,5,'r');G.tri([[11,2],[14,2],[12.5,-1]],'Y');   // elmo a punta
  G.rect(12,5,13,7,'y');G.pts([[10,4],[15,4]],'R');                       // nasale e gemme
  BOSS3.tf_easterling={pal:{R:'#b8302a',r:'#7a1a18',Y:'#e8b838',y:'#fff07a',L:'#4a2a18',B:'#3a2420',x:'#160e0c',t:'#d84a3a',F:'#c89a6a',f:'#9a6e48',H:'#1a1416',m:'#4a1010',P:'#c89a58',p:'#8a6030',S:'#e0e6ee',s:'#9aa2ae'},rows:G.rows()}})();
/* IL FURIERE DELLE LANCE: orco con un lunghissimo registro e la penna, rastrelliera di lance arrugginite, mucchio di elmi */
(()=>{const G=Grid(32,30);
  for(const x of [23,27,31])G.line(x,6,x,28,'W');                         // aste delle lance
  for(const x of [23,27,31]){G.px(x,0,'o');G.rect(x-1,1,x+1,4,'o');G.px(x,5,'o');G.line(x+1,2,x+1,4,'O');G.px(x-1,1,'u');G.rect(x-1,6,x+1,6,'I')}   // punte larghe arrugginite
    G.rect(21,10,31,11,'D').rect(21,22,31,23,'D');G.rect(21,10,21,29,'D');  // rastrelliera
  G.ell(9,17,6,6.4,'A');G.rect(4,18,14,24,'A');G.pts([[7,20],[11,22],[9,19]],'a');   // corpo con casacca
  G.rect(4,22,14,22,'L');G.px(9,22,'Y');                                  // cintura
  G.rect(5,25,7,28,'g').rect(11,25,13,28,'g');G.rect(4,29,7,29,'x').rect(11,29,14,29,'x');   // gambe
  G.ell(9,7,4.4,3.8,'g');G.line(4,6,1,4,'g').line(14,6,17,4,'g');           // testa e orecchie a punta
  G.pts([[7,6],[11,6]],'y');G.rect(6,5,8,5,'x').rect(10,5,12,5,'x');       // occhi
  G.ell(11,6,1.6,1.6,'Y');G.px(11,6,'y');G.line(12,7,13,10,'Y');           // monocolo
  G.line(7,9,11,9,'x');G.pts([[7,8],[11,8]],'w');                          // bocca con zanne
  G.pts([[7,3],[9,2],[11,3]],'x');                                        // ciuffi
  G.rect(0,12,5,28,'P');G.ell(2.5,12,3,1.2,'p');G.ell(2.5,28.5,3,1.4,'p');   // registro lunghissimo
  for(let y=14;y<=27;y+=2)G.line(1,y,y%4?4:3,y,'l');                      // righe di conti
  G.pts([[4,17],[4,21],[3,25]],'r');                                      // spunte rosse
  G.ell(4,15,1.6,1.6,'g');                                                // mano sul registro
  G.ell(15,15,1.6,3,'A');G.ell(16,18,1.5,1.4,'g');                         // braccio con la penna
  G.line(16,18,20,11,'w');G.pts([[19,11],[20,12],[18,12],[19,13],[17,14]],'w');G.px(16,19,'x');   // penna d'oca
  for(const [x,y,c,d] of [[21,25,'o','u'],[27,25,'I','i'],[18,28,'I','i'],[24,28,'o','u'],[29,28,'I','i']]){G.ell(x,y,2.4,2.6,c);G.rect(x-3,y+1,x+3,y+1,'O');G.pts([[x-1,y-1],[x-1,y-2],[x,y-2]],d);G.px(x,y-3,'x')}   // mucchio di elmi
  G.rect(15,29,31,29,'D');
  BOSS3.tf_quartermaster={pal:{g:'#7a8a50',A:'#5a4636',a:'#3e2e22',L:'#2e2018',Y:'#c8a040',y:'#ffd23d',x:'#161010',w:'#ece6d0',W:'#6a4a2a',o:'#a85a2a',O:'#7a3a1a',D:'#4a3420',P:'#e8dcb4',p:'#b8a47a',l:'#6a5a46',r:'#c02a2a',I:'#5e5e66',i:'#8a8a94',u:'#d88a4a'},rows:G.rows()}})();
/* SORVEGLIANTE DI NURN: uomo dal volto duro con cappuccio, frusta che schiocca, sacchi di grano e spighe */
(()=>{const G=Grid(28,30);
  for(let y=12;y<=27;y++){const hw=4.6+(y-12)*0.22;G.rect(Math.round(15-hw),y,Math.round(15+hw),y,'K')}   // tunica lunga
  G.line(15,13,15,27,'k');G.rect(10,19,20,19,'L');G.px(15,19,'Y');        // piega e cintura
  G.rect(11,28,13,29,'x').rect(17,28,19,29,'x');                          // stivali
  G.ell(15,12,5.6,2,'C');                                                 // mantellina
  G.ell(9.5,16,1.8,3.6,'K');G.ell(10,20,1.4,1.3,'F');                      // braccio sul fianco
  G.ell(21,14,1.8,2.6,'K');G.ell(22.5,12,1.4,1.4,'F');                     // braccio con la frusta
  G.rect(22,10,23,12,'L');                                                // manico
  tdmCurve(G,22.5,10,27,-6,3,4,0.5,0.5,'W');                              // frusta
  G.pts([[2,4],[1,3],[3,3],[1,5],[3,5],[0,4],[4,4],[2,2],[2,6]],'y');G.px(2,4,'w');   // schiocco
  G.ell(15,7,3.6,4,'C');G.tri([[15,0],[11,5],[19,5]],'C');                // cappuccio
  G.ell(14.5,8,2.4,2.8,'F');G.ell(14.5,8.4,1.6,2,'F');                     // volto
  G.line(12,7,14,8,'x').line(17,7,15,8,'x');G.pts([[13,8],[16,8]],'e');    // sopracciglia corrugate e occhi
  G.line(13,10,16,10,'x');G.line(16,6,17,9,'f');                          // bocca dura e cicatrice
  G.pts([[11,5],[18,5],[12,4],[17,4]],'c');                               // bordo del cappuccio
  G.ell(4,25.5,3.4,4,'Q');G.ell(4,21.5,1.6,1,'q');G.rect(3,20,5,21,'q');    // sacco di grano
  G.ell(9,27,2.8,2.8,'Q');G.rect(8,24,10,24,'q');G.pts([[3,25],[5,27],[9,27]],'q');   // secondo sacco
  for(const [x,y,l] of [[3,19,-1],[4,19,0],[5,19,1]]){G.line(x+0,y,x+l*2,y-5,'s');G.pts([[x+l*2,y-5],[x+l*2,y-6],[x+l*2-1,y-5],[x+l*2+1,y-6],[x+l*2,y-7]],'Y')}   // spighe
  G.pts([[9,23],[10,22]],'s');G.pts([[10,21],[11,21],[10,20]],'Y');
  BOSS3.tf_overseer={pal:{K:'#4a3a30',k:'#2e241e',C:'#3a2e2a',c:'#5a4a40',L:'#2a1a12',Y:'#e0b040',F:'#c8a888',f:'#8a5a4a',x:'#161010',e:'#e8e0c0',W:'#5a3a20',y:'#fff4a0',w:'#ffffff',Q:'#c8b48a',q:'#8a7450',s:'#a88a3a'},rows:G.rows()}})();
/* GUARDIANO DEI LASCIAPASSARE: orco grasso dietro il banco, pile di documenti, timbro enorme, chiavi alla cintura */
(()=>{const G=Grid(32,30);
  G.ell(15,16,9,6.6,'A');G.ell(15,17.5,6.5,4.6,'a');                      // pancione in casacca
  G.rect(6,19,24,20,'L');G.px(15,19,'Y');                                 // cintura
  G.ell(15,7,5,4.4,'g');G.ell(15,11,4.2,1.8,'g');G.ell(15,11.5,3,1,'G');  // testa e doppio mento
  G.line(10,6,7,3,'g').line(20,6,23,3,'g');                                // orecchie
  G.rect(11,2,19,3,'k');G.rect(12,1,18,1,'k');                            // berretto da burocrate
  G.line(11,5,13,6,'x').line(19,5,17,6,'x');G.pts([[12,7],[18,7]],'y');    // occhi annoiati
  G.rect(11,6,13,6,'G').rect(17,6,19,6,'G');                              // palpebre pesanti
  G.line(13,9,17,9,'x');G.pts([[13,8],[17,8]],'w');                        // bocca e zanne
  G.ell(7,15,2,3,'A');G.ell(6.5,19.5,2,1.4,'g');                           // braccio appoggiato
  G.ell(22.5,12,1.8,2.6,'A');G.line(23,10,25,6,'A',1);G.ell(25.5,5.5,1.6,1.4,'g');   // braccio alzato
  G.ell(25.5,1.6,2,1.6,'W');G.rect(25,2,26,4,'W');G.px(25,1,'w');          // manico del timbro
  G.rect(21,5,30,8,'I');G.rect(21,5,30,5,'i');G.rect(21,9,30,9,'r');      // timbro enorme con inchiostro
  G.rect(0,21,31,29,'D');G.rect(0,21,31,21,'d');G.line(0,25,31,25,'E');G.pts([[8,23],[8,27],[24,23],[24,27]],'E');   // banco
  G.rect(10,23,16,28,'P');G.ell(13,25.6,1.8,1.8,'r');G.px(13,25,'R');G.line(11,27,15,27,'p');   // lasciapassare timbrato
  G.line(19,20,19,23,'I');G.ell(19,23.5,1.4,1.2,'Y');G.px(19,23,'D');      // anello delle chiavi
  G.line(18,24,17,27,'Y').line(20,24,21,27,'Y').line(19,25,19,28,'Y');G.pts([[16,27],[22,27],[20,28]],'Y');   // chiavi
  for(let y=12;y<=20;y++)G.rect(1+(y%3===0?1:0),y,6+(y%3===0?1:0),y,y%2?'P':'p');   // pila di documenti
  for(let y=14;y<=20;y++)G.rect(25-(y%3===1?1:0),y,30-(y%3===1?1:0),y,y%2?'P':'p');   // altra pila
  G.pts([[3,12],[5,13]],'r');G.px(28,14,'r');                             // sigilli
  BOSS3.tf_gatekeeper={pal:{g:'#7c8c58',G:'#5e6c42',A:'#5a4a3a',a:'#6a5844',L:'#2e2018',Y:'#d8b040',k:'#2a2630',x:'#161010',y:'#ffcc3d',w:'#ece6d0',W:'#6a4a2a',I:'#3a3a42',i:'#6a6a74',r:'#c02a2a',R:'#ff6a5a',D:'#5a3a22',d:'#7a5432',E:'#3a2414',P:'#ece2c0',p:'#b8a880'},rows:G.rows()}})();
/* GORBAG: capitano orco di Morgul, pelle grigio-verde, armatura scura con la luna sfigurata dal teschio, scimitarra */
(()=>{const G=Grid(28,30);
  G.line(21,13,25,2,'S').line(22,13,26,3,'s');G.pts([[25,1],[24,2],[26,2]],'S');G.pts([[26,4],[26,5]],'s');   // scimitarra
  G.rect(19,13,24,13,'k');                                                // guardia
  G.rect(9,24,11,28,'g').rect(14,24,16,28,'g');G.rect(9,25,11,26,'A').rect(14,25,16,26,'A');   // gambe con schinieri
  G.rect(8,29,11,29,'x').rect(14,29,17,29,'x');
  G.rect(8,20,17,24,'L');G.pts([[9,24],[11,24],[13,24],[15,24],[17,24]],'.');   // gonnellino di cuoio
  G.rect(8,11,17,20,'A');G.rect(8,20,17,20,'k');                          // corazza scura
  G.ell(12.5,15.5,3.4,3.4,'M');G.pts([[9,13],[10,12],[9,14]],'m');                        // luna pallida
  G.rect(11,14,11,15,'x').rect(14,14,14,15,'x');G.px(12.5,16.5,'x');G.pts([[11,18],[13,18]],'x');G.pts([[10,17],[15,17]],'m');   // teschio sulla luna
  G.line(14,12,15,13,'x');G.px(16,14,'x');                                // sfregio
  G.ell(7,11,2.8,2,'A').ell(18,11,2.8,2,'A');G.pts([[5,9],[20,9]],'i');   // spallacci chiodati
  G.ell(5.5,16,2,4,'g');G.ell(5,20.5,1.8,1.6,'g');                         // braccio
  G.rect(18,12,20,15,'g');G.ell(21,13,1.5,1.4,'g');                        // braccio con la spada
  G.ell(12.5,7,4,3.8,'g');G.line(8,6,5,4,'g').line(17,6,20,4,'g');        // testa e orecchie
  G.rect(8,2,17,4,'A');G.tri([[11,2],[14,2],[12.5,-1]],'A');G.line(9,4,16,4,'i');   // elmo
  G.pts([[10,6],[15,6]],'e');G.rect(9,5,11,5,'x').rect(14,5,16,5,'x');     // occhi verdi spettrali
  G.line(10,9,15,9,'x');G.pts([[10,8],[15,8],[12,9]],'w');                  // bocca con zanne
  G.pts([[10,7],[11,10]],'G');
  BOSS3.tf_gorbag={pal:{g:'#7e8a78',G:'#5a6658',A:'#2a2a34',k:'#16161c',i:'#6a6a78',L:'#3e3028',M:'#dfe8d8',m:'#7a8a74',x:'#121214',e:'#b8ff6a',w:'#ece6d0',S:'#d0d6de',s:'#8a909a'},rows:G.rows()}})();
/* IL GRANDE PIANIFICATORE: Númenóreano Nero alto e magro, veste nera e viola, rotoli e mappe, clessidra sospesa, piuma d'oca */
(()=>{const G=Grid(28,30);
  for(let y=10;y<=29;y++){const hw=3+(y-10)*0.2;G.rect(Math.round(12-hw),y,Math.round(12+hw),y,'K')}   // veste lunga e stretta
  G.rect(11,11,13,29,'V');G.line(12,11,12,29,'v');G.rect(8,29,16,29,'V');  // stola viola
  G.ell(12,10.5,4.4,1.6,'V');G.rect(9,7,10,10,'V').rect(14,7,15,10,'V');   // collo alto
  G.ell(12,5.5,2.6,3.6,'F');                                              // volto scarno
  G.ell(12,2.4,3,1.8,'H');G.rect(9,2,9,7,'H');G.rect(15,2,15,6,'H');      // capelli neri
  G.pts([[11,5],[13,5]],'c');G.line(10,4,11,4,'x').line(13,4,14,4,'x');    // occhi freddi
  G.line(11,8,13,8,'f');G.px(12,6,'f');                                   // bocca sottile
  G.ell(6.5,15,1.6,3.4,'K');                                              // braccio coi rotoli
  for(const [y,c] of [[13,'P'],[15,'Q'],[17,'P']]){G.rect(1,y,9,y+1,c);G.pts([[0,y],[0,y+1],[10,y],[10,y+1]],'p')}   // rotoli e mappe
  G.pts([[3,15],[5,16],[7,15]],'r');G.line(3,15,7,15,'q');                // segni rossi sulla mappa
  G.ell(7,18.5,1.4,1.2,'F');
  G.ell(17.5,14,1.6,3,'K');G.ell(18.5,17,1.4,1.3,'F');                     // braccio con la piuma
  G.line(19,17,23,10,'w');G.pts([[22,10],[23,11],[21,11],[22,12],[20,13],[21,13]],'w');G.px(19,18,'x');   // piuma d'oca
  G.rect(21,0,27,0,'Y');G.rect(21,8,27,8,'Y');G.line(21,0,21,8,'D').line(27,0,27,8,'D');   // telaio della clessidra
  G.tri([[22,1],[26,1],[24,4]],'c');G.tri([[22,7],[26,7],[24,4]],'c');     // vetro
  G.tri([[23,2],[25,2],[24,3]],'y');G.px(24,4,'y').px(24,5,'y');G.rect(22,7,26,7,'y');G.pts([[23,6],[24,6],[25,6]],'y');   // sabbia
  G.pts([[19,2],[20,6],[24,10],[27,10]],'g');                             // bagliore magico
  BOSS3.tf_planner={pal:{K:'#1c1a22',V:'#5a2a7a',v:'#8a4ab0',F:'#d8ccc0',f:'#8a7070',H:'#14121a',x:'#100c14',c:'#bfe8ff',P:'#ece2c0',Q:'#d8c89a',p:'#a08a60',q:'#8a6a40',r:'#c02a2a',w:'#f4f0e4',Y:'#e8b838',D:'#6a4a2a',y:'#ffd860',g:'#d8a8ff'},rows:G.rows()}})();
/* SHAGRAT: grande orco dalle braccia lunghissime, occhio rosso dipinto sul petto, fagotto con la maglia di mithril */
(()=>{const G=Grid(32,30);
  G.rect(11,23,14,28,'g').rect(18,23,21,28,'g');G.rect(10,29,14,29,'x').rect(18,29,22,29,'x');   // gambe arcuate
  G.ell(16,15.5,7.6,7.4,'A');G.rect(10,20,22,23,'L');G.pts([[11,23],[14,23],[17,23],[20,23]],'.');   // corpo e gonnellino
  G.rect(11,10,21,19,'a');G.ell(16,14.5,3.4,2,'w');G.ell(16,14.5,2,1.8,'r');G.rect(16,13,16,16,'x');   // occhio rosso dipinto
  G.ell(7,10,3.4,2.4,'A').ell(25,10,3.4,2.4,'A');G.pts([[5,8],[27,8]],'i');   // spallacci
  G.ell(5.5,15,2.2,4.4,'g');G.ell(4.5,21.5,2,4,'g');G.ell(4,27,2.4,2.2,'G');   // braccio lunghissimo fino a terra
  G.pts([[2,29],[4,29],[6,29]],'x');                                      // nocche
  G.ell(26,15,2.2,3.6,'g');G.ell(27,20,2,2.6,'g');                         // altro braccio lungo
  G.ell(27,25,4,3.6,'C');G.rect(26,21,28,22,'c');G.pts([[24,25],[29,27],[26,27]],'c');   // fagotto
  G.ell(26.5,23.5,2.4,1.6,'M');G.pts([[25,23],[27,24],[28,23],[26,24]],'m');   // maglia di mithril che spunta
  G.pts([[23,21],[30,20],[31,23],[29,19]],'s');G.px(23,21,'w');           // luccichii
  G.ell(27,19.5,1.6,1.4,'G');                                             // mano sul fagotto
  G.ell(16,6.5,4.8,4,'g');G.line(11,5,8,3,'g').line(21,5,24,3,'g');       // testa
  G.rect(11,1,21,3,'A');G.px(16,0,'A');G.line(12,3,20,3,'i');             // elmo
  G.pts([[13,5],[19,5]],'y');G.rect(12,4,14,4,'x').rect(18,4,20,4,'x');    // occhi
  G.rect(13,8,19,9,'k');G.pts([[13,8],[19,8]],'w');G.pts([[14,7],[18,7]],'w');   // fauci con zanne
  BOSS3.tf_shagrat={pal:{g:'#6a7448',G:'#545c38',A:'#2e2a2c',a:'#3e3a3c',i:'#7a7680',L:'#4a3424',w:'#f0e8d4',r:'#e02a1a',x:'#141012',k:'#2a0c0c',y:'#ffcc3d',C:'#7a6248',c:'#5a4634',M:'#e4f0ff',m:'#a8c0dc',s:'#ffffff'},rows:G.rows()}})();
/* ---- nemico comune: orco delle forge (grembiule di cuoio, martello, fuliggine, scintille) ---- */
(()=>{const G=Grid(19,19);
  G.rect(5,15,7,17,'g').rect(10,15,12,17,'g').rect(4,18,7,18,'a').rect(10,18,13,18,'a');   // gambe
  G.rect(4,9,13,14,'g');G.rect(5,10,12,16,'A');G.line(5,10,12,10,'B');G.pts([[7,12],[10,14]],'B');   // busto e grembiule di cuoio
  G.rect(2,10,3,14,'g');G.ell(2.5,14.5,1.2,1,'k');                         // braccio
  G.ell(8.5,5,4,3.6,'g');G.line(4,5,2,3,'g').line(13,5,15,3,'g');          // testa
  G.pts([[6,3],[9,4],[11,6],[7,7]],'k');                                  // fuliggine
  G.pts([[6,5],[11,5]],'y');G.rect(5,4,7,4,'x').rect(10,4,12,4,'x');       // occhi
  G.line(6,7,11,7,'x');G.pts([[6,6],[11,6]],'w');                          // bocca con zanne
  G.rect(14,10,15,13,'g');G.line(15,11,16,3,'W');                         // braccio col martello
  G.rect(14,1,18,4,'I');G.rect(14,1,18,1,'i');                            // testa del martello
  G.pts([[13,0],[18,6],[12,2],[17,7],[11,0]],'o');G.pts([[16,0],[13,4]],'y');   // scintille
  TDMMON.tm_forgeorc={pal:{g:'#4e5640',a:'#2a2a2e',A:'#7a5434',B:'#4a3020',k:'#1e1e1e',y:'#ffb83a',x:'#120e0e',w:'#e0d8c0',W:'#5a3a20',I:'#3a3a42',i:'#7a7a84',o:'#ff7a1a'},rows:G.rows()}})();
for(const k of ['tf_easterling','tf_quartermaster','tf_overseer','tf_gatekeeper','tf_gorbag','tf_planner','tf_shagrat'])IMG[k]=hd(BOSS3[k].rows,BOSS3[k].pal);
for(const k of ['tm_forgeorc']){MON2[k]=TDMMON[k];IMG[k]=hd(TDMMON[k].rows,TDMMON[k].pal)}

/* boss del Viaggio della Compagnia (konf) */
const TDM_BOSSES={compagnia:[],guerra:[]},TDM_MIX={compagnia:null,guerra:null};
/* tentacolo/coda: curva di Bézier quadratica fatta di cerchi che si assottigliano */
const tdmCurve=(G,x0,y0,cx,cy,x1,y1,r0,r1,k)=>{for(let i=0;i<=40;i++){const t=i/40,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1,r=r0+(r1-r0)*t;
  if(r<1)G.px(x,y,k);else G.ell(x,y,r,r,k)}};
/* CAVALIERE NERO: cavallo nero, mantello col cappuccio, nessun volto, occhi che brillano, spada */
(()=>{const G=Grid(32,30);
  G.line(26,15,30,23,'M',1).line(27,16,31,21,'M');                    // coda
  G.rect(9,20,10,27,'D').rect(22,20,23,27,'D');                       // zampe lontane
  G.rect(12,20,13,28,'H').rect(25,20,26,28,'H');                      // zampe vicine
  G.rect(9,28,10,28,'x').rect(22,28,23,28,'x').rect(12,29,13,29,'x').rect(25,29,26,29,'x');   // zoccoli
  G.ell(18.5,17.5,8.5,4.6,'H');                                       // corpo
  G.tri([[4,8],[9,6],[14,18]],'H').tri([[4,8],[14,18],[10,19]],'H');  // collo
  G.ell(4,11,3,3.6,'H').ell(2.6,14.4,2.3,1.8,'H');                        // testa e muso
  G.pts([[6,5],[7,5],[7,4]],'H');G.px(4,10,'r');G.px(2,15,'x');       // orecchio, occhio rosso, narice
  G.line(7,6,13,14,'M',1);                                            // criniera
  G.tri([[18,6],[11,23],[25,23]],'C');                                // mantello
  G.pts([[12,23],[14,23],[17,23],[20,23],[23,23],[25,23],[13,22],[22,22]],'.');   // orlo strappato
  G.line(17,10,14,21,'K').line(20,10,22,21,'K');                      // pieghe
  G.ell(18,6.5,3.6,3.8,'J');G.tri([[18,0],[15,4],[21,4]],'J');        // cappuccio a punta
  G.ell(17.5,7.5,2.2,2.4,'x');G.pts([[16,7],[19,7]],'r');             // vuoto nel cappuccio, occhi
  G.line(15,12,11,8,'C',1);G.pts([[10,7],[11,7]],'g');                // braccio alzato e guanto
  G.line(10,6,6,0,'S').line(11,6,7,0,'s');G.rect(9,6,12,6,'g');       // spada
  G.rect(19,19,20,22,'K');                                            // gamba nel mantello
  BOSS3.tc_rider={pal:{H:'#3e3848',D:'#2a2632',M:'#22202a',C:'#33303e',J:'#3a3646',K:'#4a4658',x:'#0a0810',r:'#ff4a3a',g:'#5a5664',S:'#d0d6e0',s:'#8a909c'},rows:G.rows()}})();
/* SPETTRO DEI TUMULI: figura spettrale azzurra, diadema e collana d'oro, pugnale, sbuffi in basso */
(()=>{const G=Grid(28,30);
  for(let y=10;y<=25;y++){const hw=3.6+(y-10)*0.42;G.rect(Math.round(14-hw),y,Math.round(14+hw),y,'B')}   // veste
  for(const [x,l] of [[7,2],[10,4],[13,2],[16,4],[19,2],[22,3]])G.rect(x,26,x+1,26+l,'B');   // sbuffi spettrali
  G.pts([[6,25],[9,25],[12,25],[15,25],[18,25],[21,25]],'.');
  G.line(14,12,14,25,'V');G.line(11,14,9,24,'V').line(17,14,19,24,'V');   // pieghe
  G.ell(14,10,6,2.2,'B');                                             // spalle
  G.line(9,11,3,15,'B',1);G.pts([[1,15],[2,14],[1,17],[2,17],[3,18]],'F');   // braccio teso con artigli
  G.line(19,11,23,7,'B',1);G.ell(24,6.5,1.4,1.3,'F');                  // braccio alzato
  G.line(25,6,26,0,'S');G.px(25,1,'S');G.rect(23,6,26,6,'Y');G.px(25,7,'Y');   // pugnale
  G.line(10,4,8,13,'W').line(18,4,20,13,'W').line(9,4,7,10,'W').line(19,4,21,10,'W');   // capelli lunghi
  G.ell(14,6,3.8,4.2,'B');G.ell(14,6.8,2.6,3,'F');                    // testa e volto
  G.pts([[12,6],[13,6],[15,6],[16,6]],'x');G.pts([[12,6],[16,6]],'c'); // orbite e occhi
  G.rect(13,9,15,9,'x');G.px(14,8,'v');                               // bocca
  G.rect(10,2,18,2,'Y');G.pts([[14,1],[12,1],[16,1]],'Y');G.px(14,1,'r');   // diadema
  G.line(11,12,14,14,'Y').line(17,12,14,14,'Y');G.px(14,15,'r');      // collana
  G.pts([[2,4],[5,2],[24,12],[26,16],[1,22],[26,22]],'c');            // lucine spettrali
  BOSS3.tc_wight={pal:{B:'#a8c8e0',V:'#7a9cbc',F:'#e4f2ff',W:'#f4fbff',x:'#1a2236',c:'#7ff0ff',v:'#5a7890',Y:'#f0c040',r:'#3ad070',S:'#d8e0ea'},rows:G.rows()}})();
/* TROLL DI PIETRA: enorme, curvo, clava, mezzo corpo già trasformato in pietra dal sole */
(()=>{const G=Grid(32,30);
  G.ell(11,25.5,3.4,3.2,'Q').ell(21,25.5,3.4,3.2,'Q');               // gambe
  G.rect(7,28,14,29,'Q').rect(18,28,25,29,'Q');G.pts([[9,29],[11,29],[20,29],[22,29]],'x');   // piedi e dita
  G.ell(16,17,7.8,7.4,'T');G.ell(16,19.5,5,4,'U');                   // busto e pancione
  G.rect(10,22,22,24,'L');G.pts([[11,24],[14,24],[18,24],[21,24]],'.');G.line(10,22,22,22,'l');   // perizoma
  G.ell(6,15.5,2.6,5,'Q');G.ell(5.5,22,2.8,2.5,'Q');                  // braccio sinistro lungo
  G.ell(26,13.5,2.6,4.4,'Q');G.ell(27,9,2.4,2.2,'Q');                 // braccio destro alzato
  G.line(28,10,27,0,'W',1);G.ell(27.5,2.6,2.6,3,'W');G.pts([[25,2],[30,3],[27,5],[28,0]],'w');   // clava con chiodi
  G.ell(16,7.5,5.2,4.4,'T');G.ell(16,11,4.6,1.6,'T');G.pts([[14,3],[15,2],[17,3]],'u');   // testa, mascellone, ciuffo d'erba
  G.pts([[10,6],[9,5],[10,7],[22,6],[23,5],[22,7]],'T');              // orecchie
  G.line(12,6,14,7,'x').line(20,6,18,7,'x');G.pts([[13,7],[19,7]],'y');   // sopracciglia e occhietti
  G.ell(16,8.6,1.5,1.3,'U');                                          // nasone
  G.line(12,11,20,11,'x');G.pts([[12,10],[20,10],[14,11],[18,11]],'w');   // bocca e zanne
  const st=(x,y)=>x+y*0.6>=24;G.only(st,'T','G');G.only(st,'U','A');G.only(st,'Q','Z');   // metà di pietra
  G.pts([[21,13],[22,14],[22,15],[24,18],[25,19],[20,20],[21,21],[23,25],[23,26],[27,12],[26,15],[20,4],[21,3]],'x');   // crepe
  G.pts([[22,11],[23,11],[26,9],[24,27],[25,27],[28,16]],'u');        // muschio
  BOSS3.tc_stonetroll={pal:{T:'#94806a',U:'#7a6852',Q:'#86735e',G:'#8c8f98',A:'#a4a8b0',Z:'#7c808a',L:'#5a4430',l:'#3a2a1a',W:'#6a4a2a',w:'#d8d0c0',x:'#2a241e',y:'#ffd23a',u:'#6aa84f'},rows:G.rows()}})();
/* STORMO DI CREBAIN: nuvola di corvi neri, un grosso corvo dagli occhi rossi davanti */
(()=>{const G=Grid(32,26);
  const crow=(x,y,f)=>{G.pts(f?[[x-2,y-1],[x+2,y-1],[x-1,y],[x,y],[x+1,y]]:[[x-2,y+1],[x+2,y+1],[x-1,y],[x,y],[x+1,y]],'k');G.px(x-2+(f?0:0),y+(f?0:0),'k')};   // corvetto ad ali a V
  for(const [x,y,f] of [[3,2,1],[10,1,0],[29,2,1],[24,0,0],[2,8,0],[29,9,1],[3,16,1],[27,23,1],[8,24,0],[18,24,1],[13,5,1],[31,15,0]])crow(x,y,f);
  G.tri([[17,14],[26,14],[29,2]],'D');G.pts([[29,2],[28,5],[27,8]],'D');   // ala lontana
  G.tri([[12,13],[22,13],[19,1]],'V');                               // ala alzata
  G.line(19,2,15,12,'F').line(19,2,19,12,'F');G.pts([[18,1],[16,4],[14,8],[21,4],[22,8]],'V');   // penne
  G.pts([[13,10],[14,7],[15,5]],'.');
  G.tri([[22,14],[22,18],[31,19]],'V');G.pts([[31,19],[30,17],[30,20],[28,20]],'V');G.line(23,16,30,18,'F');   // coda a ventaglio
  G.ell(17,15.5,6.5,3.6,'B');G.ell(15,17,4,1.8,'F');                 // corpo e petto
  G.ell(9.5,13,3.4,3.1,'B');                                          // testa
  G.tri([[6,12],[6,15],[1,14]],'Y');G.line(2,14,6,14,'y');            // becco aperto
  G.px(8,12,'r');G.line(7,11,10,12,'x');                              // occhio cattivo
  G.pts([[15,19],[15,20],[14,21],[16,21],[19,19],[19,20],[18,21],[20,21]],'y');   // zampe
  BOSS3.tc_crebain={pal:{B:'#3a3450',V:'#463e60',D:'#2e2a40',F:'#5c547a',k:'#4a4466',Y:'#a8a4b4',y:'#6a6678',r:'#ff4a3a',x:'#0e0c16'},rows:G.rows()}})();
/* LUPO BIANCO DEL CARADHRAS: grande lupo bianco ringhiante, occhi di ghiaccio, neve */
(()=>{const G=Grid(32,26);
  G.rect(0,24,31,25,'N');G.pts([[3,23],[4,23],[15,23],[16,23],[29,23],[30,23]],'N');   // neve a terra
  tdmCurve(G,25,10,31,10,30,2,2.4,1.4,'W');                          // coda folta
  G.line(21,14,22,19,'V',1).line(22,19,20,23,'V',1);G.rect(18,23,21,23,'V');   // zampa posteriore lontana
  G.line(14,15,13,22,'V',1);G.rect(11,23,14,23,'V');                  // zampa anteriore lontana
  G.ell(24,14,3.4,4,'W');G.line(25,16,28,20,'W',1).line(28,20,26,23,'W',1);G.rect(25,23,28,23,'g');   // coscia e zampa posteriore
  G.line(10,15,7,22,'W',1);G.rect(4,23,8,23,'g');                     // zampa anteriore tesa
  G.ell(18,12,8.5,4.6,'W');G.ell(19,15.5,5,1.4,'V');                 // corpo e pancia in ombra
  G.ell(11,12,4.4,5.2,'W');G.pts([[8,17],[10,18],[12,17],[13,7],[15,7]],'W');   // collare di pelo
  G.ell(6,9,4,3.4,'W');G.ell(2.5,11.2,2.6,1.6,'W');                   // testa e muso
  G.tri([[4,6],[5,1],[7,5]],'W').tri([[7,6],[9,2],[10,6]],'W');G.pts([[5,4],[8,4]],'p');   // orecchie
  G.px(0,10,'x');G.line(1,9,4,8,'V');                                 // naso, grinze del ringhio
  G.line(0,12,5,12,'m');G.pts([[1,12],[3,12],[2,13],[4,13]],'w');     // fauci e zanne
  G.rect(5,8,6,8,'c');G.line(4,7,7,8,'x');                            // occhio di ghiaccio, ciglio
  G.line(15,9,24,9,'V');G.line(17,11,22,11,'V');G.line(9,10,11,14,'V');   // ciuffi
  G.pts([[2,2],[14,1],[20,3],[26,0],[17,5],[31,15],[1,19],[30,21],[12,20]],'s');   // fiocchi di neve
  BOSS3.tc_wolf={pal:{W:'#e8eef4',V:'#b4c4d6',N:'#dce8f4',g:'#8a9aac',p:'#e8a8b0',x:'#1a1e28',m:'#5a1a22',w:'#ffffff',c:'#4ad8ff',s:'#ffffff'},rows:G.rows()}})();
/* GUARDIANO NELL'ACQUA: tentacoli che emergono dall'acqua scura, tanti occhi */
(()=>{const G=Grid(32,28);
  G.ell(16,24.5,15.5,3.5,'A');G.ell(16,24,12,2,'a');                 // pozza d'acqua scura
  tdmCurve(G,3,23,0,12,6,3,2.2,0.6,'T');                              // tentacoli
  tdmCurve(G,9,23,7,14,11,8,2,0.8,'T');
  tdmCurve(G,28,23,32,12,25,2,2.2,0.6,'T');
  tdmCurve(G,23,23,26,15,21,9,2,0.8,'T');
  tdmCurve(G,5,24,1,24,0,19,1.4,0.6,'T');tdmCurve(G,27,24,31,25,31,19,1.4,0.6,'T');
  G.pts([[1,15],[1,11],[3,7],[30,14],[30,10],[28,6],[8,16],[24,17]],'p');   // ventose
  G.ell(16,20,7,5.5,'T');G.ell(16,18.5,5,3.5,'L');                   // testa che emerge
  G.pts([[11,17],[13,15],[16,14],[19,15],[21,17],[14,19],[18,19],[16,17]],'e');   // tanti occhi
  G.pts([[11,17],[13,15],[16,14],[19,15],[21,17],[14,19],[18,19],[16,17]].map(([x,y])=>[x,y+1]),'x');
  G.line(12,22,20,22,'x');G.pts([[13,22],[15,22],[17,22],[19,22]],'w');   // bocca
  G.rect(0,23,31,23,'.');G.ell(16,25,16,2.5,'A');G.ell(16,25,12,1.4,'a');   // pelo dell'acqua davanti
  G.pts([[4,23],[9,23],[23,23],[28,23],[16,23],[12,23],[20,23]],'s'); // increspature
  BOSS3.tc_watcher={pal:{A:'#1e3a44',a:'#2c5260',T:'#4e6e52',L:'#6a8a64',p:'#c88a9a',e:'#ffe14a',x:'#0e1410',w:'#e8e8d0',s:'#7ab0c0'},rows:G.rows()}})();
/* TROLL DELLE CAVERNE: grigio-verde, catena alla caviglia, martello enorme */
(()=>{const G=Grid(30,30);
  G.ell(10,25.5,3.2,3.5,'T').ell(20,25.5,3.2,3.5,'T');               // gambe
  G.rect(6,28,13,29,'T').rect(17,28,24,29,'T');
  G.rect(17,26,23,27,'S');                                            // ceppo alla caviglia
  G.pts([[24,27],[25,28],[26,27],[27,28],[28,29],[29,28]],'c');       // catena
  G.ell(15,17,9,8,'T');G.ell(15,19.5,6,4.6,'U');                     // busto e pancione
  G.rect(8,22,22,24,'L');G.pts([[9,24],[12,24],[18,24],[21,24]],'.'); // perizoma
  G.ell(4,17,2.8,5,'Q');G.ell(3.5,23,2.8,2.4,'Q');                    // braccio sinistro
  G.ell(25,13,2.8,4.5,'Q');G.ell(25.5,8.5,2.4,2.2,'Q');               // braccio alzato
  G.line(26,9,24,0,'W',1);                                            // manico del martello
  G.rect(19,0,29,4,'S');G.rect(19,0,29,0,'s');G.pts([[20,2],[28,2]],'x');   // testa di ferro
  G.ell(15,7.5,4,3.6,'T');G.ell(15,10,4.5,2.2,'T');                   // testolina e mascellone
  G.pts([[11,6],[19,6]],'T');G.pts([[10,5],[20,5]],'T');              // orecchie
  G.pts([[13,7],[17,7]],'y');G.line(12,6,14,6,'x').line(16,6,18,6,'x');   // occhietti
  G.ell(15,8.6,1.2,1,'U');                                            // naso
  G.line(12,11,18,11,'x');G.pts([[12,10],[18,10],[14,11],[16,11]],'w');   // zanne sporgenti
  G.pts([[9,14],[11,13],[20,15],[13,19],[18,21]],'U');                // bitorzoli
  BOSS3.tc_cavetroll={pal:{T:'#7c8c70',Q:'#72826a',U:'#62725a',L:'#5a4632',S:'#7a8088',s:'#a8b0b8',c:'#9aa0a8',W:'#6a4a2a',w:'#e8e0c8',y:'#ffd23a',x:'#1a1e16'},rows:G.rows()}})();
/* BALROG: corpo scuro con crepe di lava, criniera di fuoco, ali d'ombra, frusta e spada di fuoco */
(()=>{const G=Grid(34,32);
  G.tri([[12,10],[0,0],[1,22]],'V').tri([[22,10],[34,0],[33,22]],'V');   // ali d'ombra
  for(const y of [6,11,16])G.line(10,10,1,y,'v').line(24,10,33,y,'v');
  G.pts([[1,20],[1,15],[2,10],[33,20],[33,15],[32,10]],'.');
  G.ell(12,27,3,4,'D').ell(22,27,3,4,'D');G.rect(8,30,14,31,'D').rect(20,30,26,31,'D');   // gambe
  G.ell(17,17,8,8,'D');G.ell(17,19,5,4.5,'E');                       // busto
  G.ell(7,16,2.8,4.5,'D');G.ell(6,11.5,2.2,2,'D');                    // braccio sinistro alzato
  G.line(6,11,3,1,'F',1);G.line(4,1,2,-1,'Y');G.pts([[4,4],[3,2],[5,7]],'Y');G.rect(4,11,8,11,'B');   // spada di fuoco
  G.ell(27,18,2.8,4.5,'D');G.ell(28,23,2.2,2,'D');                    // braccio destro
  for(let i=0;i<=24;i++){const t=i/24,x=28+Math.sin(t*7)*3+t*3,y=24+t*8;G.px(x,y,i%3?'F':'Y')}   // frusta di fuoco
  G.ell(17,7,4.5,4,'D');                                              // testa
  G.line(13,5,10,0,'B',1).line(21,5,23,0,'B',1);                      // corna
  G.pts([[11,7],[10,9],[12,10],[11,12],[23,7],[24,9],[22,10],[23,12],[13,3],[21,3],[17,2],[15,2],[19,2]],'F');   // criniera di fuoco
  G.pts([[10,8],[11,10],[24,8],[23,10],[17,1],[14,1],[20,1]],'Y');
  G.pts([[15,7],[19,7]],'y');G.line(14,6,16,7,'x').line(20,6,18,7,'x');   // occhi ardenti
  G.rect(15,9,19,10,'x');G.pts([[16,10],[17,10],[18,10]],'F');G.pts([[15,9],[19,9]],'w');   // fauci col fuoco
  G.pts([[14,15],[15,16],[19,14],[20,15],[16,21],[17,22],[13,20],[21,20],[11,26],[23,25]],'r');   // crepe di lava
  BOSS3.tc_balrog={pal:{D:'#3a2424',E:'#4a2c26',V:'#2a1e2c',v:'#3e2c40',B:'#d8c8a8',F:'#ff7a1a',Y:'#ffd23a',y:'#fff07a',r:'#ff5a1a',x:'#120808',w:'#f0e0c0'},rows:G.rows()}})();
/* CAPITANO ORCO DI MORIA: armatura rozza, scimitarra, stendardo con l'occhio rosso */
(()=>{const G=Grid(30,30);
  G.line(2,0,2,29,'W');G.rect(3,1,11,9,'N');G.pts([[4,9],[7,9],[10,9]],'.');   // asta e stendardo
  G.ell(7,5,2.6,1.6,'R');G.ell(7,5,1,1.2,'x');                        // occhio rosso sullo stendardo
  G.rect(9,25,12,28,'P').rect(16,25,19,28,'P');G.rect(8,29,12,29,'x').rect(16,29,20,29,'x');   // gambe
  G.rect(8,14,20,24,'A');G.rect(8,21,20,22,'L');G.px(14,21,'S');     // corpo, cinturone
  G.rect(10,15,18,19,'S');G.pts([[11,16],[17,16],[11,18],[17,18]],'x');G.line(14,15,14,19,'s');   // placche rivettate
  G.pts([[9,23],[12,24],[16,23],[19,24]],'.');                        // gonnellino a strappi
  G.ell(7,13.5,2.6,2,'S').ell(21,13.5,2.6,2,'S');G.pts([[5,12],[23,12],[7,11],[21,11]],'s');   // spallacci chiodati
  G.rect(5,15,7,20,'G');G.ell(4,21,1.6,1.5,'G');                      // braccio sullo stendardo
  G.rect(21,15,23,19,'G');G.ell(23.5,20,1.6,1.5,'G');                 // braccio con la scimitarra
  G.line(24,20,27,13,'S',1);G.line(27,13,26,7,'S',1);G.line(28,12,27,7,'s');G.rect(22,20,25,21,'L');   // scimitarra ricurva
  G.ell(14,8.5,4.4,4,'G');G.rect(10,10,18,12,'G');                    // testa e mascella
  G.tri([[9,7],[5,4],[10,9]],'G').tri([[19,7],[23,4],[18,9]],'G');    // orecchie a punta
  G.ell(14,5,4.6,2.4,'H');G.rect(9,5,19,6,'H');G.line(14,0,14,3,'H'); // elmo con spuntone
  G.pts([[12,8],[16,8]],'y');G.line(11,7,13,8,'x').line(17,7,15,8,'x');   // occhi gialli
  G.line(11,11,17,11,'x');G.pts([[11,10],[17,10],[13,11],[15,11]],'w');   // zanne
  G.pts([[16,9],[17,10]],'r');                                        // cicatrice
  BOSS3.tc_orccap={pal:{G:'#7a8a56',A:'#4a4038',L:'#3a2a20',S:'#7a7068',s:'#a8a098',H:'#5a5450',P:'#3e3630',W:'#6a4a2a',N:'#2a2228',R:'#e8302a',x:'#141010',y:'#ffd23a',w:'#e8e0c8',r:'#b04040'},rows:G.rows()}})();
/* CAPITANO URUK-HAI: grosso e scuro, mano bianca dipinta sul volto, arco e spadone */
(()=>{const G=Grid(30,31);
  for(let i=0;i<=20;i++){const t=i/20,y=4+t*22,x=24+Math.sin(t*Math.PI)*4;G.px(x,y,'W')}G.line(24,4,24,26,'s');   // arco sulla schiena
  G.rect(9,25,12,29,'U').rect(16,25,19,29,'U');G.rect(8,30,12,30,'x').rect(16,30,20,30,'x');   // gambe
  G.rect(7,13,21,24,'A');G.rect(7,21,21,22,'L');G.px(14,21,'S');     // corpo in armatura nera
  G.line(14,14,14,20,'a');G.line(9,16,19,16,'a');                     // cinghie
  G.ell(6.5,13,2.8,2.2,'A').ell(21.5,13,2.8,2.2,'A');                // spallacci
  G.rect(4,15,6,21,'U');G.ell(5,22,1.7,1.6,'U');                      // braccio sinistro
  G.rect(22,15,24,19,'U');G.ell(23,20,1.7,1.6,'U');                   // braccio destro
  G.rect(21,20,25,21,'L');G.rect(22,6,24,19,'S');G.line(23,6,23,19,'s');G.tri([[22,6],[24,6],[23,3]],'S');   // spadone
  G.pts([[9,23],[19,23]],'.');
  G.line(9,4,6,14,'H',1).line(19,4,22,13,'H',1);                      // capelli neri lunghi
  G.ell(14,8,5.5,4.8,'U');G.rect(9,10,19,12,'U');                    // testa larga
  G.ell(14,3.4,4.8,1.6,'H');                                          // capigliatura
  G.rect(12,9,15,11,'w');G.pts([[12,8],[11,7],[11,6],[13,8],[13,7],[13,6],[13,5],[15,8],[15,7],[15,6],[15,5],[16,8],[17,7],[17,6],[11,11],[10,10]],'w');   // mano bianca dipinta
  G.pts([[9,8],[19,8]],'y');G.line(8,7,10,7,'x').line(20,7,18,7,'x');   // occhi
  G.line(11,12,17,12,'x');G.pts([[11,12],[17,12],[13,12],[15,12]],'w');   // bocca e zanne
  BOSS3.tc_uruk={pal:{U:'#5a4238',A:'#2e2c32',a:'#4a4650',L:'#3a2a20',S:'#9a9ea8',s:'#c8ccd4',H:'#1e1a1e',W:'#7a5030',w:'#f4f4f0',y:'#ffd23a',x:'#100c0c'},rows:G.rows()}})();
/* SPETTRI DELLA PALUDE: volti spettrali e lucine che salgono da una pozza */
(()=>{const G=Grid(32,26);
  G.ell(16,22,15,3,'M');G.ell(16,21.5,11,1.6,'m');                // pozza della palude
  for(const [x,h] of [[2,7],[4,9],[5,5],[27,6],[28,9],[30,6]]){G.line(x,22,x,22-h,'R');G.rect(x,22-h,x,23-h,'r')}   // canne
  const face=(cx,cy,s,k)=>{G.ell(cx,cy,2.6*s,3*s,k);G.tri([[cx-2*s,cy+1],[cx+2*s,cy+1],[cx,cy+6*s]],k);   // volto con coda di fumo
    G.ell(cx-1*s,cy-0.4,0.8*s,1*s,'x');G.ell(cx+1*s,cy-0.4,0.8*s,1*s,'x');G.ell(cx,cy+1.6*s,0.7*s,1*s,'x');G.pts([[cx-1*s,cy-0.5],[cx+1*s,cy-0.5]],'c')};
  face(7,11,1,'P');face(25,10,1,'P');face(16,8,1.5,'Q');
  G.ell(16,21,6,1.6,'M');G.ell(7,20,3,1,'M');G.ell(25,20,3,1,'M');     // il fumo esce dall'acqua
  G.pts([[3,3],[12,1],[22,2],[29,1],[2,15],[30,15],[11,17],[21,17]],'y');   // fuochi fatui
  G.pts([[5,23],[12,22],[20,23],[27,22]],'s');
  BOSS3.tc_marsh={pal:{M:'#3e4a2e',m:'#56643c',R:'#6a7a3a',r:'#8a6a3a',P:'#c8e8c8',Q:'#d8f4e0',x:'#1a2a22',c:'#8affc0',y:'#e8ff8a',s:'#8aa070'},rows:G.rows()}})();
/* GRANDE RAGNO: nero, tanti occhi rossi, pungiglione pallido sollevato */
(()=>{const G=Grid(32,27);
  for(const s of [1,-1]){const X=x=>s>0?x:31-x;
    const leg=(a,b,c)=>{G.line(X(a[0]),a[1],X(b[0]),b[1],'K',1).line(X(b[0]),b[1],X(c[0]),c[1],'K');G.px(X(b[0]),b[1],'J');G.px(X(c[0]),c[1],'P')};
    leg([12,15],[6,6],[1,12]);leg([12,17],[3,11],[0,20]);leg([12,19],[5,18],[2,26]);leg([13,20],[9,22],[7,26])}
  G.ell(15.5,9,8,6.4,'K');G.ell(15.5,7,5.4,3,'J');                   // addome
  G.pts([[15,5],[16,5],[15,7],[16,7],[14,9],[17,9],[15,10],[16,10],[12,7],[19,7]],'P');   // segni pallidi
  G.line(15,3,13,0,'Q',1);G.px(12,0,'Q');                             // pungiglione
  G.ell(15.5,18,5,4,'J');                                             // testa
  G.rect(14,16,17,17,'r');G.pts([[12,17],[19,17],[13,15],[18,15],[12,19],[19,19]],'r');G.pts([[14,16],[16,16]],'w');   // tanti occhi
  G.pts([[13,22],[14,23],[18,22],[17,23]],'w');                       // zanne
  BOSS3.tc_spider={pal:{K:'#36303e',J:'#4a4256',P:'#b8b0a0',Q:'#e0d8c0',r:'#ff4a3a',w:'#f0ead8'},rows:G.rows()}})();
/* GOLLUM: magro e pallido, occhioni, accovacciato su una roccia con l'anello d'oro */
(()=>{const G=Grid(28,26);
  G.ell(14,22.5,12.5,3.5,'R');G.ell(14,20.5,9,1.5,'S');G.pts([[5,24],[19,23],[22,25],[9,22]],'x');   // roccia
  G.ell(14,15.5,3,3.8,'P');G.line(13,15,15,15,'D').line(13,17,15,17,'D');   // corpicino con le costole
  G.rect(11,18,17,19,'L');G.px(14,19,'.');                            // straccio
  G.line(7,19,9,12,'Q',1).line(20,19,18,12,'Q',1);G.ell(9.5,12,1.6,1.4,'Q').ell(18.5,12,1.6,1.4,'Q');   // ginocchia alzate
  G.rect(3,19,9,20,'P').rect(19,19,25,20,'P');G.pts([[3,20],[5,20],[23,20],[25,20]],'D');   // piedoni
  G.line(10,13,12,12,'P').line(18,13,16,12,'P');G.pts([[12,11],[13,11],[15,11],[16,11]],'P');   // braccine e manine
  G.ell(14,11,1.5,1.5,'Y');G.px(14,11,'L');G.px(13,10,'y');           // l'anello
G.ell(14,5.5,5.4,4.4,'P');                                          // testone
  G.tri([[9,5],[5,3],[9,7]],'P').tri([[19,5],[23,3],[19,7]],'P');     // orecchie
  G.ell(11.5,5,2,2.2,'e').ell(16.5,5,2,2.2,'e');G.rect(12,5,13,6,'x').rect(15,5,16,6,'x');G.pts([[12,5],[15,5]],'w');   // occhioni che fissano l'anello
  G.line(11,9,17,9,'x');G.pts([[10,8],[18,8]],'x');G.pts([[12,9],[16,9]],'w');   // sorrisone con due denti
  G.pts([[13,0],[15,1],[11,1]],'H');                                  // tre capelli
  BOSS3.tc_gollum={pal:{P:'#cec8aa',Q:'#aaa486',D:'#949070',L:'#6a5a40',R:'#6a6a72',S:'#848490',x:'#2a2830',e:'#c8f0e0',w:'#ffffff',Y:'#ffd23a',y:'#fff4b0',H:'#4a4434'},rows:G.rows()}})();
/* OCCHIO DI SAURON DEL RIPASSO: occhio fiammeggiante sulla cima di una torre scura */
(()=>{const G=Grid(28,32);
  G.ell(14,31,13,2.5,'D');G.pts([[5,30],[21,30]],'r');                 // rocce e lava alla base
  for(let y=12;y<=30;y++){const hw=3+(y-12)*0.28;G.rect(Math.round(14-hw),y,Math.round(14+hw),y,'T')}   // torre
  G.line(14,14,14,30,'t');G.pts([[12,18],[16,22],[12,26],[15,15]],'r');   // spigolo e finestre
  G.rect(8,22,9,30,'t').rect(19,22,20,30,'t');                        // contrafforti
  G.tri([[9,13],[11,13],[7,2]],'T').tri([[17,13],[19,13],[21,2]],'T'); // corna della torre
  G.ell(14,8,9,4.6,'F');G.ell(14,8,7,3.4,'O');G.ell(14,8,4.6,2.4,'Y');   // occhio di fuoco
  G.rect(14,5,14,11,'x');G.pts([[13,7],[13,8],[13,9]],'x');           // pupilla a fessura
  for(const [x,y,tx,ty] of [[8,5,6,1],[12,4,12,0],[16,4,17,0],[20,5,23,1],[6,8,1,7],[22,8,27,8],[8,11,4,13],[20,11,24,13]])G.tri([[x-1.5,y],[x+1.5,y],[tx,ty]],'F');   // lingue di fuoco
  G.ell(14,8,9,4.6,'F');G.ell(14,8,7,3.4,'O');G.ell(14,8,4.6,2.4,'Y');G.rect(14,5,14,11,'x');G.pts([[13,7],[13,8],[13,9]],'x');
  G.pts([[12,1],[17,1],[7,2],[22,2],[3,7],[25,8]],'Y');
  BOSS3.tc_eye={pal:{T:'#3a3440',t:'#26222c',D:'#2a2228',F:'#ff6a1a',O:'#ff9a2a',Y:'#ffe14a',x:'#1a0808',r:'#ff7a2a'},rows:G.rows()}})();
for(const k of ['tc_rider','tc_wight','tc_stonetroll','tc_crebain','tc_wolf','tc_watcher','tc_cavetroll','tc_balrog','tc_orccap','tc_uruk','tc_marsh','tc_spider','tc_gollum','tc_eye'])IMG[k]=hd(BOSS3[k].rows,BOSS3[k].pal);
TDM_BOSSES.compagnia=[{img:'tc_rider',name:'Cavaliere Nero'},{img:'tc_wight',name:'Spettro dei Tumuli'},{img:'tc_stonetroll',name:'Troll di pietra'},{img:'tc_crebain',name:'Stormo di Crebain'},
  {img:'tc_wolf',name:'Lupo bianco del Caradhras'},{img:'tc_watcher',name:"Guardiano nell'acqua"},{img:'tc_cavetroll',name:'Troll delle caverne'},{img:'tc_balrog',name:'Balrog'},
  {img:'tc_orccap',name:'Capitano orco di Moria'},{img:'tc_uruk',name:'Capitano Uruk-hai'},{img:'tc_marsh',name:'Spettri della palude'},{img:'tc_spider',name:'Grande ragno'},{img:'tc_gollum',name:'Gollum'}];
TDM_MIX.compagnia={img:'tc_eye',name:"Occhio di Sauron del ripasso"};
Object.assign(NM,{'Cavaliere Nero':['Schwarzer Reiter','Cavalier Noir'],'Spettro dei Tumuli':['Grabunhold','Esprit des Tertres'],'Troll di pietra':['Steintroll','Troll de pierre'],
  'Stormo di Crebain':['Crebain-Schwarm','Nuée de Crebain'],'Lupo bianco del Caradhras':['Weisser Wolf des Caradhras','Loup blanc du Caradhras'],"Guardiano nell'acqua":['Wächter im Wasser',"Guetteur de l'eau"],
  'Troll delle caverne':['Höhlentroll','Troll des cavernes'],'Balrog':['Balrog','Balrog'],'Capitano orco di Moria':['Orkhauptmann von Moria','Capitaine orque de la Moria'],
  'Capitano Uruk-hai':['Uruk-hai-Hauptmann','Capitaine Uruk-hai'],'Spettri della palude':['Sumpfgeister','Spectres des marais'],'Grande ragno':['Riesenspinne','Araignée géante'],'Gollum':['Gollum','Gollum'],
  'Occhio di Sauron del ripasso':['Auge Saurons der Wiederholung','Œil de Sauron de la révision']});

/* ===================== TERRA DI MEZZO: nemici, pavimenti, pareti, decorazioni ===================== */
const TDMFLOOR={},TDMWALL={};
/* ---- nemici (sprite HD con contorno automatico) ---- */
const TDMMON={};
(()=>{let G;
 /* orco: armatura grezza, scimitarra */
 G=Grid(19,19);G.rect(5,15,7,17,'L').rect(10,15,12,17,'L').rect(4,18,7,18,'a').rect(10,18,13,18,'a');
 G.rect(4,9,13,14,'A').rect(4,13,13,13,'B').pts([[6,10],[8,11],[11,10],[9,12]],'a').ell(4,9.5,2,1.5,'a').ell(13,9.5,2,1.5,'a');
 G.rect(2,10,3,14,'g').rect(14,10,15,13,'g').ell(8.5,5,4,3.6,'g').rect(4,1,13,3,'a').px(8,0,'a').px(9,0,'a').line(3,5,1,3,'g').line(14,5,16,3,'g');
 G.pts([[6,5],[11,5]],'y').line(6,7,11,7,'k').pts([[6,6],[11,6]],'w').rect(5,4,7,4,'k').rect(10,4,12,4,'k');
 G.px(15,12,'B').px(14,12,'B').pts([[16,12],[16,11],[17,10],[17,9],[17,8],[18,7],[17,6],[16,5]],'s').pts([[15,11],[16,10],[16,9],[16,8],[17,7]],'s');
 TDMMON.tm_orc={pal:{g:'#6f7f4a',a:'#3a3a40',A:'#5a4636',B:'#3a2a1e',L:'#4a3e34',y:'#ffcc3d',k:'#1a1012',w:'#e8e0c8',s:'#b8bcc4'},rows:G.rows()};
 /* mannaro (warg), di profilo */
 G=Grid(23,15);G.ell(13,7,7,3.6,'f').ell(8,6,4.2,4,'f').ell(4,6,3,2.6,'f').rect(0,6,3,8,'f').tri([[3,1],[6,4],[3,4]],'F').tri([[6,1],[8,4],[5,4]],'F');
 G.line(20,6,22,2,'f').px(22,1,'F');for(let x=7;x<18;x+=2)G.px(x,3+(x>11?1:0),'F');G.line(7,3,17,4,'F');
 G.rect(6,10,7,13,'f').rect(9,10,10,13,'f').rect(15,10,16,13,'f').rect(18,9,19,13,'f').pts([[5,14],[6,14],[8,14],[9,14],[14,14],[15,14],[17,14],[18,14]],'k');
 G.px(3,5,'r').line(0,8,3,8,'k').pts([[1,7],[3,7]],'w').pts([[1,9],[2,9]],'w').px(0,6,'k');
 TDMMON.tm_warg={pal:{f:'#5e5248',F:'#3a322c',r:'#ff3a2a',w:'#f0e8d0',k:'#1a1210'},rows:G.rows()};
 /* uruk-hai: alto, scuro, mano bianca sullo scudo */
 G=Grid(19,22);G.rect(7,16,8,20,'u').rect(11,16,12,20,'u').rect(7,18,8,20,'a').rect(11,18,12,20,'a').rect(6,21,8,21,'a').rect(11,21,13,21,'a');
 G.rect(6,8,13,15,'a').rect(7,9,12,10,'A').rect(6,14,13,14,'B').ell(9.5,4.5,3.6,3.6,'u').rect(6,0,13,2,'a').rect(5,2,14,2,'a').rect(9,1,10,4,'a');
 G.pts([[8,4],[11,4]],'y').line(8,6,11,6,'k').pts([[7,3],[8,5],[11,3],[11,5]],'w');
 G.rect(14,9,15,14,'u').line(16,13,16,2,'s').pts([[15,13],[17,13]],'B').px(16,14,'B');
 G.rect(0,8,6,18,'S').rect(1,7,5,19,'S').rect(2,13,5,15,'w').line(1,11,1,12,'w').line(3,9,3,12,'w').line(5,10,5,12,'w').px(1,14,'w').px(3,16,'w').px(4,16,'w');
 TDMMON.tm_uruk={pal:{u:'#3e3638',a:'#2a2a30',A:'#4a4a54',B:'#5a3a22',S:'#262022',y:'#ffd23d',k:'#100c0c',w:'#f4f2ee',s:'#c8ccd4'},rows:G.rows()};
 /* goblin di Moria: piccolo, pallido, con lancia */
 G=Grid(16,17);G.line(13,0,13,16,'m').pts([[13,0],[13,1],[12,1],[14,1]],'s');
 G.ell(7,10.5,3,2.6,'R').rect(5,12,9,12,'R').line(5,13,4,16,'g').line(9,13,10,16,'g').line(4,9,2,12,'g').line(10,9,12,10,'g').px(12,10,'g');
 G.ell(7,5.5,3.6,3,'g').line(3,5,0,3,'g').line(11,5,14,3,'g').pts([[5,5],[9,5]],'y').pts([[5,4],[9,4]],'k').line(5,7,9,7,'k').pts([[6,8],[8,8]],'w');
 TDMMON.tm_goblin={pal:{g:'#a6aa96',R:'#4a3e36',m:'#6a4a2a',s:'#c8ccd4',y:'#ffe04a',k:'#141010',w:'#f0ecd8'},rows:G.rows()};
 /* corvo nero (crebain) in volo */
 G=Grid(19,13);G.tri([[5,7],[11,7],[2,0]],'B').tri([[8,7],[13,7],[12,0]],'D').ell(9,7.5,4.2,2.1,'B').ell(14,6.5,2.2,1.9,'B');
 G.tri([[5,7],[0,5],[0,10]],'D').tri([[16,6],[18,7],[16,8]],'Y').px(14,5,'r').pts([[3,1],[5,3],[11,2],[12,4]],'D').pts([[8,10],[10,10]],'Y');
 TDMMON.tm_crow={pal:{B:'#2a2834',D:'#16141c',Y:'#c8a040',r:'#ff3a3a'},rows:G.rows()};
 /* spettro dei tumuli: fantasma azzurro pallido */
 G=Grid(17,21);G.rect(4,9,12,14,'G').tri([[4,14],[12,14],[8,20]],'G').tri([[4,14],[7,14],[3,19]],'G').tri([[9,14],[13,14],[13,18]],'G');
 G.ell(8,5,4,4.5,'H').ell(8,6,2.4,2.8,'k').pts([[7,5],[9,5]],'c').pts([[5,1],[7,0],[9,0],[11,1]],'Y').line(5,1,11,1,'Y');
 G.line(4,10,0,13,'G').line(12,10,16,13,'G').pts([[0,14],[0,13],[1,14]],'w').pts([[16,14],[16,13],[15,14]],'w').line(6,10,10,10,'H').line(8,11,8,14,'Y');
 TDMMON.tm_wight={pal:{G:'#9fc8e8',H:'#6a90b8',k:'#0e1420',c:'#e8ffff',Y:'#d8e0f0',w:'#e8f0f8'},rows:G.rows()};
})();
for(const k in TDMMON){MON2[k]=TDMMON[k];IMG[k]=hd(TDMMON[k].rows,TDMMON[k].pal)}
Object.assign(MONS,{
 tm_orc:{n:{it:['Un orco','Orco'],de:['Ein Ork','Ork'],fr:['Un orque','Orque']}},
 tm_warg:{n:{it:['Un mannaro','Mannaro'],de:['Ein Warg','Warg'],fr:['Un warg','Warg']}},
 tm_uruk:{n:{it:['Un Uruk-hai','Uruk-hai'],de:['Ein Uruk-hai','Uruk-hai'],fr:['Un Uruk-hai','Uruk-hai']}},
 tm_goblin:{n:{it:['Un goblin di Moria','Goblin di Moria'],de:['Ein Moria-Goblin','Moria-Goblin'],fr:['Un gobelin de la Moria','Gobelin de la Moria']}},
 tm_crow:{n:{it:['Un corvo nero','Corvo nero'],de:['Eine schwarze Krähe','Schwarze Krähe'],fr:['Un corbeau noir','Corbeau noir']}},
 tm_wight:{n:{it:['Uno spettro dei Tumuli','Spettro dei Tumuli'],de:['Ein Grabunhold','Grabunhold'],fr:['Un être des Galgals','Être des Galgals']}}});
Object.assign(NM,{'Orco':['Ork','Orque'],'Mannaro':['Warg','Warg'],'Uruk-hai':['Uruk-hai','Uruk-hai'],'Goblin di Moria':['Moria-Goblin','Gobelin de la Moria'],'Corvo nero':['Schwarze Krähe','Corbeau noir'],'Spettro dei Tumuli':['Grabunhold','Être des Galgals']});
Object.assign(DEF_MON,{mc:'tm_orc',short:'tm_warg',long:'tm_uruk'});
Object.assign(MON.mc,{img:'tm_orc',name:'Orco'});Object.assign(MON.short,{img:'tm_warg',name:'Mannaro'});Object.assign(MON.long,{img:'tm_uruk',name:'Uruk-hai'});
Object.assign(THEME_MON,{guerra:{mc:'tm_orc',short:'tm_warg',long:'tm_uruk'},compagnia:{mc:'tm_goblin',short:'tm_crow',long:'tm_wight'}});
BOSSES.length=0;BOSSES.push({img:'golem',name:'Golem di Pietra'});

/* ---- luci fredde (elfiche, fuochi fatui, occhio): {x,y,lamp:raggio,col} non disegnano fiamme ---- */
(()=>{const orig=drawAmbient;drawAmbient=function(t){const all=room.torches,L=all.filter(f=>f.lamp);if(!L.length)return orig(t);
  for(const f of L){const fl=Math.sin(t*2.6+f.x*.7)*.5+.5;cx.globalAlpha=.09+fl*.05;cx.fillStyle=f.col||'#fff4d0';cx.beginPath();cx.arc(f.x,f.y,f.lamp+fl*1.5,0,7);cx.fill();
   cx.globalAlpha=.5+fl*.5;cx.fillRect(Math.round(f.x),Math.round(f.y),1,1);cx.globalAlpha=1}
  room.torches=all.filter(f=>!f.lamp);try{orig(t)}finally{room.torches=all}}})();

/* ---- aiuti di disegno ---- */
const tdmMix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const tdmLum=h=>{const n=parseInt(h.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)};
const tdmDisc=(R,cx0,cy,rx,ry,col)=>{for(let dy=-ry;dy<=ry;dy++){const w=rx*Math.sqrt(Math.max(0,1-(dy/ry)*(dy/ry)));R(col,cx0-w,cy+dy,w*2,1)}};
const tdmPoly=(R,pts,col)=>{const ys=pts.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.ceil(Math.max(...ys));y++){const xs=[];for(let i=0;i<pts.length;i++){const [x1,y1]=pts[i],[x2,y2]=pts[(i+1)%pts.length];if((y1<=y&&y2>y)||(y2<=y&&y1>y))xs.push(x1+(y-y1)*(x2-x1)/(y2-y1))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)R(col,xs[i],y,xs[i+1]-xs[i]+1,1)}};
const tdmSky=(R,rnd,a,b,h,dark)=>{for(let y=0;y<h;y++)R(tdmMix(a,b,Math.min(1,y/(h*.85))),0,y,W,1);if(dark)for(let i=0;i<45;i++)R(rnd()<.2?'#ffffff':'#c8d0f0',rnd()*W,rnd()*h*.6,1,1)};
/* profilo di creste: f(x) = altezza, disegnata dal basso (y0) */
const tdmRidge=(R,y0,f,col,hi)=>{for(let x=0;x<W;x++){const h=Math.max(0,f(x));if(!h)continue;R(col,x,y0-h,1,h);if(hi)R(hi,x,y0-h,1,1)}};

/* ---- pavimenti ---- */
Object.assign(TDMFLOOR,{
 grass({R,rnd,fa,fb,fl}){R(fa,0,0,W,H);for(let i=0;i<26;i++){const x=rnd()*W,y=rnd()*H;for(let k=0;k<22;k++)R(fb,x+(rnd()-.5)*30,y+(rnd()-.5)*14,3,2)}
   for(let i=0;i<700;i++){const x=rnd()*W,y=rnd()*H,c=rnd()<.55?shade(fa,1.18):rnd()<.5?fb:shade(fa,.86);R(c,x,y,1,2);if(rnd()<.3)R(c,x+1,y-1,1,2)}},
 snow({R,rnd,fa,fb,fl}){R(fa,0,0,W,H);for(let i=0;i<18;i++){const x=rnd()*W,y=rnd()*H,w=30+rnd()*50;R(fb,x,y,w,3);R(fb,x+4,y+3,w-8,2);R('#ffffff',x+3,y-1,w-6,1)}
   for(let i=0;i<260;i++)R(rnd()<.6?'#ffffff':fl,rnd()*W,rnd()*H,1,1);for(let i=0;i<14;i++){const x=rnd()*W,y=rnd()*H;R(fl,x,y,2,1);R(fl,x+5,y+3,2,1)}},
 leaves({R,rnd,fa,fb,fl}){R(fa,0,0,W,H);for(let i=0;i<30;i++){const x=rnd()*W,y=rnd()*H;for(let k=0;k<18;k++)R(fl,x+(rnd()-.5)*26,y+(rnd()-.5)*12,2,1)}
   const au=['#c8a040','#a8782a','#d8c070'];for(let i=0;i<900;i++){const x=rnd()*W,y=rnd()*H,r=rnd();R(r<.45?fb:r<.8?shade(fa,1.25):r<.93?fl:au[i%3],x,y,2,1)}},
 marsh({R,rnd,fa,fb,fl}){R(fa,0,0,W,H);for(let i=0;i<600;i++)R(rnd()<.5?fb:shade(fa,1.15),rnd()*W,rnd()*H,2,1);
   for(let i=0;i<14;i++){const x=rnd()*W,y=rnd()*H,w=8+rnd()*16;tdmDisc(R,x,y,w,2+rnd()*2,shade(fl,.85));R('#5a6a5a',x-w/2,y-1,w/2,1)}
   for(let i=0;i<60;i++){const x=rnd()*W,y=rnd()*H;R('#6a7a4a',x,y-3,1,3);R('#5a6a40',x+2,y-2,1,2)}},
 ash({R,rnd,fa,fb,fl}){R(fa,0,0,W,H);for(let i=0;i<900;i++){const r=rnd();R(r<.5?fb:r<.8?shade(fa,1.2):fl,rnd()*W,rnd()*H,rnd()<.3?2:1,1)}
   for(let i=0;i<10;i++){let x=rnd()*W,y=rnd()*H;const glow=rnd()<.4;for(let k=0;k<22;k++){R(glow&&k%4==1?'#c8401a':fl,x,y,1,1);x+=rnd()<.6?1:0;y+=rnd()*2-1}}}});

/* ---- pareti ---- */
Object.assign(TDMWALL,{
 /* colline verdi e ondulate (Contea, Colle Vento, Edoras) */
 hills({R,rnd,r,wa,wb,wl}){room.top=30;tdmSky(R,rnd,wa,wb,30,r.dark);
   if(r.dark){tdmDisc(R,W-46,8,4,4,'#f4f0d8');R(wa,W-44,5,4,5)}else for(const [x,y] of [[40,5],[150,9],[250,4]]){tdmDisc(R,x,y,9,2,'#ffffff');tdmDisc(R,x+6,y-2,5,2,'#ffffff')}
   const far=tdmMix(shade(wl,1.35),wb,.35),near=shade(wl,r.dark?1.15:1.5);
   tdmRidge(R,30,x=>12+5*Math.sin(x/41+1)+3*Math.sin(x/17),far);
   for(let i=0;i<14;i++){const x=rnd()*W;tdmDisc(R,x,30-10-5*Math.sin(x/41+1)-3*Math.sin(x/17)+4,2.5,2,shade(wl,1.1))}
   tdmRidge(R,30,x=>6+4*Math.sin(x/27+2)+2*Math.sin(x/9),near,shade(near,1.15));R(wl,0,28,W,2)},
 /* montagne innevate (Caradhras) */
 mountains({R,rnd,r,wa,wb,wl}){room.top=32;tdmSky(R,rnd,wa,wb,32,r.dark);
   const pk=[[20,26],[70,30],[125,22],[180,31],[240,24],[295,29]];
   for(let x=0;x<W;x++){let h=0,lt=0;for(const [px,ph] of pk){const v=ph-Math.abs(x-px)*.7;if(v>h){h=v;lt=x<px}}h+=Math.sin(x*1.7)*1.2;if(h<=0)continue;const y0=32-h;
     R(lt?shade(wl,1.25):wl,x,y0,1,h);if(h>10)R(lt?'#ffffff':'#d8e2ee',x,y0,1,Math.min(h-6,4+((x*7)%5)))}
   for(let x=0;x<W;x+=3)R('#e8eef4',x,27+Math.sin(x/7)*1.5,3,6);R('#c8d4e2',0,31,W,1)},
 /* Gran Burrone: archi elfici aperti sulla valle */
 elvenhall({R,rnd,r,wa,wb,wl}){room.top=36;R(wa,0,0,W,36);
   for(let x0=8;x0<W;x0+=64){const w=40;for(let y=4;y<32;y++){const dy=y<4+w/2?(4+w/2-y)/(w/2):0,hw=w/2*Math.sqrt(Math.max(0,1-dy*dy));R(tdmMix('#8fc8f0','#d8eef8',y/32),x0+w/2-hw,y,hw*2,1)}
     for(let x=x0+2;x<x0+w-2;x++){const h=6+5*Math.sin(x/9)+2*Math.sin(x/3.3);R('#5a8a5a',x,32-h,1,h)}for(let k=0;k<3;k++)R('#3e6e44',x0+6+k*12,22,6,10);
     R('#eaf6ff',x0+28,8,3,24);R('#ffffff',x0+29,8,1,24);R(wl,x0+w/2-1,4,2,3)}
   for(let x0=8;x0<W;x0+=64){R(wb,x0-6,0,6,36);R(shade(wb,1.12),x0-6,0,1,36);for(let y=4;y<34;y+=6){R('#6a9a5a',x0-7,y,2,2);R('#8aba6a',x0-1,y+3,2,2)}}
   R(wb,0,0,W,3);R(shade(wb,1.15),0,0,W,1);R(wl,0,31,W,2);for(let x=2;x<W;x+=5)R(wb,x,32,3,4);R(shade(wa,.75),0,35,W,1)},
 /* sale dei nani: blocchi enormi, lesene con rune */
 dwarfhall({R,rnd,r,wa,wb,wl}){room.top=36;R(wl,0,0,W,36);
   for(let y=0,row=0;y<34;y+=11,row++)for(let x=-(row%2)*22;x<W;x+=44){R(rnd()<.5?wa:wb,x+1,y+1,43,10);R(shade(wa,1.15),x+1,y+1,43,1);if(rnd()<.3)R(wl,x+10+rnd()*20,y+4,4,1)}
   for(let x=18;x<W;x+=72){R(shade(wl,.7),x-2,0,22,36);R(wb,x,0,18,36);R(shade(wb,1.25),x,0,1,36);R(shade(wb,.7),x+17,0,1,36);
     for(let y=4;y<32;y+=7){R('#8a94a8',x+8,y,2,1);R('#8a94a8',x+7,y+1,1,1);R('#8a94a8',x+10,y+1,1,1);R('#8a94a8',x+8,y+2,2,1)}R(shade(wb,1.3),x-3,0,24,2)}
   for(let x=0;x<W;x+=6)R('#6a7080',x+2,30,2,1);R(shade(wl,.6),0,33,W,3)},
 /* bosco: cielo e fila di alberi (Lórien, Grande Fiume, Paludi, Fangorn, Ithilien) */
 forest({R,rnd,r,wa,wb,wl}){room.top=30;tdmSky(R,rnd,wa,wb,30,r.dark&&tdmLum(wa)<80);
   const far=tdmMix(shade(wl,1.3),wb,.45),mid=shade(wl,1.15);
   for(let x=-6;x<W+6;x+=9){const h=8+rnd()*8;tdmDisc(R,x,30-h,6,5,far);R(far,x-5,30-h,11,h)}
   for(let x=-8;x<W+8;x+=14){const h=13+rnd()*8;R(shade(wl,.75),x-1,30-h+6,3,h-6);tdmDisc(R,x,30-h,9,7,mid);tdmDisc(R,x-3,30-h-3,5,3,shade(mid,1.2));for(let k=0;k<6;k++)R(shade(mid,.8),x-6+rnd()*12,30-h+rnd()*6,2,1)}
   R(wl,0,26,W,4);for(let x=0;x<W;x+=3)R(shade(wl,1.3),x,25+(x*7%3),2,2)},
 /* mura con merli nella notte (Fosso di Helm) */
 battlements({R,rnd,r,wa,wb,wl}){room.top=34;tdmSky(R,rnd,wa,wb,14,0);tdmRidge(R,14,x=>4+4*Math.abs(Math.sin(x/23))+2*Math.sin(x/7),'#1a2230');
   R(wl,0,12,W,22);for(let x=0;x<W;x+=16){R(wl,x,4,10,10);R(shade(wl,1.2),x,4,10,1);R(shade(wl,.7),x+9,5,1,9)}
   for(let y=14,row=0;y<32;y+=6,row++)for(let x=-(row%2)*8;x<W;x+=16){R(rnd()<.5?shade(wl,1.08):shade(wl,.95),x+1,y,15,5);R(shade(wl,1.2),x+1,y,15,1)}
   R(shade(wl,1.3),0,12,W,1);R(shade(wl,.6),0,31,W,3)},
 /* Orthanc nel cerchio di Isengard */
 isentower({R,rnd,r,wa,wb,wl}){room.top=34;tdmSky(R,rnd,wa,wb,34,0);tdmRidge(R,26,x=>4+5*Math.abs(Math.sin(x/31))+2*Math.sin(x/9),'#4a4e56');
   const x=W/2;tdmPoly(R,[[x-14,34],[x-10,7],[x-5,3],[x+5,3],[x+10,7],[x+14,34]],'#16161a');for(const [a,b2] of [[-10,-13],[-5,-6],[5,6],[10,13]])tdmPoly(R,[[x+a,8],[x+b2,-1],[x+a+(a<0?3:-3),6]],'#16161a');
   R('#2e2e36',x-8,8,1,26);R('#34343c',x-3,4,1,30);R('#26262c',x+3,4,1,30);R('#202026',x+8,8,1,26);R('#ff6a3d',x-1,10,2,2);R('#c8401a',x+2,18,1,2);
   tdmRidge(R,34,xx=>Math.abs(xx-x)<14?0:6+2*Math.sin(xx*1.3)+((xx*13)%3),'#222226',shade('#222226',1.5));R(wl,0,32,W,2)},
 /* città in rovina (Osgiliath) */
 ruinedcity({R,rnd,r,wa,wb,wl}){room.top=32;tdmSky(R,rnd,wa,wb,32,0);const far=tdmMix(wl,wb,.45),st=shade(wl,1.35);
   for(let x=0;x<W;x+=22){const h=8+rnd()*12;R(far,x,32-h,14,h);for(let k=0;k<3;k++)R(far,x+rnd()*12,32-h-rnd()*5,3,5)}tdmDisc(R,200,14,10,6,far);R(far,190,14,20,10);
   for(let x0=-10;x0<W;x0+=54){const h=14+rnd()*10;for(let x=x0;x<x0+44;x++){const hh=h-Math.abs(Math.sin(x*.9))*3-((x-x0)>30?(x-x0-30)*.8:0);R(st,x,32-hh,1,hh);R(shade(st,1.15),x,32-hh,1,1)}
     for(const dx of [8,24]){R('#2a2a30',x0+dx,32-h+6,6,8);tdmDisc(R,x0+dx+3,32-h+6,3,2,'#2a2a30')}}R(wl,0,30,W,2)},
 /* Minas Tirith: da vicino mura bianche (wa chiaro), da lontano la città sul monte */
 whitecity({R,rnd,r,wa,wb,wl}){room.top=34;
   if(tdmLum(wa)>190){tdmSky(R,rnd,'#7ab4e8','#c8e4fa',12,0);tdmRidge(R,12,x=>6+4*Math.sin(x/40),'#b8c4d0');
     R('#f0ece4',W-90,0,10,12);tdmPoly(R,[[W-90,0],[W-85,-6],[W-80,0]],'#f0ece4');R('#e4e0d8',40,6,60,6);R('#e4e0d8',150,8,70,4);
     R(wl,0,12,W,22);for(let y=12,row=0;y<32;y+=5,row++)for(let x=-(row%2)*10;x<W;x+=20){R(rnd()<.5?wa:wb,x+1,y,19,4);R(shade(wa,1.04),x+1,y,19,1)}
     for(let x=0;x<W;x+=14){R(wa,x,8,9,5);R('#ffffff',x,8,9,1)}for(const x of [40,W-40]){R('#3a3e48',x-4,16,8,12);tdmDisc(R,x,16,4,3,'#3a3e48')}R(shade(wa,.7),0,32,W,2)}
   else{tdmSky(R,rnd,wa,wb,34,0);for(let i=0;i<8;i++){const x=rnd()*W*.6;tdmDisc(R,x,8+rnd()*10,14,3,tdmMix(wa,'#2a2420',.4))}
     tdmPoly(R,[[140,34],[250,2],[300,8],[330,30],[330,34]],'#6a6a72');const cx0=250;
     for(let k=0;k<6;k++){const w=64-k*9,y=30-k*4;R('#d8d4cc',cx0-w/2,y-4,w,5);R('#f4f0e8',cx0-w/2,y-4,w,1);R('#a8a49c',cx0-w/2,y,w,1)}R('#f4f0e8',cx0-1,1,3,8);
     tdmRidge(R,34,x=>3+2*Math.sin(x/13),wl)}},
 /* il Cancello Nero tra i monti di Mordor */
 blackgate({R,rnd,r,wa,wb,wl}){room.top=36;tdmSky(R,rnd,wa,wb,36,0);
   tdmRidge(R,36,x=>Math.abs(x-W/2)<70?0:14+10*Math.abs(Math.sin(x/19))+3*Math.sin(x*.9),'#140e0e','#3a1a14');
   const c='#1c1816',gx=W/2;for(const tx of [gx-84,gx+56]){R(c,tx,6,28,30);for(let k=0;k<4;k++)tdmPoly(R,[[tx+k*7,6],[tx+k*7+3.5,0],[tx+k*7+7,6]],c);R('#ff6a3d',tx+12,14,3,2);R('#2a2420',tx+1,6,2,30)}
   R(c,gx-56,10,112,26);for(let x=gx-56;x<gx+56;x+=6)tdmPoly(R,[[x,10],[x+3,5],[x+6,10]],c);
   R('#2a2624',gx-30,12,60,24);for(let x=gx-28;x<gx+30;x+=5){R('#3e3a36',x,12,2,24);for(let y=15;y<34;y+=6)R('#6a5a4a',x,y,1,1)}R('#141010',gx-1,12,2,24);R('#3e3a36',gx-30,22,60,2);R(wl,0,34,W,2)},
 /* Mordor: cielo rosso, picchi neri, il Monte Fato */
 mordor({R,rnd,r,wa,wb,wl}){room.top=32;tdmSky(R,rnd,wa,wb,32,0);for(let i=0;i<10;i++)R(tdmMix(wa,'#000000',.45),rnd()*W,rnd()*16,30+rnd()*40,2);
   tdmPoly(R,[[0,32],[44,6],[70,6],[124,32]],'#1e1414');tdmPoly(R,[[46,8],[57,3],[68,8]],tdmMix(wb,'#ffffff',.1));R('#ff6a2a',46,6,24,2);R('#ffcc3d',52,6,12,1);
   for(const [a,b2] of [[50,18],[64,22],[58,14]]){let x=a,y=8;for(let k=0;k<b2;k++){R(k<4?'#ffcc3d':'#e04a1a',x,y,1,1);y++;x+=a<57?-.5:.5}}
   tdmRidge(R,32,x=>4+6*Math.abs(Math.sin(x/17))+3*Math.abs(Math.sin(x/7+1))+Math.sin(x*1.3),'#120c0c','#4a1a12');R(wl,0,30,W,2)}});

/* ---- decorazioni ---- */
function TDMDECO({R,b,rnd,top,torch,line,barrel,crate,fl,wl}){
  const lamp=(x,y,rad=14,col='#d8ecff')=>room.torches.push({x,y,lamp:rad,col});
  const disc=(x,y,rx,ry,c)=>tdmDisc(R,x,y,rx,ry,c),poly=(p,c)=>tdmPoly(R,p,c);
  const alpha=(a,f)=>{b.globalAlpha=a;f();b.globalAlpha=1};
  const tree=(x,y,s=1,c='#3e7a34')=>{R('#00000030',x-10*s,y+2,20*s,4);R('#5a3a1e',x-2*s,y-12*s,4*s,13*s);disc(x,y-18*s,12*s,9*s,shade(c,.8));disc(x-2*s,y-20*s,10*s,7*s,c);disc(x-5*s,y-23*s,5*s,3*s,shade(c,1.2));for(let k=0;k<8;k++)R(shade(c,.7),x-9*s+rnd()*18*s,y-24*s+rnd()*12*s,2,1)};
  const pine=(x,y,s=1,snow)=>{R('#4a2e1a',x-1,y-4*s,2,5*s);for(let k=0;k<4;k++){const yy=y-5*s-k*5*s,w=(10-k*2)*s;poly([[x-w,yy],[x,yy-8*s],[x+w,yy]],'#1e4a30');R(shade('#1e4a30',1.25),x-w/2,yy-3*s,w/2,1);if(snow)R('#f4f8ff',x-w+1,yy-1,w*2-2,1),R('#ffffff',x-2,yy-7*s,3,2)}};
  const rock=(x,y,w,h,c,snow)=>{poly([[x,y],[x+w*.2,y-h],[x+w*.6,y-h*1.1],[x+w,y-h*.5],[x+w,y]],c);R(shade(c,1.25),x+w*.25,y-h+1,w*.35,1);R(shade(c,.7),x,y-1,w,1);if(snow)poly([[x+w*.1,y-h*.6],[x+w*.2,y-h],[x+w*.6,y-h*1.1],[x+w*.9,y-h*.6],[x+w*.5,y-h*.75]],'#f4f8ff')};
  const stoneBlock=(x,y,w,h,c='#8a8478')=>{R(shade(c,.65),x,y+h-1,w,2);R(c,x,y,w,h-1);R(shade(c,1.2),x,y,w,1);R(shade(c,.85),x+w-1,y,1,h)};
  const banner=(x,y,c)=>{R(c,x-6,y,12,17);R(c,x-6,y+17,5,3);R(c,x+1,y+17,5,3);R(shade(c,1.2),x-6,y,12,1);const h='#f4f0e0';R(h,x-3,y+7,6,3);R(h,x+2,y+4,2,4);R(h,x+3,y+3,2,2);R(h,x-3,y+10,1,3);R(h,x+2,y+10,1,3);R(h,x-4,y+6,1,2);R('#c9a14a',x-7,y-1,14,1)};
  const smoke=(x,y,n=5)=>alpha(.35,()=>{for(let k=0;k<n;k++)disc(x+Math.sin(k*1.3)*3+k,y-k*5,3+k*.8,2+k*.4,'#8a8a8a')});
  const fire=(x,y,big)=>room.torches.push(big?{x,y,big:1}:{x,y});
  let pools=null;
  return{
   /* Contea */
   hobbitholes(){for(const [x,dy] of [[52,0],[166,-2],[272,1]]){const y=top+dy;disc(x,y+2,26,13,'#4e8a32');disc(x,y,24,11,'#5f9e3c');disc(x-6,y-6,12,4,'#72b048');R('#7a6a5a',x+12,y-14,3,6);R('#9a8a7a',x+12,y-14,3,1);smoke(x+13,y-17,3);
     disc(x,y+4,8,8,'#6a4a2a');disc(x,y+4,6.5,6.5,'#2f7a3a');R('#3f9a4a',x-5,y,10,1);R('#ffcc3d',x,y+4,2,2);R('#0003',x-6,y+10,12,1);
     for(const wx of [x-15,x+15]){disc(wx,y+2,3.5,3.5,'#6a4a2a');disc(wx,y+2,2.5,2.5,'#ffe9a0');R('#6a4a2a',wx,y,1,5)}R('#a08860',x-4,y+12,8,14);R('#8a7450',x-4,y+12,1,14);R('#8a7450',x+3,y+12,1,14)}},
   fences(){for(const [x0,x1,y] of [[14,104,H-26],[W-112,W-14,H-30]]){for(let x=x0;x<=x1;x+=12){R('#00000030',x-1,y+2,4,2);R('#6a4a2a',x,y-9,3,11);R('#8a6a3a',x,y-9,3,1)}R('#8a6a3a',x0,y-7,x1-x0+3,2);R('#8a6a3a',x0,y-3,x1-x0+3,2);R('#5a3a1e',x0,y-6,x1-x0+3,1)}},
   flowers(){const cs=['#ffcc3d','#ff8fb3','#ffffff','#c88bff','#ff6a5a','#8fd0ff'];for(let i=0;i<34;i++){const sd=rnd(),x=sd<.3?8+rnd()*40:sd<.6?W-48+rnd()*40:10+rnd()*(W-20),y=sd<.6?top+8+rnd()*(H-top-16):H-18+rnd()*10,c=cs[i%cs.length];
     for(let k=0;k<3;k++){const fx=x+rnd()*8,fy=y+rnd()*5;R('#3a7a30',fx,fy+1,1,2);R(c,fx-1,fy,3,1);R(c,fx,fy-1,1,3);R('#ffe066',fx,fy,1,1)}}},
   oaks(){tree(16,top+46,1.1);tree(W-18,top+34,1.2);tree(W-30,H-12,1);tree(22,H-10,.9,'#4a8a3a')},
   /* Colle Vento */
   ruins(){const c='#8a8478';for(let x=5;x<W-5;x++){const h=Math.max(0,4+7*Math.sin(x/23)+4*Math.sin(x/7.3)+((x*13)%5)*.6);if(h<2)continue;R(c,x,top+3-h,1,h);R(shade(c,1.2),x,top+3-h,1,1);if(x%9==0)R(shade(c,.75),x,top+3-h+1,1,h-1);if(x%9==4&&h>5)R(shade(c,.8),x-4,top+3-h/2,8,1)}R(shade(c,.6),5,top+2,W-10,2);
     for(const [x,h] of [[34,26],[W-44,18],[120,12]]){R('#00000030',x-2,top+h+4,14,3);stoneBlock(x,top+4,10,h,'#9a948a');R('#b0aa9e',x-1,top+4,12,2);for(let k=0;k<3;k++)R('#6a665e',x+2,top+8+k*6,1,3)}
     const fy=H-26;R('#00000030',70,fy+7,40,3);R('#9a948a',70,fy,38,7);R('#b0aa9e',70,fy,38,2);disc(108,fy+3,2,3.5,'#7a766c');for(const dx of [10,22])R('#6a665e',70+dx,fy+1,1,6)},
   campfire(){const x=W/2+60,y=H/2+34;R('#00000040',x-12,y+3,24,4);for(let a=0;a<8;a++)R('#7a766c',x+Math.cos(a*.785)*9-2,y+Math.sin(a*.785)*4-1,4,3);R('#4a2a14',x-7,y-1,14,3);R('#6a3a1a',x-5,y-3,10,2);R('#2a1a10',x-3,y-1,6,2);fire(x,y-4,1)},
   stonesG(){for(const [x,y,h] of [[14,top+30,14],[26,H-30,10],[W-24,top+40,16],[W-36,H-24,11],[90,top+8,9],[W-110,top+6,10]]){R('#00000030',x-1,y,10,3);poly([[x,y],[x+1,y-h],[x+4,y-h-2],[x+8,y-h+1],[x+8,y]],'#7e7a72');R('#9a968c',x+1,y-h,3,h);R('#5a5650',x+7,y-h+2,1,h-2);R('#4a7a3a',x,y-2,8,1)}},
   /* Gran Burrone */
   waterfall(){for(const x0 of [W-74]){for(let y=0;y<top;y++){R('#7ab8e0',x0,y,22,1);for(let k=0;k<5;k++)if((y*3+k*7)%9<3)R('#eaf6ff',x0+2+k*4,y,2,1)}R('#ffffff',x0,0,22,1);
     disc(x0+11,top+7,24,7,'#3a7ab0');disc(x0+11,top+6,20,5,'#4a8ac0');for(let i=0;i<14;i++)R('#eaf6ff',x0-6+rnd()*34,top+2+rnd()*8,3,1);R('#ffffff',x0-2,top,26,2)}},
   elvenarches(){for(const x of [54,W-130]){const y=top+18;R('#00000030',x-2,y+1,40,3);for(const px of [x,x+32]){R('#e8e0c8',px,y-34,4,34);R('#b8b098',px+3,y-34,1,34);R('#f8f4e4',px,y-34,1,34);R('#6a9a5a',px-1,y-20,2,2);R('#8aba6a',px+3,y-12,2,2)}
     for(let i=0;i<=36;i++){const t=i/36,ax=x+2+t*32,ay=y-34-Math.sin(t*Math.PI)*10;R('#e8e0c8',ax,ay,2,3);R('#f8f4e4',ax,ay,1,1)}R('#6a9a5a',x+17,y-46,3,2);R('#8aba6a',x+10,y-42,2,2);R('#8aba6a',x+24,y-42,2,2)}},
   elflights(){for(const [x,y] of [[40,top-8],[104,top-14],[176,top-10],[236,top-16],[288,top-9],[30,top+50],[W-30,top+70],[120,H-20],[210,H-24]]){R('#c8d8e8',x,y-2,1,2);R('#eef8ff',x-1,y,3,3);R('#ffffff',x,y+1,1,1);lamp(x,y+1,13)}},
   /* Caradhras */
   snowrocks(){for(const [x,y,w,h] of [[8,top+30,26,14],[W-40,top+20,30,16],[14,H-12,22,10],[W-34,H-10,24,12],[90,top+8,18,9],[W-120,top+10,20,8],[150,H-8,16,7]]){R('#a8b4c055',x,y,w+4,3);rock(x,y,w,h,'#6a7484',1)}},
   pines(){for(const [x,y,s] of [[18,top+20,1.1],[W-16,top+64,1.2],[40,top+6,.8],[W-56,top+4,.9],[10,H-28,1],[W-18,H-6,1]])pine(x,y,s,1)},
   /* Moria */
   moriagate(){const x=W/2;R('#2a2e34',x-22,6,44,top-6);disc(x,8,22,6,'#2a2e34');const s='#b8d0ff';
     alpha(.85,()=>{for(let i=0;i<=40;i++){const a=Math.PI*i/40;R(s,x-Math.cos(a)*19,9-Math.sin(a)*6,1,1)}R(s,x-19,9,1,top-9);R(s,x+18,9,1,top-9);R(s,x-12,12,1,top-12);R(s,x+11,12,1,top-12);
       for(const k of [-1,1]){R(s,x+k*15-1,10,3,1);R(s,x+k*15,10,1,top-14);for(let j=0;j<5;j++)R(s,x+k*15+(j%2?1:-1),13+j*2,1,1)}R(s,x-2,14,5,1);R(s,x,12,1,5);R(s,x-1,13,3,3);for(let j=0;j<7;j++)R(s,x-9+j*3,5,1,1);R(s,x-3,8,7,1)});
     room.torches.push({x,y:12,lamp:16,col:'#b8d0ff'});for(let k=0;k<3;k++)R(shade('#5a5e66',1.1-k*.1),x-26+k*2,top+k*3,52-k*4,3)},
   darkpool(){const y=H-34;R('#0e1418',5,y,W-10,29);for(let x=5;x<W-5;x+=2)R('#0e1418',x,y-2-Math.abs(Math.sin(x/9))*3,2,4);for(let i=0;i<30;i++)R('#2a3e4a',8+rnd()*(W-26),y+3+rnd()*22,5,1);
     for(const [x0,d] of [[70,1],[W-90,-1],[W-60,-1]]){let x=x0,yy=y+10;for(let k=0;k<16;k++){R('#2e4a30',x,yy,2,2);x+=d*.6+Math.sin(k*.6)*.8;yy-=1}}},
   hollytrees(){for(const x of [W/2-42,W/2+42]){const y=top+8;R('#00000030',x-8,y,16,3);R('#3a2a1a',x-1,y-10,3,10);disc(x,y-16,9,10,'#1e4a2a');disc(x-2,y-19,6,6,'#2a5e34');for(let k=0;k<9;k++)R('#d82a2a',x-7+rnd()*14,y-24+rnd()*16,1,1)}},
   pillars(){for(const cxp of [80,160,240]){const w=30,x=cxp-w/2,yb=top+34;R('#00000050',x-6,yb,w+12,5);R('#3a3632',x,0,w,yb);R('#4e4a44',x+2,0,5,yb);R('#262420',x+w-6,0,6,yb);for(let k=0;k<3;k++)R('#5a5650',x+10+k*5,0,1,yb);
     R('#4e4a44',x-6,yb-10,w+12,10);R('#5e5a54',x-6,yb-10,w+12,1);R('#2a2824',x-6,yb-1,w+12,1);R('#46423c',x-3,yb-14,w+6,4);R('#4e4a44',x-5,0,w+10,7);R('#262420',x-5,6,w+10,1);for(let y=14;y<yb-16;y+=10){R('#6a7080',x+w/2-1,y,2,2);R('#6a7080',x+w/2-3,y+2,1,1);R('#6a7080',x+w/2+2,y+2,1,1)}}},
   chasm(){const y0=H-30,up=[],dn=[];for(let x=40;x<=W-50;x+=6){const t=(x-40)/(W-90),w=1+Math.sin(t*Math.PI)*7,c=y0+Math.sin(x/37)*6;up.push([x,c-w-(x%12?1:0)]);dn.unshift([x,c+w+(x%18?0:1)])}
     tdmPoly(R,up.map(([x,y])=>[x,y-2]).concat(dn.map(([x,y])=>[x,y+2])),'#2a201a');tdmPoly(R,up.concat(dn),'#060404');for(const [x,y] of up)R('#5a4a3e',x,y-2,6,1)},
   bridge(){const y1=top+26,y2=H-42;for(const [ya,h] of [[top,y1-top],[y2,H-5-y2]]){R('#080404',5,ya,W-10,h);for(let i=0;i<40;i++)R(rnd()<.7?'#2a0e08':'#5a1a0a',6+rnd()*(W-14),ya+rnd()*h,2,1)}
     R('#5a4a42',5,y1-2,W-10,3);R('#2a201c',5,y1+1,W-10,1);R('#3a2e2a',5,y2-2,W-10,3);R('#6a5a52',5,y2-2,W-10,1);for(let x=10;x<W;x+=24){R('#2a201c',x,y1,1,y2-y1-2)}},
   /* Lothlórien */
   mallorns(){for(let i=0;i<70;i++)alpha(.9,()=>disc(rnd()*W,rnd()*10,6+rnd()*6,3,rnd()<.5?'#c8a040':'#e0c060'));
     for(const x of [110,214]){R('#b8bec8',x,6,7,top-6);R('#e0e4ea',x+1,6,1,top-6);R('#8a909a',x+5,6,1,top-6)}
     for(const [x,w] of [[6,18],[W-24,18]]){const yb=top+52;R('#00000040',x-6,yb,w+12,4);R('#c8ccd4',x,0,w,yb);R('#eef0f4',x+3,0,2,yb);R('#9aa0aa',x+w-4,0,3,yb);for(let y=6;y<yb;y+=9)R('#a8aeb8',x+6+(y%3),y,4,1);
       poly([[x-6,yb+1],[x,yb-10],[x+w,yb-10],[x+w+6,yb+1]],'#b8bec8');const d=x<W/2?1:-1,bx=x+w/2;line(bx,top-4,bx+d*30,top-16,'#b8bec8');line(bx,top-3,bx+d*30,top-15,'#9aa0aa');line(bx,top+20,bx+d*22,top+8,'#b8bec8');
       for(const [ox,oy,rr] of [[30,-18,10],[22,6,7],[6,-22,12]]){disc(bx+d*ox,top+oy,rr,rr*.55,'#b08a28');disc(bx+d*ox-2,top+oy-2,rr*.8,rr*.4,'#e0c060')}R('#8a7050',x-8,top+6,w+16,3);R('#a88a60',x-8,top+6,w+16,1);lamp(x+w/2,top+12,12)}
     for(let i=0;i<30;i++)R(rnd()<.5?'#e0c060':'#c8a040',8+rnd()*(W-16),top+rnd()*(H-top-8),2,1)},
   /* Grande Fiume */
   river(){const y=H-48;R('#c8b888',5,y-3,W-10,3);R('#2f6a9a',5,y,W-10,32);R('#3f7aaa',5,y+3,W-10,6);for(let i=0;i<70;i++)R(rnd()<.6?'#6aa8d0':'#a8d8f0',8+rnd()*(W-20),y+2+rnd()*28,3+rnd()*5,1);R('#8a7a58',5,y+32,W-10,2)},
   boats(){for(const [x,y] of [[58,H-36],[W-120,H-28]]){R('#0003',x,y+5,36,2);poly([[x,y],[x+34,y],[x+30,y+5],[x+4,y+5]],'#d8dce4');R('#a8aeb8',x+3,y+3,28,1);R('#ffffff',x+1,y,32,1);R('#d8dce4',x+33,y-6,2,6);R('#d8dce4',x+33,y-7,4,2);R('#6a4a2a',x+12,y-1,10,1)}},
   reeds(){for(let i=0;i<40;i++){const sd=rnd(),x=sd<.5?8+rnd()*(W-16):(sd<.75?8+rnd()*20:W-28+rnd()*20),y=sd<.5?H-50+rnd()*4:top+10+rnd()*(H-top-60);for(let k=0;k<3;k++){const h=5+rnd()*6;R(k%2?'#6a8a3a':'#4a6a2a',x+k*2,y-h,1,h);if(rnd()<.4)R('#6a4a2a',x+k*2,y-h-2,1,3)}}},
   /* Paludi Morte */
   marshpools(){pools=[];for(let i=0;i<9;i++){const x=30+rnd()*(W-60),y=top+16+rnd()*(H-top-34),w=10+rnd()*12;pools.push([x,y]);disc(x,y,w+2,4+w*.2,'#3a4a34');disc(x,y,w,3+w*.2,'#1a2620');R('#3a5048',x-w/2,y-1,w/3,1);
     if(i%3==0)alpha(.5,()=>{disc(x+2,y+1,2.5,3,'#8a9a90');R('#1a2620',x+1,y,1,1);R('#1a2620',x+3,y,1,1)})}},
   marshlights(){const ps=pools||[[60,90],[200,120],[260,70]];for(const [x,y] of ps.slice(0,7)){const ly=y-6-rnd()*6;R('#d8fff0',x,ly,1,1);lamp(x,ly,8,'#b8ffd8')}},
   deadtrees(){const dt=(x,y,s)=>{R('#00000030',x-6,y,14,3);R('#2a2620',x,y-26*s,3,26*s);for(const [a,l,h] of [[-1,9,.5],[1,8,.65],[-1,6,.8],[1,5,.35]]){line(x+1,y-26*s*h,x+1+a*l*s,y-26*s*h-6*s,'#2a2620');line(x+1+a*l*s,y-26*s*h-6*s,x+1+a*(l+3)*s,y-26*s*h-11*s,'#2a2620')}};
     dt(16,top+40,1);dt(W-22,top+30,1.2);dt(30,H-10,.8);dt(W-50,H-8,.9);dt(120,top+6,.6)},
   /* tana del ragno */
   bigwebs(){alpha(.55,()=>{const web=(x0,y0,dx,dy,r0)=>{for(let k=0;k<6;k++){const a=k/5*Math.PI/2;line(x0,y0,Math.round(x0+dx*Math.cos(a)*r0),Math.round(y0+dy*Math.sin(a)*r0),'#d8d8e0')}
       for(let rr=8;rr<r0;rr+=7)for(let k=0;k<5;k++){const a1=k/5*Math.PI/2,a2=(k+1)/5*Math.PI/2,s=rr*(1-(k%2)*.08);line(Math.round(x0+dx*Math.cos(a1)*s),Math.round(y0+dy*Math.sin(a1)*s),Math.round(x0+dx*Math.cos(a2)*s),Math.round(y0+dy*Math.sin(a2)*s),'#c8c8d0')}};
     web(5,top,1,1,46);web(W-6,top,-1,1,46);web(5,H-6,1,-1,30);web(W-6,H-6,-1,-1,34);web(W/2-60,0,1,1,26);web(W/2+60,0,-1,1,26)})},
   cocoons(){for(const [x,l] of [[70,14],[96,24],[W-90,18],[W-64,10],[W/2+10,8]]){R('#c8c8d0',x,0,1,top+l-4);disc(x,top+l+2,3,6,'#d8d4cc');R('#b8b4ac',x-2,top+l,5,1);R('#b8b4ac',x-2,top+l+4,5,1)}
     for(const [x,y] of [[20,H-26],[W-30,top+60]]){R('#0004',x-1,y+4,16,2);disc(x+7,y+1,8,3,'#d8d4cc');R('#b8b4ac',x+3,y,1,3);R('#b8b4ac',x+9,y,1,3)}},
   /* Monte Fato */
   lavaflow(){const flow=(x0,dx)=>{let x=x0;for(let y=top;y<H-5;y++){const w=8+Math.sin(y/9)*3;R('#3a1410',x-w/2-2,y,w+4,1);R('#e0401a',x-w/2,y,w,1);R('#ff8a2a',x-w/4,y,w/2,1);if(y%5==0)R('#ffe066',x-1,y,2,1);x+=dx+Math.sin(y/14)*.9}
       for(let y=top+20;y<H;y+=40)fire(Math.round(x0+dx*(y-top)),y)};flow(40,.25);flow(W-60,-.2);R('#e0401a',5,H-14,W-10,9);R('#ff8a2a',5,H-11,W-10,3);R('#3a1410',5,H-15,W-10,1)},
   ashrocks(){for(const [x,y,w,h] of [[8,top+26,22,16],[W-34,top+22,26,18],[60,top+8,16,10],[W-100,top+10,14,9],[14,H-16,20,12],[W-40,H-18,24,12],[W/2-10,top+6,12,7]]){R('#0004',x,y,w+3,3);poly([[x,y],[x+w*.15,y-h*.6],[x+w*.3,y-h],[x+w*.5,y-h*.55],[x+w*.7,y-h*.9],[x+w,y]],'#1e1a1a');R('#3a3030',x+w*.3,y-h+1,2,h*.7);R('#8a2a14',x,y-1,w,1)}},
   eyetower(){const x=W-70;poly([[x-16,top],[x-8,5],[x+8,5],[x+16,top]],'#0e0a0a');poly([[x-8,6],[x-12,-1],[x-4,5]],'#0e0a0a');poly([[x+8,6],[x+12,-1],[x+4,5]],'#0e0a0a');R('#2a1a18',x-9,10,1,top-10);R('#2a1a18',x-3,6,1,top-6);R('#2a1a18',x+3,8,1,top-8);
     for(let k=0;k<4;k++)R('#ff6a2a',x-2+(k%2)*4,12+k*4,1,1);disc(x,2,4,1.6,'#ff6a1a');R('#ffcc3d',x-2,2,4,1);R('#1a0606',x,1,1,3);room.torches.push({x,y:2,lamp:12,col:'#ff8a3d'})},
   /* Rohan */
   goldenhall(){const x=W/2;disc(x,30,44,10,shade(wl,1.25));disc(x,28,30,6,shade(wl,1.4));for(let k=-38;k<=38;k+=4)R('#6a4a2a',x+k,22+Math.abs(k)/6,1,5);
     R('#6a4424',x-24,12,48,10);R('#8a5a30',x-24,12,48,1);for(let k=-20;k<=20;k+=8)R('#4a2e16',x+k,13,1,9);poly([[x-28,13],[x-18,3],[x+18,3],[x+28,13]],'#e0b030');R('#ffe066',x-18,3,36,1);R('#a87a20',x-28,12,56,1);
     for(const s of [-1,1]){line(x+s*18,3,x+s*21,0,'#c9a14a');line(x+s*18,3,x+s*15,0,'#c9a14a')}R('#ffe9a0',x-2,16,4,6);R('#3a2410',x-2,17,4,5);R('#c9a14a',x-1,19,2,1)},
   horsebanners(){if(top>40){for(const x of [104,W-104]){R('#3a2614',x-8,4,16,2);banner(x,6,'#2f6a3a')}return}
     for(const x of [60,W-60]){R('#00000030',x-4,top+16,10,3);R('#6a4a2a',x,2,2,top+16);R('#c9a14a',x-1,1,4,2);banner(x+8,4,'#2f6a3a')}},
   hearthlong(){for(const x0 of [W/2-104,W/2+30]){const y=H/2+24,w=74;R('#00000040',x0-2,y+12,w+4,3);R('#6a6a68',x0,y,w,12);R('#8a8a86',x0,y,w,1);R('#2a1a10',x0+3,y+3,w-6,6);for(let x=x0+5;x<x0+w-6;x+=6){R('#5a3418',x,y+5,5,2);R('#ff6a3d',x+1,y+4,3,1)}for(let x=x0+12;x<x0+w;x+=24)fire(x,y+4)}},
   pillarsW(){for(const x of [22,70,W-78,W-30]){const y1=top+32;R('#00000040',x-3,y1,14,3);R('#5a3a1e',x,0,8,y1);R('#7a5230',x+1,0,2,y1);R('#3a2410',x+7,0,1,y1);for(let y=8;y<y1;y+=14){R('#2f6a3a',x,y,8,3);R('#c9a14a',x,y,8,1);R('#c9a14a',x+3,y+5,2,2)}R('#c9a14a',x-2,0,12,3)}},
   /* Fosso di Helm */
   ladders(){for(const [x,yb] of [[60,top+34],[178,top+30],[262,top+36]]){R('#00000030',x-2,yb,16,3);for(const dx of [0,10]){line(x+dx,yb,x+dx+8,4,'#5a3a1e');line(x+dx+1,yb,x+dx+9,4,'#3a2412')}for(let k=1;k<9;k++){const t=k/9;R('#7a5230',x+t*8+1,yb-(yb-4)*t,10,1)}}},
   arrowslits(){for(let x=28;x<W;x+=48){R('#141418',x,17,2,10);R('#141418',x-1,21,4,2);R('#ff8a3d',x,25,2,1)}},
   /* Isengard */
   pits(){for(const [x,y,w] of [[48,top+36,16],[W-62,top+26,18],[92,H-30,14],[W-100,H-34,16],[W/2+50,top+52,12]]){disc(x,y,w+3,w*.35+2,'#5a5652');disc(x,y,w,w*.35,'#1a1210');disc(x,y+1,w*.6,w*.18,'#c8401a');R('#ffcc3d',x-2,y+1,4,1);smoke(x,y-6,5);room.torches.push({x,y:y,small:1})}},
   furnaces(){for(const x of [28,W-60]){const y=top+12;R('#00000040',x-2,y+20,36,3);R('#4a3a34',x,y-8,32,28);R('#5e4c44',x,y-8,32,1);for(let yy=y-6;yy<y+20;yy+=5)for(let k=(yy%2)*4;k<32;k+=8)R('#3a2c28',x+k,yy,1,4);
     R('#1a0e0a',x+8,y+4,16,14);disc(x+16,y+4,8,4,'#1a0e0a');R('#e0401a',x+10,y+12,12,6);R('#ffcc3d',x+13,y+15,6,2);R('#3a2c28',x+20,0,7,y-8);smoke(x+23,4,3);fire(x+16,y+12,1)}},
   stumps(){for(let i=0;i<11;i++){const sd=rnd(),x=sd<.5?10+rnd()*60:W-70+rnd()*60,y=top+10+rnd()*(H-top-24);R('#0003',x-1,y+4,12,2);R('#4a2e16',x,y,10,5);disc(x+5,y,5,2,'#a8804a');R('#7a5a30',x+3,y,4,1);R('#4a2e16',x+5,y,1,1)}},
   /* Fangorn */
   oldtrees(){for(const [x,w,d] of [[5,30,1],[W-35,30,-1]]){const yb=top+70;R('#1e2a1a',x,0,w,yb);R('#3a3222',x+(d>0?2:8),0,w-10,yb);for(let y=0;y<yb;y+=3)R(y%9?'#2a2a1c':'#4a4030',x+4+((y*7)%(w-8)),y,2,3);
     for(let k=0;k<4;k++){const rx=d>0?x+w+k*6:x-k*6;line(x+w/2,yb-10+k*2,rx,yb+4+k,'#2e281c');line(x+w/2+1,yb-10+k*2,rx+1,yb+4+k,'#3a3222')}
     for(let k=0;k<20;k++)R(rnd()<.5?'#4a7a3a':'#3a6a30',x+rnd()*w,rnd()*yb,3,2);line(x+w/2,8,x+w/2+d*50,2,'#2a2418');line(x+w/2,16,x+w/2+d*34,8,'#2a2418')}
     R('#8aff6a',22,top+20,2,1);R('#8aff6a',28,top+20,2,1);R('#1a120a',21,top+26,9,1)},
   /* Osgiliath, Pelennor */
   rubble(){for(let i=0;i<9;i++){const sd=rnd(),x=sd<.4?10+rnd()*50:sd<.8?W-60+rnd()*50:60+rnd()*(W-120),y=top+8+rnd()*(H-top-70);for(let k=0;k<4;k++)stoneBlock(x+rnd()*14,y+rnd()*6,5+rnd()*6,4+rnd()*3,rnd()<.5?'#8a8478':'#a09a8e')}},
   /* Minas Tirith */
   whitetree(){const x=W/2,y=top+12;R('#f4f0e8',x-24,y-4,48,14);R('#5a8a3a',x-22,y-3,44,11);R('#d8d4cc',x-24,y+9,48,2);
     R('#e8e4dc',x-2,y-28,4,26);R('#ffffff',x-1,y-28,1,26);for(const [a,h,l] of [[-1,22,14],[1,18,16],[-1,12,10],[1,8,10],[-1,28,8],[1,26,9]]){line(x,y-h,x+a*l,y-h-7,'#f0ece4');line(x+a*l,y-h-7,x+a*(l+3),y-h-12,'#f0ece4')}
     for(let k=0;k<14;k++)R(rnd()<.6?'#ffffff':'#d8e8d0',x-18+rnd()*36,y-44+rnd()*20,1,1);room.torches.push({x,y:y-30,lamp:18,col:'#ffffff'})},
   catapults(){for(const [x,y,d] of [[16,top+40,1],[W-58,H-22,-1]]){R('#00000040',x-2,y+2,46,3);R('#5a3a1e',x,y-4,42,4);R('#3a2412',x+2,y-1,6,4);R('#3a2412',x+34,y-1,6,4);poly([[x+14,y-4],[x+21,y-22],[x+28,y-4]],'#6a4424');R('#3a2412',x+18,y-14,6,2);
     const ax=x+21,ay=y-18;line(ax-d*16,ay+12,ax+d*14,ay-12,'#7a5230');R('#7a766c',ax+d*14-2,ay-15,5,4)}},
   /* Sentieri dei Morti */
   ghostlights(){for(let i=0;i<11;i++){const x=16+rnd()*(W-32),y=top+6+rnd()*(H-top-20);alpha(.45,()=>{R('#9affc8',x-1,y,3,3);R('#9affc8',x,y-1,1,5);R('#9affc8',x-2,y+1,5,1)});lamp(x,y,10,'#9affc8')}},
   deadgate(){const x=W/2;R('#2a3032',x-34,0,68,top+2);R('#3a4244',x-34,0,68,2);R('#0a0c0c',x-20,8,40,top-6);disc(x,9,20,7,'#0a0c0c');for(let k=0;k<9;k++){R('#6a7678',x-30+k*7,2,4,3);R('#0a0c0c',x-29+k*7,3,1,1);R('#0a0c0c',x-27+k*7,3,1,1)}
     for(const s of [-1,1]){R('#4a5254',x+s*26-3,6,6,top-4);R('#5a6668',x+s*26-3,6,1,top-4);for(let y=9;y<top;y+=4)R('#2a3032',x+s*26-1,y,2,1)}R('#1a2022',x-34,top,68,3);room.torches.push({x,y:16,lamp:16,col:'#8affc8'})},
   /* Ithilien */
   ferns(){for(let i=0;i<22;i++){const sd=rnd(),x=sd<.4?8+rnd()*40:sd<.8?W-48+rnd()*40:20+rnd()*(W-40),y=sd<.8?top+12+rnd()*(H-top-20):top+4+rnd()*8;
     for(const [a,l] of [[-1,7],[-.4,9],[.4,9],[1,7]]){const ex=x+a*l,ey=y-l*.8;line(x,y,Math.round(ex),Math.round(ey),'#3a7a30');R('#5a9a3a',Math.round((x+ex)/2),Math.round((y+ey)/2)-1,2,1)}}},
   /* Gorgoroth */
   ashpits(){for(const [x,y,w] of [[60,top+40,18],[W-80,top+50,20],[130,H-30,14],[W/2+50,H-26,12],[30,H-34,10]]){disc(x,y,w+2,w*.32+2,'#141010');disc(x,y,w,w*.3,'#2a0e08');disc(x,y,w*.6,w*.15,'#e0401a');R('#ffcc3d',x-1,y,3,1);smoke(x,y-6,4);room.torches.push({x,y,small:1})}},
   /* Porti Grigi */
   elvenship(){const x=W/2-46,y=16;poly([[x-1,y-8],[x+10,y+1],[x+80,y+1],[x+92,y-11],[x+86,y-8],[x+80,y-5],[x+10,y-5]],'#5a6a80');poly([[x,y-7],[x+10,y],[x+80,y],[x+90,y-10],[x+85,y-7],[x+79,y-4],[x+11,y-4]],'#e8ecf2');R('#a8b0bc',x+10,y-1,70,1);R('#ffffff',x+12,y-4,66,1);R('#c9a14a',x+12,y-3,66,1);
     R('#e8ecf2',x+89,y-16,2,7);R('#e8ecf2',x+89,y-17,6,2);R('#c9a14a',x+94,y-16,1,1);R('#8a7050',x+44,0,2,y-4);poly([[x+46,1],[x+68,7],[x+46,12]],'#5a6a80');poly([[x+47,2],[x+66,7],[x+47,11]],'#f8f8ff');poly([[x+43,1],[x+26,7],[x+43,11]],'#5a6a80');poly([[x+42,2],[x+28,7],[x+42,10]],'#e0e8f4');lamp(x+80,y-8,12,'#fff4d0')},
   /* locanda: porta tonda verde */
   rounddoor(){const x=106,y=30;disc(x,y,15,15,'#5a4a3a');disc(x,y,13,13,'#6a4a2a');disc(x,y,11,11,'#2f7a3a');R('#2f7a3a',x-11,y,22,16);R('#6a4a2a',x-13,y,2,16);R('#6a4a2a',x+11,y,2,16);
     for(let k=-8;k<=8;k+=4)R('#256a30',x+k,y-9,1,25);R('#3f9a4a',x-10,y-6,20,1);disc(x,y+3,2,2,'#ffcc3d');R('#fff0a0',x-1,y+2,1,1);R('#3a2a1e',x-14,top-2,28,2)}}}

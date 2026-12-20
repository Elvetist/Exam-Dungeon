/* ===================== GRAN BURRONE (menu) e CORTILE DEL CONSIGLIO (personalizzazione) ===================== */
const TDM_CC=[W-58,Math.round(H*.6)];
const tdmLeaves=(R,rnd,n,y0=40)=>{for(let i=0;i<n;i++){const x=rnd()*W,y=y0+rnd()*(H-y0),c=['#d8862a','#e8b040','#b8521e','#c86a2a'][i%4];R(c,x,y,2,1);R(c,x+1,y-1,1,1)}};
Object.assign(TDMWALL,{
 /* la valle: cielo dorato, rupi con cascate, padiglioni elfici e balaustra */
 rivendell({R,rnd}){room.top=58;
  tdmSky(R,rnd,'#8fb8de','#f6d9a4',58,0);
  for(let i=0;i<7;i++)tdmDisc(R,rnd()*W,4+rnd()*14,10+rnd()*14,2,'#fbe8c4');
  tdmRidge(R,44,x=>12+7*Math.abs(Math.sin(x/29))+4*Math.abs(Math.sin(x/11+2)),'#9aa6c4','#b8c2da');
  for(let x=0;x<W;x+=3){const h=4+2*Math.sin(x/5)+rnd()*3;R(['#5a7a4a','#c8822e','#d8a040','#4e6e40'][rnd()*4|0],x,51-h,3,h)}
  const cliff=x=>{const d=Math.min(x,W-1-x);return Math.max(0,60-d*.6+4*Math.sin(x/6)+3*Math.sin(x/2.3))};
  for(let x=0;x<W;x++){const h=cliff(x);if(h<1)continue;const y0=58-h;R('#5e6478',x,y0,1,h);R('#7a8296',x,y0,1,1);if((x*7)%11<2)R('#4a4f60',x,y0+2,1,h-2);if((x*5)%13<1)R('#6a8a4a',x,y0+3+(x%7),1,2)}
  for(const x0 of [22,44,W-26,W-50]){const y0=Math.max(2,Math.round(58-cliff(x0))+2);for(let y=y0;y<53;y++){R('#cfe6f6',x0,y,3,1);if((y+x0)%4<2)R('#ffffff',x0+1,y,1,1)}tdmDisc(R,x0+1,53,5,1.5,'#eef8ff')}
  const pav=(x,y,w,h)=>{R('#00000022',x-1,y+h,w+2,2);for(const px of [x,x+w-2,x+(w>>1)-1])R('#efe6cc',px,y,2,h);
    for(let k=0;k<2;k++){const ax=x+2+k*((w>>1)-1),aw=(w>>1)-3;for(let i=0;i<aw;i++)R('#efe6cc',ax+i,y,1,1+Math.round(3-3*Math.sin(Math.PI*(i+.5)/aw)))}
    R('#d8ccaa',x-1,y-1,w+2,2);tdmDisc(R,x+w/2,y-2,w/2+1,w/4,'#6f9a7e');tdmDisc(R,x+w/2-1,y-3,w/3,w/6,'#8fbea0');R('#efe6cc',x+(w>>1),y-3-Math.round(w/4)-3,1,3)};
  pav(8,32,22,14);pav(W-34,28,24,16);
  const tw=(x,y,h)=>{R('#efe6cc',x,y,4,h);R('#d0c4a4',x+3,y,1,h);tdmPoly(R,[[x-1,y],[x+2,y-8],[x+5,y]],'#6f9a7e');R('#ffe9a0',x+1,y+4,2,2);R('#ffe9a0',x+1,y+12,2,2)};
  tw(62,22,30);tw(W-66,18,34);
  R('#d8ccaa',0,52,W,2);R('#f2ead4',0,52,W,1);for(let x=2;x<W;x+=6){R('#d8ccaa',x,54,2,4);R('#efe6cc',x,54,1,4)}R('#b8ac8c',0,57,W,1)},
 /* il cortile del Consiglio: colonnato con archi a sesto acuto aperto sulla valle */
 councilwall({R,rnd}){room.top=56;
  tdmSky(R,rnd,'#9cc2e2','#f4dcae',56,0);
  tdmRidge(R,40,x=>10+6*Math.abs(Math.sin(x/23+1))+3*Math.abs(Math.sin(x/9)),'#a0aac6','#bcc6dc');
  for(let x=0;x<W;x+=2){const h=6+3*Math.sin(x/7)+rnd()*3;R(['#c8822e','#d8a040','#a85a24','#6a8a4a'][rnd()*4|0],x,52-h,2,h)}
  for(const x0 of [96,W-110]){for(let y=10;y<46;y++){R('#cfe6f6',x0,y,2,1);if(y%3)R('#ffffff',x0,y,1,1)}}
  const step=40;
  for(let x0=0;x0<W;x0+=step)for(let i=0;i<step;i++){const f=(i+.5)/step,yy=Math.round(15-11*Math.pow(Math.sin(Math.PI*f),.55));R('#ece2c6',x0+i,0,1,yy);R('#fff8e6',x0+i,yy-1,1,1);R('#c2b694',x0+i,yy,1,1)}
  for(let x0=0;x0<=W;x0+=step){R('#00000022',x0+3,16,2,38);R('#ece2c6',x0-2,12,5,42);R('#fff8e6',x0-2,12,1,42);R('#c2b694',x0+2,12,1,42);R('#d8ccaa',x0-3,51,7,4);R('#d8ccaa',x0-3,11,7,2);
    for(let y=18;y<50;y+=3)R(y%6?'#6a9a4a':'#c8822e',x0+(y%6?-3:3),y,1,2)}
  for(let i=0;i<70;i++){const sd=rnd()<.5,x=sd?rnd()*56:W-rnd()*56,y=rnd()*18;tdmDisc(R,x,y,3+rnd()*3,2,['#d8862a','#e8b040','#b8521e','#f0c860'][i%4])}
  R('#cfc3a2',0,54,W,2);R('#e8dec2',0,54,W,1)}});
Object.assign(TDMFLOOR,{
 /* terrazza di pietra chiara con intarsi e foglie d'autunno */
 elvterrace({R,rnd,fa,fb,fl}){R(fl,0,0,W,H);for(let y=0,row=0;y<H;y+=10,row++)for(let x=-(row%2)*12;x<W;x+=24){R(rnd()<.5?fa:fb,x+1,y+1,23,9);R(tdmMix(fa,'#ffffff',.25),x+1,y+1,23,1);
   if(rnd()<.35)for(let i=0;i<9;i++)R(tdmMix(fa,'#8a7a5a',.3),x+8+i,y+5+Math.round(2*Math.sin(i/1.4)),1,1)}
   tdmLeaves(R,rnd,90)},
 /* pavimento a cerchi concentrici intorno al piedistallo */
 council({R,rnd,fa,fb,fl}){R(tdmMix(fa,fl,.25),0,0,W,H);const cx0=TDM_CC[0],cy=TDM_CC[1];
   for(let y=0;y<H;y+=10)for(let x=0;x<W;x+=20){R(rnd()<.5?fa:fb,x+1,y+1,19,9)}
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x-cx0)/1.9,dy=y-cy,r=Math.hypot(dx,dy),ring=Math.floor(r/8);if(ring>4)continue;
     const segs=6+ring*5,a=(Math.atan2(dy,dx)+Math.PI)/(2*Math.PI)*segs,seg=Math.floor(a),fr=r%8;
     R(fr<1||(a%1)<.05?fl:(ring+seg)%2?fb:(ring===4?tdmMix(fa,'#c9a14a',.35):fa),x,y,1,1)}
   tdmLeaves(R,rnd,55)}});
{const baseDeco=TDMDECO;TDMDECO=function(o){const d=baseDeco(o),{R,rnd,top}=o;
  const lamp=(x,y,rad=14,col='#ffe2a8')=>room.torches.push({x,y,lamp:rad,col}),disc=(x,y,rx,ry,c)=>tdmDisc(R,x,y,rx,ry,c);
  const autumn=(x,y,s=1)=>{R('#00000030',x-10*s,y+2,20*s,4);R('#6a4a2e',x-2*s,y-14*s,4*s,15*s);R('#8a6a46',x-2*s,y-14*s,1,15*s);
    for(const [dx,dy,r,c] of [[0,-20,12,'#b8521e'],[-4,-23,9,'#d8862a'],[4,-24,8,'#e8b040'],[-1,-28,5,'#f0c860']])disc(x+dx*s,y+dy*s,r*s,r*.75*s,c);
    for(let k=0;k<10;k++)R(rnd()<.5?'#f6d27a':'#8a3a16',x-10*s+rnd()*20*s,y-30*s+rnd()*16*s,2,1)};
  const lantern=(x,y)=>{R('#00000030',x-2,y+1,6,2);R('#cfc3a2',x,y-18,2,19);R('#efe6cc',x-2,y-23,6,2);R('#ffe9a8',x-1,y-21,4,3);R('#d8ccaa',x-2,y-18,6,1);lamp(x+1,y-20,16)};
  /* sedia intagliata dallo schienale alto, vista di fronte o di tre quarti */
  const chair=(x,y,side)=>{const wd='#a8784a',dk='#6a4426',hi='#c8955a';R('#00000030',x-6,y+1,13,3);
    R(dk,x-5,y-3,11,4);R(wd,x-5,y-4,11,2);R(dk,x-5,y,2,3);R(dk,x+4,y,2,3);
    const bx=side<0?x-5:side>0?x+3:x-5,bw=side?3:11;R(dk,bx,y-19,bw,16);R(wd,bx,y-19,bw-1,15);
    if(!side){for(let i=0;i<11;i++)R(wd,x-5+i,y-22+Math.round(3*Math.abs(i-5)/5),1,3);R(hi,x-1,y-23,3,1);R(dk,x-3,y-15,7,1);R(dk,x,y-14,1,9);R(hi,x-4,y-18,1,12)}
    else{R(wd,bx,y-22,bw-1,3);R(hi,bx,y-22,1,18)}};
  return Object.assign(d,{
   rivtrees(){autumn(18,top+40,1.1);autumn(W-16,top+30,1.2);autumn(52,top+14,.8);autumn(W-56,top+12,.8);autumn(14,H-12,1);autumn(W-22,H-10,.9);autumn(60,H-4,.8);autumn(W-64,H-2,.8)},
   rivlanterns(){for(const [x,y] of [[40,top+24],[W-44,top+20],[44,H-30],[W-46,H-34]])lantern(x,y)},
   rivbench(){for(const [x,y] of [[6,top+64],[W-36,top+70]]){R('#00000030',x,y+3,30,3);R('#d8ccaa',x,y,30,3);R('#f2ead4',x,y,30,1);R('#b8ac8c',x+2,y+3,3,4);R('#b8ac8c',x+25,y+3,3,4)}},
   rivpool(){for(const [x,y] of [[30,H-58],[W-32,H-64]]){disc(x,y,16,6,'#cfc3a2');disc(x,y,14,5,'#5a8ab0');disc(x-3,y-1,6,2,'#8ab8d8');R('#efe6cc',x-1,y-12,3,11);R('#cfe6f6',x,y-15,1,4);R('#ffffff',x-2,y-13,1,2);R('#ffffff',x+2,y-13,1,2);lamp(x,y-8,10,'#d8ecff')}},
   counciltrees(){autumn(16,top+44,1.2);autumn(30,H-10,1.1);autumn(W-10,H-2,.9)},
   councilchairs(){const [cx0,cy]=TDM_CC,L=[];for(let k=0;k<10;k++){const a=Math.PI*(.7+1.6*k/9);L.push([cx0+Math.cos(a)*60,cy+Math.sin(a)*30,Math.cos(a)])}
     L.sort((p,q)=>p[1]-q[1]);for(const [x,y,c] of L)chair(Math.round(x),Math.round(y),Math.abs(c)>.75?(c<0?-1:1):0)},
   councilpedestal(){const [x,y]=TDM_CC;R('#00000030',x-10,y+1,20,4);R('#b8ac8c',x-8,y-2,16,3);R('#d8ccaa',x-6,y-12,12,10);R('#f2ead4',x-6,y-12,1,10);R('#a89e84',x+5,y-12,1,10);
     for(let i=0;i<5;i++)R('#c2b694',x-5+i*2,y-8,1,4);R('#e8dec2',x-8,y-14,16,2);R('#f8f2e0',x-8,y-14,16,1);
     R('#ffd85a',x-1,y-16,3,1);R('#ffd85a',x-2,y-15,1,1);R('#ffd85a',x+2,y-15,1,1);R('#fff4b0',x,y-16,1,1);lamp(x,y-15,9,'#ffe28a');
     for(const [dx,dy,w] of [[13,3,3],[16,1,2],[-15,4,2],[11,6,2]])R('#9aa0a8',x+dx,y+dy,w,1),R('#c8ccd2',x+dx,y+dy-1,1,1);R('#6a4426',x+18,y+5,5,1)}})}}
Object.assign(TAVERN,{n:'Gran Burrone',floor:F('elvterrace','#d8ceb4','#cec4aa','#a89e84'),wall:['rivendell','#000000','#000000','#a89e84'],deco:['rivpool','rivbench','flowers','rivtrees','rivlanterns'],fx:'sparkle',dark:0,tint:['#ffc870',.06]});
Object.assign(ARMORY,{n:'Consiglio di Elrond',floor:F('council','#ddd3ba','#cfc5aa','#a89e84'),wall:['councilwall','#000000','#000000','#a89e84'],deco:['counciltrees','councilchairs','councilpedestal','rivlanterns'],fx:'sparkle',dark:0,tint:['#ffc870',.05]});

/* ---------- mithril al posto delle monete: scaglia argentata lucente, con alone e stella che scintilla ---------- */
IMG.coin=(()=>{const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');
  const rows=['...oo...','..oaao..','.oabWao.','oabWWbao','oabbbbao','.oabbao.','..oaao..','...oo...'],pal={o:'#1a2230',a:'#6a7c96',b:'#c8d8ec',W:'#ffffff'};
  rows.forEach((r,y)=>[...r].forEach((k,x)=>{if(pal[k]){g.fillStyle=pal[k];g.fillRect(x,y,1,1)}}));return c})();
function tdmMithril(x,y,t,seed){x=Math.round(x);y=Math.round(y);const pul=.5+.5*Math.sin(t*4+seed);
  // alone luminoso bianco-azzurro
  const R=13+pul*3,gr=cx.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.3,`rgba(190,225,255,${.6+.25*pul})`);gr.addColorStop(1,'rgba(150,200,255,0)');
  cx.fillStyle=gr;cx.fillRect(x-R,y-R,R*2,R*2);
  // anello che si allarga
  const ph=(t*.9+seed*.07)%1;cx.strokeStyle=`rgba(230,245,255,${.7*(1-ph)})`;cx.lineWidth=1;cx.beginPath();cx.arc(x,y,4+ph*10,0,7);cx.stroke();
  cx.drawImage(IMG.coin,x-4,y-4,8,8);
  // stella a quattro punte sempre accesa, che pulsa
  const L=3+Math.round(pul*4),sx=x+3,sy=y-4;cx.fillStyle='#ffffff';cx.fillRect(sx-L,sy,L*2+1,1);cx.fillRect(sx,sy-L,1,L*2+1);
  cx.fillStyle='rgba(255,255,255,.7)';cx.fillRect(sx-1,sy-1,3,3);
  // seconda stellina che si accende a tratti
  if(Math.sin(t*5+seed*2.3)>.3){const s2x=x-4,s2y=y+3;cx.fillStyle='#ffffff';cx.fillRect(s2x-2,s2y,5,1);cx.fillRect(s2x,s2y-2,1,5)}
  // granelli di luce che salgono
  for(let k=0;k<3;k++){const q=(t*.8+seed*.13+k*.33)%1;cx.fillStyle=`rgba(240,250,255,${1-q})`;cx.fillRect(x-4+k*4,Math.round(y-3-q*12),1,1)}}

/* ===================== SFONDO DELLA PAGINA: bosco elfico al crepuscolo + fregio in legno intagliato ===================== */
(()=>{
 const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
 const mix=(a,b,f)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*f).toString(16).padStart(2,'0')).join('')};
 const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];

 /* ---------- il bosco ---------- */
 function paint(cv,w,h){
  const g=cv.getContext('2d');cv.width=w;cv.height=h;const rnd=rng(7331);
  const R=(c,x,y,a=1,b=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))};
  const disc=(cx,cy,rx,ry,c,edge=0)=>{for(let y=-ry;y<=ry;y++){const k=1-(y*y)/(ry*ry);if(k<0)continue;const hw=rx*Math.sqrt(k);let x0=Math.round(cx-hw),x1=Math.round(cx+hw);
    if(edge){x0+=rnd()<.5?1:0;x1-=rnd()<.5?1:0}R(c,x0,cy+y,x1-x0+1,1)}};
  const hz=Math.round(h*.62);
  /* cielo: notte in alto, ambra all'orizzonte, con retino */
  const SKY=['#0f1430','#16204a','#1f2f5c','#2e3f66','#4a4a68','#6e5466','#a0645a','#d0844e','#f0b060'];
  for(let y=0;y<hz;y++){const f=Math.pow(y/hz,1.35)*(SKY.length-1),i=Math.floor(f),fr=f-i;
    for(let x=0;x<w;x++)R(fr*16>BAY[y&3][x&3]+.5?SKY[Math.min(i+1,SKY.length-1)]:SKY[i],x,y)}
  for(let i=0;i<w*h/320;i++){const x=rnd()*w,y=rnd()*hz*.55,b=rnd();R(b>.93?'#fff6d8':b>.7?'#c8d0f0':'#7884b8',x,y);if(b>.97){R('#c8d0f066',x-1,y);R('#c8d0f066',x+1,y);R('#c8d0f066',x,y-1);R('#c8d0f066',x,y+1)}}
  /* falce di luna */
  const mx=Math.round(w*.72),my=Math.round(hz*.2),mr=Math.max(4,Math.round(h*.035));disc(mx,my,mr,mr,'#fff0c8');disc(mx+Math.round(mr*.45),my-1,mr,mr,SKY[1]);
  /* nubi sottili */
  for(let i=0;i<9;i++){const cx=rnd()*w,cy=hz*(.25+rnd()*.5),L=12+rnd()*30;for(let k=0;k<L;k+=2)R(cy>hz*.55?'#e8a06055':'#8a7aa055',cx+k,cy+Math.round(Math.sin(k/5)*1.5),3,1)}
  /* montagne lontane con cascate */
  const ridge=(base,amp,f1,f2,c,hi)=>{for(let x=0;x<w;x++){const t=base-amp*(.55*Math.abs(Math.sin(x/f1+1.3))+.45*Math.abs(Math.sin(x/f2)));R(c,x,t,1,hz-t+2);if(hi)R(hi,x,t,1,1)}};
  ridge(hz-h*.06,h*.16,w/7,w/17,'#3a3e62','#5a5a7c');
  for(let k=0;k<4;k++){const x0=Math.round(w*(.15+.22*k+rnd()*.06)),y0=Math.round(hz-h*.14+rnd()*h*.04);for(let y=y0;y<hz;y++){R('#9aa8d0',x0,y);if((y+k)%3==0)R('#e8f0ff',x0,y)}}
  ridge(hz,h*.08,w/11,w/23,'#2a3050','#3c4066');
  /* bosco lontano */
  for(let x=-4;x<w+4;x+=3+rnd()*4){const th=h*(.05+rnd()*.07),cy=hz-th*.6;disc(x,cy,2+rnd()*4,th*.6,rnd()<.5?'#1e2a3a':'#24303e',1);R('#3a2f3a',x,cy-th*.5,1,1)}
  R('#18202c',0,hz,w,h-hz);
  /* prato e ruscello */
  const gy=Math.round(h*.86);
  for(let y=hz;y<gy;y++){const f=(y-hz)/(gy-hz);for(let x=0;x<w;x+=1)R(f*16>BAY[y&3][x&3]?'#1a2818':'#1c2430',x,y)}
  for(let x=0;x<w;x++){const y=Math.round(hz+(gy-hz)*.45+Math.sin(x/(w/9))*h*.02);R('#3a4c70',x,y,1,2);if((x*7)%9<2)R('#f0b06088',x,y)}
  /* alberi di sfondo (medi), blu-violacei */
  const mid=(x,s)=>{const k=Math.max(1,w/400)*s,top=hz-h*.1*s,bot=gy-2;R('#2a2634',x-k,top,Math.max(2,3*k),bot-top);R('#3a3444',x-k,top,1,bot-top);
    for(let i=0;i<14;i++)disc(x+(rnd()-.5)*16*k,top-(rnd()*12-2)*k,(6+rnd()*6)*k,(4+rnd()*4)*k,['#3e2638','#4a2c38','#33243a'][i%3],1);
    for(let i=0;i<8;i++)disc(x+(rnd()-.7)*12*k,top-(rnd()*10)*k,(3+rnd()*3)*k,(2+rnd()*2)*k,['#6a3a3a','#7a4636'][i%2],1)};
  for(let i=0;i<7;i++){const side=i%2,x=side?w*(.62+rnd()*.3):w*(.08+rnd()*.3);mid(x,.8+rnd()*.6)}
  /* grandi alberi in primo piano, chioma d'autunno */
  const lamps=[];
  const big=(tx,tw,dir)=>{const cy=h*.2;
    for(let y=Math.round(cy*.6);y<h;y++){const flare=y>gy-6?Math.round((y-gy+6)*.9):0,x0=tx-tw/2-flare,ww=tw+flare*2;
      R('#4a463e',x0,y,ww,1);R('#8e887a',x0,y,Math.max(1,ww*.25),1);R('#2a2620',x0+ww-2,y,2,1);if((y*13)%7<1)R('#6e685c',x0+ww*.4+((y*3)%5),y,1,3)}
    for(let y=Math.round(cy);y<gy;y+=3)R('#3a362e',tx+Math.round(Math.sin(y/7)*tw*.2),y,1,2);
    for(let b=0;b<5;b++){const by=cy+b*h*.06,len=w*(.08+rnd()*.08),sg=(b%2?-1:1)*dir;
      for(let i=0;i<len;i++)R(i<len*.4?'#4a463e':'#3a362e',tx+sg*i,by-i*.35,1,i<len*.5?2:1);
      if(b>0&&b<4&&rnd()<.8)lamps.push([tx+sg*len*.7,by-len*.7*.35])}
    const blobs=[];for(let i=0;i<46;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd());blobs.push([tx+Math.cos(a)*r*w*.17+dir*w*.03,cy+Math.sin(a)*r*h*.15-h*.02,(4+rnd()*7)*Math.max(1,w/260)])}
    blobs.sort((a,b)=>a[1]-b[1]);
    for(const [x,y,r] of blobs)disc(x,y,r*1.2,r*.85,'#5a2414',1);
    for(const [x,y,r] of blobs)disc(x-r*.15,y-r*.2,r,r*.7,'#9a3a18',1);
    for(const [x,y,r] of blobs)if(rnd()<.8)disc(x-r*.3,y-r*.35,r*.7,r*.45,'#c8642a',1);
    for(const [x,y,r] of blobs)if(rnd()<.6)disc(x-r*.4,y-r*.5,r*.4,r*.25,'#e8a03a',1);
    for(let i=0;i<blobs.length*3;i++){const [x,y,r]=blobs[i%blobs.length];R(rnd()<.5?'#f6d070':'#e8a03a',x+(rnd()-.5)*r*2,y+(rnd()-.5)*r)}
    /* foglie che cadono */
    for(let i=0;i<30;i++){const x=tx+(rnd()-.3*dir)*w*.25,y=cy+rnd()*(gy-cy);R(['#e8a03a','#c8642a','#f6d070'][i%3],x,y,2,1)}};
  const tw=Math.max(6,Math.round(w*.04));big(Math.round(w*.04),tw,1);big(Math.round(w*.96),tw,-1);
  if(w>500){big(Math.round(w*.2),Math.round(tw*.7),1);big(Math.round(w*.8),Math.round(tw*.7),-1)}
  /* lanterne appese ai rami */
  for(const [x,y] of lamps){const L=4+(rnd()*6|0);R('#2a2620',x,y,1,L);const ly=y+L;
    const gr=g.createRadialGradient(x+1,ly+3,0,x+1,ly+3,h*.06);gr.addColorStop(0,'#ffd27a66');gr.addColorStop(1,'#ffd27a00');g.fillStyle=gr;g.fillRect(x-h*.06,ly+3-h*.06,h*.12,h*.12);
    R('#6a4a20',x-1,ly,3,1);R('#ffe6a0',x-1,ly+1,3,4);R('#fff6d0',x,ly+2,1,2);R('#6a4a20',x-1,ly+5,3,1)}
  /* terreno, cespugli, felci e fiori */
  for(let y=gy;y<h;y++)R(y<gy+2?'#2a3a20':'#16200f',0,y,w,1);
  for(let x=0;x<w;x++)if(rnd()<.5)R(rnd()<.5?'#3a5228':'#2a3a20',x,gy-1-(rnd()*3|0),1,3);
  const bush=(x,s)=>{const y=gy+2;disc(x,y,9*s,6*s,'#14200e',1);disc(x-2*s,y-2*s,8*s,5*s,'#22361a',1);disc(x-3*s,y-4*s,5*s,3*s,'#34502a',1);for(let i=0;i<5*s;i++)R('#5a7a3a',x+(rnd()-.6)*10*s,y-(2+rnd()*5)*s);
    for(let i=0;i<3;i++)R(['#e8d0f0','#f0e0a0','#d8a0c0'][i],x+(rnd()-.5)*14*s,y-(rnd()*5)*s)};
  for(let x=0;x<w;x+=w/18){const s=Math.max(.8,w/400)*(.7+rnd()*.7);if(x>w*.3&&x<w*.7&&rnd()<.3)continue;bush(x+rnd()*w/30,s)}
  const fern=(x,s)=>{for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.32,L=(6+rnd()*5)*s;for(let k=0;k<L;k++){const px=x+Math.cos(a)*k,py=gy+3+Math.sin(a)*k+k*k*.03;R(k%2?'#3e5e2c':'#4e7236',px,py);if(k%2==0&&k>1)R('#2e4a22',px+1,py+1)}}};
  for(let i=0;i<10;i++){const x=rnd()<.5?rnd()*w*.3:w*(.7+rnd()*.3);fern(x,Math.max(.8,w/420))}
  /* lucciole */
  for(let i=0;i<w*h/1800;i++){const x=rnd()*w,y=hz*.7+rnd()*(h-hz*.7);R('#ffe06044',x-1,y,3,1);R('#ffe06044',x,y-1,1,3);R('#fff6b0',x,y)}
  /* velo scuro in alto per leggere il titolo, e vignetta */
  const vg=g.createLinearGradient(0,0,0,h*.45);vg.addColorStop(0,'#0a0e1caa');vg.addColorStop(1,'#0a0e1c00');g.fillStyle=vg;g.fillRect(0,0,w,h*.45);
  const vr=g.createRadialGradient(w/2,h*.55,h*.2,w/2,h*.55,Math.max(w,h)*.75);vr.addColorStop(0,'#00000000');vr.addColorStop(1,'#00000066');g.fillStyle=vr;g.fillRect(0,0,w,h);
 }

 /* ---------- fregio: trave di legno con rune elfiche intagliate e intarsi d'oro ---------- */
 function frieze(){
  const TW=180,TH=17,cv=document.createElement('canvas');cv.width=TW;cv.height=TH;const g=cv.getContext('2d'),rnd=rng(4242);
  const R=(c,x,y,a=1,b=1)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
  const WOOD=['#2a190c','#4a2e16','#5e3a1c','#6e4624','#5e3a1c','#4a2e16','#3a2410','#2a190c'];
  for(let y=0;y<TH;y++)R(WOOD[Math.min(WOOD.length-1,Math.floor(y/TH*WOOD.length))],0,y,TW,1);
  for(let i=0;i<40;i++){const y=2+(rnd()*13|0),x=rnd()*TW|0,L=6+rnd()*20|0;R('#3a2410',x,y,L,1)}
  R('#8a5a2e',0,1,TW,1);R('#c9a14a',0,2,TW,1);R('#c9a14a',0,TH-3,TW,1);R('#1a0e06',0,TH-2,TW,2);
  /* inciso = scuro, con filo d'oro sopra */
  const cut=(x,y)=>{R('#1e1208',x,y);R('#e8c35a',x,y-1<3?y:y-1)};
  const ln=(pts)=>{for(const [x,y] of pts){R('#1a0e06',x,y+1);R('#e8c35a',x,y)}};
  /* glifi inventati, curvi e aperti, con segni d'accento sopra/sotto */
  const glyph=x=>{const P=[],T=5,B=12;let w;const k=rnd()*5|0;
    if(k===0){/* arco con piedi arricciati */w=5;P.push([x,B],[x+1,B-1],[x+1,B-2],[x+1,B-3],[x+1,B-4],[x+2,T+1],[x+3,T+1],[x+4,B-4],[x+4,B-3],[x+4,B-2],[x+4,B-1],[x+5,B])}
    else if(k===1){/* asta lunga che si piega in alto, occhiello aperto a destra */w=5;for(let y=T+1;y<=B+1;y++)P.push([x+1,y]);P.push([x,T],[x,T-1],[x+1,T-2],[x+2,T+1],[x+3,T+1],[x+4,T+2],[x+4,T+3],[x+3,T+4])}
    else if(k===2){/* doppia onda */w=5;P.push([x,T+2],[x+1,T+1],[x+2,T+2],[x+2,T+3],[x+3,T+4],[x+3,T+5],[x+4,T+6],[x+5,T+5],[x+1,B],[x+2,B-1],[x+3,B-1],[x+4,B])}
    else if(k===3){/* occhiello alto con coda che scende curva */w=4;P.push([x+1,T],[x+2,T],[x+3,T+1],[x+3,T+2],[x+2,T+3],[x+1,T+3],[x,T+2],[x+1,T+4],[x+1,T+5],[x+1,T+6],[x+2,B-1],[x+3,B],[x+4,B])}
    else{/* due archetti affiancati (come una m aperta) */w=6;P.push([x,B],[x,B-1],[x,B-2],[x+1,T+3],[x+2,T+3],[x+3,B-2],[x+3,B-1],[x+4,T+3],[x+5,T+3],[x+6,B-2],[x+6,B-1],[x+6,B])}
    const tk=rnd();if(tk<.3)P.push([x+(w>>1),T-2]);else if(tk<.55)P.push([x+1,T-2],[x+2,T-3],[x+3,T-2],[x+4,T-3]);else if(tk<.75)P.push([x+(w>>1),T-2],[x+(w>>1)+1,T-3]);
    if(rnd()<.2)P.push([x+(w>>1),B+2]);
    ln(P);return w+1};
  /* tralcio con foglie fra le parole */
  const vine=x=>{for(let i=0;i<14;i++){const y=8+Math.round(Math.sin(i/2.2)*2);ln([[x+i,y]]);if(i%4==1){R('#6a8a3a',x+i,y-2,2,1);R('#9aba5a',x+i,y-2)}if(i%4==3){R('#6a8a3a',x+i,y+2,2,1)}}
    R('#e8c35a',x+6,4);R('#fff2b0',x+6,4);return 16};
  let x=4;while(x<TW-18){const n=2+(rnd()*3|0);for(let k=0;k<n&&x<TW-20;k++)x+=glyph(x)+1;x+=2;x+=vine(x)+2}
  return cv.toDataURL()}

 /* ---------- legno scuro per i riquadri (pixel da 2px) ---------- */
 function woodTile(){
  const U=2,TW=128,TH=64,cv=document.createElement('canvas');cv.width=TW*U;cv.height=TH*U;const g=cv.getContext('2d'),rnd=rng(9090);
  const R=(c,x,y,a=1,b=1)=>{g.fillStyle=c;g.fillRect(x*U,y*U,a*U,b*U)};
  const BASE=['#2c1b0e','#2a190c','#301e10','#28180b'];
  for(let p=0;p<4;p++){const y0=p*16;R(BASE[p],0,y0,TW,16);
    for(let k=0;k<7;k++){const yy=y0+2+rnd()*12|0,ph=rnd()*6;for(let x=0;x<TW;x++){const y=yy+Math.round(Math.sin(x/(9+k)+ph)*1.2);if(y>y0&&y<y0+15&&rnd()<.85)R(k%2?'#24150a':'#36220f',x,y)}}
    const kx=rnd()*TW|0,ky=y0+5+(rnd()*6|0);R('#1e1208',kx,ky,3,2);R('#3e2814',kx-1,ky-1,5,1);
    R('#3a2512',0,y0,TW,1);R('#120a04',0,y0+15,TW,1)}
  for(let p=0;p<4;p++){const sx=(p*37+11)%TW;R('#120a04',sx,p*16,1,15)}
  return cv.toDataURL()}
 /* ---------- cornice intagliata (border-image, 7 pixel da 2px per lato) ---------- */
 function carvedFrame(){
  const U=2,N=60,B=7,cv=document.createElement('canvas');cv.width=cv.height=N*U;const g=cv.getContext('2d');
  const R=(c,x,y)=>{g.fillStyle=c;g.fillRect(x*U,y*U,U,U)};
  /* profilo della cornice in profondità d (0 = esterno) */
  const band=d=>['#0d0703','#c9a14a','#6e4624','#4a2e16','#4a2e16','#3a2410','#e8c35a'][d];
  /* intaglio lungo il lato: tralcio ondulato con foglie, ad ogni posizione i (periodo 23) */
  const carve=(i,d)=>{const t=((i%23)+23)%23,wave=Math.round(3.5+Math.sin(t/23*Math.PI*2)*1.2);
    if(d===wave)return'#c9a14a';if(d===wave+1&&d<6)return'#1a0e06';
    if((t===5&&d===2)||(t===17&&d===5))return'#9aba5a';if((t===6&&d===2)||(t===16&&d===5))return'#6a8a3a';
    if(t===11&&d===3)return'#fff2b0';return null};
  const px=(i,d)=>{if(d===0||d===1||d===6)return band(d);return carve(i,d)||band(d)};
  for(let i=0;i<N;i++)for(let d=0;d<B;d++){R(px(i,d),i,d);R(px(i,d),i,N-1-d);R(px(i,d),d,i);R(px(i,d),N-1-d,i)}
  /* rosette negli angoli */
  for(const [cx,cy] of [[0,0],[N-B,0],[0,N-B],[N-B,N-B]]){for(let y=0;y<B;y++)for(let x=0;x<B;x++){const dx=x-3,dy=y-3,r=Math.hypot(dx,dy);
    R(x===0||y===0||x===B-1||y===B-1?'#0d0703':r<1?'#1a0e06':r<2.2?'#e8c35a':r<3.1?((dx*dy)>=0?'#c9a14a':'#9a7a34'):'#4a2e16',cx+x,cy+y)}}
  /* la cornice copre solo il bordo: l'interno resta trasparente */
  g.clearRect(B*U,B*U,(N-2*B)*U,(N-2*B)*U);
  return cv.toDataURL()}

 function boot(){
  const WOOD=woodTile(),FRAME=carvedFrame();
  const st=document.createElement('style');
  st.textContent=`html{background:#0f1430}body{background:none!important}
#tdmbg{position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;image-rendering:pixelated;image-rendering:crisp-edges;pointer-events:none}

:root{--panel:#2a1a0d;--bg:#170e07;--line:#6a4a26}
.cab,.card,.panel{background:linear-gradient(#0000,#0000),url(${WOOD}) 0 0/256px 128px;background-color:#2a190c;border:14px solid transparent;border-image:url(${FRAME}) 14 repeat;border-radius:0;image-rendering:pixelated}
.cab{box-shadow:0 18px 40px #000a;padding:6px}
.card{box-shadow:inset 0 0 24px #0009,6px 6px 0 2px #000a}
.panel{box-shadow:inset 0 0 24px #0008,0 10px 24px #0008}
.cab::before,.cab::after{top:-10px;width:18px;height:18px}.cab::before{left:-10px}.cab::after{right:-10px}
.screen{border:2px solid #0d0703;box-shadow:0 0 0 2px #c9a14a}
@media(max-width:560px){.pvw{background:#2a190c;border-bottom-color:#c9a14a}}
body .top p,[data-t=foot]{text-shadow:0 1px 0 #000,0 0 6px #000,0 0 12px #0a0e1c}
body::before{background:url(${frieze()}) 0 0/360px 34px repeat-x!important}`;
  document.head.appendChild(st);
  const cv=document.createElement('canvas');cv.id='tdmbg';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
  let lw=0,lh=0;const draw=()=>{const P=innerWidth<700?2:3,W2=Math.ceil(innerWidth/P),H2=Math.ceil(innerHeight/P);
    if(W2===lw&&Math.abs(H2-lh)<lh*.15)return;lw=W2;lh=H2;paint(cv,W2,H2)};
  draw();let to;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(draw,200)})}
 if(document.body)boot();else addEventListener('DOMContentLoaded',boot);
})();

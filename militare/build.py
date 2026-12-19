#!/usr/bin/env python3
"""Genera la versione militare partendo dal gioco base.

Uso:  python3 build.py [percorso del gioco base]
Nel repository (cartella militare/): legge ../index.html e scrive ../militare.html.
Altrove: legge ../aula-arena/index.html e scrive index.html accanto a questo script.
Lo strato militare sta in mil-eroe.js (classi, uniformi, armi) e mil-mondo.js
(nemici, boss, campagne, bunker, armeria, testi). Il gioco base non viene toccato.
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
in_repo = os.path.basename(here) == 'militare'
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'index.html' if in_repo else os.path.join('aula-arena', 'index.html'))
s = open(src, encoding='utf-8').read()
hero = open(os.path.join(here, 'mil-eroe.js'), encoding='utf-8').read()
world = open(os.path.join(here, 'mil-mondo.js'), encoding='utf-8').read()

def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n:
        sys.exit(f'Punto di aggancio non trovato ({c} invece di {n}): {a[:70]!r}')
    s = s.replace(a, b)

# soldato e oggetti comprati separati (progressi dei corsi e monete restano in comune: ab_prog, ab_coins)
rep("store.get('ab_look'", "store.get('mil_look'")
rep("store.set('ab_look'", "store.set('mil_look'")
rep("store.get('ab_wallet'", "store.get('mil_wallet'")
rep("store.set('ab_wallet'", "store.set('mil_wallet'")
rep("{shells:0,owned:['none','cap','wand']}", "{shells:0,owned:['none','beret','cap','stgw']}")
rep("hat:'none',weapon:'wand',cls:'mage',race:'human'}", "hat:'beret',weapon:'stgw',cls:'fant',race:'human'}", 2)
# selettore di versione: qui è attiva la militare
rep('<button class="ghost sel" data-go="./">', '<button class="ghost" data-go="./">')
rep('<button class="ghost" data-go="militare.html"', '<button class="ghost sel" data-go="militare.html"')
# questa pagina appartiene alla stagione 1 come la fantasy
rep("const PAGE='./',SEASON=1", "const PAGE='militare.html',SEASON=1")
# stanze multigiocatore separate dalla versione fantasy
rep("channel('dex-'+code", "channel('mil-'+code")
# aspetto della pagina
rep('</style>', open(os.path.join(here, 'mil.css'), encoding='utf-8').read() + '</style>')
# titolo
rep('Dungeons &amp; Exams', 'Armee &amp; Exams', 3)
# nei livelli si raccolgono piastrine di riconoscimento al posto delle stelline
rep("cx.drawImage(IMG.coin,Math.round(g.x-3),Math.round(g.y-3+Math.sin(t*3+g.x)),6,6)", "milTag(g,t)")

# motore sprite: le macchie mimetiche si ombreggiano come un'unica stoffa
rep("/* ===== HD sprite engine", "const CAMO_G={T:'C',X:'C',J:'C'};const camoG=c=>CAMO_G[c]||c;\n/* ===== HD sprite engine")
rep("const d=(dx,dy)=>{const n=at(x+dx,y+dy);return n!==k&&!soft(n)};", "const d=(dx,dy)=>{const n=at(x+dx,y+dy);return camoG(n)!==camoG(k)&&!soft(n)};")

# eroe: colori dell'uniforme, mimetica, oggetti sulla schiena
rep("cls=L.cls in OUTFITS?L.cls:'mage'", "cls=L.cls in OUTFITS?L.cls:Object.keys(OUTFITS)[0]")
rep("  if(cls==='archer')stamp(QUIVER.rows,0,Y0+QUIVER.y);", "  if(fit.back)stamp(fit.back.rows,0,Y0+fit.back.y);")
rep("const {rows,hand}=heroGrid(L);", "milPal(pal,L);let {rows,hand}=heroGrid(L);rows=milCamo(rows,L);")

# soldati del treno: il cavallo accanto al soldato; anteprima dell'armeria larga quanto serve
rep("g.drawImage(body,hx,hy,2,1,hx,hy,2,1);\n  return c}", "g.drawImage(body,hx,hy,2,1,hx,hy,2,1);\n  return milMount(c,L)}")
rep("function heroPv(c,im,big){c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,0,0)}",
    "function heroPv(c,im,big){const w=im.trimW||im.width;c.width=w;c.height=im.height;const k=Math.min(big?6:3,(big?176:88)/w);c.style.width=w*k+'px';c.style.height=im.height*k+'px';const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,im.trimX||0,0,w,im.height,0,0,w,im.height)}")
# strato eroe prima della prima costruzione del soldato
rep("\nIMG.sub=buildHero(look);\n", "\n" + hero + "\nIMG.sub=buildHero(look);\n")
# strato mondo dopo i mostri e le ambientazioni
rep("let monSet=DEF_MON;", world + "\nlet monSet=DEF_MON;")

# stanze: nuovi pavimenti, pareti e decorazioni
rep("if(ft==='stone')", "if(MILFLOOR[ft])MILFLOOR[ft]({R,b,rnd,fa,fb,fl});else if(ft==='stone')")
rep("  const [wt,wa,wb,wl]=r.wall;\n  if(wt==='sea')", "  const [wt,wa,wb,wl]=r.wall;\n  if(MILWALL[wt])MILWALL[wt]({R,b,rnd,r,wa,wb,wl});else if(wt==='sea')")
rep("  for(const d of r.deco)if(D[d])D[d]();", "  Object.assign(D,MILDECO({R,b,rnd,top,torch,line,barrel,crate,fl,wl}));\n  for(const d of r.deco)if(D[d])D[d]();")
# lampade elettriche: luce fredda senza fiamma
rep("for(const f of room.torches){", "for(const f of room.torches){if(f.lamp){const fl=Math.sin(t*3+f.x)*.5+.5;cx.globalAlpha=.10+fl*.03;cx.fillStyle='#fff4d0';cx.beginPath();cx.arc(f.x,f.y+4,f.lamp,0,7);cx.fill();cx.globalAlpha=1;continue}")

# armeria: niente razze né colori del vestito; uniformi speciali a pagamento
rep("+pick('race',RACES,tr('race'))", "")
rep("+cols('suit',SUIT,tr('suit'))+cols('acc',ACC,tr('acc'))", "")
rep("pick('outfit',OUTFITS[look.cls].map((o,i)=>({id:i,n:o.n})),tr('outfit'))", "milOutfits()")
rep("    else if(k==='body'||k==='hairSt'||k==='beard')look[k]=v;",
    "    else if(k==='outfit'&&b.dataset.own&&!wallet.owned.includes(b.dataset.own)){lookTry={k:'outfit',val:+v,own:b.dataset.own,c:+b.dataset.c,n:b.textContent.split(' · ')[0]};$('lookMsg').textContent='';renderLook();$('buyBox')&&$('buyBox').scrollIntoView({block:'nearest',behavior:'smooth'});return}\n"
    "    else if(k==='body'||k==='hairSt'||k==='beard')look[k]=v;")
# poteri delle funzioni: ogni funzione usa uno dei sei poteri del gioco base
for old in ['knight', 'mage', 'barb', 'paladin', 'archer', 'rogue']:
    a = f"look.cls==='{old}'"
    c = s.count(a)
    s = s.replace(a, f"perkOf(look)==='{old}'")
    print(f'potere {old}: {c} punti')
rep("tr('perk')[look.cls]", "milPerk(look.cls)")
rep("tr('perk')[v]", "milPerk(v)")

out = os.path.join(here, '..', 'militare.html') if in_repo else os.path.join(here, 'index.html')
open(out, 'w', encoding='utf-8').write(s)
print('scritto', out, len(s))

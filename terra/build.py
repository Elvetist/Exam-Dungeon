#!/usr/bin/env python3
"""Genera la versione Terra di Mezzo (stagione 2) partendo dal gioco base.

Uso:  python3 build.py [percorso del gioco base]
Nel repository (cartella terra/): legge ../fantasia.html e scrive ../terra.html.
Lo strato sta in tdm-eroe.js (razze, classi, vestiti, armi), tdm-mondo.js (nemici, stanze, testi)
e tdm-boss-*.js (un boss per capitolo). Il gioco base non viene toccato.
"""
import sys, os, glob
here = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'fantasia.html')
s = open(src, encoding='utf-8').read()
rd = lambda f: open(os.path.join(here, f), encoding='utf-8').read()
hero = rd('tdm-eroe.js')
world = rd('tdm-mondo.js') + '\n' + '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(here, 'tdm-boss-*.js')))) + '\n' + rd('tdm-temi.js') + '\n' + rd('tdm-gran.js') + '\n' + rd('tdm-luoghi.js') + '\n' + rd('tdm-sfondo.js')

def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n:
        sys.exit(f'Punto di aggancio non trovato ({c} invece di {n}): {a[:70]!r}')
    s = s.replace(a, b)

# stagione 2: questa pagina contiene solo le campagne della seconda stagione
rep("const PAGE='fantasia.html',SEASON=1", "const PAGE='terra.html',SEASON=2")
# eroe e oggetti comprati separati (progressi dei corsi e monete restano in comune: ab_prog, ab_coins)
rep("store.get('ab_look'", "store.get('tdm_look'")
rep("store.set('ab_look'", "store.set('tdm_look'")
rep("store.get('ab_wallet'", "store.get('tdm_wallet'")
rep("store.set('ab_wallet'", "store.set('tdm_wallet'")
rep("{shells:0,owned:['none','cap','wand']}", "{shells:0,owned:['none','rhood','rsword','rbow']}")
rep("hat:'none',weapon:'wand',cls:'mage',race:'human'}", "hat:'rhood',weapon:'rsword',cls:'ranger',race:'human'}", 2)
# valuta: nella Terra di Mezzo si raccoglie mithril al posto delle monete (solo i testi del dizionario T)
import re
_a = s.index('const T={'); _b = s.index('}};', _a) + 3
_t = s[_a:_b]
_t = _t.replace("des pièces", "du mithril")
_t = re.sub(r"\b(Münzen|Münze)\b", "Mithril", _t)
_t = re.sub(r"\b(monete|moneta|pièces|pièce)\b", "mithril", _t)
_t = re.sub(r"\b(Monete|Pièces)\b", "Mithril", _t)
s = s[:_a] + _t + s[_b:]
# mithril: alone e scintillio intorno alle scaglie sul campo
rep("  for(const g of S.pearls)cx.drawImage(IMG.coin,Math.round(g.x-3),Math.round(g.y-3+Math.sin(t*3+g.x)),6,6);",
    "  for(const g of S.pearls)tdmMithril(g.x,g.y+Math.sin(t*3+g.x),t,g.x);")
# hobbit: niente barba (né nella scelta né nel disegno)
rep("+pick('beard',Object.keys(BEARDS).map(id=>({id,n:BEARDN[id]})),tr('beard'))", "+(look.race==='hobbit'?'':pick('beard',Object.keys(BEARDS).map(id=>({id,n:BEARDN[id]})),tr('beard')))")
# stanze multigiocatore separate
rep("channel('dex-'+code", "channel('tdm-'+code")
# aspetto della pagina
rep('</style>', rd('tdm.css') + '</style>')
rep('Dungeons &amp; Exams', 'Rings &amp; Exams', 3)
# eroe: razze (hobbit), oggetti sulla schiena, cavallo di Rohan
rep("cls=L.cls in OUTFITS?L.cls:'mage'", "cls=L.cls in OUTFITS?L.cls:Object.keys(OUTFITS)[0]")
rep("  if(cls==='archer')stamp(QUIVER.rows,0,Y0+QUIVER.y);", "  if(fit.back)stamp(fit.back.rows,0,Y0+fit.back.y);")
rep("const {rows,hand}=heroGrid(L);", "tdmPal(pal,L);let {rows,hand}=heroGrid(L.race==='hobbit'?{...L,beard:'none'}:L);({rows,hand}=tdmBody(rows,hand,L));")
rep("g.drawImage(body,hx,hy,2,1,hx,hy,2,1);\n  return c}", "g.drawImage(body,hx,hy,2,1,hx,hy,2,1);\n  return tdmMount(c,L)}")
rep("function heroPv(c,im,big){c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,0,0)}",
    "function heroPv(c,im,big){const w=im.trimW||im.width;c.width=w;c.height=im.height;const k=Math.min(big?6:3,(big?176:88)/w);c.style.width=w*k+'px';c.style.height=im.height*k+'px';const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,im.trimX||0,0,w,im.height,0,0,w,im.height)}")
rep("\nIMG.sub=buildHero(look);\n", "\n" + hero + "\nIMG.sub=buildHero(look);\n")
rep("let monSet=DEF_MON;", world + "\nlet monSet=DEF_MON;")
# stanze: pavimenti, pareti e decorazioni della Terra di Mezzo
rep("if(ft==='stone')", "if(TDMFLOOR[ft])TDMFLOOR[ft]({R,b,rnd,fa,fb,fl});else if(ft==='stone')")
rep("  const [wt,wa,wb,wl]=r.wall;\n  if(wt==='sea')", "  const [wt,wa,wb,wl]=r.wall;\n  if(TDMWALL[wt])TDMWALL[wt]({R,b,rnd,r,wa,wb,wl});else if(wt==='sea')")
rep("  for(const d of r.deco)if(D[d])D[d]();", "  Object.assign(D,TDMDECO({R,b,rnd,top,torch,line,barrel,crate,fl,wl}));\n  for(const d of r.deco)if(D[d])D[d]();")
# armeria: niente colori liberi del vestito; vestiti speciali a pagamento
rep("+cols('suit',SUIT,tr('suit'))+cols('acc',ACC,tr('acc'))", "")
rep("pick('outfit',OUTFITS[look.cls].map((o,i)=>({id:i,n:o.n})),tr('outfit'))", "tdmOutfits()")
# cavallo personalizzabile e razze legate alle classi
rep("+pick('race',RACES,tr('race'))", "+tdmRacePick()")
rep("+tdmOutfits()", "+tdmOutfits()+tdmHorsePick(pick)")
rep("else if(k==='cls'){look.cls=v;look.outfit=0;", "else if(k==='cls'){look.cls=v;look.outfit=0;tdmRaceFix();")
rep("+pick('cls',CLASSES,tr('cls'))+", "+tdmRacePick()+tdmClsPick()+")
rep("+tdmRacePick()+pick('body'", "+pick('body'")
rep("    else if(k==='body'||k==='hairSt'||k==='beard')look[k]=v;",
    "    else if(k==='outfit'&&b.dataset.own&&!wallet.owned.includes(b.dataset.own)){lookTry={k:'outfit',val:+v,own:b.dataset.own,c:+b.dataset.c,n:b.textContent.split(' · ')[0]};$('lookMsg').textContent='';renderLook();$('buyBox')&&$('buyBox').scrollIntoView({block:'nearest',behavior:'smooth'});return}\n"
    "    else if(k==='body'||k==='hairSt'||k==='beard'||k==='horse'||k==='tack'||k==='ride')look[k]=v;")
rep("else if(k==='race'){look.race=v;if(v==='dwarf'&&look.beard==='none')look.beard='long';if(v==='orc'&&look.hairSt==='short')look.hairSt='mohawk'}",
    "else if(k==='race'){look.race=v;if(v==='dwarf'&&look.beard==='none')look.beard='long';if(v==='hobbit'&&look.hairSt==='short')look.hairSt='curly';if(v!=='dwarf'&&v!=='human'&&look.beard!=='none')look.beard='none'}")
rep("else if(k==='race'){look.race=v;", "else if(k==='race'){look.race=v;tdmClsFix();")
# poteri delle classi: ogni classe usa uno dei sei poteri del gioco base
for old in ['knight', 'mage', 'barb', 'paladin', 'archer', 'rogue']:
    a = f"look.cls==='{old}'"
    c = s.count(a)
    s = s.replace(a, f"perkOf(look)==='{old}'")
    print(f'potere {old}: {c} punti')
rep("tr('perk')[look.cls]", "tdmPerk(look.cls)")
rep("tr('perk')[v]", "tdmPerk(v)")

out = os.path.join(here, '..', 'terra.html')
open(out, 'w', encoding='utf-8').write(s)
print('scritto', out, len(s))

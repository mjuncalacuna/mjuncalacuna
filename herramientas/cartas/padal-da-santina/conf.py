_B=__import__('os').path.dirname(__file__)+'/'
_e=open(_B+'emblema.d').read().strip(); _r=open(_B+'rotulo.d').read().strip()
MAPS="https://www.google.com/maps/search/?api=1&query=Padal%20da%20Santi%C3%B1a%2C%20Avenida%20Santa%20Mar%C3%ADa%2020%2C%20Pontevedra"
C=dict(
 name="Padal da Santiña",
 desc="Carta de Padal da Santiña, en la Avenida Santa María, 20, Pontevedra. Cocina de brasa con guiños asiáticos y mexicanos, con alérgenos plato a plato.",
 fonts="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&family=Jost:wght@400;500;600&display=swap",
 serif='Oswald,"Arial Narrow",sans-serif', sans='Jost', num='Oswald,"Arial Narrow",sans-serif',
 vars=dict(paper="#F4F2EE",card="#FBFAF7",chip="#F1EEE8",ink="#17181A",muted="#4B4E52",faint="#66696D",
   line="#D6D2CA",line_soft="#E5E1DA",dots="#BDB8AF",head="#17181A",hero="#141517",hero2="#232528",cream="#EDE9E2",
   accent="#1F5566",accent_hover="#2B2E32",on_accent="#F3F8F9",gold="#B9CBD0"),
 symbols=f'''  <symbol id="emblema" viewBox="0 0 680 588"><path fill="currentColor" fill-rule="evenodd" d="{_e}"/></symbol>
  <symbol id="rotulo" viewBox="0 0 1132 396"><path fill="currentColor" fill-rule="evenodd" d="{_r}"/></symbol>''',
 hero_ghost='  <svg class="hero-ghost" viewBox="0 0 680 588" aria-hidden="true"><use href="#emblema"/></svg>',
 hero_mark='''    <svg class="hero-emblema" viewBox="0 0 680 588" aria-hidden="true"><use href="#emblema"/></svg>
    <h1 style="margin:0"><svg class="hero-mark" viewBox="0 0 1132 396" role="img" aria-label="Padal da Santiña"><use href="#rotulo"/></svg></h1>''',
 hero_addr=f'''    <p class="hero-addr">Avenida Santa María, 20 ·
      <a href="{MAPS}" target="_blank" rel="noopener" data-t="howTo">Cómo llegar</a></p>''',
 bar_mark='''    <svg class="bar-emblema" viewBox="0 0 680 588" aria-hidden="true"><use href="#emblema"/></svg>
    <span>Padal</span>''',
 foot_icon='  <svg class="foot-emblema" viewBox="0 0 680 588" aria-hidden="true"><use href="#emblema"/></svg>',
 contact=f'''      <a href="{MAPS}" target="_blank" rel="noopener">Avenida Santa María, 20 · 36002 Pontevedra</a>
      <a href="tel:+34986860939">986 86 09 39</a>
      <a href="mailto:padaldasantina@gmail.com">padaldasantina@gmail.com</a>
      <a href="https://www.instagram.com/padaldasantina/" target="_blank" rel="noopener">Instagram</a>''',
 favicon_svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#141517"/><svg x="6" y="8" width="52" height="45" viewBox="0 0 680 588"><path fill="#EDE9E2" fill-rule="evenodd" d="{_e}"/></svg></svg>',
 css='''.hero-emblema{width:clamp(96px,26vw,132px); height:auto; margin:0 auto 16px; color:var(--cream); display:block}
.hero-mark{width:min(270px,62vw)}
.hero-ghost{width:420px; right:-120px; top:-40px}
.bar-mark svg.bar-emblema{width:30px; height:26px; color:var(--ink)}
.bar-mark span{font-weight:500; letter-spacing:.18em; text-transform:uppercase; font-size:16px}
.foot-emblema{width:78px; height:auto; color:var(--cream)}
.foot-mark{font-weight:400; letter-spacing:.2em; text-transform:uppercase; font-size:22px}
.sec-head h2{font-weight:500; text-transform:uppercase; letter-spacing:.06em; font-size:clamp(28px,7vw,38px)}
.dish .h3{font-weight:500; text-transform:uppercase; letter-spacing:.07em; font-size:19px; line-height:1.25}
.sheet-head h3{font-weight:500; text-transform:uppercase; letter-spacing:.05em; font-size:24px; line-height:1.2}
.price{font-weight:500; font-size:17px; letter-spacing:.02em}
.dish .u,.sheet-head .u{text-transform:none; letter-spacing:0}''',
 tx='''const TX={
 es:{tagline:"Restaurante · Pontevedra",
   intro:(n,w)=>`Producto gallego a la brasa y al vapor, con guiños a Asia y a México. Toca un plato con foto para verlo en grande.`,
   introNoPh:(n,w)=>`Producto gallego a la brasa y al vapor, con guiños a Asia y a México.`},
 gl:{tagline:"Restaurante · Pontevedra",
   intro:(n,w)=>`Produto galego á brasa e ao vapor, con chiscadelas a Asia e a México. Toca un prato con foto para velo en grande.`,
   introNoPh:(n,w)=>`Produto galego á brasa e ao vapor, con chiscadelas a Asia e a México.`},
 en:{tagline:"Restaurant · Pontevedra",
   intro:(n,w)=>`Galician produce from the grill and the steamer, with nods to Asia and Mexico. Tap a dish with a photo to see it larger.`,
   introNoPh:(n,w)=>`Galician produce from the grill and the steamer, with nods to Asia and Mexico.`}
};''',
 fotos={'taco':('03',.5,.5),'chipirones':('05',.5,.5),'pulpo':('08',.5,.55),'costilla':('11',.5,.45),
        'noodles':('12',.5,.5),'croquetas':('13',.5,.5),'panbao':('14',.5,.55)},
 portada=('02',.5),
)

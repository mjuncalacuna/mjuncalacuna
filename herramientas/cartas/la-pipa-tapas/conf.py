import re
_d=open(__import__('os').path.dirname(__file__)+'/arcos.d').read().strip()
MAPS="https://www.google.com/maps/search/?api=1&query=La%20Pipa%20Tapas%2C%20Praza%20da%20Ferrer%C3%ADa%202%2C%20Pontevedra"
C=dict(
 name="La Pipa Tapas",
 desc="Carta de La Pipa Tapas, en la Praza da Ferrería, 2, Pontevedra. Tapas frías y calientes, tostas, platos para sentarse y postres, con alérgenos.",
 fonts="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;0,700;1,500&family=Outfit:wght@400;500;600&display=swap",
 serif='Lora,Georgia,"Times New Roman",serif', sans='Outfit', num='Outfit,"Helvetica Neue",Arial,sans-serif',
 vars=dict(paper="#F7F0E7",card="#FCF8F2",chip="#F8EFE4",ink="#1F1A16",muted="#57504A",faint="#6E655C",
   line="#DDCDBB",line_soft="#EBDFD1",dots="#CDB8A2",head="#2A1F18",hero="#2A1F18",hero2="#3D2C20",cream="#F3E7D8",
   accent="#9A4F27",accent_hover="#3D2C20",on_accent="#FFF6EE",gold="#D9A273"),
 symbols=f'  <symbol id="arcos" viewBox="0 0 1092 508"><path fill="currentColor" fill-rule="evenodd" d="{_d}"/></symbol>',
 hero_mark='''    <h1 class="hero-logo"><span class="w">La Pipa Tapas</span>
      <svg class="hero-arcos" viewBox="0 0 1092 508" aria-hidden="true"><use href="#arcos"/></svg></h1>''',
 hero_addr=f'''    <p class="hero-addr">Praza da Ferrería, 2 ·
      <a href="{MAPS}" target="_blank" rel="noopener" data-t="howTo">Cómo llegar</a></p>''',
 bar_mark='''    <svg class="bar-arcos" viewBox="0 0 1092 508" aria-hidden="true"><use href="#arcos"/></svg>
    <span>La Pipa</span>''',
 foot_icon='  <svg class="foot-arcos" viewBox="0 0 1092 508" aria-hidden="true"><use href="#arcos"/></svg>',
 contact=f'''      <a href="{MAPS}" target="_blank" rel="noopener">Praza da Ferrería, 2 · 36002 Pontevedra</a>
      <a href="mailto:info@lapipa.es">info@lapipa.es</a>
      <a href="https://www.instagram.com/lapipatapas/" target="_blank" rel="noopener">Instagram</a>''',
 favicon_svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#9A4F27"/><svg x="9" y="20" width="46" height="22" viewBox="0 0 1092 508"><path fill="#FFF3E6" fill-rule="evenodd" d="{_d}"/></svg></svg>',
 css='''.hero-logo{display:flex; flex-direction:column; align-items:center; gap:14px; margin:0}
.hero-logo .w{font-family:var(--sans); font-weight:500; font-size:clamp(17px,4.6vw,22px); letter-spacing:.34em;
  padding-left:.34em; text-transform:uppercase; color:var(--cream); line-height:1}
.hero-arcos{width:min(230px,54vw); height:auto; color:var(--brass)}
.bar-mark svg.bar-arcos{width:30px; height:14px; color:var(--wine)}
.foot-arcos{width:70px; height:auto; color:var(--brass); margin-top:4px}
.sec-head h2{letter-spacing:-.01em}''',
 tx='''const TX={
 es:{tagline:"Tapas · Pontevedra",
   intro:(n,w)=>`Tapas frías y calientes, tostas, platos para sentarse y postres en la Praza da Ferrería. Toca un plato con foto para verlo en grande.`,
   introNoPh:(n,w)=>`Tapas frías y calientes, tostas, platos para sentarse y postres en la Praza da Ferrería.`},
 gl:{tagline:"Tapas · Pontevedra",
   intro:(n,w)=>`Tapas frías e quentes, tostas, pratos para sentar e sobremesas na Praza da Ferrería. Toca un prato con foto para velo en grande.`,
   introNoPh:(n,w)=>`Tapas frías e quentes, tostas, pratos para sentar e sobremesas na Praza da Ferrería.`},
 en:{tagline:"Tapas · Pontevedra",
   intro:(n,w)=>`Cold and hot tapas, toasts, sit-down plates and desserts on Praza da Ferrería. Tap a dish with a photo to see it larger.`,
   introNoPh:(n,w)=>`Cold and hot tapas, toasts, sit-down plates and desserts on Praza da Ferrería.`}
};''',
 fotos={'pulpo':('04',.5,.42),'patatas':('06',.5,.5),'hamburguesa':('07',.5,.45),'minitostas':('09',.5,.5),
        'gildas':('10',.5,.72),'lacon':('13',.5,.5),'tpulpo':('05',.5,.4),'tlacon':('12',.5,.45),'tresquesos':('15',.45,.55)},
 portada=('02',.5),
)

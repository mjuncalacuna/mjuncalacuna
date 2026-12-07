MAPS="https://www.google.com/maps/search/?api=1&query=Hangar%20218%2C%20R%C3%BAa%20da%20Virxe%20do%20Cami%C3%B1o%207%2C%20Pontevedra"
C=dict(
 name="Hangar 218",
 desc="Carta de Hangar 218, en la Rúa da Virxe do Camiño, 7, Pontevedra. Hamburguesas de vaca calidad extra en tres tamaños, entrantes, ensaladas y postres, con alérgenos.",
 fonts="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow:wght@400;500;600&family=Barlow+Semi+Condensed:wght@600&display=swap",
 serif='"Alfa Slab One",Rockwell,Georgia,serif', sans='Barlow', num='"Barlow Semi Condensed",Barlow,Arial,sans-serif',
 vars=dict(paper="#F3F1EC",card="#FBFAF7",chip="#EFEDE7",ink="#1B2233",muted="#474D5A",faint="#5E6472",
   line="#D5D2CA",line_soft="#E4E1DA",dots="#B9B6AE",head="#1F2A44",hero="#1A2238",hero2="#26324F",cream="#F2EFE8",
   accent="#A83626",accent_hover="#26324F",on_accent="#F6F0E8",gold="#E7A341"),
 hero_mark='''    <h1 class="hero-word">Hangar <span>218</span></h1>
    <p class="hero-kick">Food lovers</p>''',
 hero_addr=f'''    <p class="hero-addr">Rúa da Virxe do Camiño, 7 ·
      <a href="{MAPS}" target="_blank" rel="noopener" data-t="howTo">Cómo llegar</a></p>''',
 bar_mark='''    <span class="bar-word">Hangar <b>218</b></span>''',
 foot_icon='  <span class="foot-badge" aria-hidden="true">218</span>',
 contact=f'''      <a href="{MAPS}" target="_blank" rel="noopener">Rúa da Virxe do Camiño, 7 · 36001 Pontevedra</a>
      <a href="tel:+34986101830">986 10 18 30</a>
      <a href="https://www.instagram.com/hangar218pontevedra/" target="_blank" rel="noopener">Instagram</a>''',
 favicon_svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1A2238"/><text x="32" y="42" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="26" fill="#E7A341">218</text></svg>',
 css='''.hero-word{font-family:var(--serif); font-weight:400; font-size:clamp(46px,13.5vw,84px); line-height:.95; margin:0;
  color:var(--cream); letter-spacing:.01em; text-transform:uppercase}
.hero-word span{color:var(--brass)}
.hero-kick{margin:12px 0 0; font-family:var(--num); font-weight:600; font-size:13px; letter-spacing:.42em; padding-left:.42em;
  text-transform:uppercase; color:var(--cream); opacity:.85}
.bar-mark .bar-word{font-family:var(--serif); font-weight:400; font-size:17px; text-transform:uppercase; letter-spacing:.02em; color:var(--green)}
.bar-mark .bar-word b{font-weight:400; color:var(--wine)}
@media(max-width:400px){ .bar-mark .bar-word{display:inline; font-size:15px} }
.foot-badge{display:grid; place-items:center; width:64px; height:64px; border-radius:50%; border:2px solid var(--brass);
  font-family:var(--serif); font-size:20px; color:var(--brass)}
.foot-mark{font-weight:400; text-transform:uppercase; font-size:24px}
.sec-head h2,.grp-h h3{font-weight:400; text-transform:uppercase; font-size:clamp(26px,7vw,36px); letter-spacing:.01em}
.dish .h3{font-weight:400; font-size:19px; letter-spacing:.01em; text-transform:uppercase; line-height:1.25}
.sheet-head h3{font-weight:400; text-transform:uppercase; font-size:23px; line-height:1.2}
.dish .u,.sheet-head .u{text-transform:none}
.price{font-size:16.5px}''',
 tx='''const TX={
 es:{tagline:"Hamburguesería · Pontevedra",
   intro:(n,w)=>`Hamburguesas de vaca calidad extra en tres tamaños, entrantes para compartir, ensaladas y postres, a un paso del Camino. Toca un plato con foto para verlo en grande.`,
   introNoPh:(n,w)=>`Hamburguesas de vaca calidad extra en tres tamaños, entrantes para compartir, ensaladas y postres, a un paso del Camino.`,
   burgerNote:"Tres tamaños: smash (80 g), mediana (165 g) y extra (350 g). Elige cómo te gusta la carne: al punto, poco hecha o pasada. Pan artesano o brioche, a tu elección.",
   premiumNote:"Una sola medida de 200 g. Pan artesano o brioche, a tu elección."},
 gl:{tagline:"Hamburguesaría · Pontevedra",
   intro:(n,w)=>`Hamburguesas de vaca calidade extra en tres tamaños, entrantes para compartir, ensaladas e sobremesas, a un paso do Camiño. Toca un prato con foto para velo en grande.`,
   introNoPh:(n,w)=>`Hamburguesas de vaca calidade extra en tres tamaños, entrantes para compartir, ensaladas e sobremesas, a un paso do Camiño.`,
   burgerNote:"Tres tamaños: smash (80 g), mediana (165 g) e extra (350 g). Escolle como che gusta a carne: ao punto, pouco feita ou pasada. Pan artesán ou brioche, ao teu gusto.",
   premiumNote:"Unha soa medida de 200 g. Pan artesán ou brioche, ao teu gusto."},
 en:{tagline:"Burgers · Pontevedra",
   intro:(n,w)=>`Premium beef burgers in three sizes, starters to share, salads and desserts, a step from the Camino. Tap a dish with a photo to see it larger.`,
   introNoPh:(n,w)=>`Premium beef burgers in three sizes, starters to share, salads and desserts, a step from the Camino.`,
   burgerNote:"Three sizes: smash (80 g), medium (165 g) and extra (350 g). Choose how you like your meat: medium, rare or well done. Artisan bread or brioche bun, your choice.",
   premiumNote:"One size, 200 g. Artisan bread or brioche bun, your choice."}
};''',
 fotos={'aros':('13',.5,.5),'peregrino':('14',.5,.8),'fatboy':('10',.5,.5),'sportster':('07',.5,.45),'b17':('09',.5,.42)},
 portada=('02',.5), portada_top=.22,
)

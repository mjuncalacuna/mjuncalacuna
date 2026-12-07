# Carta de ejemplo para la portada: Taberna Exemplo es un local inventado.
C=dict(
 name="Taberna Exemplo",
 desc="Carta de ejemplo de una taberna gallega inventada, para enseñar cómo queda una carta digital con alérgenos y tres idiomas.",
 fonts="https://fonts.googleapis.com/css2?family=Bitter:wght@500;600;700&family=Work+Sans:wght@400;500;600&display=swap",
 serif='Bitter,Georgia,serif', sans='"Work Sans"', num='Bitter,Georgia,serif',
 vars=dict(paper="#F4F1EB",card="#FBFAF7",chip="#EEEAE2",ink="#1E2326",muted="#4A4F53",faint="#62676B",
   line="#D6D1C7",line_soft="#E5E0D7",dots="#BBB5AA",head="#26313A",hero="#26313A",hero2="#334150",cream="#F1EDE5",
   accent="#B4442B",accent_hover="#26313A",on_accent="#FBF1EC",gold="#E0B45C"),
 hero_mark='''    <h1 class="hero-word">Taberna <span>Exemplo</span></h1>''',
 hero_addr='''    <p class="hero-addr">Un local inventado para enseñar la carta</p>''',
 bar_mark='''    <span class="bar-word">Taberna <b>Exemplo</b></span>''',
 foot_icon='  <span class="foot-badge" aria-hidden="true">TE</span>',
 contact='''      <span>Carta de ejemplo hecha por Ollo á Carta. Taberna Exemplo no es un local real.</span>''',
 favicon_svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#26313A"/><text x="32" y="42" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="26" fill="#E0B45C">TE</text></svg>',
 css='''.hero-word{font-family:var(--serif); font-weight:700; font-size:clamp(44px,12.5vw,78px); line-height:.98; margin:0; color:var(--cream); letter-spacing:-.01em}
.hero-word span{display:block; color:var(--brass); font-style:italic; font-weight:600}
.hero-kick{margin:14px 0 0; font-family:var(--sans); font-weight:500; font-size:13px; letter-spacing:.3em; padding-left:.3em;
  text-transform:uppercase; color:var(--cream); opacity:.8}
.bar-mark .bar-word{font-family:var(--serif); font-weight:700; font-size:17px; color:var(--green)}
.bar-mark .bar-word b{font-weight:600; font-style:italic; color:var(--wine)}
@media(max-width:400px){ .bar-mark .bar-word{display:inline; font-size:15px} }
.foot-badge{display:grid; place-items:center; width:64px; height:64px; border-radius:50%; border:2px solid var(--brass);
  font-family:var(--serif); font-weight:700; font-size:20px; color:var(--brass)}
.sec-head h2{font-weight:700; font-size:clamp(28px,7.5vw,38px)}
.dish .h3{font-weight:600; font-size:18.5px; line-height:1.25}
.sheet-head h3{font-weight:700; font-size:23px; line-height:1.2}
.price{font-weight:600; font-size:16.5px}''',
 tx='''const TX={
 es:{tagline:"Taberna gallega · Carta de ejemplo",
   intro:(n,w)=>`Cocina gallega de siempre para compartir. Marca lo que no puedes comer y la carta te dice al momento qué puedes pedir.`,
   introNoPh:(n,w)=>`Cocina gallega de siempre para compartir. Marca lo que no puedes comer y la carta te dice al momento qué puedes pedir.`},
 gl:{tagline:"Taberna galega · Carta de exemplo",
   intro:(n,w)=>`Cociña galega de sempre para compartir. Marca o que non podes comer e a carta dite no momento que podes pedir.`,
   introNoPh:(n,w)=>`Cociña galega de sempre para compartir. Marca o que non podes comer e a carta dite no momento que podes pedir.`},
 en:{tagline:"Galician tavern · Sample menu",
   intro:(n,w)=>`Classic Galician food to share. Tick what you can't eat and the menu shows you straight away what you can order.`,
   introNoPh:(n,w)=>`Classic Galician food to share. Tick what you can't eat and the menu shows you straight away what you can order.`}
};''',
 fotos={},
)

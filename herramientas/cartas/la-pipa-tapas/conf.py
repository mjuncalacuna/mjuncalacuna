_d=open(__import__('os').path.dirname(__file__)+'/arcos.d').read().strip()
MAPS="https://www.google.com/maps/search/?api=1&query=La%20Pipa%20Tapas%2C%20Praza%20da%20Ferrer%C3%ADa%202%2C%20Pontevedra"
C=dict(
 name="La Pipa Tapas",
 desc="Carta de La Pipa Tapas, en la Praza da Ferrería, 2, Pontevedra. Tapas frías y calientes, tostas, platos para sentarse y postres, con alérgenos.",
 fonts="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;1,500&family=Outfit:wght@400;500&display=swap",
 symbols=f'  <symbol id="arcos" viewBox="0 0 1092 508"><path fill="currentColor" fill-rule="evenodd" d="{_d}"/></symbol>',
 favicon_svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#9A4F27"/><svg x="9" y="20" width="46" height="22" viewBox="0 0 1092 508"><path fill="#FFF3E6" fill-rule="evenodd" d="{_d}"/></svg></svg>',
 noche=dict(
  calle="Praza da Ferrería, 2", direccion="Praza da Ferrería, 2 · 36002 Pontevedra",
  ig="lapipatapas", correo="info@lapipa.es", maps=MAPS,
  lema=("Tapas frías y calientes, tostas, platos para sentarse y postres en la Praza da Ferrería.",
        "Tapas frías e quentes, tostas, pratos para sentar e sobremesas na Praza da Ferrería.",
        "Cold and hot tapas, toasts, sit-down plates and desserts on Praza da Ferrería."),
  marca='<svg class="m-arcos" viewBox="0 0 1092 508" aria-hidden="true"><use href="#arcos"/></svg><span class="m-word">La Pipa<small>Tapas</small></span>',
  pie='<svg class="p-arcos" viewBox="0 0 1092 508" aria-hidden="true"><use href="#arcos"/></svg>',
  tema=dict(bg="#15100D", bg2="#201813", ink="#F5EDE3", mut="#B6A898", acc="#E3A56E", warn="#FF9F86",
    head="Lora,Georgia,serif", body="Outfit,system-ui,sans-serif", mayus=False, hw=600)),
 fotos={'pulpo':('04',.5,.42),'patatas':('06',.5,.5),'hamburguesa':('07',.5,.45),'minitostas':('09',.5,.5),
        'gildas':('10',.5,.72),'lacon':('13',.5,.5),'tpulpo':('05',.5,.4),'tlacon':('12',.5,.45),'tresquesos':('15',.45,.55)},
 portada=('02',.5),
)

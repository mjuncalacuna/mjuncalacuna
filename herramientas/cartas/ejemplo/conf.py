# Carta de ejemplo para la portada: Taberna Ejemplo es un local inventado.
C = dict(idiomas="español e inglés", 
 name="Taberna Ejemplo",
 desc="Carta de ejemplo de una taberna inventada, para enseñar cómo queda una carta digital con alérgenos y en varios idiomas.",
fonts="https://fonts.googleapis.com/css2?family=Bitter:ital,wght@0,600;0,700;1,600&family=Work+Sans:wght@400;500&display=swap",
 favicon_svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#141A20"/><text x="32" y="42" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="26" fill="#E0B45C">TE</text></svg>',
 css='''.m-te{font:700 27px/1 var(--head); color:var(--ink)}.m-te b{font-weight:600; font-style:italic; color:var(--acc)}
footer .m-te{display:block; font-size:30px; margin:0 auto 14px}
.cred{max-width:36ch; margin:16px auto 0; font-size:12.5px; line-height:1.5}.cred summary{cursor:pointer; color:var(--ink)}
.cred p{margin:8px 0 0}.cred a{color:inherit}''',
 noche=dict(
  langs=["es", "en"],
  calle=("Un local inventado para enseñar la carta", "Un local inventado para enseñar la carta", "A made-up place to show the menu"),
  direccion=("Taberna Ejemplo no es un local real: es una carta de ejemplo hecha por Manuel Juncal.",
             "Taberna Ejemplo no es un local real: es una carta de ejemplo hecha por Manuel Juncal.",
             "Taberna Ejemplo is not a real place: it is a sample menu made by Manuel Juncal."),
  lema=("Tapas y platos de siempre para compartir. Marca lo que no puedes comer y la carta te dice qué puedes pedir.",
        "Tapas y platos de siempre para compartir. Marca lo que no puedes comer y la carta te dice qué puedes pedir.",
        "Classic Spanish tapas and dishes to share. Tick what you can't eat and the menu shows what you can order."),
  marca='<span class="m-te">Taberna <b>Ejemplo</b></span>',
  pie='''<span class="m-te">Taberna <b>Ejemplo</b></span><details class="cred"><summary>Fotos de Wikimedia Commons</summary><p><a href="https://commons.wikimedia.org/wiki/File:InteriorTaberna-Antonio_S%C3%A1nchez.jpg" target="_blank" rel="noopener">local</a>: Tamorlan (CC BY 3.0), <a href="https://commons.wikimedia.org/wiki/File:Croquetas_Caseras_(7068664101).jpg" target="_blank" rel="noopener">croquetas</a>: Jonathan Pincas (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Patatas_bravas_madrid_(cropped).jpg" target="_blank" rel="noopener">bravas</a>: Krista (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Pimientos_de_Padr%C3%B3n..._de_Mallorca.jpg" target="_blank" rel="noopener">pimientos</a>: Joselu Blanco (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Tortilla_Espa%C3%B1ola.jpg" target="_blank" rel="noopener">tortilla</a>: Juan Emilio Prades Bel (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Raci%C3%B3n_de_pulpo_a_feira_en_Vigo.jpg" target="_blank" rel="noopener">pulpo</a>: Dylanmonch vigo (CC BY-SA 3.0), <a href="https://commons.wikimedia.org/wiki/File:Calamares_fritos_11-2012_-_juantiagues.jpg" target="_blank" rel="noopener">calamares</a>: juantiagues (CC BY-SA 2.0), <a href="https://commons.wikimedia.org/wiki/File:Gambas_al_ajillo.jpg" target="_blank" rel="noopener">gambas</a>: Javier Lastras (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Basque-style_cheesecake_in_Pepito,_Tokyo.jpg" target="_blank" rel="noopener">tarta</a>: さえぼー (CC BY-SA 4.0)</p></details>''',
  tema=dict(bg="#101418", bg2="#182027", ink="#F1EDE5", mut="#A7ADB2", acc="#E0B45C", warn="#FF9C86",
    head="Bitter,Georgia,serif", body='"Work Sans",system-ui,sans-serif', mayus=False, hw=700)),
 fotos={'croquetas':('02',.5,.5),'bravas':('03',.5,.5),'pimientos':('04',.5,.5),'tortilla':('05',.5,.5),'pulpo':('06',.5,.5),
        'calamares':('07',.5,.5),'gambas':('08',.5,.5),'tarta':('09',.5,.5)},
 portada=('01',.5),
)

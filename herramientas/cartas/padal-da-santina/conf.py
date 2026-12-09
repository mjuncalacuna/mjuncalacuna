_B=__import__('os').path.dirname(__file__)+'/'
_e=open(_B+'emblema.d').read().strip(); _r=open(_B+'rotulo.d').read().strip()
MAPS="https://www.google.com/maps/search/?api=1&query=Padal%20da%20Santi%C3%B1a%2C%20Avenida%20Santa%20Mar%C3%ADa%2020%2C%20Pontevedra"
C=dict(
 name="Padal da Santiña",
 desc="Carta de Padal da Santiña, en la Avenida Santa María, 20, Pontevedra. Cocina de brasa con guiños asiáticos y mexicanos, con alérgenos plato a plato.",
 fonts="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&family=Jost:wght@400;500&display=swap",
 symbols=f'''  <symbol id="emblema" viewBox="0 0 680 588"><path fill="currentColor" fill-rule="evenodd" d="{_e}"/></symbol>
  <symbol id="rotulo" viewBox="0 0 1132 396"><path fill="currentColor" fill-rule="evenodd" d="{_r}"/></symbol>''',
 favicon_svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#141517"/><svg x="6" y="8" width="52" height="45" viewBox="0 0 680 588"><path fill="#EDE9E2" fill-rule="evenodd" d="{_e}"/></svg></svg>',
 noche=dict(
  calle="Avenida Santa María, 20", direccion="Avenida Santa María, 20 · 36002 Pontevedra",
  tel="986 86 09 39", telHref="tel:+34986860939", ig="padaldasantina", maps=MAPS,
  lema=("Producto gallego a la brasa y al vapor, con guiños a Asia y a México.",
        "Produto galego á brasa e ao vapor, con chiscadelas a Asia e a México.",
        "Galician produce from the grill and the steamer, with nods to Asia and Mexico."),
  marca='<svg class="m-em" viewBox="0 0 680 588" aria-hidden="true"><use href="#emblema"/></svg><svg class="m-rot" viewBox="0 0 1132 396" role="img" aria-label="Padal da Santiña"><use href="#rotulo"/></svg>',
  pie='<svg class="p-em" viewBox="0 0 680 588" aria-hidden="true"><use href="#emblema"/></svg>',
  tema=dict(bg="#0E0F10", bg2="#17191A", ink="#F1EEE8", mut="#A9A59D", acc="#93C4CF", warn="#FFA08E",
    head='Oswald,"Arial Narrow",sans-serif', body="Jost,system-ui,sans-serif", mayus=True, hw=500)),
 fotos={'taco':('03',.5,.5),'chipirones':('05',.5,.5),'pulpo':('08',.5,.55),'costilla':('11',.5,.45),
        'noodles':('12',.5,.5),'croquetas':('13',.5,.5),'panbao':('14',.5,.55)},
 portada=('02',.5),
)

/* Datos de cada local para los prototipos «Escaparate de noche»: contacto, lema, marca y tema de color. */
const LOCALES = {
  padal: {
    dir: '../../../../web/padal-da-santina/', nombre: 'Padal da Santiña',
    direccion: 'Avenida Santa María, 20 · 36002 Pontevedra', calle: 'Avenida Santa María, 20',
    tel: '986 86 09 39', telHref: 'tel:+34986860939', ig: 'padaldasantina',
    maps: 'https://www.google.com/maps/search/?api=1&query=Padal%20da%20Santi%C3%B1a%2C%20Avenida%20Santa%20Mar%C3%ADa%2020%2C%20Pontevedra',
    lema: L('Producto gallego a la brasa y al vapor, con guiños a Asia y a México.',
            'Produto galego á brasa e ao vapor, con chiscadelas a Asia e a México.',
            'Galician produce from the grill and the steamer, with nods to Asia and Mexico.'),
    marca: '<svg class="m-em" viewBox="0 0 680 588" aria-hidden="true"><use href="#emblema"/></svg><svg class="m-rot" viewBox="0 0 1132 396" role="img" aria-label="Padal da Santiña"><use href="#rotulo"/></svg>',
    pie: '<svg class="p-em" viewBox="0 0 680 588" aria-hidden="true"><use href="#emblema"/></svg>',
    tema: { bg: '#0E0F10', bg2: '#17191A', ink: '#F1EEE8', mut: '#A9A59D', acc: '#93C4CF', warn: '#FFA08E',
      head: 'Oswald,"Arial Narrow",sans-serif', body: 'Jost,system-ui,sans-serif', mayus: true, hw: 500 }
  },
  pipa: {
    dir: '../../../../web/la-pipa-tapas/', nombre: 'La Pipa Tapas',
    direccion: 'Praza da Ferrería, 2 · 36002 Pontevedra', calle: 'Praza da Ferrería, 2',
    tel: '', telHref: '', ig: 'lapipatapas', correo: 'info@lapipa.es',
    maps: 'https://www.google.com/maps/search/?api=1&query=La%20Pipa%20Tapas%2C%20Praza%20da%20Ferrer%C3%ADa%202%2C%20Pontevedra',
    lema: L('Tapas frías y calientes, tostas, platos para sentarse y postres en la Praza da Ferrería.',
            'Tapas frías e quentes, tostas, pratos para sentar e sobremesas na Praza da Ferrería.',
            'Cold and hot tapas, toasts, sit-down plates and desserts on Praza da Ferrería.'),
    marca: '<svg class="m-arcos" viewBox="0 0 1092 508" aria-hidden="true"><use href="#arcos"/></svg><span class="m-word">La Pipa<small>Tapas</small></span>',
    pie: '<svg class="p-arcos" viewBox="0 0 1092 508" aria-hidden="true"><use href="#arcos"/></svg>',
    tema: { bg: '#15100D', bg2: '#201813', ink: '#F5EDE3', mut: '#B6A898', acc: '#E3A56E', warn: '#FF9F86',
      head: 'Lora,Georgia,serif', body: 'Outfit,system-ui,sans-serif', mayus: false, hw: 600 }
  },
  hangar: {
    dir: '../../../../web/hangar-218/', nombre: 'Hangar 218',
    direccion: 'Rúa da Virxe do Camiño, 7 · 36001 Pontevedra', calle: 'Rúa da Virxe do Camiño, 7',
    tel: '986 10 18 30', telHref: 'tel:+34986101830', ig: 'hangar218pontevedra',
    maps: 'https://www.google.com/maps/search/?api=1&query=Hangar%20218%2C%20R%C3%BAa%20da%20Virxe%20do%20Cami%C3%B1o%207%2C%20Pontevedra',
    lema: L('Hamburguesas de vaca calidad extra en tres tamaños, entrantes para compartir, ensaladas y postres, a un paso del Camino.',
            'Hamburguesas de vaca calidade extra en tres tamaños, entrantes para compartir, ensaladas e sobremesas, a un paso do Camiño.',
            'Premium beef burgers in three sizes, starters to share, salads and desserts, a step from the Camino.'),
    marca: '<span class="m-hangar">Hangar <b>218</b></span>',
    pie: '<span class="m-hangar">Hangar <b>218</b></span>',
    notas: {
      burgers: L('Tres tamaños: smash (80 g), mediana (165 g) y extra (350 g). Elige el punto de la carne y pan artesano o brioche.',
                 'Tres tamaños: smash (80 g), mediana (165 g) e extra (350 g). Escolle o punto da carne e pan artesán ou brioche.',
                 'Three sizes: smash (80 g), medium (165 g) and extra (350 g). Choose how you like the meat, artisan bread or brioche.'),
      premium: L('Una sola medida de 200 g. Pan artesano o brioche, a tu elección.', 'Unha soa medida de 200 g. Pan artesán ou brioche, ao teu gusto.', 'One size, 200 g. Artisan bread or brioche bun, your choice.')
    },
    tema: { bg: '#0C1220', bg2: '#151C2D', ink: '#F2F0EA', mut: '#A4AABA', acc: '#F0A848', warn: '#FF9C8A',
      head: '"Alfa Slab One",Rockwell,Georgia,serif', body: 'Barlow,system-ui,sans-serif', mayus: true, hw: 400, indfs: '21px', shfs: '18px' }
  }
};
const LOCAL = Object.assign({ dir: '', layout: CFG.layout }, LOCALES[CFG.local]);

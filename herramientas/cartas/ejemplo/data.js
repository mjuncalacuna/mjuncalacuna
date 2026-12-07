/* ====== carta de ejemplo: Taberna Exemplo es un local inventado ======
   al:[] = sin alérgenos declarados por la cocina; p:null = según mercado */
const L = (es,gl,en)=>({es,gl,en});
const D = {
  /* para picar */
  pementos:{ n:L("Pimientos de Padrón","Pementos de Padrón","Padrón peppers"), p:7.5,
    d:L("Fritos en aceite de oliva, con sal en escamas. Unos pican y otros no.","Fritidos en aceite de oliva, con sal en escamas. Uns pican e outros non.","Fried in olive oil with flaky salt. Some are hot and some are not."), al:[] },
  croquetas:{ n:L("Croquetas de jamón","Croquetas de xamón","Ham croquettes"), u:L("8 uds.","8 u.","8 pcs"), p:10,
    d:L("Caseras, con bechamel de leche fresca y jamón ibérico.","Caseiras, con bechamel de leite fresco e xamón ibérico.","Homemade, with fresh-milk béchamel and Iberian ham."), al:["gluten","huevo","lacteos"] },
  tortilla:{ n:L("Tortilla de Betanzos","Tortilla de Betanzos","Betanzos-style omelette"), p:12,
    d:L("Jugosa, con huevos camperos y patata del país. Para dos.","Zumarenta, con ovos de galiñas da casa e pataca do país. Para dous.","Soft and runny, with free-range eggs and local potatoes. Serves two."), al:["huevo"] },
  empanada:{ n:L("Empanada de zamburiñas","Empanada de zamburiñas","Queen scallop pie"), u:L("Ración","Ración","Portion"), p:9,
    d:L("Masa de maíz hecha en casa, con zamburiñas y sofrito de cebolla.","Masa de millo feita na casa, con zamburiñas e refogado de cebola.","Homemade cornmeal pastry with queen scallops and slow-cooked onion."), al:["gluten","huevo","moluscos"] },
  quesos:{ n:L("Tabla de quesos gallegos","Táboa de queixos galegos","Galician cheese board"), p:14,
    d:L("Tetilla, Arzúa-Ulloa, San Simón da Costa y Cebreiro, con membrillo y nueces.","Tetilla, Arzúa-Ulloa, San Simón da Costa e Cebreiro, con marmelo e noces.","Tetilla, Arzúa-Ulloa, San Simón da Costa and Cebreiro, with quince paste and walnuts."), al:["lacteos","frutos"] },
  /* do mar */
  pulpo:{ n:L("Pulpo á feira","Polbo á feira","Galician-style octopus"), p:18,
    d:L("Con aceite de oliva, sal gorda y pimentón, sobre cachelos.","Con aceite de oliva, sal grosa e pemento, sobre cachelos.","With olive oil, coarse salt and paprika, on boiled potatoes."), al:["moluscos"] },
  zamburinas:{ n:L("Zamburiñas a la plancha","Zamburiñas á prancha","Grilled queen scallops"), u:L("12 uds.","12 u.","12 pcs"), p:16,
    d:L("Con ajada de ajo y perejil.","Con allada de allo e perexil.","With garlic and parsley oil."), al:["moluscos"] },
  mejillones:{ n:L("Mejillones al vapor","Mexillóns ao vapor","Steamed mussels"), p:9,
    d:L("De las rías, con laurel y limón.","Das rías, con loureiro e limón.","From the Galician rías, with bay leaf and lemon."), al:["moluscos"] },
  merluza:{ n:L("Merluza a la gallega","Pescada á galega","Galician-style hake"), p:19,
    d:L("Lomo de merluza de pincho con cachelos, ajada y pimentón.","Lombo de pescada de pincho con cachelos, allada e pemento.","Line-caught hake loin with potatoes, garlic oil and paprika."), al:["pescado"] },
  percebes:{ n:L("Percebes","Percebes","Goose barnacles"), u:L("200 g","200 g","200 g"), p:null,
    d:L("Cocidos al momento, con agua de mar.","Cocidos no momento, con auga de mar.","Cooked to order in seawater."), al:["crustaceos"] },
  /* da terra */
  raxo:{ n:L("Raxo con patatas","Raxo con patacas","Marinated pork with chips"), p:12,
    d:L("Lomo de cerdo adobado con ajo, pimentón y vino blanco, con patatas fritas caseras.","Lombo de porco adobado con allo, pemento e viño branco, con patacas fritidas caseiras.","Pork loin marinated in garlic, paprika and white wine, with homemade chips."), al:["sulfitos"] },
  lacon:{ n:L("Lacón con grelos","Lacón con grelos","Pork shoulder with turnip greens"), p:15,
    d:L("Con cachelos y chorizo, como en el entroido.","Con cachelos e chourizo, como no entroido.","With boiled potatoes and chorizo, as at carnival time."), al:[] },
  churrasco:{ n:L("Churrasco de ternera gallega","Churrasco de tenreira galega","Galician veal ribs"), p:16,
    d:L("A la brasa, con patatas fritas y pimientos.","Á brasa, con patacas fritidas e pementos.","Chargrilled, with chips and peppers."), al:[] },
  entrecot:{ n:L("Entrecot de vaca vieja","Entrecot de vaca vella","Aged beef sirloin"), u:L("400 g","400 g","400 g"), p:26,
    d:L("Madurado treinta días, a la brasa y con sal en escamas.","Madurado trinta días, á brasa e con sal en escamas.","Aged thirty days, chargrilled, with flaky salt."), al:[] },
  /* sobremesas */
  tarta:{ n:L("Tarta de Santiago","Torta de Santiago","Santiago almond cake"), p:5.5,
    d:L("De almendra, como la de siempre. Sin gluten.","De améndoa, como a de sempre. Sen glute.","The classic almond cake. Gluten-free."), al:["huevo","frutos"] },
  filloas:{ n:L("Filloas con crema","Filloas con crema","Galician crêpes with custard"), u:L("2 uds.","2 u.","2 pcs"), p:5.5,
    d:L("Rellenas de crema pastelera, con un toque de licor café.","Recheas de crema pasteleira, cun toque de licor café.","Filled with custard and a dash of coffee liqueur."), al:["gluten","huevo","lacteos"] },
  requeixo:{ n:L("Requesón con miel","Requeixo con mel","Fresh curd cheese with honey"), p:5,
    d:L("Requesón fresco con miel de castaño.","Requeixo fresco con mel de castiñeiro.","Fresh curd cheese with chestnut honey."), al:["lacteos"] }
};
const MENU = [
  { id:"picar", kind:"dishes", name:L("Para picar","Para petiscar","To share"), ids:["pementos","croquetas","tortilla","empanada","quesos"] },
  { id:"mar", kind:"dishes", name:L("Del mar","Do mar","From the sea"), ids:["pulpo","zamburinas","mejillones","merluza","percebes"] },
  { id:"terra", kind:"dishes", name:L("De la tierra","Da terra","From the land"), ids:["raxo","lacon","churrasco","entrecot"] },
  { id:"postres", kind:"dishes", name:L("Postres","Sobremesas","Desserts"), ids:["tarta","filloas","requeixo"] }
];
/* sin foto de portada: portada tipográfica */
const HERO_IMG = "";

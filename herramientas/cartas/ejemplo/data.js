/* ====== carta de ejemplo: Taberna Ejemplo es un local inventado ======
   al:[] = sin alérgenos declarados por la cocina; p:null = según mercado.
   Solo se enseñan español e inglés: el gallego repite el español y su botón está oculto. */
const L = (es,gl,en)=>({es,gl,en});
const E = (es,en)=>L(es,es,en);
const D = {
  /* para picar */
  jamon:{ n:E("Jamón ibérico de bellota","Acorn-fed Iberian ham"), u:E("100 g","100 g"), p:22,
    d:E("Cortado a cuchillo, con pan de cristal y tomate.","Hand-carved, with crispy bread and tomato."), al:["gluten"] },
  croquetas:{ img:"img/croquetas.webp", n:E("Croquetas de jamón","Ham croquettes"), u:E("8 uds.","8 pcs"), p:10,
    d:E("Caseras, con bechamel de leche fresca.","Homemade, with fresh-milk béchamel."), al:["gluten","huevo","lacteos"] },
  bravas:{ img:"img/bravas.webp", n:E("Patatas bravas","Patatas bravas"), p:6.5,
    d:E("Con salsa brava picante y alioli.","With spicy brava sauce and aioli."), al:["huevo"] },
  pimientos:{ img:"img/pimientos.webp", n:E("Pimientos de Padrón","Padrón peppers"), p:7,
    d:E("Fritos en aceite de oliva, con sal en escamas. Unos pican y otros no.","Fried in olive oil with flaky salt. Some are hot and some are not."), al:[] },
  ensaladilla:{ n:E("Ensaladilla rusa","Russian salad"), p:8,
    d:E("Con ventresca de bonito y mayonesa casera.","With tuna belly and homemade mayonnaise."), al:["huevo","pescado"] },
  tortilla:{ img:"img/tortilla.webp", n:E("Tortilla de patata","Spanish omelette"), p:9,
    d:E("Jugosa, con cebolla. Para dos.","Soft and runny, with onion. Serves two."), al:["huevo"] },
  /* del mar */
  pulpo:{ img:"img/pulpo.webp", n:E("Pulpo a la gallega","Galician-style octopus"), p:18,
    d:E("Con aceite de oliva, sal gorda y pimentón, sobre patata cocida.","With olive oil, coarse salt and paprika, on boiled potatoes."), al:["moluscos"] },
  calamares:{ img:"img/calamares.webp", n:E("Calamares a la andaluza","Fried squid"), p:12,
    d:E("Rebozados en harina y fritos al momento, con limón.","Dusted in flour and fried to order, with lemon."), al:["gluten","moluscos"] },
  gambas:{ img:"img/gambas.webp", n:E("Gambas al ajillo","Garlic prawns"), p:14,
    d:E("En cazuela de barro, con ajo y guindilla.","Sizzling in a clay dish with garlic and chilli."), al:["crustaceos"] },
  boquerones:{ n:E("Boquerones en vinagre","Anchovies in vinegar"), p:8,
    d:E("Marinados en casa, con ajo y perejil.","Marinated in house, with garlic and parsley."), al:["pescado","sulfitos"] },
  gamba:{ n:E("Gamba roja a la plancha","Grilled red prawns"), u:E("200 g","200 g"), p:null,
    d:E("Con sal gorda, recién hecha.","With coarse salt, cooked to order."), al:["crustaceos"] },
  /* de la tierra */
  secreto:{ n:E("Secreto ibérico a la brasa","Chargrilled Iberian pork"), p:17,
    d:E("Con patatas panaderas y pimientos asados.","With sliced roast potatoes and roasted peppers."), al:[] },
  rabo:{ n:E("Rabo de toro estofado","Braised oxtail"), p:19,
    d:E("Guisado lento al vino tinto, con puré de patata.","Slow-cooked in red wine, with mashed potato."), al:["apio","lacteos","sulfitos"] },
  albondigas:{ n:E("Albóndigas en salsa","Meatballs in sauce"), p:11,
    d:E("De ternera y cerdo, en salsa de tomate casera.","Beef and pork, in homemade tomato sauce."), al:["gluten","huevo","apio"] },
  entrecot:{ n:E("Entrecot de vaca madurada","Aged beef sirloin"), u:E("400 g","400 g"), p:26,
    d:E("A la brasa, con sal en escamas.","Chargrilled, with flaky salt."), al:[] },
  /* postres */
  tarta:{ img:"img/tarta.webp", n:E("Tarta de queso al horno","Baked cheesecake"), p:6,
    d:E("Cremosa por dentro, con base de galleta.","Creamy inside, on a biscuit base."), al:["gluten","huevo","lacteos"] },
  torrija:{ n:E("Torrija caramelizada","Caramelised French toast"), p:6,
    d:E("Con helado de vainilla.","With vanilla ice cream."), al:["gluten","huevo","lacteos"] },
  crema:{ n:E("Crema catalana","Crema catalana"), p:5.5,
    d:E("Con azúcar quemado al momento.","With sugar caramelised to order."), al:["huevo","lacteos"] }
};
const MENU = [
  { id:"picar", kind:"dishes", name:E("Para picar","To share"), ids:["jamon","croquetas","bravas","pimientos","ensaladilla","tortilla"] },
  { id:"mar", kind:"dishes", name:E("Del mar","From the sea"), ids:["pulpo","calamares","gambas","boquerones","gamba"] },
  { id:"tierra", kind:"dishes", name:E("De la tierra","From the land"), ids:["secreto","rabo","albondigas","entrecot"] },
  { id:"postres", kind:"dishes", name:E("Postres","Desserts"), ids:["tarta","torrija","crema"] }
];
/* sin foto de portada: portada tipográfica */
const HERO_IMG = "img/portada.webp";

/* ====== carta: platos (nombre, unidades, precio, descripción, alérgenos declarados, foto) ======
   al:null = la cocina no ha declarado alérgenos; p:null = precio según mercado; img: foto del plato */
const L = (es,gl,en)=>({es,gl,en});
const D = {
  /* fríos */
  salmon:{ n:L("Ensalada de salmón y queso de cabra","Ensalada de salmón e queixo de cabra","Salmon and goat's cheese salad"), p:15, al:["pescado","lacteos","sesamo"] },
  burrata:{ n:L("Ensalada de burrata y tomatitos ecológicos","Ensalada de burrata e tomatiños ecolóxicos","Burrata and organic cherry tomato salad"), p:15, al:["lacteos","sesamo"] },
  gildas:{ img:"img/gildas.webp", n:L("Gildas de anchoa con chips","Gildas de anchoa con chips","Anchovy gildas with crisps"), u:L("5 uds.","5 u.","5 pcs"), p:12.5, al:["pescado"] },
  pate:{ n:L("Paté de bogavante con coulis de mango","Paté de lumbrigante con coulis de mango","Lobster pâté with mango coulis"), p:10, al:["gluten","crustaceos","huevo","pescado","lacteos"] },
  minitostas:{ img:"img/minitostas.webp", n:L("Minitostas de anchoa","Minitostas de anchoa","Anchovy mini toasts"), p:14,
    d:L("Con crema de queso y confitura de tomate.","Con crema de queixo e confeitura de tomate.","With cream cheese and tomato jam."),
    al:["gluten","pescado","lacteos"] },
  ensaladilla:{ n:L("Ensaladilla de gambas","Ensaladilla de gambas","Prawn Russian salad"), p:16, al:["crustaceos","pescado"] },
  nachos:{ n:L("Nachos con guacamole","Nachos con guacamole","Nachos with guacamole"), p:8, al:["gluten"] },
  lacon:{ img:"img/lacon.webp", n:L("Lacón a feira","Lacón á feira","Lacón «á feira»"), p:8,
    d:L(null,null,"Galician cured pork shoulder with paprika and olive oil."), al:null },
  jamon:{ n:L("Jamón ibérico de cebo","Xamón ibérico de cebo","Iberian ham (cebo)"), u:L("100 g","100 g","100 g"), p:18, al:null },
  /* tapas */
  pulpo:{ img:"img/pulpo.webp", n:L("Pulpo a la gallega","Polbo á galega","Galician-style octopus"), p:16, al:["pescado"] },
  oreja:{ n:L("Oreja á feira","Orella á feira","Pig's ear «á feira»"), p:12,
    d:L(null,null,"With paprika and olive oil."), al:null },
  gambon:{ n:L("Colas de gambón y mejillón al ajillo","Colas de gambón e mexillón ao allo","Prawn tails and mussels in garlic"), p:12, al:["crustaceos","moluscos"] },
  patatas:{ img:"img/patatas.webp", n:L("Patatas especiadas con dos salsas","Patacas especiadas con dúas salsas","Spiced potatoes with two sauces"), p:8, al:["gluten","lacteos"] },
  zorza:{ n:L("Cazuela de zorza con patata paja","Cazola de zorza con pataca palla","Zorza casserole with straw potatoes"), p:14,
    d:L(null,null,"Zorza: paprika-marinated minced pork."), al:["gluten"] },
  chorizos:{ n:L("Chorizos al infierno","Chourizos ao inferno","Flambéed chorizo"), p:8, al:null },
  alitas:{ n:L("Alitas de pollo tex-mex con spicy chicken sauce","Aliñas de polo tex-mex con spicy chicken sauce","Tex-Mex chicken wings with spicy chicken sauce"), p:12, al:["huevo"] },
  /* del pan */
  hamburguesa:{ img:"img/hamburguesa.webp", n:L("Hamburguesa de ternera","Hamburguesa de tenreira","Beef burger"), p:16,
    d:L("Pan rústico, queso tetilla, cebolla caramelizada y baconesa.","Pan rústico, queixo tetilla, cebola caramelizada e baconesa.","Rustic bun, tetilla cheese, caramelised onion and bacon mayo."),
    al:["gluten","huevo","lacteos","sulfitos"] },
  empzamb:{ n:L("Empanada de zamburiñas","Empanada de zamburiñas","Queen scallop empanada"), p:12, al:["gluten","moluscos"] },
  emphoj:{ n:L("Empanada de hojaldre de jamón y queso","Empanada de follado de xamón e queixo","Ham and cheese puff-pastry empanada"), p:10, al:["gluten","lacteos"] },
  empanadillas:{ n:L("Mini empanadillas de pizza","Mini empanadiñas de pizza","Mini pizza pasties"), u:L("6 uds.","6 u.","6 pcs"), p:12, al:["gluten","lacteos"] },
  cebreiro:{ n:L("Tosta de queso O Cebreiro con miel","Tosta de queixo O Cebreiro con mel","O Cebreiro cheese toast with honey"), p:12, al:["gluten","lacteos","sesamo"] },
  caprese:{ n:L("Tosta caprese","Tosta caprese","Caprese toast"), p:12, al:["gluten","lacteos"] },
  tpulpo:{ img:"img/tpulpo.webp", n:L("Tosta de pulpo y tetilla","Tosta de polbo e tetilla","Octopus and tetilla cheese toast"), p:13, al:["gluten","lacteos"] },
  tjamon:{ n:L("Tosta de jamón y tomate","Tosta de xamón e tomate","Ham and tomato toast"), p:10, al:["gluten"] },
  tasado:{ n:L("Tosta de jamón asado y tetilla","Tosta de xamón asado e tetilla","Roast ham and tetilla cheese toast"), p:10, al:["gluten","lacteos"] },
  tlacon:{ img:"img/tlacon.webp", n:L("Tosta de lacón y tetilla","Tosta de lacón e tetilla","Lacón and tetilla cheese toast"), p:10, al:["gluten","lacteos"] },
  /* para sentarse */
  costilla:{ n:L("Costilla de ternera a baja temperatura","Costela de tenreira a baixa temperatura","Slow-cooked beef ribs"), p:23, al:null },
  codillo:{ n:L("Codillo al horno","Codelo ao forno","Roast pork knuckle"), p:21, al:null },
  carrilleras:{ n:L("Carrilleras de ternera al mencía con arroz","Fazulas de tenreira ao mencía con arroz","Beef cheeks braised in Mencía wine, with rice"), p:23, al:["gluten","lacteos"] },
  pescado:{ n:L("Pescado del día","Peixe do día","Fish of the day"), p:null, al:["pescado"] },
  pan:{ n:L("Ración de pan","Ración de pan","Bread"), p:1, al:null },
  /* postres */
  nutella:{ n:L("Tarta de avellana y Nutella","Torta de abelá e Nutella","Hazelnut and Nutella cake"), p:7, al:["gluten","lacteos"] },
  tresquesos:{ img:"img/tresquesos.webp", n:L("Tarta de tres quesos gallegos","Torta de tres queixos galegos","Three Galician cheeses cake"), p:7, al:["gluten","lacteos"] },
  santiago:{ n:L("Tarta de Santiago","Torta de Santiago","Santiago almond cake"), p:6, al:["gluten"] },
  natillas:{ n:L("Natillas de chocolate con galleta Oreo","Natillas de chocolate con galleta Oreo","Chocolate custard with Oreo cookies"), p:6, al:["gluten","lacteos"] }
};
const MENU = [
  { id:"frios", kind:"dishes", name:L("Fríos","Fríos","Cold"), ids:["salmon","burrata","gildas","pate","minitostas","ensaladilla","nachos","lacon","jamon"] },
  { id:"tapas", kind:"dishes", name:L("Tapas","Tapas","Tapas"), ids:["pulpo","oreja","gambon","patatas","zorza","chorizos","alitas"] },
  { id:"pan", kind:"dishes", name:L("Del pan","Do pan","On bread"), ids:["hamburguesa","empzamb","emphoj","empanadillas","cebreiro","caprese","tpulpo","tjamon","tasado","tlacon"] },
  { id:"sentarse", kind:"dishes", name:L("Para sentarse","Para sentar","Mains"), ids:["costilla","codillo","carrilleras","pescado","pan"] },
  { id:"postres", kind:"dishes", name:L("Postres","Sobremesas","Desserts"), ids:["nutella","tresquesos","santiago","natillas"] }
];
/* foto de portada: ruta a una imagen del local cuando la haya; sin ella, portada tipográfica */
const HERO_IMG = "img/portada.webp";

/* ====== carta: platos (nombre, unidades, precio, descripción, alérgenos declarados, foto) ======
   al:null = la cocina no ha declarado alérgenos; p:[[etiqueta, precio], ...] = varios tamaños */
const L = (es,gl,en)=>({es,gl,en});
const SM=L("Smash","Smash","Smash"), ME=L("Mediana","Mediana","Medium"), EX=L("Extra","Extra","Extra");
const T3=(a,b,c)=>[[SM,a],[ME,b],[EX,c]];
const VEG=L("vegetariana","vexetariana","vegetarian");
const D = {
  /* para empezar */
  patatas:{ n:L("Patatas","Patacas","Fries"), p:5,
    d:L("Patatas frescas del país, de primerísima calidad, cortadas y fritas al momento.","Patacas frescas do país, de primeirísima calidade, cortadas e fritidas no momento.","Fresh local potatoes of the finest quality, cut and fried to order."), al:null },
  chip:{ n:L("Patatas chip","Patacas chip","Potato chips"), p:5,
    d:L("La versión en chip de nuestras patatas, recién fritas.","A versión en chip das nosas patacas, recén fritidas.","The chip version of our potatoes, freshly fried."), al:null },
  aros:{ img:"img/aros.webp", n:L("Aros de cebolla","Aros de cebola","Onion rings"), p:5,
    d:L("Al más puro estilo USA: frescos, crujientes y fritos al momento.","Ao máis puro estilo USA: frescos, crocantes e fritidos no momento.","Classic American style: fresh, crunchy and fried to order."), al:["gluten"] },
  alitas:{ n:L("Alitas de pollo","Aliñas de polo","Chicken wings"), p:11,
    d:L("A la barbacoa, ligeramente especiadas y fritas en aceite de primerísima calidad.","Á barbacoa, lixeiramente especiadas e fritidas en aceite de primeirísima calidade.","Barbecue wings, lightly spiced and fried in top-quality oil."), al:["gluten"] },
  rocas:{ n:L("Rocas de pollo","Rocas de polo","Chicken bites"), p:11,
    d:L("Pollo de primera calidad marinado y rebozado en crujiente especial, frito al momento y servido con salsa especial.","Polo de primeira calidade marinado e rebozado en crocante especial, fritido no momento e servido con salsa especial.","Top-quality chicken, marinated and coated in our special crunchy batter, fried to order and served with special sauce."),
    al:["gluten","lacteos","mostaza"] },
  croquetas:{ n:L("Croquetas","Croquetas","Croquettes"), p:12,
    d:L("De chipirones, jamón ibérico, boletus y verduras.","De chipiróns, xamón ibérico, boletus e verduras.","Baby squid, Iberian ham, porcini and vegetable croquettes."),
    al:["gluten","crustaceos","huevo","lacteos"] },
  /* menú especial */
  peregrino:{ img:"img/peregrino.webp", n:L("Menú peregrino","Menú peregrino","Pilgrim's plate"), p:14,
    d:L("En un plato: burger con queso cheddar, 2 aros de cebolla, 2 rocas Kentucky style, patatas fritas, 2 huevos fritos, 2 tiras de bacon y un café.",
        "Nun prato: burger con queixo cheddar, 2 aros de cebola, 2 rocas Kentucky style, patacas fritidas, 2 ovos fritidos, 2 tiras de bacon e un café.",
        "On one plate: cheddar burger, 2 onion rings, 2 Kentucky-style chicken bites, fries, 2 fried eggs, 2 rashers of bacon and a coffee."),
    al:["gluten","huevo","lacteos"] },
  entrecot:{ n:L("Entrecot","Entrecot","Sirloin steak"), p:19,
    d:L("La carne de nuestras hamburguesas, en pieza entera y a la plancha.","A carne das nosas hamburguesas, en peza enteira e á prancha.","The beef we use for our burgers, as a whole steak on the griddle."), al:null },
  /* hamburguesas */
  sportster:{ img:"img/sportster.webp", n:L("Sportster","Sportster","Sportster"), p:T3(8,11,19),
    d:L("Vaca calidad extra, queso cheddar y gouda, cebolla fresca y crujiente, lechuga, tomate y pan artesano.","Vaca calidade extra, queixo cheddar e gouda, cebola fresca e crocante, leituga, tomate e pan artesán.","Premium beef, cheddar and gouda, fresh and crispy onion, lettuce, tomato and artisan bun."),
    al:["gluten","lacteos","mostaza"] },
  softail:{ n:L("Softail","Softail","Softail"), p:T3(8,11,19),
    d:L("Vaca calidad extra, panceta, quesos cheddar, emmental y gouda, cebolla caramelizada, jalapeño, salsa picante y pan artesano.","Vaca calidade extra, panceta, queixos cheddar, emmental e gouda, cebola caramelizada, jalapeño, salsa picante e pan artesán.","Premium beef, pork belly, cheddar, emmental and gouda, caramelised onion, jalapeño, hot sauce and artisan bun."),
    al:["gluten","lacteos"] },
  h218:{ n:L("Hangar 218","Hangar 218","Hangar 218"), p:T3(8,12,20),
    d:L("Vaca calidad extra, panceta, queso San Simón ahumado, Arzúa-Ulloa, mermelada de pimiento rojo y pan artesano.","Vaca calidade extra, panceta, queixo San Simón afumado, Arzúa-Ulloa, marmelada de pemento vermello e pan artesán.","Premium beef, pork belly, smoked San Simón cheese, Arzúa-Ulloa cheese, red pepper jam and artisan bun."),
    al:["gluten","lacteos","sesamo"] },
  fatboy:{ img:"img/fatboy.webp", n:L("Fatboy","Fatboy","Fatboy"), p:T3(10,13,20),
    d:L("Vaca calidad extra, panceta, quesos cheddar y emmental, una croqueta, un huevo frito y pan artesano.","Vaca calidade extra, panceta, queixos cheddar e emmental, unha croqueta, un ovo fritido e pan artesán.","Premium beef, pork belly, cheddar and emmental, a croquette, a fried egg and artisan bun."),
    al:["gluten","huevo","lacteos"] },
  ruta:{ n:L("La Ruta","La Ruta","La Ruta"), p:T3(8,11,19),
    d:L("Lomo de cerdo de primerísima calidad marinado en Hangar 218, sobre tomate, con láminas de almendra frita y crema de queso.","Lombo de porco de primeirísima calidade marinado en Hangar 218, sobre tomate, con láminas de améndoa fritida e crema de queixo.","Top-quality pork loin marinated in-house, on tomato, with fried almond flakes and cream cheese."),
    al:["gluten","lacteos","frutos"] },
  sport:{ n:L("Sport","Sport","Sport"), p:10,
    d:L("Bocadillo en formato burger de rocas de pollo Kentucky style, queso cheddar y gouda, lechuga, cebolla fresca y crujiente y tomate.","Bocadillo en formato burger de rocas de polo Kentucky style, queixo cheddar e gouda, leituga, cebola fresca e crocante e tomate.","Kentucky-style chicken bites in a burger bun, cheddar and gouda, lettuce, fresh and crispy onion and tomato."),
    al:["gluten","lacteos","mostaza"] },
  solomillo:{ n:L("Solomillo de pollo","Solombo de polo","Chicken fillet"), p:10,
    d:L("Pechuga de pollo, queso cheddar y gouda, lechuga, tomate y cebolla fresca y crujiente.","Peito de polo, queixo cheddar e gouda, leituga, tomate e cebola fresca e crocante.","Chicken breast, cheddar and gouda, lettuce, tomato and fresh and crispy onion."),
    al:["gluten","lacteos","mostaza"] },
  /* premium */
  duende:{ n:L("Duende","Duende","Duende"), p:16,
    d:L("Vaca calidad extra, lechuga crujiente, mousse de foie, reducción de Pedro Ximénez, cebolla caramelizada, cobertura de pistacho y pan artesano.","Vaca calidade extra, leituga crocante, mousse de foie, redución de Pedro Ximénez, cebola caramelizada, cobertura de pistacho e pan artesán.","Premium beef, crisp lettuce, foie mousse, Pedro Ximénez reduction, caramelised onion, pistachio crust and artisan bun."),
    al:["gluten","frutos"] },
  mustang:{ n:L("P-51 Mustang","P-51 Mustang","P-51 Mustang"), p:15,
    d:L("Vaca calidad extra, queso de cabra, castaña caramelizada, crujiente de jamón serrano y pan artesano.","Vaca calidade extra, queixo de cabra, castaña caramelizada, crocante de xamón serrano e pan artesán.","Premium beef, goat's cheese, caramelised chestnut, crispy serrano ham and artisan bun."),
    al:["gluten","lacteos","frutos"] },
  b17:{ img:"img/b17.webp", n:L("B-17 Flying Fortress","B-17 Flying Fortress","B-17 Flying Fortress"), p:16,
    d:L("Vaca calidad extra, boletus y shiitake, salsa tartufata de trufa y cecina de vaca extra.","Vaca calidade extra, boletus e shiitake, salsa tartufata de trufa e cecina de vaca extra.","Premium beef, porcini and shiitake, truffle tartufata sauce and premium cured beef."),
    al:["gluten"] },
  /* ensaladas y brioche */
  especial:{ n:L("Ensalada especial de la casa","Ensalada especial da casa","House special salad"), u:VEG, p:12,
    d:L("Mezcla de lechugas, tomate, carpaccio de manzana, queso de cabra, cebolla frita, nueces, castañas caramelizadas, aceite arbequina y sal rosa.","Mestura de leitugas, tomate, carpaccio de mazá, queixo de cabra, cebola fritida, noces, castañas caramelizadas, aceite arbequina e sal rosa.","Mixed leaves, tomato, apple carpaccio, goat's cheese, fried onion, walnuts, caramelised chestnuts, Arbequina olive oil and pink salt."),
    al:["lacteos","frutos"] },
  ventresca:{ n:L("Ensalada de ventresca","Ensalada de ventresca","Tuna belly salad"), p:11,
    d:L("Ventresca de bonito, mezcla de lechugas, pimientos del piquillo, cebolla morada, vinagre balsámico de Módena, aceite arbequina y sal Maldon.","Ventresca de bonito, mestura de leitugas, pementos do piquillo, cebola morada, vinagre balsámico de Módena, aceite arbequina e sal Maldon.","Bonito belly, mixed leaves, piquillo peppers, red onion, Modena balsamic vinegar, Arbequina olive oil and Maldon salt."),
    al:["lacteos"] },
  brioche:{ n:L("Brioche de salmón ahumado","Brioche de salmón afumado","Smoked salmon brioche"), p:12,
    d:L("Salmón ahumado, crema de queso, tomate, cebolla, lechugas y eneldo.","Salmón afumado, crema de queixo, tomate, cebola, leitugas e aneto.","Smoked salmon, cream cheese, tomato, onion, salad leaves and dill."), al:null },
  green:{ n:L("Green Girl","Green Girl","Green Girl"), u:VEG, p:T3(9,11,19),
    d:L("Hamburguesa de verduras de temporada y legumbres con queso, lechuga, tomate, cebolla y cebolla frita.","Hamburguesa de verduras de tempada e legumes con queixo, leituga, tomate, cebola e cebola fritida.","Seasonal vegetable and pulse burger with cheese, lettuce, tomato, onion and fried onion."),
    al:["gluten","lacteos","mostaza","sesamo"] },
  /* postres */
  pie:{ n:L("American pie","American pie","American pie"), p:5,
    d:L("Tarta de manzana de hojaldre con helado de vainilla.","Torta de mazá de follado con xeado de vainilla.","Apple puff-pastry pie with vanilla ice cream."), al:["gluten","lacteos"] },
  queso:{ n:L("Tarta de queso","Torta de queixo","Cheesecake"), p:5,
    d:L("Con queso y nata, acompañada de coulis de frambuesa. Sin gluten.","Con queixo e nata, acompañada de coulis de framboesa. Sen glute.","Made with cheese and cream, served with raspberry coulis. Gluten-free."), al:["huevo","lacteos"] },
  coulant:{ n:L("Coulant de chocolate","Coulant de chocolate","Chocolate lava cake"), p:5,
    d:L("Bizcocho de chocolate con el interior líquido, con helado de vainilla.","Biscoito de chocolate co interior líquido, con xeado de vainilla.","Chocolate sponge with a molten centre, served with vanilla ice cream."), al:["gluten","lacteos"] },
  muerte:{ n:L("Muerte dulce","Morte doce","Sweet death"), p:5,
    d:L("Helado de chocolate, pepitas y sirope de chocolate, almendras, nueces y nata.","Xeado de chocolate, pebidas e xarope de chocolate, améndoas, noces e nata.","Chocolate ice cream, chocolate chips and syrup, almonds, walnuts and whipped cream."), al:["huevo","lacteos","frutos"] },
  helados:{ n:L("Helados","Xeados","Ice cream"), p:4.5,
    d:L("Vainilla, limón o chocolate.","Vainilla, limón ou chocolate.","Vanilla, lemon or chocolate."), al:["huevo","lacteos"] }
};
const MENU = [
  { id:"empezar", kind:"dishes", name:L("Para empezar","Para comezar","To start"), nav:L("Entrantes","Entrantes","Starters"),
    ids:["patatas","chip","aros","alitas","rocas","croquetas"] },
  { id:"burgers", kind:"dishes", name:L("Hamburguesas","Hamburguesas","Burgers"), note:"burgerNote",
    ids:["sportster","softail","h218","fatboy","ruta","sport","solomillo"] },
  { id:"premium", kind:"dishes", name:L("Hamburguesas premium","Hamburguesas premium","Premium burgers"), nav:L("Premium","Premium","Premium"), note:"premiumNote",
    ids:["duende","mustang","b17"] },
  { id:"especial", kind:"dishes", name:L("Menú especial","Menú especial","Specials"), nav:L("Especial","Especial","Specials"), ids:["peregrino","entrecot"] },
  { id:"ensaladas", kind:"dishes", name:L("Ensaladas y brioche","Ensaladas e brioche","Salads & brioche"), nav:L("Ensaladas","Ensaladas","Salads"),
    ids:["especial","ventresca","brioche","green"] },
  { id:"postres", kind:"dishes", name:L("Postres","Sobremesas","Desserts"), ids:["pie","queso","coulant","muerte","helados"] }
];
/* foto de portada: ruta a una imagen del local cuando la haya; sin ella, portada tipográfica */
const HERO_IMG = "img/portada.webp";

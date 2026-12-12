/* =====================================================================
   Sazón de Mi Tierra — DATOS DEL RESTAURANTE Y MENÚ
   Este es el único archivo que necesitas editar para el día a día.
   - Plato nuevo: copia un bloque { ... } dentro de PLATOS y cambia los datos.
   - Cambiar un precio: cambia el número de  precio  (sin comas ni RD$).
   - Quitar un plato por hoy: pon  agotado: true  (sale tachado y sin botón).
   - Quitarlo del todo: borra su bloque completo (con la coma).
   ===================================================================== */

// Datos de contacto. Número y enlaces FICTICIOS: cámbialos por los reales.
const CONFIG = {
  nombre: "Sazón de Mi Tierra",
  whatsapp: "18095550123",                        // solo dígitos, con 1 + código de área
  telefono: "(809) 555-0123",                     // como se muestra en la página
  direccion: "Av. San Vicente de Paúl, Alma Rosa I, Santo Domingo Este",
  ubereats: "https://www.ubereats.com/do",        // pon el enlace de tu tienda en Uber Eats
  pedidosya: "https://www.pedidosya.com.do/",     // pon el enlace de tu tienda en PedidosYa
  instagram: "https://www.instagram.com/",
};

// El plato del día cambia solo según el día de la semana. Pon el id del plato.
const PLATO_DEL_DIA = {
  domingo: "sancocho",
  lunes: "bandera",
  martes: "chivo",
  miercoles: "mofongo",
  jueves: "bandera",
  viernes: "pescado",
  sabado: "sancocho",
};
const DESCUENTO_PLATO_DEL_DIA = 15;   // % de descuento del plato del día (0 = sin descuento)

// Zonas de delivery y lo que cuesta el envío (RD$).
const ZONAS = [
  { zona: "Alma Rosa, Los Mina, Ensanche Ozama", costo: 100, tiempo: "25–35 min" },
  { zona: "Villa Faro, Lucerna, Cancino", costo: 150, tiempo: "35–45 min" },
  { zona: "San Isidro, Villa Duarte, El Almirante", costo: 200, tiempo: "45–60 min" },
  { zona: "Distrito Nacional (zona colonial a Naco)", costo: 250, tiempo: "50–70 min" },
];

// Fotos: enlaces de Unsplash o tus propias fotos, por ejemplo "img/mangu.jpg"
// (súbelas a una carpeta img/). Si una foto falla, sale un recuadro de relleno.
const U = (id) => "https://images.unsplash.com/photo-" + id;

// categoria: desayunos | almuerzos | frituras | bebidas | postres
const PLATOS = [
  // ---------- Desayunos ----------
  {
    id: "mangu",
    categoria: "desayunos",
    nombre: "Mangú con los tres golpes",
    descripcion: "Puré de plátano verde con cebollita roja encurtida, salami frito, queso frito y huevo frito.",
    precio: 375,
    foto: U("1705445092630-0886055661ad"),
  },
  {
    id: "revoltillo",
    categoria: "desayunos",
    nombre: "Revoltillo con salami",
    descripcion: "Huevos revueltos con salami, ají y cebolla, con pan tostado o casabe.",
    precio: 290,
    foto: U("1788462613170-9c2ed0a225fa"),
  },
  {
    id: "chocolate",
    categoria: "desayunos",
    nombre: "Chocolate de agua con pan",
    descripcion: "Chocolate de cacao dominicano con canela y anís, con pan de agua caliente y mantequilla.",
    precio: 150,
    foto: U("1762411245614-e0f145ba7183"),
  },

  // ---------- Almuerzos ----------
  {
    id: "bandera",
    categoria: "almuerzos",
    nombre: "La bandera dominicana",
    descripcion: "Arroz blanco, habichuelas rojas guisadas, pollo guisado, ensalada verde y maduros.",
    precio: 395,
    foto: U("1743630458593-286a8ae99625"),
  },
  {
    id: "sancocho",
    categoria: "almuerzos",
    nombre: "Sancocho de siete carnes",
    descripcion: "El de la abuela: siete carnes, víveres y mazorca, con arroz blanco y aguacate.",
    precio: 495,
    foto: U("1792427566393-5c55fb19adb7"),
  },
  {
    id: "mofongo",
    categoria: "almuerzos",
    nombre: "Mofongo con chicharrón",
    descripcion: "Plátano verde majado en pilón con ajo y chicharrón, con caldito de pollo al lado.",
    precio: 425,
    foto: U("1737138472960-538bc6643684"),
  },
  {
    id: "chivo",
    categoria: "almuerzos",
    nombre: "Chivo guisado",
    descripcion: "Chivo liniero guisado a fuego lento con orégano, con arroz blanco y tostones.",
    precio: 550,
    foto: U("1783684539282-cc34b91ed983"),
  },
  {
    id: "pescado",
    categoria: "almuerzos",
    nombre: "Pescado frito con tostones",
    descripcion: "Chillo entero frito, bien doradito, con tostones, ensalada y limón.",
    precio: 650,
    foto: U("1766556403793-04cd52cbf678"),
  },

  // ---------- Frituras ----------
  {
    id: "pica-pollo",
    categoria: "frituras",
    nombre: "Pica pollo",
    descripcion: "Pollo frito crujiente con tostones o papas fritas y salsa de la casa.",
    precio: 325,
    foto: U("1585703900468-13c7a978ad86"),
  },
  {
    id: "empanadas",
    categoria: "frituras",
    nombre: "Empanadas (3 unidades)",
    descripcion: "De pollo, res o queso, como tú las quieras. Masa crujiente, hechas al momento.",
    precio: 180,
    foto: U("1769254870299-338bfd99aabd"),
  },
  {
    id: "croquetas",
    categoria: "frituras",
    nombre: "Croquetas de pollo (6)",
    descripcion: "Cremositas por dentro, doraditas por fuera, con ensalada fresca.",
    precio: 220,
    foto: U("1772795491387-fd6d7327a626"),
  },
  {
    id: "maduros",
    categoria: "frituras",
    nombre: "Maduros fritos",
    descripcion: "Plátano maduro frito en tajadas, dulcito y caramelizado. Va con todo.",
    precio: 120,
    foto: U("1563336522-c3bd728d3b45"),
  },

  // ---------- Jugos y bebidas ----------
  {
    id: "morir-sonando",
    categoria: "bebidas",
    nombre: "Morir soñando",
    descripcion: "Jugo de naranja con leche bien fría y un toque de vainilla. El clásico.",
    precio: 150,
    foto: U("1525385133512-2f3bdd039054"),
  },
  {
    id: "chinola",
    categoria: "bebidas",
    nombre: "Jugo de chinola",
    descripcion: "Chinola natural recién hecha, con o sin azúcar.",
    precio: 120,
    foto: U("1571161473325-1594dece4499"),
  },
  {
    id: "tamarindo",
    categoria: "bebidas",
    nombre: "Jugo de tamarindo",
    descripcion: "Tamarindo natural, dulce y ácido a la vez, servido con mucho hielo.",
    precio: 120,
    foto: U("1628961915805-4c92c885ce61"),
  },
  {
    id: "coco",
    categoria: "bebidas",
    nombre: "Agua de coco",
    descripcion: "Coco frío servido entero, directo del coco.",
    precio: 100,
    agotado: true,
    foto: U("1761576881090-a3253f7e53dc"),
  },

  // ---------- Postres ----------
  {
    id: "flan",
    categoria: "postres",
    nombre: "Flan de leche",
    descripcion: "Suave y cremoso, con caramelo hecho en casa.",
    precio: 150,
    foto: U("1780798465831-de1e4d58ee46"),
  },
  {
    id: "bizcocho",
    categoria: "postres",
    nombre: "Bizcocho dominicano",
    descripcion: "Bizcocho húmedo relleno de piña, con suspiro. Por porción.",
    precio: 175,
    foto: U("1783471523755-637074ae4d19"),
  },
  {
    id: "arroz-con-leche",
    categoria: "postres",
    nombre: "Arroz con leche",
    descripcion: "Con canela, clavo dulce y pasas, frío o tibio.",
    precio: 125,
    foto: U("1768203635611-c8542d3d1c6f"),
  },
];

// Lo que dicen los clientes.
const TESTIMONIOS = [
  { nombre: "Yokasta M.", lugar: "Alma Rosa", texto: "El sancocho del sábado me recordó al de mi abuela en San Juan. Llegó caliente y bien servido." },
  { nombre: "Rafael P.", lugar: "Villa Faro", texto: "La bandera con su ensaladita y los maduros, como tiene que ser. Ya pido aquí todas las semanas." },
  { nombre: "Carolina D.", lugar: "Ensanche Ozama", texto: "Pedí el mangú con los tres golpes un domingo y quedé feliz. Rápido por WhatsApp y muy amables." },
];

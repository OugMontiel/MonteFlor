import {DateTime} from "luxon";

import logoMonyMonty from "@/assets/img/MonyMontySinFondo3.png";

// Copy provisional: reemplazar cuando MonteFlor tenga su información oficial.

// ---------- Metadatos ----------
export const MARCA = {
  nombre: "MonteFlor",
  icono: "flower",
  lema: "Creamos productos digitales que ponen orden en lo cotidiano.",
  anio: DateTime.now().year,
};

export const RUTAS = {
  inicio: "/",
  monyMonty: "/MonyMonty",
  documentacion: "/documentacion/MonyMonty",
};

export const TIEMPOS = {
  bloqueoScroll: 900,
};

export const DESPLAZAMIENTO_HEADER = 76;

// ---------- Navegación ----------
export const SECCIONES_NAV = [
  {id: "inicio", etiqueta: "Inicio"},
  {id: "nosotros", etiqueta: "Nosotros"},
  {id: "productos", etiqueta: "Productos"},
];

export const ACCIONES = {
  navegacion: "Secciones",
  abrirMenu: "Ver secciones",
  documentacion: "Documentación",
  conocerProducto: "Conocer MonyMonty",
};

// ---------- Hero ----------
export const HERO = {
  sobretitulo: "Hecho en Colombia",
  titulo: "Tecnología que crece contigo.",
  descripcion:
    "En MonteFlor diseñamos y construimos software pensado para personas reales: claro, honesto y útil desde el primer día. Nuestro primer producto, MonyMonty, te acompaña en las decisiones diarias con la plata.",
  ctaPrincipal: "Conocer MonyMonty",
  ctaSecundario: "Quiénes somos",
};

// ---------- Nosotros ----------
export const NOSOTROS = {
  sobretitulo: "Nosotros",
  titulo: "Construimos con calma, para durar.",
  descripcion: "Somos un equipo pequeño que prefiere hacer pocas cosas y hacerlas bien.",
  pilares: [
    {
      icono: "people",
      titulo: "Personas primero",
      texto: "Partimos de problemas que vivimos en casa y en la familia, no de tendencias.",
    },
    {
      icono: "bulb",
      titulo: "Aprender haciendo",
      texto: "Cada producto enseña algo a quien lo usa, sin jerga ni letra pequeña.",
    },
    {
      icono: "shield-checkmark",
      titulo: "Confianza",
      texto: "Cuidamos tus datos como cuidaríamos los nuestros. Código abierto cuando se puede.",
    },
  ],
};

// ---------- Productos ----------
export const PRODUCTOS = {
  sobretitulo: "Productos",
  titulo: "Lo que estamos construyendo.",
  descripcion: "Empezamos por las finanzas personales. Vendrán más.",
  destacado: {
    nombre: "MonyMonty",
    logo: logoMonyMonty,
    insignia: "Disponible",
    resumen: "Finanzas personales que enseñan.",
    texto:
      "Registra tus gastos en segundos, pregunta “¿me alcanza?” antes de comprar y aprende a decidir mejor con un asistente que habla tu idioma.",
    puntos: [
      {icono: "wallet", texto: "Todas tus cuentas en un solo lugar"},
      {icono: "sparkles", texto: "Asistente con IA para tus dudas"},
      {icono: "school", texto: "Ruta de aprendizaje financiero"},
    ],
  },
  proximamente: {
    icono: "construct",
    titulo: "Próximamente",
    texto: "Nuevas herramientas en camino. Te contaremos cuando estén listas.",
  },
};

// ---------- Footer ----------
export const FOOTER = [
  {
    titulo: "MonteFlor",
    enlaces: [
      {texto: "Nosotros", seccion: "nosotros"},
      {texto: "Productos", seccion: "productos"},
    ],
  },
  {
    titulo: "Productos",
    enlaces: [{texto: "MonyMonty", ruta: RUTAS.monyMonty}],
  },
  {
    titulo: "Recursos",
    enlaces: [{texto: "Documentación", ruta: RUTAS.documentacion}],
  },
];

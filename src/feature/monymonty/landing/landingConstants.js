import {DateTime} from "luxon";

import logoMonyMonty from "@/assets/img/MonyMontySinFondo3.png";
import isotipoMonyMonty from "@/assets/img/MonyMontySinFondo2.png";

// ---------- Metadatos y enlaces ----------
const URL_APP = import.meta.env.VITE_MONYMONTY_APP_URL ?? "";

export const MARCA = {
  nombre: "MonyMonty",
  logo: logoMonyMonty,
  isotipo: isotipoMonyMonty,
  lema: "Finanzas personales que enseñan.",
  anio: DateTime.now().year,
  legal: "Licencia AGPL-3.0 · MonyMonty no es una entidad financiera ni da asesoría de inversión.",
};

export const RUTAS_APP = {
  login: `${URL_APP}/login`,
  registro: `${URL_APP}/registro`,
  terminos: `${URL_APP}/terminos`,
  privacidad: `${URL_APP}/privacidad`,
  mentores: `${URL_APP}/mentores`,
};

// ---------- Tiempos de animación (ms) ----------
export const TIEMPOS = {
  rotacionPalabra: 2600,
  rotacionProducto: 5000,
  pensandoIa: 1100,
  bloqueoScroll: 900,
  vueloCarrito: 750,
  reboteCarrito: 450,
  pasoLetra: 28,
  pasoDigito: 60,
};

export const EFECTOS = {
  umbralVisible: 0.35,
  desfasePrevia: 24,
  alturaArco: 120,
};

export const DESPLAZAMIENTO_HEADER = 76;

// Design tokens por instancia de <Card> (prop `dt` de PrimeVue)
export const CARD_DT = {
  tablero: {body: {padding: "22px"}},
  flotante: {body: {padding: "14px 16px"}},
  panel: {body: {padding: "28px"}, root: {background: "var(--p-mm-surface2)", shadow: "none"}},
  cifra: {body: {padding: "24px"}, root: {background: "var(--p-mm-surface2)", shadow: "none"}},
  pasos: {body: {padding: "44px"}},
  plan: {body: {padding: "26px"}},
  previa: {body: {padding: "16px"}, root: {shadow: "var(--p-mm-shadow-lg)"}},
};

// ---------- Navegación ----------
export const SECCIONES_NAV = [
  {id: "producto", etiqueta: "Producto"},
  {id: "ia", etiqueta: "Asistente IA"},
  {id: "aprende", etiqueta: "Aprende"},
  {id: "planes", etiqueta: "Planes"},
  {id: "preguntas", etiqueta: "Preguntas"},
];

// ---------- Hero ----------
export const HERO = {
  novedad: "Nuevo: registra tus gastos hablando",
  titulo: "Tu plata,",
  palabras: ["en orden.", "con plan.", "creciendo.", "sin estrés."],
  descripcion:
    "Registra cada peso en segundos, pregunta “¿me alcanza?” antes de comprar y aprende a decidir mejor. Funciona con tu moneda, tus cuentas y tu forma de ahorrar, estés donde estés.",
  ctaPrincipal: "Empezar gratis",
  ctaSecundario: "Ver cómo funciona",
  garantias: [
    {icono: "checkmark-circle", texto: "14 días de Pro gratis"},
    {icono: "shield-checkmark", texto: "No pedimos claves del banco"},
  ],
};

export const HERO_TABLERO = {
  etiqueta: "Disponible hoy",
  saldo: "$ 5.817.300",
  variacion: "8,4 %",
  resumen: [
    {etiqueta: "Entró", valor: "$ 5.000.000", clase: "text-(--p-mm-income)"},
    {etiqueta: "Salió", valor: "$ 2.364.200", clase: "text-(--p-mm-ink)"},
    {etiqueta: "Ahorro", valor: "53 %", clase: "text-(--p-mm-brand-ink)"},
  ],
  // Series del gráfico de ejemplo (viewBox 480 × 150)
  serieIngresos: "M0,96 C48,96 48,84 96,84 C144,84 144,100 192,100 C240,100 240,52 288,52 C336,52 336,64 384,64 C432,64 432,40 480,40",
  serieGastos:
    "M0,118 C48,118 48,108 96,108 C144,108 144,112 192,112 C240,112 240,116 288,116 C336,116 336,100 384,100 C432,100 432,124 480,124",
  cierreArea: " L480,140 L0,140 Z",
};

export const HERO_FLOTANTES = {
  voz: {
    etiqueta: "Dijiste",
    frase: "“Almuerzo 24.500 con Billetera”",
    estado: "Registrado",
    detalle: "Comida · Billetera · 1:12 p. m.",
  },
  consulta: {
    pregunta: "¿Me alcanza para unos tenis?",
    veredicto: "Sí, con cuidado",
    detalle: "te quedan $ 5.300 al día",
  },
  presupuesto: {
    titulo: "Presupuesto de octubre",
    porcentaje: 56,
    detalle: "Puedes gastar $ 79.800 al día",
  },
};

// ---------- Marquee ----------
export const MARQUEE = {
  titulo: "Lleva en un solo lugar la plata que tienes en",
  cuentas: [
    {icono: "business", texto: "Cuentas bancarias"},
    {icono: "phone-portrait", texto: "Billeteras digitales"},
    {icono: "cash", texto: "Efectivo"},
    {icono: "card", texto: "Tarjetas"},
    {icono: "business", texto: "Cooperativas"},
    {icono: "flag", texto: "Ahorros"},
    {icono: "people", texto: "Préstamos"},
    {icono: "globe", texto: "Varias monedas"},
  ],
};

// ---------- Producto ----------
export const PRODUCTO = {
  sobretitulo: "Producto",
  titulo: "Todo lo que necesitas para que la plata te rinda",
  ayuda: "Toca cada opción o deja que avance sola.",
  funciones: [
    {
      titulo: "Registra en segundos",
      resumen: "Un toque, tu voz o WhatsApp. Gastos, ingresos y transferencias.",
      icono: "add-circle",
      fondo: "var(--p-mm-brand-tint)",
      color: "var(--p-mm-brand-ink)",
      halo: "var(--p-mm-brand-soft)",
      insignia: "Movimientos",
      encabezado: "Hoy registraste 3 movimientos",
      filas: [
        {
          titulo: "Almuerzo ejecutivo",
          detalle: "Comida · Billetera · por voz",
          valor: "− $ 24.500",
          fondo: "var(--p-mm-cat-orange)",
          icono: "fast-food",
          color: "var(--p-mm-ink)",
        },
        {
          titulo: "Pago cliente — diseño web",
          detalle: "Negocio · Banco",
          valor: "+ $ 1.200.000",
          fondo: "var(--p-mm-cat-green)",
          icono: "storefront",
          color: "var(--p-mm-income)",
        },
        {
          titulo: "Recarga Billetera",
          detalle: "Transferencia entre cuentas",
          valor: "$ 200.000",
          fondo: "var(--p-mm-cat-sky)",
          icono: "swap-horizontal",
          color: "var(--p-mm-info)",
        },
      ],
    },
    {
      titulo: "Planea tu mes",
      resumen: "Presupuesto 50/30/20, deudas con plan de pago y metas que avanzan solas.",
      icono: "pie-chart",
      fondo: "var(--p-mm-info-tint)",
      color: "var(--p-mm-info)",
      halo: "var(--p-mm-info)",
      insignia: "Planear",
      encabezado: "Tu plan de octubre",
      filas: [
        {
          titulo: "Presupuesto",
          detalle: "56 % usado · día 8 de 31",
          valor: "$ 79.800/día",
          fondo: "var(--p-mm-brand)",
          icono: "pie-chart",
          color: "var(--p-mm-ink)",
        },
        {
          titulo: "Crédito moto",
          detalle: "Sin deudas en mayo 2027 con avalancha",
          valor: "15/27",
          fondo: "var(--p-mm-cat-amber)",
          icono: "card",
          color: "var(--p-mm-ink)",
        },
        {
          titulo: "Viaje a Cartagena",
          detalle: "54 % · aporta $ 570.000 al mes",
          valor: "$ 1.360.000",
          fondo: "var(--p-mm-cat-sky)",
          icono: "airplane",
          color: "var(--p-mm-income)",
        },
      ],
    },
    {
      titulo: "Aprende jugando",
      resumen: "15 niveles de educación financiera con tus propios números.",
      icono: "school",
      fondo: "var(--p-mm-income-tint)",
      color: "var(--p-mm-income)",
      halo: "var(--p-mm-income)",
      insignia: "Aprende",
      encabezado: "Nivel 4 · Gastos hormiga",
      filas: [
        {
          titulo: "Lección 4 de 6",
          detalle: "El café diario sí suma",
          valor: "4 min",
          fondo: "var(--p-mm-cat-plum)",
          icono: "cafe",
          color: "var(--p-mm-ink)",
        },
        {
          titulo: "Insignia “Cazahormigas”",
          detalle: "Al terminar el nivel",
          valor: "Pronto",
          fondo: "var(--p-mm-warning)",
          icono: "trophy",
          color: "var(--p-mm-warning)",
        },
        {
          titulo: "Taller en vivo",
          detalle: "Arma tu presupuesto · jue 7 p. m.",
          valor: "27 cupos",
          fondo: "var(--p-mm-cat-teal)",
          icono: "people",
          color: "var(--p-mm-ink)",
        },
      ],
    },
    {
      titulo: "Pregúntale a la IA",
      resumen: "“¿Me alcanza?” antes de comprar y avisos antes de que te pases.",
      icono: "sparkles",
      fondo: "color-mix(in srgb, var(--p-mm-ai) 14%, transparent)",
      color: "var(--p-mm-ai)",
      halo: "var(--p-mm-ai-soft)",
      insignia: "Asistente IA",
      encabezado: "¿Me alcanza para unos tenis de $ 300.000?",
      filas: [
        {
          titulo: "Gustos disponibles",
          detalle: "Octubre",
          valor: "$ 422.200",
          fondo: "var(--p-mm-income)",
          icono: "wallet",
          color: "var(--p-mm-ink)",
        },
        {
          titulo: "Después de comprar",
          detalle: "Unos $ 5.300 al día",
          valor: "$ 122.200",
          fondo: "var(--p-mm-warning)",
          icono: "time",
          color: "var(--p-mm-warning)",
        },
        {
          titulo: "Tus metas",
          detalle: "Cartagena sigue en diciembre",
          valor: "Sin cambio",
          fondo: "var(--p-mm-cat-sky)",
          icono: "flag",
          color: "var(--p-mm-income)",
        },
      ],
    },
  ],
};

// ---------- Asistente IA ----------
export const ASISTENTE_IA = {
  etiqueta: "Asistente IA · Max",
  titulo: "Pregúntale antes de comprar.",
  descripcion:
    "Dile lo que gastaste con una nota de voz, por la app o por WhatsApp. Y antes de una compra, pregúntale si te alcanza: revisa tu mes, tus metas y tus deudas con tus números reales.",
  beneficios: [
    {icono: "mic", texto: "Registro por voz y WhatsApp"},
    {icono: "help-circle", texto: "“¿Me alcanza?” con tus números"},
    {icono: "shield-checkmark", texto: "Nunca ve tu nombre ni tus números de cuenta"},
  ],
  nota: "Pruébalo en Pro: 20 registros por voz y 3 consultas al mes.",
  remitente: "MonyMonty",
  rol: "· asistente",
  consultas: [
    {
      atajo: "Tenis",
      pregunta: "¿Me alcanza para unos tenis de 300 mil?",
      veredicto: "Sí, con cuidado",
      severidad: "success",
      respuesta: "Te quedan $ 422.200 para gustos. Después te quedarían unos $ 5.300 al día hasta fin de mes.",
    },
    {
      atajo: "Celular",
      pregunta: "¿Me alcanza un celular de 1 millón 800?",
      veredicto: "Mejor espera",
      severidad: "warn",
      respuesta: "Hoy atrasaría tu viaje 3 meses. Si lo aplazas 3 meses, lo pagas de contado sin deuda.",
    },
    {
      atajo: "Domicilios",
      pregunta: "¿Cuánto llevo en domicilios este mes?",
      veredicto: "Te cuento",
      severidad: "info",
      respuesta: "Llevas $ 141.000 en 5 pedidos. Es el 36 % de lo que gastas en Comida.",
    },
  ],
};

// ---------- Pasos ----------
export const PASOS = {
  sobretitulo: "Empieza en 3 minutos",
  titulo: "Así arrancas",
  etiquetaPaso: "Paso",
  lista: [
    {icono: "person-add", titulo: "Crea tu cuenta", detalle: "Tu correo y una contraseña. Sin tarjeta."},
    {icono: "wallet", titulo: "Agrega tus cuentas", detalle: "Banco, billetera digital o efectivo, con su saldo de hoy."},
    {icono: "mic", titulo: "Registra y decide", detalle: "Habla, toca o importa. Tu tablero hace el resto."},
  ],
};

// ---------- Cifras ----------
export const CIFRAS = [
  {valor: "5 s", etiqueta: "para registrar un gasto"},
  {valor: "15", etiqueta: "niveles de educación financiera"},
  {valor: "7 días", etiqueta: "para probar cualquier plan"},
];

// ---------- Planes ----------
export const PLANES = {
  sobretitulo: "Planes",
  titulo: "Empieza gratis, crece cuando quieras",
  periodos: [
    {valor: "mensual", etiqueta: "Mensual"},
    {valor: "anual", etiqueta: "Anual · ahorra hasta 28 %"},
  ],
  aviso:
    "Precios de ejemplo en pesos colombianos, impuestos incluidos; en tu país los ves en tu moneda. Paga con tarjeta o con el método local de tu país. Cancela cuando quieras.",
  lista: [
    {
      id: "free",
      nombre: "Free",
      mensual: "$ 0",
      anual: "$ 0",
      equivalente: "",
      descripcion: "Para ordenar lo básico y crear el hábito.",
      color: "var(--p-mm-ink)",
      borde: "var(--p-mm-line)",
      destacado: false,
      cta: "Empezar ahora",
      etiqueta: null,
      beneficios: ["Movimientos, gastos e ingresos", "Hasta 3 cuentas", "Aprende · nivel 1"],
    },
    {
      id: "basic",
      nombre: "Basic",
      mensual: "$ 6.900",
      anual: "$ 59.900",
      equivalente: "$ 4.992",
      descripcion: "Para planear el mes, salir de deudas y ahorrar.",
      color: "var(--p-mm-info)",
      borde: "var(--p-mm-line)",
      destacado: false,
      cta: "Probar 7 días",
      etiqueta: null,
      beneficios: ["Presupuesto, deudas y metas", "Natilleras y ahorro en grupo", "Reportes · Aprende 1 al 8"],
    },
    {
      id: "pro",
      nombre: "Pro",
      mensual: "$ 16.900",
      anual: "$ 149.900",
      equivalente: "$ 12.492",
      descripcion: "Todo el contenido, talleres y modo independiente.",
      color: "var(--p-mm-brand-ink)",
      borde: "var(--p-mm-brand-strong)",
      destacado: true,
      cta: "Probar 7 días",
      etiqueta: {texto: "Más elegido", severidad: "warn"},
      beneficios: ["Todo Basic sin límites", "Aprende completo y talleres", "Prueba de la IA cada mes"],
    },
    {
      id: "max",
      nombre: "Max",
      mensual: "$ 29.900",
      anual: "$ 269.900",
      equivalente: "$ 22.492",
      descripcion: "Tu asistente con IA, sin límites.",
      color: "var(--p-mm-ai)",
      borde: "var(--p-mm-ai)",
      destacado: false,
      cta: "Probar 7 días",
      etiqueta: {texto: "Con IA", severidad: "contrast"},
      beneficios: ["Todo lo de Pro", "IA sin límite: voz y “¿me alcanza?”", "Registro por WhatsApp y avisos"],
    },
  ],
};

export const TEXTOS_PRECIO = {
  gratis: "",
  mes: " / mes",
  anio: " / año",
  equivale: "Equivale a",
  alMes: "al mes",
  oAnual: "O",
  alAnio: "al año",
};

// ---------- Seguridad ----------
export const SEGURIDAD = [
  {icono: "lock-closed", titulo: "Datos cifrados", detalle: "En tránsito y guardados."},
  {icono: "key", titulo: "Sin claves del banco", detalle: "Tú registras o importas; nunca entramos a tu banca."},
  {
    icono: "shield-checkmark",
    titulo: "Privacidad por país",
    detalle: "Cumplimos la ley de datos de tu país. Tú decides qué se usa y puedes borrarlo.",
  },
  {icono: "eye-off", titulo: "Cero publicidad", detalle: "Tus datos no se venden ni se comparten."},
];

// ---------- Preguntas frecuentes ----------
export const PREGUNTAS = {
  sobretitulo: "Preguntas frecuentes",
  titulo: "Lo que más nos preguntan",
  lista: [
    {
      icono: "cash",
      pregunta: "¿Funciona con mi banco, mi billetera digital y el efectivo?",
      respuesta:
        "Sí, en cualquier país y moneda. Creas una cuenta por cada lugar donde tienes plata: banco, billetera digital, cooperativa o efectivo, y ves todo junto.",
    },
    {
      icono: "sparkles",
      pregunta: "¿Qué hace la IA con mis datos?",
      respuesta:
        "Solo usa montos, fechas y categorías para responderte. Nunca recibe tu nombre, documento ni números de cuenta, y las notas de voz se borran al transcribirlas.",
    },
    {
      icono: "card",
      pregunta: "¿Cómo pago y puedo cancelar?",
      respuesta:
        "Con tarjeta o con el método local de tu país (transferencia, billetera digital). Cancelas cuando quieras y conservas el plan hasta el final del periodo pagado.",
    },
    {
      icono: "school",
      pregunta: "¿Me sirve si no sé nada de finanzas?",
      respuesta: "Para eso existe Aprende: 15 niveles cortos que usan tus propios números, desde ordenar el mes hasta invertir.",
    },
    {
      icono: "chatbubbles",
      pregunta: "¿Cómo funcionan los mentores?",
      respuesta:
        "Es un marketplace: eliges a un mentor, ves su precio y reseñas, y pagas solo por la sesión que reservas. Son educativas; las decisiones de dinero son tuyas.",
    },
    {
      icono: "globe",
      pregunta: "¿Sirve en mi país y en mi moneda?",
      respuesta: "Sí. Eliges tu moneda al empezar y puedes tener cuentas en varias. Los precios del plan se muestran en tu moneda local.",
    },
  ],
};

// ---------- CTA final y header ----------
export const CTA = {
  iniciarSesion: "Iniciar sesión",
  crearCuenta: "Crear cuenta",
  tituloFinal: "Tu primer movimiento está a un clic.",
  descripcionFinal: "Crea tu cuenta en menos de un minuto y prueba Pro 7 días sin pagar.",
  navegacion: "Secciones",
  abrirMenu: "Ver secciones",
};

// ---------- Footer ----------
export const FOOTER = [
  {
    titulo: "Producto",
    enlaces: [
      {texto: "Cómo funciona", href: "#producto"},
      {texto: "Asistente IA", href: "#ia"},
      {texto: "Planes", href: "#planes"},
    ],
  },
  {
    titulo: "Aprende",
    enlaces: [
      {texto: "Los 15 niveles", href: "#aprende"},
      {texto: "Mentores", href: RUTAS_APP.mentores},
      {texto: "Preguntas", href: "#preguntas"},
    ],
  },
  {
    titulo: "Legal",
    enlaces: [
      {texto: "Términos", href: RUTAS_APP.terminos},
      {texto: "Privacidad", href: RUTAS_APP.privacidad},
    ],
  },
];

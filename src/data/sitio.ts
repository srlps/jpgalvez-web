// Datos compartidos del sitio público.
export const BASE = "";

export const ruta = (path = "/") => `${BASE}${path}`;

export const empresa = {
  nombre: "Transportes JeanPierre",
  razonSocial: "Transportes e Inversiones Jeanpierre S.A.C.",
  ruc: "20557592271",
  lema: "Transportes, cargo y mudanzas",
  fundacion: 2006,
  direccion: {
    linea1: "Jr. Francisco Lazo Nro. 1956",
    linea2: "Lince, Lima — Perú",
  },
  // El primer celular es el principal para llamadas.
  celulares: [
    { numero: "940 199 943", tel: "+51940199943", whatsapp: false },
    { numero: "994 192 267", tel: "+51994192267", whatsapp: true },
    { numero: "975 682 224", tel: "+51975682224", whatsapp: true },
  ],
  whatsapp: { numero: "977 100 783", tel: "+51977100783", codigo: "51977100783" },
  // ⚠️ Placeholder por confirmar con el dueño: no había correo de contacto en el sitio original.
  correo: "administracion@transporteseinversionesjeanpierre.com.pe",
  facebook: "https://www.facebook.com/transportejpgalvez/",
  horario: {
    oficina: "Lunes a sábado: 9:00 am – 5:00 pm",
    virtual: "24 horas, todos los días",
  },
  mapaEnlace: "https://www.google.com/maps/search/?api=1&query=Transportes+E+Inversiones+Jeanpierre+S.A.C.+Lince",
  // Las mismas del mapa embebido; las usan los datos estructurados (SEO local).
  coordenadas: { latitud: -12.0836114, longitud: -77.0304703 },
  mapaEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1950.7082671415167!2d-77.0304703!3d-12.0836114!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c9a61a433dab%3A0xde659da5d642334a!2sTransportes%20E%20Inversiones%20Jeanpierre%20S.A.C.!5e0!3m2!1ses!2spe!4v1790458962143!5m2!1ses!2spe",
};

// El access key de Web3Forms es público por diseño (solo permite enviar al correo de la cuenta del dueño).
export const web3forms = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "1aba2615-965d-4837-8d19-5d57ccede066",
  asunto: "Nueva solicitud de cotización desde la web",
  remitente: "Web Transportes e Inversiones JeanPierre",
};

// Sitio de una sola página: todo el menú son secciones de Inicio. "Contacto" es el único acceso al formulario.
export const navegacion = [
  { href: ruta("/#servicios"), label: "Servicios" },
  { href: ruta("/#nosotros"), label: "Nosotros" },
  { href: ruta("/#clientes"), label: "Clientes" },
  { href: ruta("/#galeria"), label: "Galería" },
  { href: ruta("/#contacto"), label: "Contacto" },
];

// Mantener sincronizado con isValidGaleria() en firestore.rules.
export const categoriasGaleria = [
  { valor: "flota", label: "Flota" },
  { valor: "mudanzas", label: "Mudanzas" },
  { valor: "aduana", label: "Aduanas" },
  { valor: "almacenes", label: "Almacenes" },
  { valor: "equipo", label: "Nuestro equipo" },
  { valor: "otros", label: "Otros" },
] as const;

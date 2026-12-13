// Datos editables del negocio. Si whatsapp o email están vacíos, esos botones no se muestran.
export const site = {
  name: 'Inmersa',
  tagline: 'Espacios reales. Experiencias digitales.',
  city: 'Manizales, Colombia',
  whatsapp: '', // con indicativo y sin signos, ej. "573001234567"
  email: '',
  // Recorrido de demostración (página propia, no depende de otro servidor).
  demoUrl: '/recorrido',
};

// Mientras algo esté en construcción se marca en los paquetes. Pon false para ocultar las marcas al publicar.
export const showRoadmap = true;

type Feature = { t: string; soon?: boolean };
export const packages: {
  name: string; price: string; from?: boolean; who: string; features: Feature[]; highlight?: boolean;
}[] = [
  {
    name: 'Presencia', price: '1.500.000', who: 'Finca, casa grande, local o hasta 3 apartamentos',
    features: [
      { t: 'Hasta 15 escenas 360° con mejor exposición (HDR)' },
      { t: 'Hasta 20 puntos de información' },
      { t: 'Tu logo y botón de WhatsApp dentro del recorrido', soon: true },
      { t: 'Página propia de la propiedad, con tu dominio', soon: true },
      { t: '10 fotos planas en alta calidad sacadas del recorrido' },
      { t: 'Panel de estadísticas de visitas', soon: true },
      { t: '12 meses de alojamiento' },
    ],
  },
  {
    name: 'Comercial', price: '2.500.000', who: 'Proyectos y propiedades que se promocionan activamente', highlight: true,
    features: [
      { t: 'Todo lo de Presencia, con hasta 25 escenas y 40 puntos' },
      { t: 'Mapa de calor y resumen mensual por WhatsApp', soon: true },
      { t: 'Acceso a la plataforma: editas tus propios puntos y activas o suspendes el recorrido', soon: true },
      { t: 'Video vertical para redes grabado del recorrido', soon: true },
      { t: 'Plano con medidas', soon: true },
      { t: 'Código QR para el letrero de la propiedad', soon: true },
      { t: '2 actualizaciones durante el año' },
    ],
  },
  {
    name: 'Negocio', price: '4.000.000', from: true, who: 'Bodegas, almacenes y locales con inventario',
    features: [
      { t: 'Recorrido por zonas y pasillos' },
      { t: 'Fichas de inventario por zona: qué hay, cuánto y dónde', soon: true },
      { t: 'Varios usuarios con permisos', soon: true },
      { t: 'Analítica de qué zonas se consultan más', soon: true },
      { t: 'Informe mensual con interpretación de los datos', soon: true },
      { t: 'Plan mensual de actualización (desde $120.000 al mes)' },
    ],
  },
];

export const entryPlans = [
  { name: 'Esencial', price: '250.000', note: 'Apartamento de hasta 6 escenas, con puntos de enlace. Casa de 7 a 12 escenas: $400.000.' },
  { name: 'Plus', price: '370.000', note: 'Esencial + HDR y hasta 10 puntos de información. Casa de 7 a 12 escenas: $520.000.' },
];

export const whatsappLink = (msg: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}` : null;

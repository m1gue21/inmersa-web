// Datos editables del negocio. Si whatsapp o email están vacíos, esos botones no se muestran.
export const site = {
  name: 'Inmersa',
  tagline: 'Espacios reales. Experiencias digitales.',
  city: 'Manizales, Colombia',
  whatsapp: '', // con indicativo y sin signos, ej. "573001234567"
  email: '',
  // Dirección del recorrido de demostración.
  demoUrl: import.meta.env.PUBLIC_DEMO_URL ?? '/t/casa-manizales',
};

export const plans = [
  {
    name: 'Esencial',
    price: '250.000',
    note: 'Casa de 7 a 12 escenas: $400.000',
    features: ['Hasta 6 escenas en alta calidad', 'Enlaces entre habitaciones', 'Enlace para compartir e incrustar', '12 meses de alojamiento'],
    highlight: false,
  },
  {
    name: 'Plus',
    price: '370.000',
    note: 'Casa de 7 a 12 escenas: $520.000',
    features: ['Todo lo del Esencial', 'Mejor imagen en ventanas y sombras (HDR)', 'Hasta 10 puntos de información', 'Medidas y detalles por espacio'],
    highlight: true,
  },
  {
    name: 'A la medida',
    price: null,
    note: 'Te respondemos con una propuesta.',
    features: ['Bodegas, almacenes y locales', 'Fincas y proyectos grandes', 'Inmobiliarias con varios inmuebles'],
    highlight: false,
  },
];

export const whatsappLink = (msg: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}` : null;

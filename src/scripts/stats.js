// Datos de EJEMPLO para el panel de demostración. Se generan con una semilla fija: no son mediciones reales.
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function makeStats(scenes, days) {
  const r = rng(20261213 + days);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const series = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    const dow = d.getDay();
    const weekend = dow === 0 || dow === 6 ? 1.45 : 1;
    const trend = 0.75 + 0.5 * ((days - i) / days);
    series.push({ date: d, visits: Math.max(1, Math.round((9 + r() * 9) * weekend * trend)) });
  }
  const visits = series.reduce((a, d) => a + d.visits, 0);
  const visitors = Math.round(visits * 0.74);
  const whatsapp = Math.round(visits * 0.091);
  const seconds = 168 + Math.round(r() * 20);

  const origins = [['WhatsApp', 46], ['Instagram', 22], ['Portal inmobiliario', 17], ['Código QR del letrero', 10], ['Directo', 5]]
    .map(([name, pct]) => ({ name, pct, n: Math.round((visits * pct) / 100) }));

  // Embudo: porcentaje de visitas que llegan a cada escena. Una escena "débil" cae más que las demás.
  const weak = Math.min(4, scenes.length - 1);
  let p = 100;
  const funnel = scenes.map((s, i) => {
    if (i > 0) p = Math.max(18, p - (i === weak ? 17 : 4 + r() * 6));
    return { id: s.id, title: s.title, pct: Math.round(p) };
  });

  const taps = [];
  for (const s of scenes) for (const h of s.hotspots) if (!h.target && h.text) taps.push({ text: h.text, scene: s.title, n: 0 });
  taps.forEach((t, i) => { t.n = Math.round(visits * (0.34 - i * 0.012) * (0.55 + r() * 0.6)); });
  taps.sort((a, b) => b.n - a.n);

  const drop = funnel.reduce((best, f, i) => (i > 0 && funnel[i - 1].pct - f.pct > best.d ? { d: funnel[i - 1].pct - f.pct, f } : best), { d: 0, f: funnel[0] });
  const topOrigin = origins[0];
  const insights = [
    `${topOrigin.name} trae ${topOrigin.pct} % de las visitas: conviene poner el enlace ahí primero.`,
    `La escena «${drop.f.title}» pierde ${drop.d} puntos de visitantes frente a la anterior: revisar su foto o el enlace que lleva a ella.`,
    `Los fines de semana hay cerca de un 45 % más de visitas: es el mejor momento para compartir el recorrido.`,
    `${Math.round((whatsapp / visits) * 100)} de cada 100 visitas terminan tocando el botón de WhatsApp.`,
  ];
  return { series, visits, visitors, whatsapp, seconds, origins, funnel, taps: taps.slice(0, 5), insights };
}

// Mapa de calor de ejemplo: puntos de atención alrededor de los puntos de información y de enlace de la escena.
export function heatPoints(scene, seed) {
  const r = rng(seed);
  const pts = scene.hotspots.map((h, i) => ({ yaw: h.yaw + (r() - 0.5) * 18, pitch: h.pitch + (r() - 0.5) * 12, w: 0.5 + r() * 0.5 - i * 0.04 }));
  for (let i = 0; i < 4; i++) pts.push({ yaw: (r() - 0.5) * 320, pitch: (r() - 0.5) * 50, w: 0.25 + r() * 0.3 });
  return pts;
}

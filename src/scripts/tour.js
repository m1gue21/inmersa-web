// Visor 360° de Inmersa sobre Pannellum. Lo usan el recorrido público y el panel de demostración.
// `scenes` es un arreglo mutable: [{ id, title, file, hotspots: [{ id, yaw, pitch, target, text, detail }] }]
export function createTour({ el, scenes, start, onScene, autoRotate = -2 }) {
  el.classList.add('tour-root');
  const host = document.createElement('div');
  host.className = 'tour-host';
  el.appendChild(host);
  const pop = document.createElement('div');
  pop.className = 'tour-pop';
  el.appendChild(pop);

  const closePop = () => { pop.style.display = 'none'; };
  const showPop = (h) => {
    pop.innerHTML = '<button type="button" aria-label="Cerrar">×</button><b></b><p></p>';
    pop.querySelector('b').textContent = h.text || '';
    pop.querySelector('p').textContent = h.detail || '';
    pop.querySelector('button').onclick = closePop;
    pop.style.display = 'block';
  };

  let viewer;
  const hs = (h) => ({
    id: h.id, yaw: h.yaw, pitch: h.pitch, type: 'custom',
    cssClass: 'pin ' + (h.pending ? 'pending' : h.target ? 'nav' : 'info'),
    createTooltipFunc: (d) => {
      d.textContent = h.pending ? '+' : h.target ? '→' : 'i';
      if (h.text) { const l = document.createElement('span'); l.textContent = h.text; d.appendChild(l); }
    },
    clickHandlerFunc: () => { if (h.pending) return; h.target ? viewer.loadScene(h.target) : showPop(h); },
  });

  const config = {};
  for (const s of scenes) {
    config[s.id] = { title: s.title, type: 'equirectangular', panorama: s.file, autoLoad: true, hotSpots: s.hotspots.map(hs) };
  }
  viewer = window.pannellum.viewer(host, {
    default: { firstScene: start || scenes[0].id, sceneFadeDuration: 700, autoRotate, compass: false, hfov: 105, minHfov: 50, maxHfov: 120 },
    scenes: config,
  });
  viewer.on('scenechange', () => { closePop(); onScene?.(viewer.getScene()); });
  viewer.on('load', () => onScene?.(viewer.getScene()));

  return {
    viewer,
    host,
    load: (id) => viewer.loadScene(id),
    current: () => viewer.getScene(),
    add: (sceneId, h) => viewer.addHotSpot(hs(h), sceneId),
    remove: (sceneId, id) => viewer.removeHotSpot(id, sceneId),
    look: (pitch, yaw) => viewer.lookAt(pitch, yaw, 90, 800),
    coords: (ev) => viewer.mouseEventToCoords(ev),
    stopRotate: () => viewer.stopAutoRotate(),
  };
}

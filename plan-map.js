// ═══════════════════════════════════════════════════════════════
// AFYA — Leaflet map for generated plans (reusable component)
// Used in index.html (planner) + plan.html (shared plan view)
// Requires Leaflet to be loaded. Exposes window.AfyaPlanMap.render(result).
// Containers expected: #planMap (map), #planMapWrapper, #planMapLegend.
// ═══════════════════════════════════════════════════════════════
(function(){
  'use strict';
  let _planMap = null;
  let _layers = [];
  const DAY_COLORS = ['#6D8F82','#D6BA7A','#4A9E6F','#8A6B1E','#9D4FCC','#C68A3C','#5C8D7F'];

  function _makeIcon(num, color){
    return L.divIcon({
      className: 'afya-pin',
      html: '<div style="background:'+color+';color:white;width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,.3);font-family:Syne,sans-serif;font-size:13px;font-weight:700"><span style="transform:rotate(45deg)">'+num+'</span></div>',
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    });
  }
  function _clear(){
    if (!_planMap) return;
    for (const l of _layers) try { _planMap.removeLayer(l); } catch(e){}
    _layers = [];
  }

  function render(result){
    const wrap = document.getElementById('planMapWrapper');
    const mapEl = document.getElementById('planMap');
    if (!wrap || !mapEl || typeof L === 'undefined') return;

    const daySets = [];
    if (result && result.multiDay && result.days) {
      result.days.forEach(d => {
        const items = (d.schedule || []).filter(x => x.latitude && x.longitude);
        if (items.length) daySets.push({ label: 'Day ' + d.day + (d.dayLabel ? ' · ' + d.dayLabel : ''), items });
      });
    } else if (result) {
      const items = (result.schedule || []).filter(x => x.latitude && x.longitude);
      if (items.length) daySets.push({ label: 'Your day', items });
    }

    if (!daySets.length) { wrap.style.display = 'none'; return; }
    wrap.style.display = 'block';

    if (!_planMap) {
      _planMap = L.map('planMap', { scrollWheelZoom: false }).setView([48.8566, 2.3522], 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(_planMap);
      _planMap.on('click', () => _planMap.scrollWheelZoom.enable());
      _planMap.on('mouseout', () => _planMap.scrollWheelZoom.disable());
    } else {
      _clear();
    }

    const legendEl = document.getElementById('planMapLegend');
    if (legendEl) {
      legendEl.innerHTML = daySets.map((ds, i) => {
        const c = DAY_COLORS[i % DAY_COLORS.length];
        return '<span style="display:inline-flex;align-items:center;gap:6px"><span style="width:10px;height:10px;background:' + c + ';border-radius:50%"></span>' + afyaEsc(ds.label) + '</span>';
      }).join('');
    }

    const allLatLngs = [];
    daySets.forEach((ds, dayIdx) => {
      const color = DAY_COLORS[dayIdx % DAY_COLORS.length];
      const latlngs = [];
      ds.items.forEach((item, i) => {
        const ll = [Number(item.latitude), Number(item.longitude)];
        latlngs.push(ll);
        allLatLngs.push(ll);
        const marker = L.marker(ll, { icon: _makeIcon(i + 1, color) }).addTo(_planMap);
        const safeName = afyaEsc(item.name || '');
        const hours = item.startTime && item.endTime ? ('<div style="font-size:11px;color:#6B8A9A;margin-top:3px">' + afyaEsc(item.startTime) + ' → ' + afyaEsc(item.endTime) + '</div>') : '';
        const dayBadge = daySets.length > 1 ? '<div style="font-size:10px;color:' + color + ';font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px">' + afyaEsc(ds.label) + '</div>' : '';
        marker.bindPopup(dayBadge + '<div style="font-family:Syne,sans-serif;font-weight:700;font-size:13px">' + safeName + '</div>' + hours);
        _layers.push(marker);
      });
      if (latlngs.length >= 2) {
        const poly = L.polyline(latlngs, { color, weight: 3, opacity: .75, dashArray: '8 8' }).addTo(_planMap);
        _layers.push(poly);
      }
    });

    if (allLatLngs.length) _planMap.fitBounds(L.latLngBounds(allLatLngs), { padding: [36, 36], maxZoom: 15 });
    setTimeout(() => _planMap && _planMap.invalidateSize(), 150);
  }

  window.AfyaPlanMap = { render };
})();

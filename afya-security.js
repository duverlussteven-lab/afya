// ═══════════════════════════════════════════════════════════════
// AFYA — Sécurité : affichage sûr des textes, profils publics, partage de plan.
// À charger AVANT les autres scripts de la page.
// ═══════════════════════════════════════════════════════════════
(function () {
  'use strict';
  const CHARS = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };

  // Texte affiché dans du HTML (contenu ou attribut).
  window.afyaEsc = function (v) {
    if (v === null || v === undefined || v === false) return '';
    return String(v).replace(/[&<>"'`]/g, c => CHARS[c]);
  };

  // Texte placé entre apostrophes dans un onclick="f('...')".
  window.afyaJsArg = function (v) {
    if (v === null || v === undefined) return '';
    return String(v).replace(/[^A-Za-z0-9 _-]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  };

  // Adresse web (href, src, background-image). Refuse javascript:, data:, etc.
  window.afyaUrl = function (v) {
    if (!v) return '';
    try {
      const u = new URL(String(v), window.location.href);
      if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
      return u.href
        .replace(/[()'"\\<>`\s]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'))
        .replace(/&/g, '&amp;');
    } catch (e) { return ''; }
  };

  // Profils des autres utilisateurs : uniquement les champs publics.
  // withEmail : pages admin. La base ne renvoie les e-mails qu'aux admins.
  window.afyaGetProfiles = async function (sb, ids, withEmail) {
    const map = {};
    const list = [...new Set((ids || []).filter(Boolean))];
    if (!list.length) return map;
    const { data, error } = await sb.from('public_profiles').select('id, first_name, avatar_url, role').in('id', list);
    if (error) console.error('Error loading public profiles:', error);
    (data || []).forEach(p => { map[p.id] = p; });
    if (withEmail) {
      const { data: priv } = await sb.from('profiles').select('id, email').in('id', list);
      (priv || []).forEach(p => { if (map[p.id]) map[p.id].email = p.email; });
    }
    return map;
  };

  // Ajoute .profiles à chaque réponse (même format qu'avant).
  window.afyaWithProfiles = async function (sb, rows, withEmail) {
    const list = rows || [];
    const map = await window.afyaGetProfiles(sb, list.map(r => r.author_id), withEmail);
    return list.map(r => Object.assign({}, r, { profiles: map[r.author_id] || null }));
  };

  // Plan partagé : seulement ce que plan.html affiche. Jamais l'adresse ou la
  // position de départ, l'adresse de l'hôtel, les préférences ni les lieux visités.
  const ITEM_FIELDS = ['id', 'name', 'emoji', 'address', 'latitude', 'longitude', 'startTime', 'endTime'];
  function cleanItems(items) {
    return (items || []).map(it => {
      const out = {};
      ITEM_FIELDS.forEach(f => { if (it[f] !== undefined && it[f] !== null) out[f] = it[f]; });
      return out;
    });
  }
  window.afyaSharePayload = function (result) {
    const out = { preferences: { city: result.preferences && result.preferences.city || null } };
    if (result.totalPrice != null) out.totalPrice = result.totalPrice;
    if (result.multiDay) {
      out.multiDay = true;
      out.days = (result.days || []).map(d => {
        const day = { day: d.day, date: d.date, dayLabel: d.dayLabel, schedule: cleanItems(d.schedule) };
        if (d.startFrom && d.startFrom.kind === 'hotel') {
          const n = String(d.startFrom.name || '').trim();
          // Un nom qui contient un chiffre peut être une adresse (« 12 rue… ») : on ne le partage pas.
          day.startFrom = { kind: 'hotel', name: n && !/\d/.test(n) ? n : '' };
        }
        return day;
      });
    } else {
      out.schedule = cleanItems(result.schedule);
    }
    return out;
  };
})();

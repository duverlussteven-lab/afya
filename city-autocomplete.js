// ═══════════════════════════════════════════════════════════════════
// AFYA — City / Country autocomplete (shared component)
// Usage: CityAC.init('inputId') or CityAC.init('inputId','country')
// ═══════════════════════════════════════════════════════════════════
(function () {
  'use strict';

  // ── Styles ──────────────────────────────────────────────────────
  (function injectStyles() {
    if (document.getElementById('city-ac-styles')) return;
    const s = document.createElement('style');
    s.id = 'city-ac-styles';
    s.textContent = `
.city-ac-wrap { position: relative; }
.city-ac-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0; right: 0;
  background: var(--sur, #fff);
  border: 1px solid var(--border, #dde4e0);
  border-radius: 10px;
  box-shadow: 0 8px 28px rgba(0,0,0,.10);
  z-index: 2000;
  display: none;
  max-height: 232px;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
}
.city-ac-item {
  padding: 9px 14px;
  font-size: 13.5px;
  color: var(--ink, #1D2B3A);
  cursor: pointer;
  border-bottom: 1px solid var(--border, #dde4e0);
  transition: background .12s;
  font-family: var(--ui, 'DM Sans', sans-serif);
  display: flex;
  align-items: center;
  gap: 8px;
}
.city-ac-item:last-child { border-bottom: none; }
.city-ac-item:hover, .city-ac-item.ac-active {
  background: rgba(109,143,130,.09);
  color: var(--sage, #6D8F82);
}
.city-ac-item .ac-icon { font-size: 14px; opacity: .7; }
.city-ac-empty {
  padding: 11px 14px;
  font-size: 12.5px;
  color: var(--ink3, #7A93A8);
  font-style: italic;
  font-family: var(--ui, 'DM Sans', sans-serif);
}
.city-ac-hint {
  padding: 7px 14px;
  font-size: 11px;
  font-family: var(--ui, 'DM Sans', sans-serif);
  color: var(--ink3, #7A93A8);
  background: var(--bg2, #F6F3EE);
  border-top: 1px solid var(--border, #dde4e0);
  border-radius: 0 0 10px 10px;
  text-align: center;
}
    `;
    document.head.appendChild(s);
  })();

  // ── Cache Supabase data ──────────────────────────────────────────
  let _cache = null;
  let _loading = false;
  let _waiters = [];

  async function _loadAll() {
    if (_cache) return _cache;
    if (_loading) {
      return new Promise(function (res) { _waiters.push(res); });
    }
    _loading = true;

    const sb = window.sb;
    if (!sb) {
      _cache = { cities: [], countries: [] };
      _loading = false;
      _waiters.forEach(function (r) { r(_cache); });
      _waiters = [];
      return _cache;
    }

    try {
      const [r1, r2] = await Promise.all([
        sb.from('restaurants').select('city, country').not('city', 'is', null),
        sb.from('activities').select('city, country').not('city', 'is', null)
      ]);

      const cSet = new Set();
      const ctrSet = new Set();
      [...(r1.data || []), ...(r2.data || [])].forEach(function (row) {
        if (row.city  && row.city.trim())    cSet.add(row.city.trim());
        if (row.country && row.country.trim()) ctrSet.add(row.country.trim());
      });

      _cache = {
        cities:    [...cSet].sort(function (a, b) { return a.localeCompare(b); }),
        countries: [...ctrSet].sort(function (a, b) { return a.localeCompare(b); })
      };
    } catch (e) {
      _cache = { cities: [], countries: [] };
    }

    _loading = false;
    _waiters.forEach(function (r) { r(_cache); });
    _waiters = [];
    return _cache;
  }

  function invalidate() { _cache = null; }

  // ── Init autocomplete on an input ───────────────────────────────
  function init(inputId, type) {
    type = type || 'city';
    const ICON = type === 'country' ? '🌍' : '📍';

    // Wait for DOM if needed
    function _attach() {
      const input = document.getElementById(inputId);
      if (!input) return;

      // Mark parent as relative container
      const parent = input.parentElement;
      parent.classList.add('city-ac-wrap');

      // Dropdown element
      const dd = document.createElement('div');
      dd.className = 'city-ac-dropdown';
      parent.appendChild(dd);

      // Pre-fetch on init
      _loadAll();

      function _getList(data) {
        return type === 'country' ? data.countries : data.cities;
      }

      function _render(matches, showHint) {
        dd.innerHTML = '';
        if (!matches.length) {
          const empty = document.createElement('div');
          empty.className = 'city-ac-empty';
          empty.textContent = type === 'country' ? 'Aucun pays enregistré' : 'Aucune ville enregistrée';
          dd.appendChild(empty);
          dd.style.display = 'block';
          return;
        }
        matches.slice(0, 10).forEach(function (m) {
          const item = document.createElement('div');
          item.className = 'city-ac-item';
          item.innerHTML = '<span class="ac-icon">' + ICON + '</span>' + _esc(m);
          item.addEventListener('mousedown', function (e) {
            e.preventDefault();
            input.value = m;
            dd.style.display = 'none';
            input.dispatchEvent(new Event('change', { bubbles: true }));
          });
          dd.appendChild(item);
        });
        if (showHint && matches.length > 10) {
          const hint = document.createElement('div');
          hint.className = 'city-ac-hint';
          hint.textContent = (matches.length - 10) + ' résultat(s) supplémentaire(s) — affinez la recherche';
          dd.appendChild(hint);
        }
        dd.style.display = 'block';
      }

      async function _update() {
        const val = input.value.trim().toLowerCase();
        const data = await _loadAll();
        const list = _getList(data);

        if (!list.length) { dd.style.display = 'none'; return; }

        const matches = val
          ? list.filter(function (v) { return v.toLowerCase().includes(val); })
          : list;

        _render(matches, true);
      }

      input.addEventListener('input', _update);

      input.addEventListener('focus', function () {
        _update();
      });

      input.addEventListener('blur', function () {
        setTimeout(function () { dd.style.display = 'none'; }, 200);
      });

      input.setAttribute('autocomplete', 'off');
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', _attach);
    } else {
      _attach();
    }
  }

  function _esc(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  window.CityAC = { init: init, invalidate: invalidate };
})();

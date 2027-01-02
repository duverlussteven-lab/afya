// ═══════════════════════════════════════════════════════════════════════════
// AI-PLANNER.JS — IA MAISON AFYA
// Système intelligent de génération de plannings personnalisés
// Pas d'API externe (OpenAI, Claude...) : algorithme de scoring + sélection
//
// Modules :
//   1. Fondations (fetch, filters, hours) ← CE FICHIER
//   2. Scoring (à venir)
//   3. Selection avec diversité (à venir)
//   4. Generation chronologique (à venir)
//   5. Affichage (à venir)
//
// Usage :
//   const plan = await window.AfyaAI.generatePlan({
//     city: 'Paris',
//     date: '2026-05-25',
//     leaveAt: '09:00',
//     returnBy: '23:00',
//     group: 'couple',         // 'solo','couple','family','friends','business'
//     pace: 'balanced',        // 'relaxed','balanced','packed'
//     budgetMin: 50, budgetMax: 200,
//     categories: ['Food','Culture','Sightseeing'],
//     radius: 15,
//     wantsNightlife: true,
//     multiDay: false          // pour single day
//   });
// ═══════════════════════════════════════════════════════════════════════════

(function() {
  'use strict';

  // ════════════════════════════════════════════════════════════════════════
  // 1) CONSTANTES & DÉFAUTS INTELLIGENTS
  // ════════════════════════════════════════════════════════════════════════
  
  /**
   * Horaires par défaut intelligents — utilisés si opening_hours = null en BD.
   * Permet à l'IA de fonctionner même si l'admin n'a pas saisi les vrais horaires.
   */
  const DEFAULT_HOURS = {
    // Restaurants par type de cuisine
    restaurant: {
      default: {
        monday:[{open:'12:00',close:'14:30'},{open:'19:00',close:'23:00'}],
        tuesday:[{open:'12:00',close:'14:30'},{open:'19:00',close:'23:00'}],
        wednesday:[{open:'12:00',close:'14:30'},{open:'19:00',close:'23:00'}],
        thursday:[{open:'12:00',close:'14:30'},{open:'19:00',close:'23:00'}],
        friday:[{open:'12:00',close:'14:30'},{open:'19:00',close:'23:30'}],
        saturday:[{open:'12:00',close:'14:30'},{open:'19:00',close:'23:30'}],
        sunday:[{open:'12:00',close:'14:30'},{open:'19:00',close:'22:30'}]
      },
      brasserie: {
        monday:[{open:'11:30',close:'23:30'}],tuesday:[{open:'11:30',close:'23:30'}],
        wednesday:[{open:'11:30',close:'23:30'}],thursday:[{open:'11:30',close:'23:30'}],
        friday:[{open:'11:30',close:'23:30'}],saturday:[{open:'11:30',close:'23:30'}],
        sunday:[{open:'11:30',close:'23:00'}]
      },
      cafe: {
        monday:[{open:'07:00',close:'19:00'}],tuesday:[{open:'07:00',close:'19:00'}],
        wednesday:[{open:'07:00',close:'19:00'}],thursday:[{open:'07:00',close:'19:00'}],
        friday:[{open:'07:00',close:'19:00'}],saturday:[{open:'08:00',close:'19:00'}],
        sunday:[{open:'08:00',close:'18:00'}]
      }
    },
    
    // Activités par tag
    activity: {
      default: {
        monday:[{open:'10:00',close:'18:00'}],tuesday:[{open:'10:00',close:'18:00'}],
        wednesday:[{open:'10:00',close:'18:00'}],thursday:[{open:'10:00',close:'18:00'}],
        friday:[{open:'10:00',close:'18:00'}],saturday:[{open:'10:00',close:'18:00'}],
        sunday:[{open:'10:00',close:'18:00'}]
      },
      Culture: {
        monday:[{open:'10:00',close:'18:00'}],tuesday:[{open:'10:00',close:'18:00'}],
        wednesday:[{open:'10:00',close:'18:00'}],thursday:[{open:'10:00',close:'18:00'}],
        friday:[{open:'10:00',close:'21:00'}],saturday:[{open:'10:00',close:'18:00'}],
        sunday:[{open:'10:00',close:'18:00'}]
      },
      Outdoors: {
        monday:[{open:'06:00',close:'22:00'}],tuesday:[{open:'06:00',close:'22:00'}],
        wednesday:[{open:'06:00',close:'22:00'}],thursday:[{open:'06:00',close:'22:00'}],
        friday:[{open:'06:00',close:'22:00'}],saturday:[{open:'06:00',close:'22:00'}],
        sunday:[{open:'06:00',close:'22:00'}]
      },
      Sightseeing: {
        monday:[{open:'09:00',close:'19:00'}],tuesday:[{open:'09:00',close:'19:00'}],
        wednesday:[{open:'09:00',close:'19:00'}],thursday:[{open:'09:00',close:'19:00'}],
        friday:[{open:'09:00',close:'19:00'}],saturday:[{open:'09:00',close:'19:00'}],
        sunday:[{open:'09:00',close:'19:00'}]
      },
      Nightlife: {
        monday:[{open:'19:00',close:'02:00'}],tuesday:[{open:'19:00',close:'02:00'}],
        wednesday:[{open:'19:00',close:'02:00'}],thursday:[{open:'19:00',close:'02:00'}],
        friday:[{open:'19:00',close:'04:00'}],saturday:[{open:'19:00',close:'04:00'}],
        sunday:[{open:'19:00',close:'01:00'}]
      },
      Sports: {
        monday:[{open:'09:00',close:'21:00'}],tuesday:[{open:'09:00',close:'21:00'}],
        wednesday:[{open:'09:00',close:'21:00'}],thursday:[{open:'09:00',close:'21:00'}],
        friday:[{open:'09:00',close:'21:00'}],saturday:[{open:'09:00',close:'19:00'}],
        sunday:[{open:'09:00',close:'19:00'}]
      },
      Wellness: {
        monday:[{open:'10:00',close:'20:00'}],tuesday:[{open:'10:00',close:'20:00'}],
        wednesday:[{open:'10:00',close:'20:00'}],thursday:[{open:'10:00',close:'20:00'}],
        friday:[{open:'10:00',close:'20:00'}],saturday:[{open:'10:00',close:'18:00'}],
        sunday:[{open:'10:00',close:'18:00'}]
      },
      Shopping: {
        monday:[{open:'10:00',close:'20:00'}],tuesday:[{open:'10:00',close:'20:00'}],
        wednesday:[{open:'10:00',close:'20:00'}],thursday:[{open:'10:00',close:'20:00'}],
        friday:[{open:'10:00',close:'20:00'}],saturday:[{open:'10:00',close:'20:00'}],
        sunday:[]
      },
      Shows: {
        monday:[{open:'19:00',close:'23:00'}],tuesday:[{open:'19:00',close:'23:00'}],
        wednesday:[{open:'14:00',close:'23:00'}],thursday:[{open:'19:00',close:'23:00'}],
        friday:[{open:'19:00',close:'23:30'}],saturday:[{open:'14:00',close:'23:30'}],
        sunday:[{open:'14:00',close:'22:00'}]
      },
      Food: {
        monday:[{open:'10:00',close:'22:00'}],tuesday:[{open:'10:00',close:'22:00'}],
        wednesday:[{open:'10:00',close:'22:00'}],thursday:[{open:'10:00',close:'22:00'}],
        friday:[{open:'10:00',close:'22:00'}],saturday:[{open:'10:00',close:'22:00'}],
        sunday:[{open:'10:00',close:'22:00'}]
      }
    }
  };

  // Durées par défaut (en minutes) si non spécifiées
  const DEFAULT_DURATION = {
    restaurant: 90,  // Un repas dure ~90 min en moyenne
    activity: 90     // Une activité dure ~90 min en moyenne
  };

  // Nombre d'items selon le pace
  const PACE_ITEMS = {
    relaxed: 3,
    balanced: 5,
    packed: 8
  };

  // ════════════════════════════════════════════════════════════════════════
  // TIME AFFINITY — Quel moment de la journée est propice pour quel lieu
  // ════════════════════════════════════════════════════════════════════════
  // Un bar n'a rien à faire le matin ; un Starbucks fonctionne matin + goûter
  // mais pas vraiment pour un dîner ; un musée n'ouvre pas la nuit. On stocke
  // en DB un poids 0.0-1.0 par créneau dans la colonne time_affinity (JSONB)
  // et on l'applique DEUX fois dans l'algo :
  //   (a) au scoring global : bonus moyen sur les créneaux de la journée
  //       (ceux qui tomberont entre leaveAt et returnBy)
  //   (b) au placement : parmi les sélectionnés, on place dans chaque slot
  //       celui qui maximise son affinity pour ce slot, et on rejette ceux
  //       dont l'affinity est trop basse (< MIN_SLOT_AFFINITY).
  const TIME_SLOTS = ['morning','lunch','afternoon','aperitif','dinner','night'];
  // Bornes inclusives [from, to) en minutes depuis minuit
  const SLOT_BOUNDS = {
    morning:   [ 6*60,  11*60 + 30],
    lunch:     [11*60 + 30, 14*60 + 30],
    afternoon: [14*60 + 30, 17*60 + 30],
    aperitif:  [17*60 + 30, 19*60 + 30],
    dinner:    [19*60 + 30, 22*60 + 30],
    night:     [22*60 + 30, 24*60 + 4*60] // 22h30 → 4h du matin
  };
  const DEFAULT_AFFINITY = { morning:0.5, lunch:0.5, afternoon:0.5, aperitif:0.5, dinner:0.5, night:0.3 };
  const MIN_SLOT_AFFINITY = 0.15; // en dessous, on ne place pas l'item dans ce slot

  function _slotForMinutes(m){
    // Normalise sur 24h, gère la plage nocturne qui chevauche minuit
    const mm = ((m % (24*60)) + 24*60) % (24*60);
    for (const s of TIME_SLOTS) {
      const [a, b] = SLOT_BOUNDS[s];
      if (s === 'night') {
        if (mm >= a || mm < (b - 24*60)) return 'night';
      } else if (mm >= a && mm < b) {
        return s;
      }
    }
    return 'afternoon';
  }

  function _itemAffinity(item, slot){
    const ta = item && item.time_affinity;
    if (ta && typeof ta === 'object' && typeof ta[slot] === 'number') return ta[slot];
    return DEFAULT_AFFINITY[slot] != null ? DEFAULT_AFFINITY[slot] : 0.5;
  }

  // Moyenne de l'affinité sur TOUS les slots qui tombent dans la journée
  // de l'utilisateur (entre leaveAt et returnBy). Sert de bonus/malus au
  // scoring global : un bar sera favorisé pour une soirée, un café pour
  // une journée qui démarre tôt.
  function _dayAffinityFor(item, prefs){
    const leave  = typeof prefs.leaveAt  === 'string' ? _tStrToMin(prefs.leaveAt)  : 9*60;
    const back   = typeof prefs.returnBy === 'string' ? _tStrToMin(prefs.returnBy) : 23*60;
    const dayEnd = Math.max(leave + 60, back);
    // On compte chaque slot avec un poids = proportion de ce slot couverte par la journée
    let sum = 0, totalW = 0;
    for (const s of TIME_SLOTS) {
      const [a, b0] = SLOT_BOUNDS[s];
      const b = s === 'night' ? Math.min(dayEnd, b0) : b0;
      const overlap = Math.max(0, Math.min(dayEnd, b) - Math.max(leave, a));
      if (overlap <= 0) continue;
      const w = overlap / (b - a);
      sum += _itemAffinity(item, s) * w;
      totalW += w;
    }
    return totalW > 0 ? (sum / totalW) : 0.5;
  }

  // Parse d'une string HH:MM — redéfini local pour que le bloc TIME_AFFINITY
  // soit auto-portant (timeToMinutes est défini plus bas dans le fichier).
  function _tStrToMin(s){
    if (!s || typeof s !== 'string') return 0;
    const p = s.split(':');
    return (parseInt(p[0],10)||0)*60 + (parseInt(p[1],10)||0);
  }

  // ════════════════════════════════════════════════════════════════════════
  // 2) HELPERS — Horaires & Dates
  // ════════════════════════════════════════════════════════════════════════
  
  function timeToMinutes(timeStr) {
    if (!timeStr) return 0;
    const [h, m] = timeStr.split(':').map(Number);
    return h * 60 + m;
  }

  function minutesToTime(minutes) {
    minutes = ((minutes % (24 * 60)) + 24 * 60) % (24 * 60);
    const h = Math.floor(minutes / 60).toString().padStart(2, '0');
    const m = (minutes % 60).toString().padStart(2, '0');
    return `${h}:${m}`;
  }

  function getDayKey(dateStr) {
    const dayKeys = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    const date = new Date(dateStr + 'T12:00:00');
    return dayKeys[date.getDay()];
  }

  /**
   * Récupère les horaires d'un item, en utilisant les défauts si null.
   */
  function getEffectiveHours(item, isRestaurant) {
    if (item.opening_hours && typeof item.opening_hours === 'object') {
      return { hours: item.opening_hours, isDefault: false };
    }
    
    // Fallback sur défauts intelligents
    const type = isRestaurant ? 'restaurant' : 'activity';
    const subtype = isRestaurant 
      ? (item.cuisine || '').toLowerCase()
      : (item.tag || '').toString();
    
    const defaults = DEFAULT_HOURS[type];
    const hours = defaults[subtype] || defaults.default;
    return { hours, isDefault: true };
  }

  /**
   * Vérifie si un lieu est ouvert et utilisable à une heure donnée,
   * en tenant compte de min_arrival_before_close.
   */
  function isUsableAt(item, dateStr, timeStr, isRestaurant) {
    const { hours } = getEffectiveHours(item, isRestaurant);
    const dayKey = getDayKey(dateStr);
    const slots = hours[dayKey];
    
    if (!slots || slots.length === 0) return false; // Fermé ce jour
    
    const minArrival = item.min_arrival_before_close || (isRestaurant ? 60 : 60);
    const targetMin = timeToMinutes(timeStr);
    
    for (const slot of slots) {
      const openMin = timeToMinutes(slot.open);
      let closeMin = timeToMinutes(slot.close);
      if (closeMin <= openMin) closeMin += 24 * 60; // Fermeture après minuit
      
      let target = targetMin;
      if (target < openMin) target += 24 * 60;
      
      // L'user doit arriver au moins minArrival minutes avant fermeture
      if (target >= openMin && target <= (closeMin - minArrival)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Calcule la distance entre 2 points GPS (km) — formule de Haversine.
   * Utilisé si distance_km n'est pas pré-calculée en BD.
   */
  function haversineDistance(lat1, lon1, lat2, lon2) {
    if (!lat1 || !lat2 || !lon1 || !lon2) return null;
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 + 
              Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * 
              Math.sin(dLon/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  }

  // ════════════════════════════════════════════════════════════════════════
  // 3) FETCH — Récupération des candidats depuis Supabase
  // ════════════════════════════════════════════════════════════════════════
  
  async function fetchCandidates(city) {
    if (!window.sb) {
      console.error('AfyaAI: Supabase client (window.sb) not available');
      return { restaurants: [], activities: [] };
    }
    
    // Normalise la ville (case-insensitive)
    const cityVariants = [city, city.toUpperCase(), city.toLowerCase(), 
                          city.charAt(0).toUpperCase() + city.slice(1).toLowerCase()];
    const uniqueVariants = [...new Set(cityVariants)];
    
    try {
      // Récupère TOUS les restaurants de la ville (toutes variantes)
      const { data: restaurants, error: restErr } = await window.sb
        .from('restaurants')
        .select('*')
        .in('city', uniqueVariants)
        .range(0, 99999);
      
      if (restErr) console.warn('AfyaAI: restaurants fetch error', restErr);
      
      // Récupère TOUTES les activités de la ville
      const { data: activities, error: actErr } = await window.sb
        .from('activities')
        .select('*')
        .in('city', uniqueVariants)
        .range(0, 99999);
      
      if (actErr) console.warn('AfyaAI: activities fetch error', actErr);
      
      console.log(`AfyaAI: fetched ${restaurants?.length || 0} restaurants, ${activities?.length || 0} activities for ${city}`);
      
      return {
        restaurants: restaurants || [],
        activities: activities || []
      };
    } catch (e) {
      console.error('AfyaAI: fetch error', e);
      return { restaurants: [], activities: [] };
    }
  }

  // ════════════════════════════════════════════════════════════════════════
  // 4) FILTERS — Filtrage des candidats selon les préférences
  // ════════════════════════════════════════════════════════════════════════
  
  /**
   * Filtre les restaurants selon les préférences.
   */
  function filterRestaurants(restaurants, prefs) {
    const excl = prefs.excludeIds;
    const excludes = excl ? (excl instanceof Set ? excl : new Set(excl)) : null;
    return restaurants.filter(r => {
      if (excludes && r.id && excludes.has(r.id)) return false;
      // Filtre budget : on garde si la fourchette de prix overlap avec le budget user
      const priceMin = parseFloat(r.price_min) || 0;
      const priceMax = parseFloat(r.price_max) || priceMin;
      
      // Si user a budget 50-200€, on garde resto qui coûte au minimum dans cette fourchette
      // OU dont la fourchette overlap
      const restoFitsBudget = priceMin <= prefs.budgetMax && priceMax >= prefs.budgetMin;
      if (!restoFitsBudget) return false;
      
      // Filtre rayon : prioriser l'adresse de départ user si fournie, sinon
      // fallback sur distance_km stockée (centre ville).
      let distForRadius = null;
      if (prefs.userLat != null && prefs.userLng != null && r.latitude && r.longitude) {
        distForRadius = haversineDistance(prefs.userLat, prefs.userLng, r.latitude, r.longitude);
      } else if (r.distance_km != null) {
        const d = parseFloat(r.distance_km);
        if (!isNaN(d)) distForRadius = d;
      }
      if (distForRadius != null && distForRadius > prefs.radius) return false;
      // On stocke pour le scoring (évite un double calcul)
      if (distForRadius != null) r._distToUser = distForRadius;
      
      return true;
    });
  }

  /**
   * Filtre les activités selon les préférences (catégories, budget, rayon, nightlife).
   */
  function filterActivities(activities, prefs) {
    const excl = prefs.excludeIds;
    const excludes = excl ? (excl instanceof Set ? excl : new Set(excl)) : null;
    return activities.filter(a => {
      if (excludes && a.id && excludes.has(a.id)) return false;
      // Filtre catégorie (tag) — uniquement celles cochées par le user
      const tag = a.tag || '';
      if (prefs.categories && prefs.categories.length > 0) {
        if (!prefs.categories.includes(tag)) return false;
      }
      
      // Filtre budget
      const price = parseFloat(a.price) || 0;
      if (price > prefs.budgetMax) return false;

      // Filtre "Free only" : si le toggle est activé on exige price = 0.
      // (Les musées gratuits -26 UE sont inclus quand student=true ailleurs ;
      // ici on veut la gratuité pour TOUT LE MONDE, donc price == 0 strict.)
      if (prefs.freeActsOnly === true && price > 0) return false;
      
      // Filtre rayon : prioriser userLat/userLng, sinon distance_km stockée.
      let distForRadius = null;
      if (prefs.userLat != null && prefs.userLng != null && a.latitude && a.longitude) {
        distForRadius = haversineDistance(prefs.userLat, prefs.userLng, a.latitude, a.longitude);
      } else if (a.distance_km != null) {
        const d = parseFloat(a.distance_km);
        if (!isNaN(d)) distForRadius = d;
      }
      if (distForRadius != null && distForRadius > prefs.radius) return false;
      if (distForRadius != null) a._distToUser = distForRadius;
      
      // Filtre Nightlife
      if (a.is_nightlife === true) {
        // Si user ne veut pas de nightlife → exclure
        if (!prefs.wantsNightlife) return false;
        
        // Si user en mode Family → exiger family_nightlife = true
        if (prefs.group === 'family' && !a.family_nightlife) return false;
      }
      
      return true;
    });
  }

  // ════════════════════════════════════════════════════════════════════════
  // MODULE 2 — SCORING
  // Attribue un score 0–1 à chaque candidat selon 4 critères pondérés.
  // ════════════════════════════════════════════════════════════════════════

  function scoreRestaurant(r, prefs) {
    const rating     = parseFloat(r.rating) || 3.5;
    const priceMin   = parseFloat(r.price_min) || 0;
    const priceMax   = parseFloat(r.price_max) || priceMin;
    const priceMid   = (priceMin + priceMax) / 2;
    const budgetRange = Math.max(prefs.budgetMax - prefs.budgetMin, 10);
    const budgetFit  = Math.max(0, 1 - Math.abs(priceMid - prefs.budgetMax * 0.5) / budgetRange);
    const dist       = r._distToUser != null ? r._distToUser : parseFloat(r.distance_km);
    const distScore  = (!isNaN(dist) && prefs.radius > 0) ? Math.max(0, 1 - dist / prefs.radius) : 0.5;
    const suitScore  = (r.suitable_for && Array.isArray(r.suitable_for) && r.suitable_for.length)
                       ? (r.suitable_for.includes(prefs.group) ? 1 : 0.4) : 0.5;
    const reviews    = parseInt(r.reviews_count) || 0;
    const dayAff     = typeof r._dayAffinity === 'number' ? r._dayAffinity : _dayAffinityFor(r, prefs);

    // Weights: rating 0.25, budget 0.15, dist 0.15, suit 0.10, reviews 0.10,
    // TIME AFFINITY 0.25 — le gros nouveau facteur qui rend les suggestions
    // cohérentes avec le moment de la journée demandé.
    return (rating / 5)               * 0.25
         + budgetFit                  * 0.15
         + distScore                  * 0.15
         + suitScore                  * 0.10
         + Math.min(1, reviews / 100) * 0.10
         + dayAff                     * 0.25;
  }

  function scoreActivity(a, prefs) {
    const rating     = parseFloat(a.rating) || 3.5;
    const price      = parseFloat(a.price) || 0;
    const budgetRange = Math.max(prefs.budgetMax - prefs.budgetMin, 10);
    const budgetFit  = price === 0 ? 1 : Math.max(0, 1 - Math.abs(price - prefs.budgetMax * 0.25) / budgetRange);
    const dist       = a._distToUser != null ? a._distToUser : parseFloat(a.distance_km);
    const distScore  = (!isNaN(dist) && prefs.radius > 0) ? Math.max(0, 1 - dist / prefs.radius) : 0.5;
    const suitScore  = (a.suitable_for && Array.isArray(a.suitable_for) && a.suitable_for.length)
                       ? (a.suitable_for.includes(prefs.group) ? 1 : 0.4) : 0.5;
    const reviews    = parseInt(a.review_count) || 0;
    const dayAff     = typeof a._dayAffinity === 'number' ? a._dayAffinity : _dayAffinityFor(a, prefs);

    return (rating / 5)               * 0.25
         + budgetFit                  * 0.15
         + distScore                  * 0.15
         + suitScore                  * 0.10
         + Math.min(1, reviews / 100) * 0.10
         + dayAff                     * 0.25;
  }

  // ────────────────────────────────────────────────────────────────────
  // Détection des chaînes / franchises : regroupe les entrées ayant un
  // nom strictement identique (ex: 47 McDonald's à Paris) pour que l'algo
  // ne les considère que comme UNE seule option de pick (sinon elles
  // auraient 47 fois plus de chances d'être sélectionnées). On garde le
  // représentant le plus proche de l'utilisateur, et on expose au reste
  // du code _chain_count & _chain_siblings pour pouvoir dire sur la card
  // "1 adresse sur 47 — voir les autres".
  // ────────────────────────────────────────────────────────────────────
  function _collapseChains(items) {
    const groups = {};
    for (const it of items) {
      const key = ((it.name || '') + '').toLowerCase().trim();
      if (!key) continue;
      (groups[key] = groups[key] || []).push(it);
    }
    const out = [];
    for (const key in groups) {
      const g = groups[key];
      if (g.length === 1) { out.push(g[0]); continue; }
      // Au moins 2 occurrences du même nom : traiter comme une chaîne.
      // Garde le représentant le plus proche (distance_km ascendante).
      g.sort(function(a, b){
        const da = parseFloat(a.distance_km); const db = parseFloat(b.distance_km);
        return (isNaN(da)?99:da) - (isNaN(db)?99:db);
      });
      const rep = Object.assign({}, g[0], {
        _chain_count: g.length,
        _chain_siblings: g.slice(1).map(function(x){
          return { id: x.id, address: x.address, postal_code: x.postal_code,
                   latitude: x.latitude, longitude: x.longitude,
                   google_maps_url: x.google_maps_url, distance_km: x.distance_km };
        })
      });
      out.push(rep);
    }
    return out;
  }

  function scoreAllCandidates(candidates, prefs) {
    // 1) Dédup par chaîne AVANT le scoring (évite le biais de volume)
    const dedupRestos = _collapseChains(candidates.restaurants || []);
    const dedupActs   = _collapseChains(candidates.activities  || []);

    // 2) Pré-calcul du bonus/malus time-affinity sur les créneaux de la
    //    journée (calculé UNE fois par item, utilisé par scoreX ensuite).
    dedupRestos.forEach(r => { r._dayAffinity = _dayAffinityFor(r, prefs); });
    dedupActs.forEach(a   => { a._dayAffinity = _dayAffinityFor(a, prefs); });

    const scoredRestaurants = dedupRestos.map(r => ({
      ...r,
      _score: scoreRestaurant(r, prefs),
      _type: 'restaurant',
      _duration: parseInt(r.avg_duration_min) || DEFAULT_DURATION.restaurant
    })).sort((a, b) => b._score - a._score);

    const scoredActivities = dedupActs.map(a => ({
      ...a,
      _score: scoreActivity(a, prefs),
      _type: 'activity',
      _duration: parseInt(a.avg_duration_min) || DEFAULT_DURATION.activity
    })).sort((a, b) => b._score - a._score);

    return { scoredRestaurants, scoredActivities };
  }

  // ════════════════════════════════════════════════════════════════════════
  // MODULE 3 — SÉLECTION AVEC DIVERSITÉ
  // Évite les doublons de tags/cuisines, respecte le target de pace.
  // ════════════════════════════════════════════════════════════════════════

  function selectWithDiversity(scored, prefs) {
    const leaveMin    = timeToMinutes(prefs.leaveAt);
    const returnMin   = timeToMinutes(prefs.returnBy);
    const dayHours    = (returnMin - leaveMin) / 60;
    const targetRestos = dayHours >= 8 ? 2 : 1;
    const totalTarget  = PACE_ITEMS[prefs.pace] || 5;
    const targetActs   = Math.max(1, totalTarget - targetRestos);
    const budgetCap    = prefs.budgetMax || 9999;
    const budgetFloor  = prefs.budgetMin || 0;

    let spent = 0;
    const selectedRestaurants = _selectRestosDiverse(scored.scoredRestaurants, targetRestos, budgetCap, spent);
    spent = selectedRestaurants.reduce(function(s, r) { return s + _getCost(r); }, 0);
    const selectedActivities = _selectActsDiverse(scored.scoredActivities, targetActs, budgetCap, spent);
    spent = selectedRestaurants.concat(selectedActivities).reduce(function(s, i) { return s + _getCost(i); }, 0);

    _upgradeToMeetFloor(selectedRestaurants, scored.scoredRestaurants, selectedActivities, scored.scoredActivities, spent, budgetFloor, budgetCap);

    return { selectedRestaurants, selectedActivities };
  }

  function _upgradeToMeetFloor(selR, allR, selA, allA, spent, floor, cap) {
    if (spent >= floor) return;
    var pairs = [];
    var i;
    for (i = 0; i < selA.length; i++) pairs.push({ idx: i, list: selA, pool: allA });
    for (i = 0; i < selR.length; i++) pairs.push({ idx: i, list: selR, pool: allR });
    pairs.sort(function(a, b) { return _getCost(a.list[a.idx]) - _getCost(b.list[b.idx]); });

    for (var p = 0; p < pairs.length; p++) {
      if (spent >= floor) break;
      var entry = pairs[p];
      var cur = entry.list[entry.idx];
      var curCost = _getCost(cur);
      for (var c = 0; c < entry.pool.length; c++) {
        var cand = entry.pool[c];
        if (entry.list.indexOf(cand) !== -1) continue;
        var candCost = _getCost(cand);
        if (candCost <= curCost) continue;
        var newTotal = spent - curCost + candCost;
        if (newTotal > cap) continue;
        entry.list[entry.idx] = cand;
        spent = newTotal;
        break;
      }
    }
  }

  // Clé de chaîne pour le dédoublonnage : nom normalisé en lowercase.
  // _collapseChains() garde déjà 1 représentant par nom au scoring — mais
  // sans ce _chainKey on pourrait quand même proposer la même enseigne pour
  // 2 créneaux différents (ex: McDonald's à midi ET au dîner) si l'algo
  // sélectionne 2 restos et qu'il n'y a qu'une chaîne dominante disponible.
  function _chainKey(item) {
    return ((item.name || '') + '').toLowerCase().trim();
  }

  function _selectRestosDiverse(scored, target, budgetCap, spent) {
    const selected = [], usedCuisines = new Set(), usedNames = new Set();
    var cost = spent;
    for (const r of scored) {
      if (selected.length >= target) break;
      var ic = _getCost(r);
      if (cost + ic > budgetCap) continue;
      const name = _chainKey(r);
      if (usedNames.has(name)) continue;           // une même enseigne max 1 fois dans la journée
      const cuisine = (r.cuisine || '').toLowerCase();
      if (!usedCuisines.has(cuisine)) { selected.push(r); usedCuisines.add(cuisine); usedNames.add(name); cost += ic; }
    }
    for (const r of scored) {
      if (selected.length >= target) break;
      if (selected.includes(r)) continue;
      const name = _chainKey(r);
      if (usedNames.has(name)) continue;           // même garde ici
      var ic = _getCost(r);
      if (cost + ic > budgetCap) continue;
      selected.push(r); usedNames.add(name); cost += ic;
    }
    return selected;
  }

  function _selectActsDiverse(scored, target, budgetCap, spent) {
    const selected = [], tagCounts = {}, usedNames = new Set();
    var cost = spent;
    for (const a of scored) {
      if (selected.length >= target) break;
      var ic = _getCost(a);
      if (cost + ic > budgetCap) continue;
      const name = _chainKey(a);
      if (usedNames.has(name)) continue;
      const tag = a.tag || 'Other';
      if ((tagCounts[tag] || 0) < 2) { selected.push(a); tagCounts[tag] = (tagCounts[tag] || 0) + 1; usedNames.add(name); cost += ic; }
    }
    for (const a of scored) {
      if (selected.length >= target) break;
      if (selected.includes(a)) continue;
      const name = _chainKey(a);
      if (usedNames.has(name)) continue;
      var ic = _getCost(a);
      if (cost + ic > budgetCap) continue;
      selected.push(a); tagCounts[a.tag||'Other'] = (tagCounts[a.tag||'Other']||0) + 1; usedNames.add(name); cost += ic;
    }
    return selected;
  }

  // ════════════════════════════════════════════════════════════════════════
  // MODULE 4 — GÉNÉRATION CHRONOLOGIQUE
  // Place les items dans l'ordre, snape sur les créneaux repas, vérifie
  // que chaque lieu est ouvert, et coupe si on dépasse returnBy.
  // ════════════════════════════════════════════════════════════════════════

  const TRANSIT_MIN  = 20;
  const LUNCH_START  = 12 * 60;
  const DINNER_START = 19 * 60;

  // Parmi une liste d'items disponibles, retourne celui qui a la meilleure
  // affinité pour le slot visé (en respectant un plancher MIN_SLOT_AFFINITY).
  // Null si aucun n'est assez bon pour ce slot.
  function _pickBestForSlot(pool, slot) {
    let best = null, bestAff = -1;
    for (const it of pool) {
      if (it._used) continue;
      const aff = _itemAffinity(it, slot);
      if (aff < MIN_SLOT_AFFINITY) continue;
      // tie-break: affinité, puis score global
      if (aff > bestAff || (aff === bestAff && (it._score||0) > (best?._score||0))) {
        best = it; bestAff = aff;
      }
    }
    return best;
  }

  function generateSchedule(selected, prefs) {
    const { selectedRestaurants, selectedActivities } = selected;

    // On traite restos et activités comme deux pools dédiés. Chaque item a un
    // flag _used pour ne jamais être placé deux fois.
    const restoPool = selectedRestaurants.map(r => ({ ...r, _used: false }));
    const actPool   = selectedActivities.map(a => ({ ...a, _used: false }));

    // Catégorisation des activités par préférence naturelle (sert au fallback
    // si time_affinity manque). On NE pré-assigne plus aux slots : c'est le
    // scheduler qui pioche dynamiquement selon le slot courant.
    const leaveMin  = timeToMinutes(prefs.leaveAt);
    const endMin    = timeToMinutes(prefs.returnBy);
    const dayHours  = (endMin - leaveMin) / 60;
    const wantLunch  = dayHours >= 4 && leaveMin < LUNCH_START + 60;
    const wantDinner = dayHours >= 6 && endMin   > DINNER_START;

    // Nombre d'activités par phase, proportionnel au temps restant.
    const totalActs = actPool.length;
    const phasesForActs = [];
    // Répartition : si on couvre matin/après-midi/soir, on sème équitablement
    if (leaveMin < 11*60) phasesForActs.push('morning');
    if (leaveMin < 17*60 && endMin > 14*60) phasesForActs.push('afternoon');
    if (endMin > 20*60) phasesForActs.push('evening');
    if (phasesForActs.length === 0) phasesForActs.push('afternoon');

    // Timeline = suite de slots à remplir, dans l'ordre chronologique.
    // Chaque entrée dit QUEL pool et QUEL slot d'affinité.
    const plan = [];
    const actsPerPhase = Math.max(1, Math.floor(totalActs / phasesForActs.length));
    const remainderActs = totalActs - actsPerPhase * phasesForActs.length;

    // MORNING acts
    if (phasesForActs.includes('morning')) {
      const n = actsPerPhase + (phasesForActs[0] === 'morning' ? remainderActs : 0);
      for (let i = 0; i < n; i++) plan.push({ pool: 'act', slot: 'morning', phase: 'morning' });
    }
    // LUNCH
    if (wantLunch) plan.push({ pool: 'resto', slot: 'lunch', phase: 'lunch' });
    // AFTERNOON acts
    if (phasesForActs.includes('afternoon')) {
      const n = actsPerPhase + (phasesForActs[phasesForActs.length-1] !== 'afternoon' ? 0 : 0);
      for (let i = 0; i < n; i++) plan.push({ pool: 'act', slot: 'afternoon', phase: 'afternoon' });
    }
    // DINNER
    if (wantDinner) plan.push({ pool: 'resto', slot: 'dinner', phase: 'dinner' });
    // EVENING / NIGHT acts
    if (phasesForActs.includes('evening')) {
      const n = actsPerPhase;
      for (let i = 0; i < n; i++) plan.push({ pool: 'act', slot: 'night', phase: 'evening' });
    }

    let cur = leaveMin;
    const budgetCap = prefs.budgetMax || 9999;
    let spent = 0;
    const result = [];

    for (let i = 0; i < plan.length; i++) {
      const { pool, slot, phase } = plan[i];
      if (phase === 'lunch')  cur = Math.max(cur, LUNCH_START);
      if (phase === 'dinner') cur = Math.max(cur, DINNER_START);

      // Le slot "réel" du moment courant (peut avoir glissé)
      const actualSlot = _slotForMinutes(cur);

      // Pick dynamique : on cherche le meilleur item du pool pour le slot
      // courant réel (pas celui du plan théorique — la journée bouge).
      const pickFrom = pool === 'resto' ? restoPool : actPool;
      let item = _pickBestForSlot(pickFrom, actualSlot);
      // Si rien n'est bon pour ce slot (ex: plus de bar dispo le matin), on
      // essaie le slot théorique, puis on relaxe le plancher.
      if (!item) item = _pickBestForSlot(pickFrom, slot);
      if (!item) {
        // Dernier recours : prendre le best score disponible, affinity ignorée
        let best = null;
        for (const it of pickFrom) if (!it._used && (!best || (it._score||0) > (best._score||0))) best = it;
        item = best;
      }
      if (!item) continue;

      const isResto = item._type === 'restaurant';
      const dur     = item._duration || DEFAULT_DURATION[item._type] || 90;
      const itemCost = _getCost(item);

      if (cur + dur > endMin) break;
      if (spent + itemCost > budgetCap) continue;

      item._used = true;
      const startStr = minutesToTime(cur);
      const { isDefault: hoursUnverified } = getEffectiveHours(item, isResto);
      const isOpen  = isUsableAt(item, prefs.date, startStr, isResto);

      // Prépare l'estimation hasNext (sans connaître l'item suivant choisi)
      const nextPlan = plan[i + 1];
      const nextDurGuess = 90;
      const hasNext = !!nextPlan && (cur + dur + TRANSIT_MIN + nextDurGuess <= endMin);

      spent += itemCost;
      result.push({
        ...item,
        startTime: startStr,
        endTime:   minutesToTime(cur + dur),
        departTime: minutesToTime(cur + dur + TRANSIT_MIN),
        phase, isOpen, hoursUnverified, hasNext,
        _pickedAffinity: _itemAffinity(item, actualSlot),
        index: result.length
      });
      cur += dur + TRANSIT_MIN;
    }
    return result;
  }

  // ════════════════════════════════════════════════════════════════════════
  // MODULE 5 — AFFICHAGE
  // Génère les éléments DOM de la timeline et les injecte dans la page.
  // ════════════════════════════════════════════════════════════════════════

  const _TAG_EMOJI     = { Food:'🍽',Outdoors:'🌿',Culture:'🏛',Sports:'⚽',Sightseeing:'📸',Nightlife:'🎶',Wellness:'🧘',Shopping:'🛍',Shows:'🎭' };
  const _CUISINE_EMOJI = { brasserie:'🥂',cafe:'☕',japanese:'🍱',italian:'🍝',french:'🥐',american:'🍔',chinese:'🥢',spanish:'🥘',mediterranean:'🫒',seafood:'🦐' };

  function _getEmoji(item) {
    return item._type === 'restaurant'
      ? (_CUISINE_EMOJI[(item.cuisine || '').toLowerCase()] || '🍴')
      : (_TAG_EMOJI[item.tag] || '✨');
  }

  function _getTag(item) {
    if (item._type === 'restaurant') {
      return item.cuisine ? item.cuisine.charAt(0).toUpperCase() + item.cuisine.slice(1) : 'Restaurant';
    }
    return item.tag || 'Activity';
  }

  function _getPrice(item) {
    if (item._type === 'restaurant') {
      const min = parseFloat(item.price_min) || 0;
      const max = parseFloat(item.price_max) || min;
      if (min === 0 && max === 0) return { text: '🆓 Free', free: true };
      return { text: min === max ? '$' + min : '$' + min + '–' + max, free: false };
    }
    const p = parseFloat(item.price) || 0;
    return p === 0 ? { text: '🆓 Free', free: true } : { text: '$' + p, free: false };
  }

  function _getCost(item) {
    if (item._type === 'restaurant')
      return ((parseFloat(item.price_min) || 0) + (parseFloat(item.price_max) || 0)) / 2;
    return parseFloat(item.price) || 0;
  }
  
  // Retourne {min, max} pour un item, en tenant compte du tarif étudiant si applicable
  function _getCostRange(item, prefs) {
    const isStudent = prefs && prefs.student === true;
    if (item._type === 'restaurant') {
      const mn = parseFloat(item.price_min) || 0;
      const mx = parseFloat(item.price_max) || 0;
      // Tarif étudiant restaurant : si menu étudiant disponible, le min est le menu étudiant
      if (isStudent && item.price_student_min != null) {
        return { min: parseFloat(item.price_student_min), max: mx };
      }
      return { min: mn, max: mx };
    }
    // Activités : prix unique → min = max sauf si tarif étudiant
    const p = parseFloat(item.price) || 0;
    if (isStudent && item.free_under_26_eu === true) return { min: 0, max: 0 };
    if (isStudent && item.price_student != null) {
      const ps = parseFloat(item.price_student);
      return { min: ps, max: ps };
    }
    return { min: p, max: p };
  }

  function _durText(min) {
    return min >= 60
      ? Math.floor(min / 60) + 'h' + (min % 60 ? (min % 60) + 'min' : '')
      : min + 'min';
  }

  const _PACE_LABELS = {
    relaxed:  { en:'relaxed',  fr:'tranquille',  es:'tranquilo',   it:'rilassato',   de:'entspannten'  },
    balanced: { en:'balanced', fr:'équilibré',   es:'equilibrado', it:'equilibrato', de:'ausgewogenen' },
    packed:   { en:'packed',   fr:'chargé',      es:'intenso',     it:'intenso',     de:'vollen'       }
  };

  const _SUMMARY_TMPL = {
    en: function(pace,city,nA,tags,nR,budget,gs){ let s=`AFYA AI built your ${pace} day in ${city}`;if(nA)s+=` with ${nA} activit${nA>1?'ies':'y'}`;if(tags)s+=` (${tags})`;if(nR)s+=` and ${nR} restaurant${nR>1?'s':''}`;if(budget){s+=`. Estimated budget ~$${budget}`;if(gs>1)s+=` (~$${budget*gs} for ${gs} people)`;}return s+'.'; },
    fr: function(pace,city,nA,tags,nR,budget,gs){ let s=`AFYA IA a planifié votre journée ${pace} à ${city}`;if(nA)s+=` avec ${nA} activité${nA>1?'s':''}`;if(tags)s+=` (${tags})`;if(nR)s+=` et ${nR} restaurant${nR>1?'s':''}`;if(budget){s+=`. Budget estimé ~${budget}$`;if(gs>1)s+=` (~${budget*gs}$ pour ${gs} pers.)`;}return s+'.'; },
    es: function(pace,city,nA,tags,nR,budget,gs){ let s=`AFYA IA planificó tu día ${pace} en ${city}`;if(nA)s+=` con ${nA} actividad${nA>1?'es':''}`;if(tags)s+=` (${tags})`;if(nR)s+=` y ${nR} restaurante${nR>1?'s':''}`;if(budget){s+=`. Presupuesto ~$${budget}`;if(gs>1)s+=` (~$${budget*gs} para ${gs} pers.)`;}return s+'.'; },
    it: function(pace,city,nA,tags,nR,budget,gs){ let s=`AFYA AI ha pianificato la tua giornata ${pace} a ${city}`;if(nA)s+=` con ${nA} attività`;if(tags)s+=` (${tags})`;if(nR)s+=` e ${nR} ristorante${nR>1?'i':''}`;if(budget){s+=`. Budget ~$${budget}`;if(gs>1)s+=` (~$${budget*gs} per ${gs} pers.)`;}return s+'.'; },
    de: function(pace,city,nA,tags,nR,budget,gs){ let s=`AFYA AI hat deinen ${pace} Tag in ${city} geplant`;if(nA)s+=` mit ${nA} Aktivität${nA>1?'en':''}`;if(tags)s+=` (${tags})`;if(nR)s+=` und ${nR} Restaurant${nR>1?'s':''}`;if(budget){s+=`. Budget ~$${budget}`;if(gs>1)s+=` (~$${budget*gs} für ${gs} Pers.)`;}return s+'.'; }
  };

  function _buildSummary(items, prefs) {
    const lang   = (window.afyaI18n && window.afyaI18n.getLang()) || 'en';
    const tr     = (s) => window.afyaI18n ? window.afyaI18n.translate(s) : s;
    const city   = (prefs.city || '').split(',')[0];
    const restos = items.filter(i => i._type === 'restaurant');
    const acts   = items.filter(i => i._type === 'activity');
    const tags   = [...new Set(acts.map(a => a.tag).filter(Boolean))].map(t => tr(t));
    const avgTotal = items.reduce((s, i) => s + _getCost(i), 0);
    const paceMap = _PACE_LABELS[prefs.pace] || {};
    const pace   = paceMap[lang] || paceMap.en || prefs.pace;
    const gs     = prefs.groupSize || 1;
    const tmpl   = _SUMMARY_TMPL[lang] || _SUMMARY_TMPL.en;
    return tmpl(pace, city, acts.length, tags.join(', '), restos.length, avgTotal > 0 ? Math.round(avgTotal) : 0, gs);
  }
  
  // Calcule la fourchette totale (min / max / avg) pour un planning + taille groupe
  function _buildPriceBreakdown(items, prefs) {
    const gs = Math.max(1, prefs.groupSize || 1);
    let min = 0, max = 0, avg = 0, free = true;
    items.forEach(item => {
      const r = _getCostRange(item, prefs);
      min += r.min;
      max += r.max;
      avg += (r.min + r.max) / 2;
      if (r.min > 0 || r.max > 0) free = false;
    });
    return {
      per_person: {
        min: Math.round(min),
        max: Math.round(max),
        avg: Math.round(avg)
      },
      group: {
        min: Math.round(min * gs),
        max: Math.round(max * gs),
        avg: Math.round(avg * gs)
      },
      group_size: gs,
      free: free,
      has_range: min !== max
    };
  }

  function renderScheduleToDOM(items, prefs, tlEl, dtEl) {
    if (!tlEl) return;
    tlEl.innerHTML = '';
    if (dtEl) dtEl.innerHTML = '';

    if (!items || items.length === 0) {
      tlEl.innerHTML = '<div style="padding:32px;text-align:center;color:var(--ink3)">No results found for this city. Try expanding your radius or adjusting filters.</div>';
      return;
    }

    const gs = prefs.groupSize || 1;
    let totalCost = 0;
    items.forEach((item, i) => {
      const itemCost = _getCost(item);
      totalCost += itemCost;
      const price    = _getPrice(item);
      const rating   = item.rating ? `⭐ ${parseFloat(item.rating).toFixed(1)}` : '';
      const desc     = afyaEsc(item.description || item.desc || '');
      const hoursNote = item.hoursUnverified ? '<span style="font-size:10px;color:#F5A623;margin-left:6px">⚠ Hours not verified</span>' : '';
      const safeName  = afyaJsArg(item.name || '');

      var priceHtml;
      if (itemCost === 0) {
        priceHtml = '<div class="tl-price free">🆓 Free</div>';
      } else if (gs > 1) {
        var groupTotal = Math.round(itemCost * gs);
        priceHtml = '<div class="tl-price">' + price.text + '<span class="tl-price-pp"> × ' + gs + ' = $' + groupTotal + '</span></div>';
      } else {
        priceHtml = '<div class="tl-price">' + price.text + '</div>';
      }

      const el = document.createElement('div');
      el.className = 'tl-item';
      el.innerHTML = `
        <div class="tl-time-col">
          <div class="tl-time">${item.startTime}</div>
          <div class="tl-dur">${_durText(item._duration || 90)}</div>
        </div>
        <div class="tl-dot-col">
          <div class="tl-dot ${i === 0 ? 'fill' : ''}"></div>
          ${item.hasNext ? '<div class="tl-conn"></div>' : ''}
        </div>
        <div style="flex:1">
          <div class="tl-card">
            <div class="tl-emoji">${afyaEsc(_getEmoji(item))}</div>
            <div class="tl-info">
              <div class="tl-name">${afyaEsc(item.name || '')}${hoursNote}${item._chain_count > 1 ? ' <span class="tl-chain-badge" title="This place has ' + item._chain_count + ' locations in the area. We picked the closest one to you.">🔗 1 of ' + item._chain_count + '</span>' : ''}</div>
              <div class="tl-desc">${item._chain_count > 1 && item.address ? '<span style="color:var(--ink3);font-size:11px">📍 ' + afyaEsc(item.address) + '</span> · ' : ''}${desc ? desc + ' · ' : ''}${rating ? rating + ' · ' : ''}<span>Until ${item.endTime}</span></div>
            </div>
            <div class="tl-tag">${afyaEsc(_getTag(item))}</div>
            ${priceHtml}
            <button class="add1-btn" onclick="addOne(this,'${safeName}')">+ Cal</button>
            <div class="added-badge">✓ Added</div>
          </div>
          ${item.hasNext ? `<div class="depart-notice"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Leave by ${item.departTime} for your next stop</div>` : ''}
        </div>`;
      tlEl.appendChild(el);
      setTimeout(() => el.classList.add('show'), i * 120 + 80);
    });

    var totalGroupCost = Math.round(totalCost * gs);
    const bar = document.createElement('div');
    bar.className = 'cost-total-bar';
    bar.innerHTML = `<div class="cost-total-inner">
      <div class="cost-total-left">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
        Estimated total
      </div>
      <div class="cost-total-amount">${totalCost === 0 ? '🆓 Free day!' : (gs > 1 ? '$' + Math.round(totalCost) + ' × ' + gs + ' = $' + totalGroupCost : '$' + Math.round(totalCost))}</div>
    </div>`;
    tlEl.appendChild(bar);
  }

  // ════════════════════════════════════════════════════════════════════════
  // API PUBLIQUE
  // ════════════════════════════════════════════════════════════════════════

  window.AfyaAI = {

    generatePlan: async function(preferences) {
      console.log('🧠 AfyaAI: generating plan', preferences);

      const prefs = Object.assign({
        city: 'Paris',
        date: new Date().toISOString().split('T')[0],
        leaveAt: '09:00',
        returnBy: '23:00',
        group: 'couple',
        pace: 'balanced',
        budgetMin: 0,
        budgetMax: 500,
        userLat: null,
        userLng: null,
        categories: ['Food','Outdoors','Culture','Sports','Sightseeing','Nightlife','Wellness','Shopping','Shows'],
        radius: 15,
        wantsNightlife: false,
        multiDay: false,
        userLat: null,
        userLng: null
      }, preferences || {});

      // Module 1 — Fetch + Filtres
      const { restaurants, activities } = await fetchCandidates(prefs.city);
      const filteredRestos = filterRestaurants(restaurants, prefs);
      const filteredActs   = filterActivities(activities, prefs);

      console.log(`🧠 AfyaAI: ${filteredRestos.length} restos, ${filteredActs.length} activités après filtrage`);

      if (filteredRestos.length === 0 && filteredActs.length === 0) {
        return { success: false, preferences: prefs, candidates: { restaurants: [], activities: [] }, schedule: [], summary: 'No results found for this city.' };
      }

      // Module 2 — Score
      const scored = scoreAllCandidates({ restaurants: filteredRestos, activities: filteredActs }, prefs);

      // Module 3 — Sélection avec diversité
      const selected = selectWithDiversity(scored, prefs);

      // Module 4 — Génération chronologique
      const schedule = generateSchedule(selected, prefs);

      // Module 5 — Résumé texte + breakdown prix
      const summary = _buildSummary(schedule, prefs);
      const priceBreakdown = _buildPriceBreakdown(schedule, prefs);

      console.log(`🧠 AfyaAI: planning généré → ${schedule.length} items`);

      return {
        success: true,
        preferences: prefs,
        candidates: { restaurants: filteredRestos, activities: filteredActs },
        scored, selected, schedule, summary, priceBreakdown
      };
    },

    renderSchedule: function(result, tlIdOrEl, dtIdOrEl) {
      const tlEl = typeof tlIdOrEl === 'string' ? document.getElementById(tlIdOrEl) : tlIdOrEl;
      const dtEl = typeof dtIdOrEl === 'string' ? document.getElementById(dtIdOrEl) : dtIdOrEl;
      renderScheduleToDOM(result.schedule, result.preferences, tlEl, dtEl);
      return result.summary;
    },

    // ─────────────────────────────────────────────────────────────
    // MULTI-DAY : enchaine N appels au pipeline single-day, chaque
    // jour reçoit excludeIds = ids pris les jours précédents (évite
    // de reproposer le Louvre jour 2 ou le même McDo jour 3).
    // ─────────────────────────────────────────────────────────────
    generateMultiDayPlan: async function(preferences) {
      const basePrefs = Object.assign({
        city: 'Paris', startDate: null, endDate: null,
        leaveAt: '09:00', returnBy: '23:00',
        group: 'couple', pace: 'balanced',
        budgetMin: 0, budgetMax: 500,
        userLat: null, userLng: null,
        // Hôtel : point de départ des jours 2+. Jour 1 part toujours de userLat/userLng.
        // Si hotelLat/hotelLng non définis, les jours 2+ partent aussi de userLat/userLng.
        hotelLat: null, hotelLng: null, hotelName: null, hotelAddress: null,
        categories: ['Food','Outdoors','Culture','Sports','Sightseeing','Nightlife','Wellness','Shopping','Shows'],
        radius: 15, wantsNightlife: false, student: false, freeActsOnly: false
      }, preferences || {});

      // Détermine les dates. Accepte startDate/endDate ou date + nights.
      const startStr = basePrefs.startDate || basePrefs.date || new Date().toISOString().split('T')[0];
      let endStr = basePrefs.endDate;
      if (!endStr && typeof basePrefs.nights === 'number') {
        const d = new Date(startStr + 'T00:00:00');
        d.setDate(d.getDate() + basePrefs.nights);
        endStr = d.toISOString().split('T')[0];
      }
      if (!endStr) endStr = startStr;

      // Liste les dates (inclus startDate et endDate)
      const dates = [];
      {
        const s = new Date(startStr + 'T00:00:00');
        const e = new Date(endStr + 'T00:00:00');
        for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 1)) {
          dates.push(d.toISOString().split('T')[0]);
        }
      }
      if (dates.length === 0) dates.push(startStr);

      console.log('🧠 AfyaAI multi-day: ' + dates.length + ' day(s) from ' + startStr + ' to ' + endStr);

      // Fetch candidates UNE fois (gros gain : évite N appels Supabase identiques)
      const { restaurants, activities } = await fetchCandidates(basePrefs.city);

      const days = [];
      const usedIds = new Set();      // ids déjà placés (tous jours confondus)
      let grandTotal = 0;

      // Détermine quels lat/lng utiliser pour chaque jour :
      // jour 1 → start address, jours 2+ → hôtel si défini, sinon start address
      const hasHotel = basePrefs.hotelLat != null && basePrefs.hotelLng != null;

      for (let i = 0; i < dates.length; i++) {
        const dayDate = dates[i];
        const useHotel = hasHotel && i >= 1;
        const dayPrefs = Object.assign({}, basePrefs, {
          date: dayDate,
          excludeIds: usedIds,
          userLat: useHotel ? basePrefs.hotelLat : basePrefs.userLat,
          userLng: useHotel ? basePrefs.hotelLng : basePrefs.userLng
        });

        // Pipeline single-day avec candidates déjà en main
        const filteredRestos = filterRestaurants(restaurants, dayPrefs);
        const filteredActs   = filterActivities(activities, dayPrefs);

        if (filteredRestos.length === 0 && filteredActs.length === 0) {
          days.push({ day: i + 1, date: dayDate, schedule: [], summary: 'No items available for this day.', priceBreakdown: null });
          continue;
        }

        const scored = scoreAllCandidates({ restaurants: filteredRestos, activities: filteredActs }, dayPrefs);
        const selected = selectWithDiversity(scored, dayPrefs);
        const schedule = generateSchedule(selected, dayPrefs);
        const summary = _buildSummary(schedule, dayPrefs);
        const priceBreakdown = _buildPriceBreakdown(schedule, dayPrefs);

        // Marque les ids placés pour le jour suivant
        for (const it of schedule) if (it.id) usedIds.add(it.id);
        const dayTotal = schedule.reduce(function(s, it){ return s + _getCost(it); }, 0);
        grandTotal += dayTotal;

        days.push({
          day: i + 1,
          date: dayDate,
          dayLabel: new Date(dayDate + 'T00:00:00').toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' }),
          startFrom: useHotel
            ? { name: basePrefs.hotelName || 'Your hotel', lat: basePrefs.hotelLat, lng: basePrefs.hotelLng, kind: 'hotel' }
            : { name: 'Start address', lat: basePrefs.userLat, lng: basePrefs.userLng, kind: 'start' },
          schedule, summary, priceBreakdown, dayTotal
        });
      }

      return {
        success: true,
        multiDay: true,
        preferences: basePrefs,
        dates, days,
        totalPrice: grandTotal,
        summary: 'Trip of ' + dates.length + ' day' + (dates.length>1?'s':'') + ' in ' + basePrefs.city + '.'
      };
    },

    // Rend un plan multi-day avec tabs "Jour 1 · Jour 2 · …"
    renderMultiDaySchedule: function(result, tlIdOrEl, dtIdOrEl) {
      const tlEl = typeof tlIdOrEl === 'string' ? document.getElementById(tlIdOrEl) : tlIdOrEl;
      const dtEl = typeof dtIdOrEl === 'string' ? document.getElementById(dtIdOrEl) : dtIdOrEl;
      if (!tlEl || !result || !result.days) return;

      // Barre d'onglets "Day N · date"
      if (dtEl) {
        dtEl.innerHTML = '';
        dtEl.className = 'multiday-tabs';
        result.days.forEach(function(d, i) {
          const btn = document.createElement('button');
          btn.className = 'multiday-tab' + (i === 0 ? ' active' : '');
          btn.textContent = 'Day ' + d.day + ' · ' + d.dayLabel;
          btn.onclick = function() {
            Array.from(dtEl.children).forEach(function(b){ b.classList.remove('active'); });
            btn.classList.add('active');
            renderScheduleToDOM(d.schedule, result.preferences, tlEl, null);
            if (window.AfyaAI && window.AfyaAI._prependStartFromBadge) window.AfyaAI._prependStartFromBadge(tlEl, d);
          };
          dtEl.appendChild(btn);
        });
      }

      // Timeline du 1er jour par défaut
      if (result.days[0]) {
        renderScheduleToDOM(result.days[0].schedule, result.preferences, tlEl, null);
        if (window.AfyaAI && window.AfyaAI._prependStartFromBadge) window.AfyaAI._prependStartFromBadge(tlEl, result.days[0]);
      }
      return result.summary;
    },

    // Badge "🏨 Partant de X" en tête de timeline pour signaler le point de départ du jour
    _prependStartFromBadge: function(tlEl, dayObj) {
      if (!tlEl || !dayObj || !dayObj.startFrom) return;
      const sf = dayObj.startFrom;
      if (!sf.lat || !sf.lng) return;
      const old = tlEl.querySelector('.start-from-badge');
      if (old) old.remove();
      const badge = document.createElement('div');
      badge.className = 'start-from-badge';
      badge.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 14px;margin:0 0 14px;background:var(--hazel-5,rgba(214,186,122,.1));border-left:3px solid var(--sage);border-radius:10px;font-family:var(--ui,sans-serif);font-size:12px;color:var(--ink2)';
      const emoji = sf.kind === 'hotel' ? '🏨' : '📍';
      const prefix = sf.kind === 'hotel' ? 'Starting from your hotel' : 'Starting from';
      badge.innerHTML = '<span style="font-size:18px">' + emoji + '</span><span><strong>' + prefix + '</strong> · ' + afyaEsc(sf.name || '') + '</span>';
      tlEl.insertBefore(badge, tlEl.firstChild);
    },
    _helpers: {
      timeToMinutes, minutesToTime, getDayKey,
      getEffectiveHours, isUsableAt, haversineDistance,
      DEFAULT_HOURS, DEFAULT_DURATION, PACE_ITEMS
    }
  };

  console.log('✅ AFYA AI Planner — Modules 1–5 chargés');
})();
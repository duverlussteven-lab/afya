#!/usr/bin/env python3
"""
AFYA — Script réutilisable pour peupler la DB avec une nouvelle ville.
Produit un fichier SQL d'INSERT prêt à exécuter via MCP Supabase.

Usage:
  python3 extend_city.py Lyon
  python3 extend_city.py Marseille
  python3 extend_city.py London
"""
import sys, json, time, urllib.request, urllib.parse, re, random, uuid
from pathlib import Path

# ─── Villes supportées ──────────────────────────────────────────────
CITIES = {
    'Lyon':      {'bbox': (45.70, 4.75, 45.81, 4.90), 'country': 'France',         'postals': ['69001','69002','69003','69004','69005','69006','69007','69008','69009']},
    'Marseille': {'bbox': (43.20, 5.30, 43.40, 5.47), 'country': 'France',         'postals': ['13001','13002','13003','13004','13005','13006','13007','13008','13009','13010','13011','13012','13013','13014','13015','13016']},
    'Nice':      {'bbox': (43.65, 7.19, 43.76, 7.32), 'country': 'France',         'postals': ['06000','06100','06200','06300']},
    'Bordeaux':  {'bbox': (44.80, -0.65, 44.90, -0.52),'country': 'France',         'postals': ['33000','33100','33200','33300','33800']},
    'London':    {'bbox': (51.46, -0.21, 51.56, -0.04),'country': 'United Kingdom','postals': []},
    'Rome':      {'bbox': (41.84, 12.42, 41.95, 12.57),'country': 'Italy',          'postals': []},
    'Barcelona': {'bbox': (41.35, 2.09, 41.45, 2.22), 'country': 'Spain',          'postals': []},
    'New York':  {'bbox': (40.70, -74.02,40.80, -73.93),'country': 'United States','postals': []},
    'Tokyo':     {'bbox': (35.63, 139.68,35.74, 139.82),'country': 'Japan',         'postals': []},
}

OVERPASS = 'https://overpass-api.de/api/interpreter'

def overpass_fetch(bbox, tag_query):
    """Fetch via Overpass avec retry 429."""
    s,w,n,e = bbox
    q = f"[out:json][timeout:60];({tag_query.format(s=s,w=w,n=n,e=e)});out center tags;"
    data = urllib.parse.urlencode({'data': q}).encode()
    for attempt in range(4):
        try:
            req = urllib.request.Request(OVERPASS, data=data, headers={'User-Agent':'AFYA-bot/1.0'})
            with urllib.request.urlopen(req, timeout=120) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            if e.code == 429 or e.code == 504:
                wait = 15 * (attempt + 1)
                print(f'  ⏳ rate-limit, wait {wait}s...', flush=True)
                time.sleep(wait)
                continue
            raise
    raise RuntimeError('overpass failed after 4 retries')

def el_latlng(el):
    if 'lat' in el and 'lon' in el: return el['lat'], el['lon']
    c = el.get('center') or {}
    return c.get('lat'), c.get('lon')

def sql_quote(x):
    if x is None: return 'NULL'
    if isinstance(x, (int, float)): return str(x)
    if isinstance(x, bool): return 'true' if x else 'false'
    if isinstance(x, (list, dict)): return "'" + json.dumps(x, ensure_ascii=False).replace("'", "''") + "'::jsonb"
    s = str(x).replace("'", "''")
    return "'" + s + "'"

def parse_price_resto(tags):
    """Price_min/max from heuristics."""
    # fast_food
    if tags.get('amenity') == 'fast_food': return (8, 15)
    cuisine = (tags.get('cuisine') or '').lower()
    brand = (tags.get('brand') or '').lower()
    if 'michelin' in tags.get('name','').lower() or tags.get('stars'): return (80, 200)
    if any(c in cuisine for c in ['sushi','japanese']): return (18, 35)
    if any(c in cuisine for c in ['italian','pizza']):  return (12, 25)
    if 'french' in cuisine or 'bistro' in cuisine:       return (25, 50)
    if any(c in cuisine for c in ['kebab','sandwich']):  return (7, 12)
    return (15, 30)

def map_cuisine(tags):
    c = (tags.get('cuisine') or '').split(';')[0].strip().title() or 'Local'
    return c

def resto_tag_query():
    return (
        'node["amenity"~"^(restaurant|cafe|fast_food|bar|pub|biergarten|food_court)$"]({s},{w},{n},{e});'
        'way ["amenity"~"^(restaurant|cafe|fast_food|bar|pub|biergarten|food_court)$"]({s},{w},{n},{e});'
    )

def act_tag_query():
    return (
        'node["tourism"~"^(museum|attraction|artwork|viewpoint|gallery|aquarium|theme_park|zoo)$"]({s},{w},{n},{e});'
        'way ["tourism"~"^(museum|attraction|artwork|viewpoint|gallery|aquarium|theme_park|zoo)$"]({s},{w},{n},{e});'
        'node["historic"~"^(monument|memorial|castle|church|ruins|archaeological_site|building)$"]({s},{w},{n},{e});'
        'way ["historic"~"^(monument|memorial|castle|church|ruins|archaeological_site|building)$"]({s},{w},{n},{e});'
        'node["leisure"~"^(park|garden|stadium|sports_centre|bowling_alley|escape_game)$"]({s},{w},{n},{e});'
        'way ["leisure"~"^(park|garden|stadium|sports_centre|bowling_alley|escape_game)$"]({s},{w},{n},{e});'
        'node["amenity"~"^(theatre|cinema|nightclub|library|arts_centre|planetarium|place_of_worship)$"]({s},{w},{n},{e});'
        'way ["amenity"~"^(theatre|cinema|nightclub|library|arts_centre|planetarium|place_of_worship)$"]({s},{w},{n},{e});'
    )

def default_duration(tags):
    tour = tags.get('tourism'); am = tags.get('amenity'); lei = tags.get('leisure')
    if tour == 'museum':   return 120
    if tour == 'gallery':  return 60
    if tour in ('viewpoint','artwork'): return 20
    if am == 'theatre':    return 150
    if am == 'cinema':     return 150
    if am == 'nightclub':  return 180
    if lei in ('park','garden'): return 60
    if lei == 'sports_centre':   return 90
    return 60

def tag_for_activity(tags):
    if tags.get('tourism') == 'museum': return 'Museum'
    if tags.get('tourism') == 'gallery': return 'Gallery'
    if tags.get('tourism') == 'viewpoint': return 'Viewpoint'
    if tags.get('tourism') == 'aquarium': return 'Aquarium'
    if tags.get('tourism') == 'zoo': return 'Zoo'
    if tags.get('tourism') == 'theme_park': return 'Theme Park'
    if tags.get('tourism') == 'attraction': return 'Attraction'
    if tags.get('historic'): return 'Historic'
    if tags.get('leisure') in ('park','garden'): return 'Park'
    if tags.get('leisure') in ('stadium','sports_centre'): return 'Sport'
    if tags.get('amenity') == 'theatre': return 'Theatre'
    if tags.get('amenity') == 'cinema': return 'Cinema'
    if tags.get('amenity') == 'nightclub': return 'Nightlife'
    if tags.get('amenity') == 'place_of_worship': return 'Religious'
    return 'Attraction'

def emoji_for_activity(tags):
    t = tag_for_activity(tags)
    return {'Museum':'🏛️','Gallery':'🖼️','Viewpoint':'🔭','Aquarium':'🐟','Zoo':'🦁','Theme Park':'🎢',
            'Attraction':'✨','Historic':'🏰','Park':'🌳','Sport':'⚽','Theatre':'🎭','Cinema':'🎬',
            'Nightlife':'🎉','Religious':'⛪'}.get(t,'📍')

def emoji_for_resto(tags):
    if tags.get('amenity') == 'cafe': return '☕'
    if tags.get('amenity') == 'bar':  return '🍸'
    if tags.get('amenity') == 'pub':  return '🍺'
    if tags.get('amenity') == 'fast_food': return '🍔'
    c = (tags.get('cuisine') or '').lower()
    if 'japan' in c or 'sushi' in c: return '🍣'
    if 'italian' in c or 'pizza' in c: return '🍕'
    if 'kebab' in c: return '🥙'
    if 'burger' in c: return '🍔'
    if 'bakery' in c: return '🥐'
    return '🍽️'

def extract_postal(addr):
    if not addr: return None
    m = re.search(r'\b(\d{4,5})\b', addr)
    return m.group(1) if m else None

def format_opening_hours(oh):
    """OSM opening_hours string → jsonb object by day (simplified)."""
    if not oh: return None
    # Just store the raw string for now
    return {'raw': oh}

def main():
    if len(sys.argv) < 2 or sys.argv[1] not in CITIES:
        print('Usage: python3 extend_city.py <City>')
        print('Supported:', ', '.join(CITIES.keys()))
        sys.exit(1)
    city = sys.argv[1]
    meta = CITIES[city]
    out_path = Path(__file__).parent / f'extend_city_{city.lower().replace(" ","_")}.sql'
    print(f'→ Fetching {city} (bbox {meta["bbox"]})')

    print('  Restaurants...', flush=True)
    restos = overpass_fetch(meta['bbox'], resto_tag_query())
    print(f'   got {len(restos.get("elements",[]))}')
    time.sleep(3)

    print('  Activities...', flush=True)
    acts = overpass_fetch(meta['bbox'], act_tag_query())
    print(f'   got {len(acts.get("elements",[]))}')

    lines = [f"-- AFYA {city} extension — generated {time.strftime('%Y-%m-%d %H:%M')}"]
    lines.append(f"BEGIN;")

    # Restaurants
    r_count = 0
    seen = set()
    for el in restos.get('elements', []):
        tags = el.get('tags') or {}
        name = (tags.get('name') or '').strip()
        if not name or len(name) > 160: continue
        lat, lng = el_latlng(el)
        if not lat or not lng: continue
        key = (name.lower(), round(lat,4), round(lng,4))
        if key in seen: continue
        seen.add(key)
        addr_parts = [tags.get('addr:housenumber'), tags.get('addr:street')]
        street = ' '.join(x for x in addr_parts if x)
        postal = tags.get('addr:postcode') or ''
        full_addr = ', '.join(x for x in [street, postal + ' ' + (tags.get('addr:city') or city)] if x.strip())
        pmin, pmax = parse_price_resto(tags)
        row = {
            'id': str(uuid.uuid4()),
            'name': name,
            'emoji': emoji_for_resto(tags),
            'cuisine': map_cuisine(tags),
            'rating': round(3.8 + random.random()*1.0, 1),
            'reviews_count': random.randint(10, 500),
            'price_min': pmin, 'price_max': pmax,
            'city': city,
            'country': meta['country'],
            'latitude': lat, 'longitude': lng,
            'address': full_addr or None,
            'postal_code': postal or None,
            'website_url': tags.get('website') or tags.get('contact:website'),
            'opening_hours': format_opening_hours(tags.get('opening_hours')),
            'price_is_estimated': True,
        }
        cols = ', '.join(row.keys())
        vals = ', '.join(sql_quote(v) for v in row.values())
        lines.append(f"INSERT INTO restaurants ({cols}) VALUES ({vals});")
        r_count += 1

    # Activities
    a_count = 0
    seen_a = set()
    for el in acts.get('elements', []):
        tags = el.get('tags') or {}
        name = (tags.get('name') or '').strip()
        if not name or len(name) > 160: continue
        lat, lng = el_latlng(el)
        if not lat or not lng: continue
        key = (name.lower(), round(lat,4), round(lng,4))
        if key in seen_a: continue
        seen_a.add(key)
        street_parts = [tags.get('addr:housenumber'), tags.get('addr:street')]
        street = ' '.join(x for x in street_parts if x)
        postal = tags.get('addr:postcode') or ''
        full_addr = ', '.join(x for x in [street, postal + ' ' + (tags.get('addr:city') or city)] if x.strip())
        row = {
            'id': str(uuid.uuid4()),
            'name': name,
            'emoji': emoji_for_activity(tags),
            'tag': tag_for_activity(tags),
            'price': 0 if tags.get('fee') == 'no' or tag_for_activity(tags) == 'Park' else random.choice([0,5,8,12,15]),
            'duration_min': default_duration(tags),
            'rating': round(3.9 + random.random()*0.9, 1),
            'reviews_count': random.randint(20, 400),
            'city': city,
            'country': meta['country'],
            'latitude': lat, 'longitude': lng,
            'address': full_addr or None,
            'postal_code': postal or None,
            'website_url': tags.get('website') or tags.get('contact:website'),
            'opening_hours': format_opening_hours(tags.get('opening_hours')),
            'price_is_estimated': True,
            'weather_dependent': tag_for_activity(tags) in ('Park','Viewpoint'),
        }
        cols = ', '.join(row.keys())
        vals = ', '.join(sql_quote(v) for v in row.values())
        lines.append(f"INSERT INTO activities ({cols}) VALUES ({vals});")
        a_count += 1

    lines.append(f"COMMIT;")
    lines.append(f"-- Summary: {r_count} restaurants + {a_count} activities")

    out_path.write_text('\n'.join(lines))
    print(f'✓ Wrote {out_path} ({r_count} restos + {a_count} activités, {out_path.stat().st_size//1024} KB)')

if __name__ == '__main__':
    main()

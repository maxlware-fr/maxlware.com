import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getStatus, locations } from '../data/status.js';

function createMarkerContent(location) {
  const inner = document.createElement('span');
  inner.className = 'status-marker__inner';

  const dot = document.createElement('span');
  dot.className = 'status-marker__dot';
  dot.setAttribute('aria-hidden', 'true');

  const label = document.createElement('span');
  label.className = 'status-marker__label';

  const city = document.createElement('strong');
  city.textContent = location.city;

  const prefix = document.createElement('span');
  prefix.textContent = location.prefix;

  label.append(city, prefix);
  inner.append(dot, label);
  return inner;
}

function createPopupContent(location) {
  const status = getStatus('operational');
  const root = document.createElement('div');
  root.className = 'map-popup';

  const title = document.createElement('strong');
  title.textContent = location.city;

  const meta = document.createElement('span');
  meta.className = 'map-popup__meta';
  meta.textContent = `Préfixe ${location.prefix} · ${location.region} · ${location.servers} serveur${
    location.servers > 1 ? 's' : ''
  }`;

  const badge = document.createElement('span');
  badge.className = `status-badge status-badge--${status.id}`;

  const dot = document.createElement('span');
  dot.className = 'status-badge__dot';
  dot.setAttribute('aria-hidden', 'true');

  badge.append(dot, status.label);
  root.append(title, meta, badge);
  return root;
}

export default function StatusMap() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const map = L.map(container, {
      zoomControl: false,
      scrollWheelZoom: false,
      worldCopyJump: true,
    });
    map.attributionControl.setPrefix('');

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.control.zoom({ position: 'topright' }).addTo(map);

    const bounds = [];

    locations.forEach((location) => {
      const marker = L.marker([location.lat, location.lng], {
        icon: L.divIcon({
          className: 'status-marker',
          html: createMarkerContent(location),
          iconSize: [0, 0],
        }),
        title: `${location.city} (${location.prefix})`,
        alt: `${location.city}, préfixe ${location.prefix}`,
        keyboard: true,
      });

      marker.bindPopup(createPopupContent(location), { offset: [6, 0] });
      marker.addTo(map);
      bounds.push([location.lat, location.lng]);
    });

    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 9 });

    // La molette zoome seulement après un clic ou un focus dans la carte,
    // pour ne pas bloquer le défilement de la page.
    const enableWheel = () => map.scrollWheelZoom.enable();
    const disableWheel = () => map.scrollWheelZoom.disable();
    map.on('click focus', enableWheel);
    map.on('mouseout blur', disableWheel);

    return () => {
      map.off();
      map.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="status-map"
      role="region"
      aria-label="Carte OpenStreetMap des emplacements : Gravelines (GRV) et Paris (CDG)"
    />
  );
}

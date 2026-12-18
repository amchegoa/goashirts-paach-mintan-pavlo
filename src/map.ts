import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CIRCUITS } from "../shared/circuits.js";
import { drawFallbackMap } from "./map-fallback";

type Circuit = (typeof CIRCUITS)[number];

let map: L.Map | null = null;

function pinHtml(circuit: Circuit, state: "active" | "open" | "locked" | "soon") {
  return `<span class="pin pin-${state}">${String(circuit.n).padStart(2, "0")}</span>`;
}

export function mountGoaMap(
  host: HTMLElement,
  fallback: HTMLCanvasElement,
  selected: string,
  gateOf: (circuit: Circuit) => "Play" | "Preview" | "Coming soon",
  onPick: (id: string) => void,
) {
  map?.remove();
  map = null;
  host.innerHTML = "";
  fallback.classList.add("hidden");
  host.classList.remove("hidden");

  try {
    map = L.map(host, { zoomControl: true, attributionControl: true }).setView([15.38, 74.02], 10);
    const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap",
    });
    let failures = 0;
    tiles.on("tileerror", () => {
      failures += 1;
      if (failures > 6) {
        map?.remove();
        map = null;
        host.classList.add("hidden");
        fallback.classList.remove("hidden");
        drawFallbackMap(fallback, selected);
      }
    });
    tiles.addTo(map);

    const route = (CIRCUITS as Circuit[]).map((circuit) => [circuit.lat, circuit.lon] as [number, number]);
    L.polyline(route, { color: "#ff5a1f", weight: 4, opacity: 0.9 }).addTo(map);
    L.polyline(route, { color: "#ffd27a", weight: 1.5, opacity: 0.9 }).addTo(map);

    for (const circuit of CIRCUITS as Circuit[]) {
      const gate = gateOf(circuit);
      const state = circuit.id === selected ? "active" : gate === "Play" ? "open" : gate === "Preview" ? "locked" : "soon";
      const marker = L.marker([circuit.lat, circuit.lon], {
        icon: L.divIcon({ className: "pin-wrap", html: pinHtml(circuit, state), iconSize: [28, 28], iconAnchor: [14, 14] }),
      }).addTo(map);
      const action = circuit.playable
        ? `<button type="button" class="map-go" data-circuit="${circuit.id}">${gate === "Play" ? "Ride" : "Preview"}</button>`
        : `<em>Coming soon</em>`;
      marker.bindPopup(
        `<strong>${String(circuit.n).padStart(2, "0")} ${circuit.name}</strong><br>${circuit.lat.toFixed(4)}°N, ${circuit.lon.toFixed(4)}°E<br>${circuit.difficulty} · ${gate}<br>${action}`,
      );
      marker.on("popupopen", () => {
        const button = host.querySelector<HTMLButtonElement>(`.map-go[data-circuit="${circuit.id}"]`);
        button?.addEventListener("click", () => onPick(circuit.id));
      });
    }
    const bounds = L.latLngBounds((CIRCUITS as Circuit[]).map((circuit) => [circuit.lat, circuit.lon] as [number, number]));
    window.setTimeout(() => {
      map?.invalidateSize();
      map?.fitBounds(bounds, { padding: [18, 18] });
    }, 80);
  } catch {
    host.classList.add("hidden");
    fallback.classList.remove("hidden");
    drawFallbackMap(fallback, selected);
  }
}

export function refreshGoaMap() {
  window.setTimeout(() => map?.invalidateSize(), 40);
}

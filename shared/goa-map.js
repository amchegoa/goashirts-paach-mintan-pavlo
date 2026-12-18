/** Simplified real Goa outline, Mandovi and Zuari, for the Season 1 map. No map API. */

export const GOA_OUTLINE = [
  [73.67, 15.79], [73.78, 15.81], [73.92, 15.79], [74.08, 15.77], [74.22, 15.74],
  [74.32, 15.68], [74.35, 15.56], [74.35, 15.42], [74.34, 15.30], [74.30, 15.16],
  [74.24, 15.04], [74.12, 14.95], [74.00, 14.96], [73.92, 15.04], [73.88, 15.14],
  [73.84, 15.24], [73.80, 15.34], [73.77, 15.42], [73.75, 15.48], [73.73, 15.54],
  [73.71, 15.60], [73.69, 15.66], [73.67, 15.72], [73.67, 15.79],
];

export const MANDOVI = [
  [73.80, 15.50], [73.84, 15.51], [73.90, 15.50], [73.96, 15.49], [74.04, 15.48], [74.12, 15.46],
];

export const ZUARI = [
  [73.80, 15.40], [73.86, 15.39], [73.94, 15.38], [74.02, 15.36], [74.10, 15.34], [74.16, 15.32],
];

export function projectGoa(lon, lat, width, height, pad = 18) {
  const minLon = 73.64;
  const maxLon = 74.38;
  const minLat = 14.92;
  const maxLat = 15.84;
  const x = pad + ((lon - minLon) / (maxLon - minLon)) * (width - pad * 2);
  const y = pad + ((maxLat - lat) / (maxLat - minLat)) * (height - pad * 2);
  return { x, y };
}

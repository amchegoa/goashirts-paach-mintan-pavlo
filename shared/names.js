export const TOWNS = [
  "Panjim",
  "Fontainhas",
  "Campal",
  "Miramar",
  "Dona Paula",
  "Taleigao",
  "Santa Cruz",
  "Porvorim",
  "Mapusa",
  "Assagao",
  "Anjuna",
  "Vagator",
  "Chapora",
  "Siolim",
  "Morjim",
  "Ashvem",
  "Arambol",
  "Calangute",
  "Baga",
  "Candolim",
  "Nerul",
  "Saligao",
  "Aldona",
  "Moira",
  "Pomburpa",
  "Old Goa",
  "Ribandar",
  "Chorao",
  "Divar",
  "Ponda",
  "Margao",
  "Fatorda",
  "Navelim",
  "Benaulim",
  "Colva",
  "Betalbatim",
  "Majorda",
  "Vasco",
  "Dabolim",
  "Cortalim",
  "Verna",
  "Loutolim",
  "Chinchinim",
  "Cuncolim",
  "Canacona",
  "Palolem",
  "Agonda",
  "Quepem",
  "Sanguem",
  "Valpoi",
  "Bicholim",
  "Pernem",
];

export function cleanName(input) {
  const cleaned = String(input ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 18);
  if (cleaned.length < 2) return "";
  if (!/[\p{L}\p{N}]/u.test(cleaned)) return "";
  return cleaned;
}

export function cleanUsername(input) {
  const username = String(input ?? "").trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(username)) return "";
  return username;
}

export function cleanEmail(input) {
  const email = String(input ?? "").trim().toLowerCase();
  if (email.length < 6 || email.length > 120) return "";
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email)) return "";
  return email;
}

export function cleanTown(input) {
  const town = String(input ?? "").trim();
  if (!town) return "";
  return TOWNS.includes(town) ? town : "";
}

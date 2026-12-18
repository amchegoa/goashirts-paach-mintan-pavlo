/** Real Goa and Konkani pitstop riddles. One per playable circuit, plus a spare bank. */

export const RIDDLES = {
  morjim: {
    q: "Morjim beach is a nesting shore for which animal, called kasav in Konkani?",
    options: ["Olive ridley turtle", "King cobra", "Indian bison"],
    answer: 0,
    sponsor: "Cafe Tato",
  },
  mapusa: {
    q: "Mapusa's Friday market sits in which taluka?",
    options: ["Bardez", "Canacona", "Sanguem"],
    answer: 0,
    sponsor: "Healthkey Lab",
  },
  baga: {
    q: "Baga beach lies just north of which neighbouring beach town?",
    options: ["Calangute", "Palolem", "Agonda"],
    answer: 0,
    sponsor: "Crown Medical",
  },
  panjim: {
    q: "Which river meets the Arabian Sea beside Panjim?",
    options: ["Mandovi", "Zuari", "Chapora"],
    answer: 0,
    sponsor: "Cafe Tato",
  },
  valpoi: {
    q: "Valpoi is the main town of which Goa taluka in the Western Ghats?",
    options: ["Sattari", "Mormugao", "Tiswadi"],
    answer: 0,
    sponsor: "Healthkey Lab",
  },
};

export const RIDDLE_BANK = [
  { q: "What does susegad describe?", options: ["A relaxed Goan pace", "A fishing net", "A temple drum"], answer: 0 },
  { q: "GA 01 is the RTO code for which city?", options: ["Panaji", "Margao", "Vasco"], answer: 0 },
  { q: "The Zuari is one of Goa's two main...", options: ["Rivers", "Forts", "Islands"], answer: 0 },
  { q: "Fontainhas is the Latin Quarter of which city?", options: ["Panjim", "Margao", "Mapusa"], answer: 0 },
  { q: "Dudhsagar Falls stands on which river?", options: ["Mandovi", "Sal", "Talpona"], answer: 0 },
  { q: "Bodgeshwar temple is a landmark of which town?", options: ["Mapusa", "Colva", "Ponda"], answer: 0 },
];

export function riddleFor(circuitId) {
  return RIDDLES[circuitId] || RIDDLE_BANK[0];
}

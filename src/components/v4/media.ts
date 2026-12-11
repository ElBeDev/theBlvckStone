// v4 photography lives in public/images/v4 (sources in docs/DISENO_V4.md §7).
export function v4(name: string) {
  return `/images/v4/${name}.jpg`;
}

// One lead photo per business line and per vertical.
export const LINE_PHOTOS: Record<string, string> = {
  "energia-limpia": v4("bess-celdas"),
  electromovilidad: v4("ev-conector"),
  financiamiento: v4("firma-oscura"),
  construccion: v4("acero-armadura-noche"),
  "estrategia-fiscal": v4("firma-bn"),
};

export const LINE_HERO: Record<string, string> = {
  "energia-limpia": v4("subestacion-noche"),
  electromovilidad: v4("ev-clavija"),
  financiamiento: v4("firma"),
  construccion: v4("corte-chispas"),
  "estrategia-fiscal": v4("acero-bn"),
};

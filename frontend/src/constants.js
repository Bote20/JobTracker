// Valorile fixe și etichetele lor, într-un singur loc.
export const MODURI_LUCRU = [
  { value: "hibrid", label: "Hibrid" },
  { value: "remote", label: "Remote" },
  { value: "birou", label: "La birou" },
];

export const ETICHETE_MOD_LUCRU = Object.fromEntries(
  MODURI_LUCRU.map((m) => [m.value, m.label])
);

// 9000 -> „9.000 lei”
export function formatSalariu(valoare) {
  if (valoare === null || valoare === undefined) return null;
  return `${valoare.toLocaleString("ro-RO")} lei`;
}

// Plural românesc: 1 aplicație, 2 aplicații, 20 de aplicații
export function plural(n, unu, multe) {
  if (n === 1) return `1 ${unu}`;
  const rest = n % 100;
  const cuDe = n !== 0 && (rest === 0 || rest >= 20);
  return `${n} ${cuDe ? "de " : ""}${multe}`;
}

// „2026-12-08T10:00:00Z” -> „8 dec. 2026”
export function formatData(valoare) {
  if (!valoare) return "";
  return new Date(valoare).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

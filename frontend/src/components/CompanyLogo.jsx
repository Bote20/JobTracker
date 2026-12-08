import styles from "./CompanyLogo.module.css";

// Culori pentru „logo-ul” companiei, alese după nume (aceeași companie are mereu aceeași culoare)
const NUANTE = ["petrol", "ink", "plum", "moss", "amber", "sky"];

function hash(text) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return h;
}

// „Bitdefender” -> „BI”, „ING Bank” -> „IB”
function initiale(text) {
  const cuvinte = text.trim().split(/\s+/).filter(Boolean);
  if (cuvinte.length === 0) return "?";
  if (cuvinte.length === 1) return cuvinte[0].slice(0, 2).toUpperCase();
  return (cuvinte[0][0] + cuvinte[1][0]).toUpperCase();
}

export default function CompanyLogo({ companie, titlu, size = "md" }) {
  const sursa = companie || titlu || "?";
  const nuanta = NUANTE[hash(sursa.toLowerCase()) % NUANTE.length];
  return (
    <span className={`${styles.logo} ${styles[size]} ${styles[nuanta]}`} aria-hidden="true">
      {initiale(sursa)}
    </span>
  );
}

import styles from "./InfoPage.module.css";

// Pașii chiar sunt o succesiune, de aceea lista e numerotată
const PASI = [
  {
    titlu: "Notezi jobul",
    text: "După ce aplici, adaugi rolul, compania, orașul și salariul, plus modul de lucru și domeniul.",
  },
  {
    titlu: "Urmărești statusul",
    text: "Fiecare aplicație e „în așteptare” până când ajungi la interviu; schimbi statusul dintr-un clic.",
  },
  {
    titlu: "Găsești rapid ce cauți",
    text: "Cauți după rol, companie sau oraș și filtrezi după status, mod de lucru sau domeniu.",
  },
];

const STACK = ["React", "Vite", "React Router", "Node.js", "Express", "MariaDB", "Docker", "JWT"];

// Descrierea aplicației și tehnologiile folosite
export default function DesprePage() {
  return (
    <div className="container page">
      <section className={`panel ${styles.panel}`}>
        <h1 className={styles.title}>Despre JobTracker</h1>
        <p className={styles.lead}>
          JobTracker te ajută să ții evidența aplicațiilor la joburi atunci când cauți un loc de
          muncă: unde ai aplicat, în ce condiții și cât ai avansat cu fiecare.
        </p>

        <h2 className={styles.subtitle}>Cum funcționează</h2>
        <ol className={styles.steps}>
          {PASI.map((p) => (
            <li key={p.titlu}>
              <h3>{p.titlu}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>

        <h2 className={styles.subtitle}>Construit cu</h2>
        <ul className={styles.stack}>
          {STACK.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className={styles.note}>
          Aplicația este construită pas cu pas, pe parcursul semestrului, în cadrul proiectului de
          Tehnologii Web.
        </p>
      </section>
    </div>
  );
}

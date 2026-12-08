import Icon from "../components/Icon.jsx";
import styles from "./AuthForm.module.css";

const AVANTAJE = [
  "Toate joburile la care ai aplicat, într-o singură listă",
  "Statusul fiecărei aplicații, schimbat dintr-un clic",
  "Datele tale sunt vizibile doar pentru tine",
];

// Cadrul comun al paginilor de autentificare și cont nou: panou de brand + formular
export default function AuthShell({ titlu, subtitlu, children }) {
  return (
    <div className={`container page ${styles.shell}`}>
      <aside className={styles.brandPanel}>
        <p className={styles.brandLine}>Urmărește fiecare aplicație până la oferta potrivită.</p>
        <ul className={styles.perks}>
          {AVANTAJE.map((a) => (
            <li key={a}>
              <Icon name="check" size={18} />
              {a}
            </li>
          ))}
        </ul>
      </aside>
      <section className={styles.formPanel}>
        <h1 className={styles.title}>{titlu}</h1>
        {subtitlu && <p className={styles.subtitle}>{subtitlu}</p>}
        {children}
      </section>
    </div>
  );
}

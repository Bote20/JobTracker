import { Link } from "react-router-dom";
import styles from "./InfoPage.module.css";

export default function NotFoundPage() {
  return (
    <div className="container page">
      <section className={`panel ${styles.panel} ${styles.notFound}`} data-testid="not-found">
        <p className={styles.code} aria-hidden="true">
          404
        </p>
        <h2>Pagina nu există</h2>
        <p className="info">Adresa cerută nu duce nicăieri. Verifică linkul sau întoarce-te la aplicații.</p>
        <Link to="/" className="btn">
          Înapoi la aplicații
        </Link>
      </section>
    </div>
  );
}

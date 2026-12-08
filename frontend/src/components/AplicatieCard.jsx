import { Link } from "react-router-dom";
import { ETICHETE_MOD_LUCRU, formatData, formatSalariu } from "../constants.js";
import CompanyLogo from "./CompanyLogo.jsx";
import Icon from "./Icon.jsx";
import styles from "./AplicatieCard.module.css";

// Un card arată ca un anunț de job: companie, rol, oraș, salariu, etichete și status
export default function AplicatieCard({ aplicatie, onToggle, onDelete }) {
  const salariu = formatSalariu(aplicatie.salariu);
  return (
    <li
      className={aplicatie.intervievat ? `${styles.card} ${styles.done}` : styles.card}
      data-testid="item"
      data-id={aplicatie.id}
    >
      <CompanyLogo companie={aplicatie.companie} titlu={aplicatie.titlu} />

      <div className={styles.body}>
        <Link
          to={`/aplicatii/${aplicatie.id}`}
          className={styles.title}
          data-testid="item-link"
        >
          {aplicatie.titlu}
        </Link>
        {aplicatie.companie && <p className={styles.company}>{aplicatie.companie}</p>}

        <ul className={styles.meta}>
          {aplicatie.oras && (
            <li>
              <Icon name="pin" size={15} />
              {aplicatie.oras}
            </li>
          )}
          {salariu && (
            <li>
              <Icon name="wallet" size={15} />
              {salariu}
            </li>
          )}
          {aplicatie.created_at && (
            <li>
              <Icon name="calendar" size={15} />
              Adăugată {formatData(aplicatie.created_at)}
            </li>
          )}
        </ul>

        <div className={styles.tags}>
          <span className={`badge badge-${aplicatie.modLucru}`}>
            {ETICHETE_MOD_LUCRU[aplicatie.modLucru]}
          </span>
          {aplicatie.domeniu_nume && (
            <span className={styles.domeniu}>
              <Icon name="tag" size={13} />
              {aplicatie.domeniu_nume}
            </span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        {/* Bifa rămâne un checkbox adevărat, afișat ca un comutator de status */}
        <label className={styles.status}>
          <input
            type="checkbox"
            className={styles.switchInput}
            checked={aplicatie.intervievat}
            onChange={() => onToggle(aplicatie.id)}
            aria-label={`Marchează ${aplicatie.titlu} ca intervievat`}
            data-testid="item-toggle"
          />
          <span className={styles.switch} aria-hidden="true" />
          <span className={styles.statusText}>
            {aplicatie.intervievat ? "Intervievat" : "În așteptare"}
          </span>
        </label>
        <button
          className="btn-danger"
          onClick={() => onDelete(aplicatie.id)}
          aria-label={`Șterge ${aplicatie.titlu}`}
          data-testid="item-delete"
        >
          <Icon name="trash" size={15} />
          <span className={styles.deleteText}>Șterge</span>
        </button>
      </div>
    </li>
  );
}

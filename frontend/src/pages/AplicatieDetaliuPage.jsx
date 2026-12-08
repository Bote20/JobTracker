import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AplicatieForm from "../components/AplicatieForm.jsx";
import CompanyLogo from "../components/CompanyLogo.jsx";
import Icon from "../components/Icon.jsx";
import { deleteAplicatie, fetchAplicatie, fetchDomenii, updateAplicatie } from "../api.js";
import { ETICHETE_MOD_LUCRU, formatSalariu } from "../constants.js";
import styles from "./AplicatieDetaliuPage.module.css";

export default function AplicatieDetaliuPage() {
  const { id } = useParams(); // text din URL, de exemplu "3"
  const navigate = useNavigate();
  const [aplicatie, setAplicatie] = useState(null);
  const [domenii, setDomenii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  // Se reîncarcă dacă se schimbă id-ul din adresă
  useEffect(() => {
    let ignore = false;

    Promise.all([fetchAplicatie(id), fetchDomenii()])
      .then(([dateAplicatie, dateDomenii]) => {
        if (!ignore) {
          setAplicatie(dateAplicatie);
          setDomenii(dateDomenii);
          setError(null); // o eroare de la un id anterior nu mai este valabilă
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizata = await updateAplicatie(aplicatie.id, modificari);
    setAplicatie(actualizata);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi „${aplicatie.titlu}”?`)) return;
    try {
      await deleteAplicatie(aplicatie.id);
      navigate("/"); // înapoi la listă după ștergere
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <div className="container page">
        <p className="info" data-testid="loading">
          Se încarcă...
        </p>
      </div>
    );
  }

  if (error && !aplicatie) {
    return (
      <div className="container page">
        <section className={`panel ${styles.missing}`}>
          <p className="error" data-testid="error">
            Aplicația nu a putut fi încărcată: {error}
          </p>
          <Link to="/" className={styles.back}>
            <Icon name="back" size={16} />
            Înapoi la listă
          </Link>
        </section>
      </div>
    );
  }

  const salariu = formatSalariu(aplicatie.salariu);

  return (
    <div className="container page">
      <Link to="/" className={styles.back}>
        <Icon name="back" size={16} />
        Înapoi la listă
      </Link>

      <article
        className={`panel ${styles.detail} ${aplicatie.intervievat ? styles.done : ""}`}
        data-testid="detail"
      >
        {editare ? (
          <div className={styles.editWrap}>
            <h2>Editează aplicația</h2>
            <AplicatieForm
              domenii={domenii}
              initial={aplicatie}
              onSubmit={handleSave}
              submitLabel="Salvează"
              resetDupaSalvare={false}
              arataStatus
            />
            <button className={styles.cancel} onClick={() => setEditare(false)}>
              Renunță
            </button>
          </div>
        ) : (
          <>
            <header className={styles.head}>
              <CompanyLogo companie={aplicatie.companie} titlu={aplicatie.titlu} size="lg" />
              <div className={styles.headText}>
                <h1 className={styles.title} data-testid="detail-title">
                  {aplicatie.titlu}
                </h1>
                {aplicatie.companie && <p className={styles.company}>{aplicatie.companie}</p>}
                <span className={styles.status}>
                  <Icon name={aplicatie.intervievat ? "check" : "clock"} size={15} />
                  {aplicatie.intervievat ? "Intervievat" : "În așteptare"}
                </span>
              </div>
              <div className={styles.actions}>
                <button className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">
                  <Icon name="edit" size={16} />
                  Editează
                </button>
                <button className="btn-danger" onClick={handleDelete} data-testid="detail-delete">
                  <Icon name="trash" size={16} />
                  Șterge
                </button>
              </div>
            </header>

            <dl className={styles.fields}>
              <div>
                <dt>Mod de lucru</dt>
                <dd>
                  <span className={`badge badge-${aplicatie.modLucru}`}>
                    {ETICHETE_MOD_LUCRU[aplicatie.modLucru]}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Domeniu</dt>
                <dd>{aplicatie.domeniu_nume ?? "Fără domeniu"}</dd>
              </div>
              <div>
                <dt>Oraș</dt>
                <dd>{aplicatie.oras ?? "Nespecificat"}</dd>
              </div>
              <div>
                <dt>Salariu net</dt>
                <dd>{salariu ?? "Nespecificat"}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{aplicatie.intervievat ? "Intervievat" : "În așteptare"}</dd>
              </div>
              <div>
                <dt>Adăugată la</dt>
                <dd>{new Date(aplicatie.created_at).toLocaleString("ro-RO")}</dd>
              </div>
            </dl>

            {error && (
              <p className="error" data-testid="error">
                {error}
              </p>
            )}
          </>
        )}
      </article>
    </div>
  );
}

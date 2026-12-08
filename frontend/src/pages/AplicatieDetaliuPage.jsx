import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AplicatieForm from "../components/AplicatieForm.jsx";
import { deleteAplicatie, fetchAplicatie, fetchDomenii, updateAplicatie } from "../api.js";
import { ETICHETE_MOD_LUCRU } from "../constants.js";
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
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error && !aplicatie) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Aplicația nu a putut fi încărcată: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        Înapoi la listă
      </Link>
      {editare ? (
        <>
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
        </>
      ) : (
        <>
          <h2
            className={aplicatie.intervievat ? styles.done : undefined}
            data-testid="detail-title"
          >
            {aplicatie.titlu}
          </h2>
          <dl className={styles.fields}>
            <dt>Mod de lucru</dt>
            <dd>
              <span className={`badge badge-${aplicatie.modLucru}`}>
                {ETICHETE_MOD_LUCRU[aplicatie.modLucru]}
              </span>
            </dd>
            <dt>Domeniu</dt>
            <dd>{aplicatie.domeniu_nume ?? "Fără domeniu"}</dd>
            <dt>Status</dt>
            <dd>{aplicatie.intervievat ? "Intervievat" : "În așteptare"}</dd>
            <dt>Adăugată la</dt>
            <dd>{new Date(aplicatie.created_at).toLocaleString("ro-RO")}</dd>
          </dl>
          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}
          <div className={styles.actions}>
            <button className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">
              Editează
            </button>
            <button className="btn-danger" onClick={handleDelete} data-testid="detail-delete">
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}

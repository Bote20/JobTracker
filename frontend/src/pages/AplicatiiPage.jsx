import { useEffect, useMemo, useState } from "react";
import AplicatieList from "../components/AplicatieList.jsx";
import AplicatieForm from "../components/AplicatieForm.jsx";
import Icon from "../components/Icon.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import {
  createAplicatie,
  deleteAplicatie,
  fetchAplicatii,
  fetchDomenii,
  updateAplicatie,
} from "../api.js";
import { MODURI_LUCRU, plural } from "../constants.js";
import styles from "./AplicatiiPage.module.css";

const STATUSURI = [
  { value: "toate", label: "Toate" },
  { value: "asteptare", label: "În așteptare" },
  { value: "intervievat", label: "Intervievat" },
];
const FILTRE_GOALE = { text: "", oras: "", status: "toate", mod: "", domeniu: "" };

// Filtrarea se face în browser, peste lista primită de la server
function filtreaza(aplicatii, f) {
  const text = f.text.trim().toLowerCase();
  return aplicatii.filter((a) => {
    if (text) {
      const unde = `${a.titlu} ${a.companie ?? ""} ${a.oras ?? ""}`.toLowerCase();
      if (!unde.includes(text)) return false;
    }
    if (f.oras && a.oras !== f.oras) return false;
    if (f.status === "asteptare" && a.intervievat) return false;
    if (f.status === "intervievat" && !a.intervievat) return false;
    if (f.mod && a.modLucru !== f.mod) return false;
    if (f.domeniu && String(a.domeniu_id) !== f.domeniu) return false;
    return true;
  });
}

export default function AplicatiiPage() {
  const { user } = useAuth();
  const [aplicatii, setAplicatii] = useState([]);
  const [domenii, setDomenii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtre, setFiltre] = useState(FILTRE_GOALE);

  // Rulează o singură dată, după prima randare
  useEffect(() => {
    let ignore = false; // nu se setează state dacă pagina s-a închis între timp
    async function load() {
      try {
        // cele două cereri pleacă în paralel
        const [dateAplicatii, dateDomenii] = await Promise.all([
          fetchAplicatii(),
          fetchDomenii(),
        ]);
        if (!ignore) {
          setAplicatii(dateAplicatii);
          setDomenii(dateDomenii);
        }
      } catch (err) {
        if (!ignore) {
          setError(`Nu am putut încărca datele: ${err.message}. Rulează npm run dev în backend?`);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  // Întâi serverul, apoi state-ul: pe ecran ajunge doar ce s-a salvat.
  // Fără try: eroarea ajunge înapoi în formular, care o afișează lângă câmpuri.
  async function handleAdd(aplicatie) {
    const creata = await createAplicatie(aplicatie); // serverul întoarce elementul cu id
    setAplicatii((prev) => [creata, ...prev]); // cele mai noi primele, ca la server
  }

  async function handleToggle(id) {
    const aplicatie = aplicatii.find((a) => a.id === id);
    try {
      const actualizata = await updateAplicatie(id, { intervievat: !aplicatie.intervievat });
      setAplicatii((prev) => prev.map((a) => (a.id === id ? actualizata : a)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteAplicatie(id);
      setAplicatii((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  function seteaza(camp, valoare) {
    setFiltre((prev) => ({ ...prev, [camp]: valoare }));
  }

  const inAsteptare = aplicatii.filter((a) => !a.intervievat).length;
  const intervievate = aplicatii.length - inAsteptare;
  const orase = useMemo(
    () =>
      [...new Set(aplicatii.map((a) => a.oras).filter(Boolean))].sort((a, b) =>
        a.localeCompare(b, "ro")
      ),
    [aplicatii]
  );
  const vizibile = filtreaza(aplicatii, filtre);
  const filtreActive = JSON.stringify(filtre) !== JSON.stringify(FILTRE_GOALE);
  const prenume = user?.nume?.split(/\s+/)[0];

  const numarStatus = { toate: aplicatii.length, asteptare: inAsteptare, intervievat: intervievate };

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.greeting}>{prenume ? `Bună, ${prenume}.` : "Bună."}</h1>
          <p className={styles.lead}>
            {loading
              ? "Îți încărcăm aplicațiile..."
              : aplicatii.length === 0
                ? "Încă nu urmărești nicio aplicație. Adaugă primul job la care ai aplicat."
                : `${plural(inAsteptare, "aplicație așteaptă", "aplicații așteaptă")} un răspuns, ${plural(intervievate, "a ajuns", "au ajuns")} la interviu.`}
          </p>

          <form className={styles.search} role="search" onSubmit={(e) => e.preventDefault()}>
            <label className={styles.searchField}>
              <Icon name="search" size={20} />
              <span className="sr-only">Caută după rol sau companie</span>
              <input
                type="search"
                value={filtre.text}
                onChange={(e) => seteaza("text", e.target.value)}
                placeholder="Caută rol, companie sau oraș"
              />
            </label>
            <label className={styles.searchCity}>
              <Icon name="pin" size={20} />
              <span className="sr-only">Oraș</span>
              <select value={filtre.oras} onChange={(e) => seteaza("oras", e.target.value)}>
                <option value="">Toate orașele</option>
                {orase.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
          </form>
        </div>
      </section>

      <div className={`container ${styles.board}`}>
        <div className={styles.toolbar} aria-label="Filtre">
          <div className={styles.chips} role="group" aria-label="Status">
            {STATUSURI.map((s) => (
              <button
                key={s.value}
                type="button"
                className={styles.chip}
                aria-pressed={filtre.status === s.value}
                onClick={() => seteaza("status", s.value)}
              >
                {s.label}
                <span className={styles.chipCount}>{numarStatus[s.value]}</span>
              </button>
            ))}
          </div>
          <div className={styles.chips} role="group" aria-label="Mod de lucru">
            {MODURI_LUCRU.map((m) => (
              <button
                key={m.value}
                type="button"
                className={styles.chip}
                aria-pressed={filtre.mod === m.value}
                onClick={() => seteaza("mod", filtre.mod === m.value ? "" : m.value)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <label className={styles.domainFilter}>
            <span className="sr-only">Domeniu</span>
            <select value={filtre.domeniu} onChange={(e) => seteaza("domeniu", e.target.value)}>
              <option value="">Toate domeniile</option>
              {domenii.map((d) => (
                <option key={d.id} value={String(d.id)}>
                  {d.nume}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={styles.grid}>
          <section className={styles.results} aria-labelledby="titlu-lista">
            <div className={styles.resultsHead}>
              <h2 id="titlu-lista">Aplicațiile mele</h2>
              {!loading && aplicatii.length > 0 && (
                <p className={styles.summary}>
                  {filtreActive
                    ? `${vizibile.length} din ${plural(aplicatii.length, "aplicație", "aplicații")}`
                    : plural(aplicatii.length, "aplicație", "aplicații")}
                  {filtreActive && (
                    <button
                      type="button"
                      className={styles.reset}
                      onClick={() => setFiltre(FILTRE_GOALE)}
                    >
                      <Icon name="close" size={14} />
                      Șterge filtrele
                    </button>
                  )}
                </p>
              )}
            </div>

            {loading && (
              <p className="info" data-testid="loading">
                Se încarcă lista...
              </p>
            )}

            {error && (
              <p className="error" data-testid="error">
                {error}
              </p>
            )}

            {!loading &&
              (aplicatii.length > 0 && vizibile.length === 0 ? (
                <div className={styles.noMatch}>
                  <p>Nicio aplicație nu se potrivește filtrelor alese.</p>
                  <button type="button" className="btn" onClick={() => setFiltre(FILTRE_GOALE)}>
                    Șterge filtrele
                  </button>
                </div>
              ) : (
                <AplicatieList
                  aplicatii={vizibile}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))}
          </section>

          <aside className={styles.side}>
            <section className={`panel ${styles.addPanel}`}>
              <h2>
                <Icon name="plus" size={20} />
                Adaugă aplicație
              </h2>
              <p className={styles.addHint}>Ai aplicat undeva? Notează jobul aici.</p>
              <AplicatieForm domenii={domenii} onSubmit={handleAdd} />
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}

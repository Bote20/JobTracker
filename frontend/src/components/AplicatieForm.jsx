import { useState } from "react";
import { MODURI_LUCRU } from "../constants.js";
import styles from "./AplicatieForm.module.css";

const TITLU_MIN = 3;
const TITLU_MAX = 100;
const COMPANIE_MAX = 100;
const ORAS_MAX = 60;
const SALARIU_MAX = 1000000;
const GOL = {
  titlu: "",
  companie: "",
  oras: "",
  salariu: null,
  modLucru: "hibrid",
  domeniu_id: null,
  intervievat: false,
};

// Folosit și la adăugare (pagina cu lista), și la editare (pagina de detaliu).
export default function AplicatieForm({
  domenii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă aplicația",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu);
  const [companie, setCompanie] = useState(initial.companie ?? "");
  const [oras, setOras] = useState(initial.oras ?? "");
  // salariul stă ca text cât timp se scrie; se transformă în număr la trimitere
  const [salariu, setSalariu] = useState(initial.salariu == null ? "" : String(initial.salariu));
  const [modLucru, setModLucru] = useState(initial.modLucru);
  const [domeniuId, setDomeniuId] = useState(initial.domeniu_id);
  const [intervievat, setIntervievat] = useState(initial.intervievat);
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Rolul este obligatoriu.";
    if (t.length < TITLU_MIN) return `Rolul are minimum ${TITLU_MIN} caractere.`;
    if (t.length > TITLU_MAX) return `Rolul are maximum ${TITLU_MAX} de caractere.`;
    if (salariu !== "") {
      const n = Number(salariu);
      if (!Number.isInteger(n) || n < 0 || n > SALARIU_MAX) {
        return "Salariul trebuie să fie un număr întreg de lei, fără zecimale.";
      }
    }
    return "";
  }

  function golesteCampurile() {
    setTitlu(GOL.titlu);
    setCompanie(GOL.companie);
    setOras(GOL.oras);
    setSalariu("");
    setModLucru(GOL.modLucru);
    setDomeniuId(GOL.domeniu_id);
    setIntervievat(GOL.intervievat);
  }

  async function handleSubmit(e) {
    e.preventDefault(); // oprește reîncărcarea paginii
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }
    setEroare("");
    setTrimite(true);
    try {
      await onSubmit({
        titlu: titlu.trim(),
        companie: companie.trim() || null,
        oras: oras.trim() || null,
        salariu: salariu === "" ? null : Number(salariu),
        modLucru,
        domeniu_id: domeniuId,
        intervievat,
      });
      // golirea câmpurilor doar după ce serverul a confirmat salvarea
      if (resetDupaSalvare) golesteCampurile();
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        <span className={styles.label}>
          Rol <span className={styles.required}>obligatoriu</span>
        </span>
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Frontend Developer"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        <span className={styles.label}>Companie</span>
        <input
          type="text"
          value={companie}
          onChange={(e) => setCompanie(e.target.value)}
          placeholder="Ex: UiPath"
          maxLength={COMPANIE_MAX}
          autoComplete="organization"
        />
      </label>

      <div className={styles.row}>
        <label>
          <span className={styles.label}>Oraș</span>
          <input
            type="text"
            value={oras}
            onChange={(e) => setOras(e.target.value)}
            placeholder="Ex: București"
            maxLength={ORAS_MAX}
          />
        </label>
        <label>
          <span className={styles.label}>Salariu net (lei)</span>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            step="100"
            value={salariu}
            onChange={(e) => setSalariu(e.target.value)}
            placeholder="Ex: 7500"
          />
        </label>
      </div>

      <div className={styles.row}>
        <label>
          <span className={styles.label}>Mod de lucru</span>
          <select
            value={modLucru}
            onChange={(e) => setModLucru(e.target.value)}
            data-testid="form-modLucru"
          >
            {MODURI_LUCRU.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className={styles.label}>Domeniu</span>
          {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
          <select
            value={domeniuId ?? ""}
            onChange={(e) => setDomeniuId(e.target.value === "" ? null : Number(e.target.value))}
            data-testid="form-domeniu_id"
          >
            <option value="">Fără domeniu</option>
            {domenii.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nume}
              </option>
            ))}
          </select>
        </label>
      </div>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={intervievat}
            onChange={(e) => setIntervievat(e.target.checked)}
            data-testid="form-intervievat"
          />
          Intervievat
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}

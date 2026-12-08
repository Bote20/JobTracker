import { useState } from "react";
import { MODURI_LUCRU } from "../constants.js";
import styles from "./AplicatieForm.module.css";

const TITLU_MIN = 3;
const TITLU_MAX = 100;
const GOL = { titlu: "", modLucru: "hibrid", domeniu_id: null, intervievat: false };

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
  const [modLucru, setModLucru] = useState(initial.modLucru);
  const [domeniuId, setDomeniuId] = useState(initial.domeniu_id);
  const [intervievat, setIntervievat] = useState(initial.intervievat);
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Rolul și compania sunt obligatorii.";
    if (t.length < TITLU_MIN) return `Titlul are minimum ${TITLU_MIN} caractere.`;
    if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
    return "";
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
      await onSubmit({ titlu: titlu.trim(), modLucru, domeniu_id: domeniuId, intervievat });
      // golirea câmpurilor doar după ce serverul a confirmat salvarea
      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setModLucru(GOL.modLucru);
        setDomeniuId(GOL.domeniu_id);
        setIntervievat(GOL.intervievat);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Rol & Companie
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Frontend Developer la UiPath"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>
      <label>
        Mod de lucru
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
        Domeniu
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

// Validare pe server: datele de la client nu sunt niciodată de încredere.
// Valorile fixe trebuie să fie identice cu cele din frontend/src/constants.js
// și cu ENUM-ul din database/schema.sql
export const MODURI_LUCRU = ["hibrid", "remote", "birou"];
export const TITLU_MIN = 3;
export const TITLU_MAX = 100;
export const COMPANIE_MAX = 100;
export const ORAS_MAX = 60;
export const SALARIU_MAX = 1000000;

// Text opțional: lipsă, null sau gol înseamnă null; altfel text tăiat, cu lungime maximă
function textOptional(valoare, camp, max, erori, date) {
  if (valoare === undefined || valoare === null || valoare === "") {
    date[camp] = null;
  } else if (typeof valoare !== "string") {
    erori.push(`${camp} trebuie să fie text`);
  } else if (valoare.trim().length > max) {
    erori.push(`${camp} are maximum ${max} de caractere`);
  } else {
    date[camp] = valoare.trim() || null;
  }
}

// partial = true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaAplicatie(body, { partial = false } = {}) {
  const erori = [];
  const date = {}; // lista albă: doar câmpurile cunoscute ajung aici

  if (!partial || body.titlu !== undefined) {
    if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
      erori.push("titlu este obligatoriu");
    } else if (body.titlu.trim().length < TITLU_MIN) {
      erori.push(`titlu are minimum ${TITLU_MIN} caractere`);
    } else if (body.titlu.trim().length > TITLU_MAX) {
      erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.titlu = body.titlu.trim();
    }
  }

  if (!partial || body.modLucru !== undefined) {
    const m = body.modLucru ?? "hibrid";
    if (!MODURI_LUCRU.includes(m)) {
      erori.push(`modLucru trebuie să fie unul din: ${MODURI_LUCRU.join(", ")}`);
    } else {
      date.modLucru = m;
    }
  }

  if (body.intervievat !== undefined) {
    if (typeof body.intervievat !== "boolean") {
      erori.push("intervievat trebuie să fie true sau false");
    } else {
      date.intervievat = body.intervievat;
    }
  } else if (!partial) {
    date.intervievat = false;
  }

  // Câmpurile de anunț: companie, oraș, salariu (toate opționale)
  if (!partial || body.companie !== undefined) {
    textOptional(body.companie, "companie", COMPANIE_MAX, erori, date);
  }
  if (!partial || body.oras !== undefined) {
    textOptional(body.oras, "oras", ORAS_MAX, erori, date);
  }
  if (!partial || body.salariu !== undefined) {
    const v = body.salariu ?? null;
    if (v !== null && (!Number.isInteger(v) || v < 0 || v > SALARIU_MAX)) {
      erori.push(`salariu trebuie să fie un număr întreg între 0 și ${SALARIU_MAX}, sau null`);
    } else {
      date.salariu = v;
    }
  }

  // null sau lipsă înseamnă fără domeniu
  if (!partial || body.domeniu_id !== undefined) {
    const d = body.domeniu_id ?? null;
    if (d !== null && (!Number.isInteger(d) || d <= 0)) {
      erori.push("domeniu_id trebuie să fie un id valid sau null");
    } else {
      date.domeniu_id = d;
    }
  }

  return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

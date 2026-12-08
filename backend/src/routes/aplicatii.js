import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaAplicatie } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.

// JOIN cu domenii, ca răspunsul să conțină și numele domeniului
const SELECT_APLICATIE = `
  SELECT a.id, a.titlu, a.companie, a.oras, a.salariu, a.intervievat, a.modLucru, a.domeniu_id,
         d.nume AS domeniu_nume, a.created_at
  FROM aplicatii a
  LEFT JOIN domenii d ON d.id = a.domeniu_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1
function mapAplicatie(row) {
  return { ...row, intervievat: Boolean(row.intervievat) };
}

async function getAplicatie(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_APLICATIE} WHERE a.id = ? AND a.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapAplicatie(rows[0]) : null;
}

// Validează :id și încarcă elementul, sau răspunde cu 400 / 404
async function loadAplicatie(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const aplicatie = await getAplicatie(id, req.user.id);
  if (!aplicatie) {
    res.status(404).json({ error: "Aplicația nu există" });
    return null;
  }
  return aplicatie;
}

// GET /aplicatii (întâi cele în așteptare, apoi cele intervievate; cele mai noi primele)
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_APLICATIE} WHERE a.user_id = ?
     ORDER BY a.intervievat ASC, a.created_at DESC, a.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapAplicatie));
});

// GET /aplicatii/:id
router.get("/:id", async (req, res) => {
  const aplicatie = await loadAplicatie(req, res);
  if (aplicatie) res.json(aplicatie);
});

// POST /aplicatii
router.post("/", async (req, res) => {
  const { erori, date } = valideazaAplicatie(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO aplicatii
       (user_id, domeniu_id, titlu, companie, oras, salariu, intervievat, modLucru)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      req.user.id,
      date.domeniu_id,
      date.titlu,
      date.companie,
      date.oras,
      date.salariu,
      date.intervievat,
      date.modLucru,
    ]
  );
  res.status(201).json(await getAplicatie(result.insertId, req.user.id));
});

// PATCH /aplicatii/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
  const aplicatie = await loadAplicatie(req, res);
  if (!aplicatie) return;
  const { erori, date } = valideazaAplicatie(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const coloane = Object.keys(date); // doar câmpurile acceptate de valideazaAplicatie
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }
  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE aplicatii SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), aplicatie.id, req.user.id]
  );
  res.json(await getAplicatie(aplicatie.id, req.user.id));
});

// DELETE /aplicatii/:id
router.delete("/:id", async (req, res) => {
  const aplicatie = await loadAplicatie(req, res);
  if (!aplicatie) return;
  await pool.query("DELETE FROM aplicatii WHERE id = ? AND user_id = ?", [
    aplicatie.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;

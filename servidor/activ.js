const pool = require("./db");
const express = require("express");

const app = express();
app.use(express.json());

const actividadesSecundarias = async (req, res) => {
  const usuario = req.body.usuario;
  const actividades = req.body.actividades;
  const n = req.body.numAct;
  const periodo = "26-1";

  let conn;
  try {
    conn = await pool.getConnection();
    const iden = await conn.query(
      "SELECT someField FROM someTable WHERE usuario=?;",
      [usuario],
    );
    const identifier = iden[0].usuario_id;

    for (let i = 0; i < n; i++) {
      await conn.query(
        "INSERT INTO someTable(someField) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?);",
        [
          identifier,
          actividades[i].someField,
          periodo,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
          actividades[i].someField,
        ],
      );
    }
    const estado = "en revision";
    await conn.query(
      "INSERT INTO someTable(someField) VALUES(?,?,?);",
      [identifier, periodo, estado],
    );
    res.status(200).send("ok");
  } catch (err) {
    console.error(err);
    res.status(500).send();
  } finally {
    if (conn) conn.release();
  }
};
module.exports = {
  actividadesSecundarias,
};

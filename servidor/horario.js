const express = require("express");
const pool = require("./db");
require("dotenv").config();

const app = express();
app.use(express.json());

const Horario = async (req, res, next) => {
  const usuario = req.body.usuario;

  if (!usuario) {
    return res.status(400).json({ success: false, message: "Faltan datos" });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      "SELECT someFields FROM someTable INNER JOIN someTable ON someTable.someFields  = someTable.someFields WHERE someTable.someFields IN (SELECT someFields FROM someTable WHERE someFields = ?);",
      [usuario],
    );
    res.status(200).send(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error en la consulta");
  } finally {
    if (conn) conn.release();
  }
};

module.exports = {
  Horario,
};

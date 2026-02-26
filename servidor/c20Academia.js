const pool = require("./db");
const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

const c20Academia = async (req, res, next) => {
  const usuario = req.body.usuario;

  if (!usuario) {
    return res.status(400).json({ success: false, message: "Faltan datos" });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      "SELECT i.someField FROM someTable i JOIN someTable e ON i.someField = e.someField;",
    );
    res.status(200).send(rows);
  } catch (err) {
    console.error(err);
  } finally {
    if (conn) conn.release();
  }
};

module.exports = {
  c20Academia,
};

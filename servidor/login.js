const pool = require("./db");
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const saltRounds = 10;

const app = express();
app.use(express.json());

const LoggingIn = async (req, res, next) => {
  const usuario = req.body.usuario;
  const password = req.body.contrasena;

  if (!usuario || !password) {
    return res.status(400).json({ success: false, message: "Faltan datos" });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      "SELECT password_hash FROM usuarios WHERE usuario=?;",
      [usuario],
    );
    const result = await bcrypt.compare(password, rows[0].password_hash);

    if (rows.length === 0) {
      res
        .status(401)
        .json({ success: false, message: "No hay datos suficientes" });
    } else if (result) {
      const rol_id = await conn.query(
        "SELECT someField FROM someTable WHERE someField=?;",
        [usuario],
      );
      const rol = rol_id[0].rol_id;
      const descripcion = await conn.query(
        "SELECT someField FROM someTable WHERE someField=?;",
        [rol],
      );
      const rolEnv = descripcion[0].descripcion;
      const token = jwt.sign({ usuario, rolEnv }, process.env.S_JWT, {
        expiresIn: "30d",
      });
      res
        .status(200)
        .json({ success: true, role: rolEnv, usuario: usuario, token });
    } else {
      res
        .status(401)
        .json({ success: false, message: "Usuario o contraseña incorrectas." });
    }
  } catch (err) {
    res.status(500).send("Error en la consulta");
  } finally {
    if (conn) conn.release();
  }
};

//Cambiar Contraseña
const ChangePassword = async (req, res) => {
  const usuario = req.body.usuario;
  const password = req.body.contrasena;

  if (!usuario || !password) {
    return res.status(400).json({ success: false, message: "Faltan datos" });
  }
  let conn;
  try {
    conn = await pool.getConnection();
    bcrypt.hash(password, saltRounds, function (err, hash) {
      conn.query("UPDATE someTable SET someField=? WHERE someField=?;", [
        hash,
        usuario,
      ]);
      res.status(200).end;
      if (err) {
      }
    });
  } catch (err) {
    res.status(500).send("Error en la consulta");
  } finally {
    if (conn) conn.release();
  }
};

module.exports = {
  LoggingIn,
  ChangePassword,
};

const pool = require("./db");
const periodo = "26-1";
const path = require("path");

const fileData = async (req, res, next) => {
  const usuario_id = req.body.usuario_id;
  let conn;

  try {
    conn = await pool.getConnection();

    const rows = await conn.query(
      "SELECT someField FROM someTable WHERE someField=?",
      [usuario_id],
    );

    if (!rows.length) {
      return res.status(404);
    }

    const someField = rows[0].no_emp;

    res.locals.someField = someField;
    next();
  } catch (err) {
    return res.status(500);
  } finally {
    if (conn) conn.release();
  }
};

const downloadFile = async (req, res) => {
  const someField = res.locals.someField;
  const folderPath = `./C20/${someField}/${periodo}`;
  const filePath = `${folderPath}/C20${someField}${periodo}.xlsx`;

  res.download(filePath, `C20${someField}${periodo}.xlsx`, (err) => {
    if (err) {
      res.status(500).send("Error downloading the file.");
    }
  });
};

module.exports = {
  fileData,
  downloadFile,
};

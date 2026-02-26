const ExcelJS = require("exceljs");
const pool = require("./db");
const fs = require("node:fs");
const periodo = "26-1";

const createDir = async (req, res, next) => {
  const usuario = req.body.usuario;
  if (!usuario) {
    return res.status(400).json({ success: false, message: "Unhautorizad" });
  }
  let conn;
  try {
    conn = await pool.getConnection();
    const id = await conn.query(
      "Query to get user id"
    );
    const usuario_id = id[0].usuario_id;
    const noemp = await conn.query(
      "Query to get other data"
    );
    const numemp = noemp[0].no_emp;
    const folderName = `./C20/${numemp}/${periodo}`;
    if (!fs.existsSync(folderName)) {
      fs.mkdirSync(folderName, { recursive: true });
    } else {
      res.status(200).json({
        msg: `Folder already exists`,
      });
    }
    res.locals.usrid = usuario_id;
    next();
  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  } finally {
    if (conn) conn.release();
  }
};

const getData = async (req, res, next) => {
  const usuario_id = res.locals.usrid;
  if (!usuario_id) {
    return res.status(400).json({ success: false, message: "Unhautorizad" });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    const informacion = await conn.query(
      "Query to get data"
    );
    const estructura = await conn.query(
      "Query to get data",
    );
    const actividades = await conn.query(
      "Query to get data",
    );
    const plantel = informacion[0].plant_id;

    const zp = await conn.query("Query to get data");
    const zona_pagadora = zp[0].zona;
    const obs = await conn.query(
      "Query to get data",
      [usuario_id, periodo],
    );
    if (!obs || !obs[0] || obs[0].descripcion === undefined) {
      observ = "No hay observaciones";
    } else {
      observ = obs[0].descripcion;
    }

    const academiaDocente = informacion[0].academia;
    const JAcademy = await conn.query(
      "Query to get data"
    );
    const JefeAca = JAcademy[0].nombre;
    console.log(JefeAca);
    const deptoDocente = informacion[0].departamento;
    console.log(deptoDocente);
    const JDepto = await conn.query(
      "Query to get data"
    );

    const JefeDepto = JDepto[0].nombre;
    console.log(JefeDepto);
    const actDic = await conn.query(
      "Query to get data"
    );
    console.log(actDic);
    const actClave = actDic.map((row) => row.clave);
    const actDescripcion = actDic.map((row) => row.descripcion);

    res.locals.info = informacion;
    res.locals.estruc = estructura;
    res.locals.act20 = actividades;
    res.locals.zp = zona_pagadora;
    res.locals.observaciones = observ;
    res.locals.jefeDepartamento = JefeDepto;
    res.locals.jAcademia = JefeAca;
    res.locals.actClave = actClave;
    res.locals.actDescripcion = actDescripcion;
    next();
  } catch (err) {
    console.error(err);
    res.status(500).send("Unknown error");
  } finally {
    if (conn) conn.release();
  }
};

const genExcel = async (req, res, next) => {
  //Github: Loads the neccessary data to a variable, so we can use it later

  const workbook = new ExcelJS.Workbook();
  const informacion = res.locals.info;
  const actividades = res.locals.act20;
  const estructura = res.locals.estruc;
  const zonP = res.locals.zp;
  const observ = res.locals.observaciones;
  const jAcad = res.locals.jAcademia;
  const jDep = res.locals.jefeDepartamento;
  const actClave = res.locals.actClave;
  const actDescripcion = res.locals.actDescripcion;

  const date = new Date();

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  const year = date.getFullYear();

  const formatted = `${day}/${month}/${year}`;

  const numemp = informacion[0].no_emp;

  const filename = `C20${informacion[0].no_emp}${periodo}.xlsx`;
//Template isn't in the repo, it is an excel that works as a template to generate the schedule.
  await workbook.xlsx.readFile(
    "../servidor/template.xlsx",
  );

  const worksheet = workbook.getWorksheet(1);

  /*
  The following is just for demonstration and does not represent all the data that is
  inserted in the excel file.
  */
  const nombreCompleto = worksheet.getCell("C4");
  const departamento = worksheet.getCell("C5");
  const horasNombramiento = worksheet.getCell("C6");
  const condicionesAdscripcion = worksheet.getCell("C7");
  const dictamenCategoria = worksheet.getCell("G6");
  const tipoPlaza = worksheet.getCell("L7");
  const noEmpleado = worksheet.getCell("P4");
  const academia = worksheet.getCell("P5");
  const turno = worksheet.getCell("T4");
  const funciones = worksheet.getCell("U7");
  const horasMin = worksheet.getCell("T6");
  const horasMax = worksheet.getCell("W6");

  nombreCompleto.value = informacion[0].nombre;
  departamento.value = informacion[0].departamento;
  horasNombramiento.value = informacion[0].horas;
  condicionesAdscripcion.value = informacion[0].adscripcion;
  dictamenCategoria.value = informacion[0].dic_cat;
  tipoPlaza.value = informacion[0].plaza;
  noEmpleado.value = informacion[0].no_emp;
  academia.value = informacion[0].academia;
  turno.value = informacion[0].turno;
  funciones.value = informacion[0].funciones;
  horasMin.value = informacion[0].hrs_min;
  horasMax.value = informacion[0].hrs_max;

  /*
  For data that isn't the same in every cell, we can use a for loop to insert the data
  */
  for (let i = 0; i < sizeEst; i++) {
    const unidadAprendizaje = worksheet.getCell(`A${12 + i}`);
    const secuencia = worksheet.getCell(`D${12 + i}`);
    const lunIni = worksheet.getCell(`E${12 + i}`);
    const lunFin = worksheet.getCell(`F${12 + i}`);
    const marIni = worksheet.getCell(`H${12 + i}`);
    const marFin = worksheet.getCell(`I${12 + i}`);
    const mierIni = worksheet.getCell(`K${12 + i}`);
    const mierFin = worksheet.getCell(`L${12 + i}`);
    const jueIni = worksheet.getCell(`N${12 + i}`);
    const jueFin = worksheet.getCell(`O${12 + i}`);
    const vierIni = worksheet.getCell(`Q${12 + i}`);
    const vierFin = worksheet.getCell(`R${12 + i}`);

    unidadAprendizaje.value = estructura[i].uap;
    secuencia.value = estructura[i].sec;
    lunIni.value = estructura[i].lun_ini;
    lunFin.value = estructura[i].lun_fin;
    marIni.value = estructura[i].mar_ini;
    marFin.value = estructura[i].mar_fin;
    mierIni.value = estructura[i].mier_ini;
    mierFin.value = estructura[i].mier_fin;
    jueIni.value = estructura[i].jue_in;
    jueFin.value = estructura[i].jue_fin;
    vierIni.value = estructura[i].vier_ini;
    vierFin.value = estructura[i].vier_fin;
  }

  await workbook.xlsx.writeFile(`./C20/${numemp}/${periodo}/${filename}`);

  res.end();
};

module.exports = {
  createDir,
  getData,
  genExcel,
};

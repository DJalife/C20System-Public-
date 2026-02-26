const express = require("express");
const { LoggingIn, ChangePassword, test } = require("./login.js");
const path = require("path");
const { Authentication } = require("./auth.js");
const { Horario } = require("./horario.js");
const { actividadesSecundarias } = require("./activ.js");
const { c20Academia } = require("./c20Academia.js");
const { createDir, getData, genExcel } = require("./excelGen.js");
const { fileData, downloadFile } = require("./downloadXlsx.js");

const app = express();
app.use(express.json());
app.use(express.static("../cliente/static"));
//app.use('route', function);

app.listen(5000, () => {
  console.log("Servidor escuchando en el puerto 5000");
});

//Log In
app.post("/api/login", LoggingIn);

app.get("/api/inicio", Authentication);

//Cambiar Contraseña
app.post("/api/ChangePassword", ChangePassword);

//Horario
app.post("/api/Horario", Horario);

//Actividades Complementarias
app.post("/api/actividadesComp", actividadesSecundarias);

//Actividades Complementarias
app.post("/api/c20Academia", c20Academia);

//Generar Excel
app.post("/api/genXlsx", createDir, getData, genExcel);

//Generar Excel
app.post("/api/downloadC20", fileData, downloadFile);

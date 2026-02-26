const columns = [
  { field: "sec", headerName: "SECUENCIA", width: 100 },
  { field: "uap", headerName: "UNIDAD DE APRENDIZAJE", width: 200 },
  { field: "lun_ini", headerName: "INICIO", width: 80 },
  { field: "lun_fin", headerName: "FIN", width: 80 },
  { field: "mar_ini", headerName: "INICIO", width: 80 },
  { field: "mar_fin", headerName: "FIN", width: 80 },
  { field: "mier_ini", headerName: "INICIO", width: 80 },
  { field: "mier_fin", headerName: "FIN", width: 80 },
  { field: "jue_ini", headerName: "INICIO", width: 80 },
  { field: "jue_fin", headerName: "FIN", width: 80 },
  { field: "vier_ini", headerName: "INICIO", width: 80 },
  { field: "vier_fin", headerName: "FIN", width: 80 },
];

//For github readers, lunes means monday, and the days keep going until viernes (friday)
const columnGroupingModel = [
  {
    groupId: "Lunes",
    headerName: "LUNES",
    children: [{ field: "lun_ini" }, { field: "lun_fin" }],
  },
  {
    groupId: "Martes",
    headerName: "MARTES",
    children: [{ field: "mar_ini" }, { field: "mar_fin" }],
  },
  {
    groupId: "Miércoles",
    headerName: "MIÉRCOLES",
    children: [{ field: "mier_ini" }, { field: "mier_fin" }],
  },
  {
    groupId: "Jueves",
    headerName: "JUEVES",
    children: [{ field: "jue_ini" }, { field: "jue_fin" }],
  },
  {
    groupId: "Viernes",
    headerName: "VIERNES",
    children: [{ field: "vier_ini" }, { field: "vier_fin" }],
  },
];

export { columns, columnGroupingModel };

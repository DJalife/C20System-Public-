import Header from "../componentes/headerDefault";
import BotonFunc from "../componentes/BtnFuncion";
import Titulo from "../componentes/titulo";
import FilaActiv from "../componentes/filaActividad";
import { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import "../static/styles.css";
import { getUser } from "../../utils/handler";
import { columns, columnGroupingModel } from "../../utils/tableConstC20";
import { useNavigate } from "react-router";
import { nanoid } from 'nanoid'

export default function ElaboracionC20() {
  const navigate = useNavigate();
  const [rows, setRows] = useState();
  const [activ, setActiv] = useState([]);
  const [height, setHeight] = useState(525);
  const [numActividades, setnumActividades] = useState(0);
  const usuario = getUser();
  let string1 = height.toString();

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/horario", {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario: `${usuario}` }),
      });
      const data = await response.json();
      setRows(data);
    };
    fetchData();
  }, []);
  function getRowId(rows) {
    return rows.sec_id;
  }
  const guardarActiv = async (e) => {
    e.preventDefault();

    const response = await fetch("/api/actividadesComp", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usuario: `${usuario}`,
        numAct: numActividades,
        actividades: activ,
      }),
    });

    if (response.ok){
    alert("Actividades guardadas correctamente.");
    await fetch("/api/genXlsx", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usuario: `${usuario}`,
        numAct: numActividades,
        actividades: activ,
      }),
    });
    navigate("/homeJ")
  }
  };

  const insertarActividad = (id, field, value) => {
    setActiv((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };
  const updateActiv = (event) => {
    setnumActividades(numActividades + 1);
    setActiv((prev) => [
      ...prev,
      {
        id: nanoid(),
        someValue: string1 + "px",
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
        someValue: null,
      },
    ]);
    setHeight(height + 25);
  };
  return (
    <>
      <div className="mainLayout">
        <Header />
        <BotonFunc
          texto="Regresar"
          onClick={() => navigate("/homeJ")}
          top="100px"
          left="100px"
        />
        <div className="recuadroC20">
          <h1>Actividades Complementarias</h1>
        </div>
        <div className="tabla">
          <div style={{ height: 300, width: "100%" }}>
            <DataGrid
              getRowId={getRowId}
              rows={rows}
              columns={columns}
              columnGroupingModel={columnGroupingModel}
            />
          </div>
        </div>
        <div>
          <button className="botonGuardar" onClick={guardarActiv}>
            Guardar
          </button>
          <Titulo />
          <div>
            <BotonFunc
              texto="+ Añadir actividad"
              onClick={updateActiv}
              top={string1 + "px"}
              left="45%"
            />
            {activ.map((item) => (
              <FilaActiv
                key={item.id}
                id={item.id}
                someValue={item.someValue}
                top={item.top}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                someValue={item.someValue}
                onChange={insertarActividad}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

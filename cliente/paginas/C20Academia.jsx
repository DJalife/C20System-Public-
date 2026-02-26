import Header from "../componentes/headerDefault";
import BotonFunc from "../componentes/BtnFuncion";
import { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import "../static/styles.css";
import { getUser } from "../../utils/handler";
import { columns } from "../../utils/tableConstAca.jsx";
import { useNavigate } from "react-router";

export default function ElaboracionC20() {
  const navigate = useNavigate();
  const [rows, setRows] = useState();
  const [selectedRow, setSelectedRowData] = useState();
  const usuario = getUser();

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/c20Academia", {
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
    return rows.usuario_id;
  }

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
          <h1>Circulares de la academia</h1>
        </div>
        <div className="tabla">
          <div style={{ height: 300, width: "100%" }}>
            <DataGrid getRowId={getRowId} rows={rows} columns={columns} />
          </div>
        </div>
      </div>
    </>
  );
}

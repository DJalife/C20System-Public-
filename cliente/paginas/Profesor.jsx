import Header from "../componentes/headerDefault";
import BotonMenu from "../componentes/botonMenu";
import BotonFunc from "../componentes/BtnFuncion";
import BtnCerrarSes from "../componentes/BtnCerrarSes";
import "../static/styles.css";
import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { authFetch } from "../../utils/authFetch";
import { getUser } from "../../utils/handler";

function click() {
  alert("Descargando C20 más reciente...");
}
const usuario = getUser();
let left = "0px";
let Teacher = `${usuario}`;

export default function Profesor() {
  const navigate = useNavigate();

  const [auth, setAuth] = useState(false);

  useEffect(() => {
    const verifyAuth = async () => {
      const response = await authFetch("/api/inicio", "get");
      if (response && response.status == 200) {
        setAuth(true);
      } else {
        navigate("/");
      }
    };
    verifyAuth();
  }, []);

  return (
    <div className="mainLayout">
      <Header />
      <div className="menuBackground">
        <BtnCerrarSes top="10px" left="30px" />
        <BotonFunc
          texto="Guía de Uso"
          onClick={console.log("Guía de uso...")}
          top="500px"
          left="30px"
        />
        <h1>Bienvenido, {Teacher}</h1>
        <h2>ACTIVIDADES</h2>
        <h3>NOTIFICACIONES</h3>
        <div className="lineH" />
        <div className="lineV" />
        <div className="periodo">
          <h1>Periodo Actual</h1>
        </div>
        <div className="periodoNumero">
          <h1>25-2</h1>
        </div>
        <BotonMenu
          texto="Consultar C20 y estado"
          onClick={() => navigate("/homeP/MiC20")}
          top="200px"
          left={left}
        />
        <BotonMenu
          texto="Llenar actividades complementarias"
          onClick={() => navigate("/homeP/ElaborarC20")}
          top="250px"
          left={left}
        />
        <BotonMenu
          texto="Descargar C20"
          onClick={click}
          top="300px"
          left={left}
        />
        <BotonMenu
          texto="Histórico de C20"
          onClick={() => navigate("/homeP/C20Pasadas")}
          top="350px"
          left={left}
        />
      </div>
      <script src="./servidor/server.js" />
    </div>
  );
}

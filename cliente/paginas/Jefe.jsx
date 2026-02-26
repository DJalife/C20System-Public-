import Header from "../componentes/headerDefault";
import BotonMenu from "../componentes/botonMenu";
import BotonFunc from "../componentes/BtnFuncion";
import { useNavigate } from "react-router";
import "../static/styles.css";
import { getUser } from "../../utils/handler";
import BtnCerrarSes from "../componentes/BtnCerrarSes";

function click() {
  alert("Descargando C20 más reciente...");
}
const usuario = getUser();
let left = "0px";
let Teacher = `${usuario}`;

export default function Profesor() {
  const navigate = useNavigate();
  return (
    <div className="mainLayout">
      <Header />
      <div className="menuBackground">
        <BtnCerrarSes top="10px" left="30px" />
        <BotonFunc
          texto="Guía de Uso"
          onClick={click}
          top="500px"
          left="30px"
        />
        <h1>Bienvenid@, {Teacher}</h1>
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
          texto="Consultar C20s de la academia"
          onClick={() => navigate("/homeJ/C20Academia")}
          top="200px"
          left={left}
        />
        <BotonMenu
          texto="Llenar actividades complementarias"
          onClick={() => navigate("/homeJ/ElaborarC20")}
          top="250px"
          left={left}
        />
        <BotonMenu
          texto="Consulta tu C20"
          onClick={() => navigate("/homeJ/MiC20")}
          top="300px"
          left={left}
        />
        <BotonMenu
          texto="Descargar C20"
          onClick={click}
          top="350px"
          left={left}
        />
        <BotonMenu
          texto="Histórico de C20"
          onClick={() => navigate("/homeJ/C20Pasadas")}
          top="400px"
          left={left}
        />
      </div>
    </div>
  );
}

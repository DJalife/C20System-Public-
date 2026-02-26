import Gob from "../static/assets/logo_gobierno.png";
import IPN from "../static/assets/logo_ipn.png";
import UPIICSA from "../static/assets/logo_upiicsa.png";
import "../static/styles.css";

export default function Header() {
  return (
    <>
      <div className="headerGob">
        <img src={Gob} alt="Gobierno de México" width="40px" />
      </div>
      <div className="headerBackground1">
        <div className="line"></div>
        <div className="headerGeneral">
          <img src={IPN} alt="Instituto Politécnico Nacional" width="30px" />
          <h1>
            UNIDAD PROFESIONAL DE INGENIERÍA Y CIENCIAS SOCIALES Y
            ADMINISTRATIVAS
          </h1>
          <img
            src={UPIICSA}
            alt="Unidad Profesional de Ingeniería y Ciencias Sociales y Administrativas"
            width="40px"
            height="55px"
          />
        </div>
      </div>
    </>
  );
}

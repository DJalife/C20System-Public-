import IPN from "../static/assets/logo_ipn.png";
import UPIICSA from "../static/assets/logo_upiicsa.png";
import "../static/styles.css";

export default function Header() {
  return (
    <>
      <div className="headerC20">
        <div className="line3"></div>
        <div className="headerGeneralc20">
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

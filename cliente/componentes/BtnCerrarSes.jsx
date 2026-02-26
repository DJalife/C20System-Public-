import { clearToken } from "../../utils/handler";
import "../static/styles.css";
import { useNavigate } from "react-router";

export default function BtnCerrarSes({ top, left }) {
  const navigate = useNavigate();
  const cerrarSesion = () => {
    clearToken();
    navigate("/");
  };
  return (
    <button
      className="botonFuncion"
      onClick={cerrarSesion}
      style={{ top, left }}
    >
      Cerrar Sesión
    </button>
  );
}

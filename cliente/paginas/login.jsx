import "../static/styles.css";
import Header from "../componentes/header";
import { useNavigate } from "react-router";
import { setToken } from "../../utils/handler";

export default function LogIn() {
  const navigate = useNavigate();
  const IniciarSesion = async (e) => {


    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const formJson = Object.fromEntries(formData.entries());

    const response = await fetch("/api/login", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formJson),
    });
    const data = await response.json();

    if (!data.success) {
      console.log("There was an error");
    } else if (data.role == "profesor") {
      setToken(data.token, data.usuario);
      navigate("/homeP");
    } else if (data.role == "jefe") {
      setToken(data.token, data.usuario);
      navigate("/homeJ");
    }
  };
  return (
    <>
      <Header />
      <div className="recuadro1">
        <h1>Sistema de Gestión de C20</h1>
      </div>
      <div className="recuadro2">
        <h1>INICIO DE SESIÓN</h1>
        <form onSubmit={IniciarSesion} method="post">
          <label htmlFor="username" className="labelUsuario">
            USUARIO
          </label>
          <input
            name="usuario"
            type="text"
            autoComplete="off"
            autoSave="off"
            id="username"
            className="inputUsuario"
          />
          <label htmlFor="pass" className="labelContrasena">
            CONTRASEÑA
          </label>
          <input
            name="contrasena"
            autoComplete="off"
            autoSave="off"
            type="password"
            id="pass"
            className="inputUContrasena"
          />
          <button type="submit" className="botonIniciar">
            INICIAR SESIÓN
          </button>
        </form>
      </div>
      <div className="recuadro3">
        <h1>Sistema diseñado para facilitar el llenado y evaluación de C20</h1>
      </div>
    </>
  );
}

import "../static/styles.css";

export default function Titulo({ texto }) {
  return (
    <>
      <div className="actividades" style={{ width: "370px" }}>
        <h1>Actividad</h1>
      </div>
      <div className="actividades" style={{ left: "510px", width: "130px" }}>
        <h1>Lugar de realización</h1>
      </div>
      <div className="actividades" style={{ left: "650px" }}>
        <h1>Lunes</h1>
      </div>
      <div className="actividades" style={{ left: "750px" }}>
        <h1>Martes</h1>
      </div>
      <div className="actividades" style={{ left: "850px" }}>
        <h1>Miércoles</h1>
      </div>
      <div className="actividades" style={{ left: "950px" }}>
        <h1>Jueves</h1>
      </div>
      <div className="actividades" style={{ left: "1050px" }}>
        <h1>Viernes</h1>
      </div>
      <div className="actividades" style={{ left: "1150px" }}>
        <h1>Total</h1>
      </div>
    </>
  );
}

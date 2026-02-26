import "../static/styles.css";

export default function BotonFunc({ texto, onClick, top, left }) {
  return (
    <button className="botonFuncion" onClick={onClick} style={{ top, left }}>
      {texto}
    </button>
  );
}

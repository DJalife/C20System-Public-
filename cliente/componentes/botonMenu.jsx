import "../static/styles.css";

export default function BotonMenu({ texto, onClick, top, left }) {
  return (
    <button className="botonMenu" onClick={onClick} style={{ top, left }}>
      {texto}
    </button>
  );
}

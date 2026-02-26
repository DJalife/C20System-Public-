import "../static/styles.css";

export default function HoraSelector({
  id,
  left,
  field,
  someValue,
  someValue,
  someValue,
  onChange,
}) {
  return (
    <div className="contenedorHoras" style={{ left }}>
      <div className="contenedorHora">
        <input
          name="someValue"
          type="text"
          autoComplete="off"
          autoSave="off"
          id="someValue"
          placeholder="HH:MM"
          value={horaini}
          onChange={(e) => onChange(id, someValue, e.target.value)}
        />
        <h1>a</h1>
      </div>
      <div className="contenedorHora2">
        <input
          name="someValue"
          type="text"
          autoComplete="off"
          autoSave="off"
          id="someValue"
          placeholder="HH:MM"
          value={horafin}
          onChange={(e) => onChange(id, someValue, e.target.value)}
        />
      </div>
    </div>
  );
}

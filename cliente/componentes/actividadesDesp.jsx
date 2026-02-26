import "../static/styles.css";

export default function ActividadesDesp({ id, actividad, onChange }) {
  return (
    <select
      className="seleccionador"
      value={actividad}
      onChange={(e) => onChange(id, "actividad", e.target.value)}
    >
      <option value="">Selecciona una actividad</option>

      {/* Here there were some values that the user would choose */}
 
    </select>
  );
}

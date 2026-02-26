import "../static/styles.css";
import ActividadesDesp from "../componentes/actividadesDesp";
import HoraSelector from "./horas";

export default function FilaActiv({
  top,
  id,
  someValue,
  someValue,
  someValue,
  someValue,
  someValue,
  someValue,
  someValue,
  someValue,
  someValue,
  someValue,
  someValue,
  someValue,
  onChange,
}) {
  return (
    <div className="filaActividad" style={{ top }}>
      <ActividadesDesp id={id} value={actividad} onChange={onChange} />
      <input
        name="someValue"
        type="text"
        autoComplete="off"
        autoSave="off"
        id="someValue"
        className="someValue"
        placeholder=" someValue"
        value={lugar}
        onChange={(e) => onChange(id, "someValue", e.target.value)}
      />
      <HoraSelector
        left="0px"
        id={id}
        field="someValue"
        fieldfin="someValue"
        value={[someValue, someValue]}
        onChange={onChange}
      />
      <HoraSelector
        left="100px"
        id={id}
        field="someValue"
        fieldfin="someValue"
        value={[someValue, someValue]}
        onChange={onChange}
      />
      <HoraSelector
        left="200px"
        id={id}
        field="someValue"
        fieldfin="someValue"
        value={[someValue, someValue]}
        onChange={onChange}
      />
      <HoraSelector
        left="300px"
        id={id}
        field="someValue"
        fieldfin="someValue"
        value={[someValue, someValue]}
        onChange={onChange}
      />
      <HoraSelector
        left="400px"
        id={id}
        field="someValue"
        fieldfin="someValue"
        value={[someValue, someValue]}
        onChange={onChange}
      />
      <input
        name="someValue"
        type="text"
        autoComplete="off"
        autoSave="off"
        id="someValue"
        className="someValue"
        placeholder=" someValue"
        style={{ left: "1150px", width: "90px" }}
      />
    </div>
  );
}

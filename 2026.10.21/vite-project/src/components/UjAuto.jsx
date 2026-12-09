import { useState } from "react";
import { validateForm } from "../utils/validation";


export default function UjAuto({ onSave }) {
  const [values, setValues] = useState({
    rendszam: "",
    evjarat: 2026,
    fogyasztas: 0,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    setSubmitted(false);

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    const isValid = Object.keys(validationErrors).length === 0;

    if (isValid) {
      setSubmitted(true);
      console.log("Érvényes űrlap", values);

      onSave({
        rendszam: values.rendszam,
        evjarat: Number(values.evjarat),
        fogyasztas: Number(values.fogyasztas),
      });

      setValues({
        rendszam: "",
        evjarat: 2026,
        fogyasztas: 0,
      });
    } else {
      setSubmitted(false);
    }
  }


  return (
    <form onSubmit={handleSubmit} noValidate>
      <table>
        <tbody>
          <tr>
            <td>Rendszám</td>
            <td>
              <input
                type="text"
                name="rendszam"
                value={values.rendszam}
                placeholder="ABC-123"
                onChange={handleChange}
                aria-invalid={Boolean(errors.rendszam)}
              />
              {errors.rendszam && <span style={{ color: "red" }}> {errors.rendszam}</span>}
            </td>
          </tr>
          <tr>
            <td>Évjárat</td>
            <td>
              <input
                type="number"
                name="evjarat"
                value={values.evjarat}
                placeholder="2026"
                onChange={handleChange}
                aria-invalid={Boolean(errors.evjarat)}
              />
              {errors.evjarat && <span style={{ color: "red" }}> {errors.evjarat}</span>}
            </td>
          </tr>
          <tr>
            <td>Fogyasztás</td>
            <td>
              <input
                type="number"
                name="fogyasztas"
                step="0.1"
                value={values.fogyasztas}
                placeholder="2.0"
                onChange={handleChange}
                aria-invalid={Boolean(errors.fogyasztas)}
              />
              {errors.fogyasztas && <span style={{ color: "red" }}> {errors.fogyasztas}</span>}
            </td>
          </tr>
          <tr>
            <td colSpan={2}>
              <button type="submit">Mentés</button>
            </td>
          </tr>
        </tbody>
      </table>
      {submitted && <p>Sikeres regisztráció</p>}
    </form>
  );
}

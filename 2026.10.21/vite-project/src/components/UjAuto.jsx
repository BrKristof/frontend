import { useRef } from "react";

export default function UjAuto({ onSave }) {
  const input = {
    rendszam: useRef(),
    evjarat: useRef(),
    fogyasztas: useRef()
  }

  function handleSave() {
    const rendszam = input.rendszam.current.value.trim()
    const evjarat = input.evjarat.current.value
    const fogyasztas = input.fogyasztas.current.value

    if (!rendszam || !evjarat || !fogyasztas) {
      alert("Minden mezőt ki kell tölteni!")
      return
    }

    onSave({
      rendszam: rendszam,
      evjarat: Number(evjarat),
      fogyasztas: Number(fogyasztas)
    })

    input.rendszam.current.value = ""
    input.evjarat.current.value = ""
    input.fogyasztas.current.value = ""
  }

  return (
    <form>
      <table>
        <tbody>
          <tr>
            <td>Rendszám</td>
            <td>
              <input type="text" ref={input.rendszam} placeholder="ABC-123"/>
            </td>
          </tr>
          <tr>
            <td>Évjárat</td>
            <td>
              <input type="number" min="1900" ref={input.evjarat} placeholder="2026" />
            </td>
          </tr>
          <tr>
            <td>Fogyasztás</td>
            <td>
              <input type="number" step="0.1" min="0.1" ref={input.fogyasztas} placeholder="5.2"/>
            </td>
          </tr>
          <tr>
            <td colSpan="2">
              <button type="button" onClick={handleSave}>
                Mentés
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  );
}

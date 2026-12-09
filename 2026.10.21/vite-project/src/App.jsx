import { useEffect, useState } from "react";
import "./App.css";

import Autok from "./components/Autok.jsx";
import UjAuto from "./components/UjAuto.jsx";
import { addCar, deleteCar, fetchCars } from "./http.js";

function App() {
  const [autok, setAutok] = useState([]);

  useEffect(() => {
    async function getSaved() {
      try {
        const savedCars = await fetchCars();
        setAutok(savedCars);
      } catch (error) {
        console.log(error);
      }
    }
    getSaved();
  }, []);

async function handleAddCar(car) {
    const tisztitottRendszam = car.rendszam.trim().toUpperCase();

    if (
      autok.some((c) => c.rendszam.trim().toUpperCase() === tisztitottRendszam)
    ) {
      alert("Ilyen rendszámú autó már van!");
      return;
    }

    const ujAuto = { ...car, rendszam: tisztitottRendszam };

    setAutok((prevCars) => [...prevCars, ujAuto]);

    try {
      await addCar(ujAuto);
    } catch (error) {
      setAutok((prevCars) =>
        prevCars.filter((p) => p.rendszam !== ujAuto.rendszam)
      );
      console.error(error);
      alert("Nem sikerült menteni az autót a szerverre!");
    }
  }

  async function handleRemoveCar(rendszam) {
    const removedCar = autok.find((car) => car.rendszam === rendszam);

    setAutok((prevCars) => prevCars.filter((car) => car.rendszam !== rendszam));

    try {
      await deleteCar(rendszam);
    } catch (error) {
      setAutok((prevCars) => [...prevCars, removedCar]);
      console.log(error);
    }
  }

  return (
    <>
      <header>
        <h1>Autó nyilvántartó</h1>
      </header>

      <main>
        <section style={{ width: "60%" }}>
          <h2>Autók listája</h2>
          <div id="autok">
            <Autok autok={autok} onDelete={handleRemoveCar} />
          </div>
        </section>
        <section>
          <h2>Új autó felvétele</h2>
          <div id="uj-autok">
            <UjAuto onSave={handleAddCar} />
          </div>
        </section>
      </main>
    </>
  );
}

export default App;

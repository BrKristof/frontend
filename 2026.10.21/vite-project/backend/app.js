import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import bodyParser from "body-parser"
import express from "express"

const DATA_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "data", "cars.json")

async function readCars() {
  const fileContent = await fs.readFile(DATA_FILE)
  return JSON.parse(fileContent)
}

const app = express()
app.use(bodyParser.json())

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === "OPTIONS") {
    return res.sendStatus(200)
  }

  next();
});

app.get("/autok", async (_req, res) => {
  const carsData = await readCars()
  res.status(200).json({ cars: carsData })
})

app.post("/uj-autok", async (req, res) => {
  const newCar = req.body.car

  if (!newCar || !newCar.rendszam) {
    return res.status(400).json({ message: "Hiányzó adatok" })
  }

  const carsData = await readCars()

  if (carsData.find(x => x.rendszam === newCar.rendszam)) {
    return res.status(409).json({ message: "Ilyen már van" })
  }

  const updatedCars = [...carsData, newCar]
  await fs.writeFile(DATA_FILE, JSON.stringify(updatedCars, null, 4))

  res.status(201).json({ message: 'new car added' });
})

app.delete("/autok/:rendszam", async (req, res) => {
  try {
    const plateToDelete = req.params.rendszam;

    const cars = await readCars()

    const updatedCars = cars.filter(car => car.rendszam !== plateToDelete);
    if (cars.length === updatedCars.length) {
      return res.status(404).json({ message: 'Car not found' });
    }

    await fs.writeFile(DATA_FILE, JSON.stringify(updatedCars, null, 4));
    res.status(200).json({ message: 'Delete successful' });

  } catch (error) {
    res.status(500).json({ message: 'Error deleting car', error: error.message });
  }
});

app.listen(3000, () => {
  console.log("fut a szerver")
});

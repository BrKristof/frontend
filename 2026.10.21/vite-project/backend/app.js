import fs from "node:fs/promises"

import bodyParser from "body-parser"
import express from "express"

const app = express()
app.use(bodyParser.json())

app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  next();
});

app.get("/autok", async (_req,res) => {
    const fileContent = await fs.readFile("./data/cars.json")

    const carsData = JSON.parse(fileContent)

    res.status(200).json({cars: carsData})
})

app.post("/uj-autok", async (req,res) => {
    const newCars = req.body.cars

    const cars = await fs.readFile("./data/cars.json")
    const carsData = JSON.parse(fileContent)

    cars.push(newCars)

    await fs.writeFile("./data/cars.json", JSON.stringify(cars))

    res.status(201).json({ message: 'new car added' });
})

app.delete("/autok", async (_req,res) => {
    await fs.writeFile("./data/cars.json",JSON.stringify([]))

    res.status(201).json({ message: 'delete succesful' });
})

app.listen(3000,() => {
  console.log("fut a szerver")
});
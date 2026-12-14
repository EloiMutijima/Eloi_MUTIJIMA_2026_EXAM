const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/chart", (req, res) => {
    res.sendFile(path.join(__dirname, "chart.html"));
});

app.post("/", (req, res) => {
    let weight = parseFloat(req.body.weight);
    let height = parseFloat(req.body.height);

    if (!Number.isFinite(weight) || weight <= 0 ||
        !Number.isFinite(height) || height <= 0) {
        return res.status(400).send("Please enter valid weight and height.");
    }

    if (height > 3 && height < 10) {
        height = height / 3.281;
    } else if (height >= 10) {
        height = height / 100;
    }

    const bmi = (weight / (height * height)).toFixed(2);

    res.send(`<!doctype html>
    <html lang="en">
    <head><meta charset="utf-8"><title>BMI Calculator</title></head>
    <body>
    <h1>Your Calculated BMI is ${bmi}</h1>
    <a href="/">Calculate Again</a>
    </body>
    </html>`);
});

module.exports = app;

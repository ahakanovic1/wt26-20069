
const express = require("express");
const path = require("path");

const sequelize = require("../database");
const Prijava = require("../models/Prijava");

const app = express();

app.use(express.static(
    path.join(__dirname, "public")
));


// GET - sve javne prijave

app.get("/prijave", async (req, res) => {

    try {

        const prijave = await Prijava.findAll({
            attributes: ["id", "naziv"]
        });

        res.json(prijave);

    } catch (err) {

        res.status(500).json({
            poruka: "Greska pri citanju baze."
        });
    }
});


// GET - pojedinacna javna prijava

app.get("/prijave/:id", async (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {

        return res.status(400).json({
            poruka: "Neispravan ID."
        });
    }

    try {

        const prijava = await Prijava.findByPk(id, {
            attributes: ["id", "naziv"]
        });

        if (!prijava) {

            return res.status(404).json({
                poruka: "Prijava ne postoji."
            });
        }

        res.json(prijava);

    } catch (err) {

        res.status(500).json({
            poruka: "Greska pri citanju baze."
        });
    }
});


// Pokretanje servera

async function pokreniServer() {

    try {

        await sequelize.authenticate();

        app.listen(3001, "127.0.0.1", () => {
            console.log("Server: http://127.0.0.1:3001");
        });

    } catch (err) {

        console.error("Greska:", err.message);
        process.exitCode = 1;
    }
}

pokreniServer();

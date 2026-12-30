
const express = require("express");

const sequelize = require("../database");
const Artikal = require("../models/Artikal");

const app = express();

app.use(express.json());


// GET - svi artikli

app.get("/artikli", async (req, res) => {

    try {

        const artikli = await Artikal.findAll();

        res.json(artikli);

    } catch (err) {

        res.status(500).json({
            poruka: "Greska pri citanju baze."
        });
    }
});


// GET - pojedinacni artikal

app.get("/artikli/:id", async (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            poruka: "Neispravan ID."
        });
    }

    try {

        const artikal = await Artikal.findByPk(id);

        if (!artikal) {
            return res.status(404).json({
                poruka: "Artikal ne postoji."
            });
        }

        res.json(artikal);

    } catch (err) {

        res.status(500).json({
            poruka: "Greska pri citanju baze."
        });
    }
});


// POST - izdavanje artikla

app.post("/izdaj", async (req, res) => {

    const { id, kolicina } = req.body || {};

    if (!Number.isSafeInteger(id) ||
        id <= 0 ||
        !Number.isSafeInteger(kolicina) ||
        kolicina <= 0) {

        return res.status(400).json({
            poruka: "ID i kolicina moraju biti pozitivni cijeli brojevi."
        });
    }

    try {

        const rezultat = await sequelize.transaction(
            async (t) => {

                const artikal = await Artikal.findByPk(id, {
                    transaction: t,
                    lock: true
                });

                if (!artikal) {
                    return {
                        status: 404,
                        poruka: "Artikal ne postoji."
                    };
                }

                if (artikal.kolicina < kolicina) {
                    return {
                        status: 409,
                        poruka: "Nedovoljna kolicina na zalihama."
                    };
                }

                artikal.kolicina -= kolicina;

                await artikal.save({
                    transaction: t
                });

                return {
                    status: 200,
                    poruka: "Artikal uspjesno izdat.",
                    preostalo: artikal.kolicina
                };
            }
        );

        res.status(rezultat.status).json(rezultat);

    } catch (err) {

        res.status(500).json({
            poruka: "Greska pri izdavanju artikla."
        });
    }
});


// Pokretanje servera

async function pokreniServer() {

    try {

        await sequelize.authenticate();

        app.listen(3000, "127.0.0.1", () => {
            console.log("Server: http://127.0.0.1:3000");
        });

    } catch (err) {

        console.error("Greska:", err.message);
        process.exitCode = 1;
    }
}

pokreniServer();

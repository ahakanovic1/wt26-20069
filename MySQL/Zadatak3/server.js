
const express = require("express");
const db = require("../db");

const app = express();


app.get("/pregled", (req, res) => {

    const sql = "SELECT * FROM stavka";

    db.query(sql, (err, rows) => {

        // Provjera greske baze

        if (err) {
            return res.status(500).json({
                poruka: "Greska pri izvrsavanju SQL upita."
            });
        }


        // Provjera prazne tabele

        if (rows.length === 0) {
            return res.status(200).json({
                poruka: "Tabela je prazna.",
                kategorije: [],
                ukupnoStavki: 0,
                ukupnaKolicina: 0
            });
        }


        // Priprema podataka za grupisanje

        const kategorije = new Map();

        let ukupnoStavki = 0;
        let ukupnaKolicina = 0;


        // Prolazak kroz sve redove

        rows.forEach(stavka => {

            const kategorija = stavka.kategorija;


            // Ako kategorija jos ne postoji,
            // kreiramo je s pocetnim vrijednostima.

            if (!kategorije.has(kategorija)) {

                kategorije.set(kategorija, {
                    kategorija: kategorija,
                    brojStavki: 0,
                    ukupnaKolicina: 0
                });
            }


            // Dohvatanje odgovarajuce kategorije

            const grupa = kategorije.get(kategorija);


            // Azuriranje podataka kategorije

            grupa.brojStavki += 1;
            grupa.ukupnaKolicina += stavka.kolicina;


            // Azuriranje ukupnih podataka

            ukupnoStavki += 1;
            ukupnaKolicina += stavka.kolicina;

        });


        // Vracanje rezultata u JSON formatu

        res.json({
            kategorije: Array.from(kategorije.values()),
            ukupnoStavki: ukupnoStavki,
            ukupnaKolicina: ukupnaKolicina
        });
    });
});


app.listen(3002, "127.0.0.1", () => {
    console.log("Server: http://127.0.0.1:3002");
});

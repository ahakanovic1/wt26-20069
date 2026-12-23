
const express = require("express");
const db = require("../db");

const app = express();

app.use(express.json());


// GET - pregled svih artikala

app.get("/artikli", (req, res) => {

    db.query("SELECT * FROM artikli", (err, rows) => {

        if (err) {
            return res.status(500).json({
                poruka: "Greska pri citanju baze."
            });
        }

        res.json(rows);
    });
});


// GET - pregled pojedinacnog artikla

app.get("/artikli/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            poruka: "Neispravan ID."
        });
    }

    db.query(
        "SELECT * FROM artikli WHERE id = ?",
        [id],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    poruka: "Greska pri citanju baze."
                });
            }

            if (rows.length === 0) {
                return res.status(404).json({
                    poruka: "Artikal ne postoji."
                });
            }

            res.json(rows[0]);
        }
    );
});


// POST - izdavanje artikla

app.post("/izdaj", (req, res) => {

    const { id, kolicina } = req.body || {};

    if (!Number.isSafeInteger(id) ||
        id <= 0 ||
        !Number.isSafeInteger(kolicina) ||
        kolicina <= 0) {

        return res.status(400).json({
            poruka: "ID i kolicina moraju biti pozitivni cijeli brojevi."
        });
    }

    const sql = `
        UPDATE artikli
        SET kolicina = kolicina - ?
        WHERE id = ? AND kolicina >= ?
    `;

    db.query(
        sql,
        [kolicina, id, kolicina],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    poruka: "Greska pri azuriranju baze."
                });
            }

            if (result.affectedRows > 0) {
                return res.status(200).json({
                    poruka: "Artikal uspjesno izdat."
                });
            }

            // Ako UPDATE nije promijenio niti jedan red,
            // provjeravamo postoji li artikal.

            db.query(
                "SELECT id FROM artikli WHERE id = ?",
                [id],
                (err, rows) => {

                    if (err) {
                        return res.status(500).json({
                            poruka: "Greska pri citanju baze."
                        });
                    }

                    if (rows.length === 0) {
                        return res.status(404).json({
                            poruka: "Artikal ne postoji."
                        });
                    }

                    return res.status(409).json({
                        poruka: "Nedovoljna kolicina na zalihama."
                    });
                }
            );
        }
    );
});


app.listen(3000, "127.0.0.1", () => {
    console.log("Server: http://127.0.0.1:3000");
});

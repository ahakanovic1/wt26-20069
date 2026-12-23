
const express = require("express");
const path = require("path");
const db = require("../db");

const app = express();

app.use(express.static(
    path.join(__dirname, "public")
));


// GET - pregled svih javnih prijava

app.get("/prijave", (req, res) => {

    const sql = "SELECT id, naziv FROM prijave";

    db.query(sql, (err, rows) => {

        if (err) {
            return res.status(500).json({
                poruka: "Greska pri citanju baze."
            });
        }

        res.json(rows);
    });
});


// GET - pregled pojedinacne prijave

app.get("/prijave/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            poruka: "Neispravan ID."
        });
    }

    const sql =
        "SELECT id, naziv FROM prijave WHERE id = ?";

    db.query(sql, [id], (err, rows) => {

        if (err) {
            return res.status(500).json({
                poruka: "Greska pri citanju baze."
            });
        }

        if (rows.length === 0) {
            return res.status(404).json({
                poruka: "Prijava ne postoji."
            });
        }

        res.json(rows[0]);
    });
});


app.listen(3001, "127.0.0.1", () => {
    console.log("Server: http://127.0.0.1:3001");
});

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

const datoteka = path.join(__dirname, "imenik.txt");

app.use(express.urlencoded({ extended: true }));

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

app.get("/unos", (req, res) => {

    res.sendFile(path.join(__dirname, "forma.html"));

});

function prikaziImenik(res) {

    fs.readFile(datoteka, "utf8", (err, data) => {

        if (err)
            return res.status(500).send("Greska pri citanju.");

        const redovi = data.split(/\r?\n/)
                           .filter(r => r.trim());

        let html = `
            <h1>Telefonski imenik</h1>
            <table border="1" cellpadding="10">
                <tr>
                    <th>Ime</th>
                    <th>Prezime</th>
                    <th>Adresa</th>
                    <th>Telefon</th>
                </tr>
        `;

        for (const red of redovi) {

            const kolone = red.split(",");

            html += "<tr>";

            for (const kolona of kolone) {
                html += `<td>${escapeHtml(kolona)}</td>`;
            }

            html += "</tr>";
        }

        html += `</table><br>
                 <a href="/unos">Dodaj novi kontakt</a>`;

        res.send(html);
    });
}

app.get("/", (req, res) => {

    prikaziImenik(res);

});

app.post("/", (req, res) => {

    const { ime, prezime, adresa, broj_telefona }
        = req.body || {};

    const polja = [ime, prezime, adresa, broj_telefona];

    if (polja.some(p =>
        typeof p !== "string" ||
        !p.trim() ||
        /[,\r\n]/.test(p)
    )) {
        return res.status(400).send("Neispravni podaci.");
    }

    const noviRed = polja.join(",") + "\n";

    fs.appendFile(datoteka, noviRed, err => {

        if (err)
            return res.status(500).send("Greska pri upisu.");

        prikaziImenik(res);
    });

});

app.listen(8080, () => {

    console.log("Server: http://localhost:8080/unos");

});
const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

const katalog = [
    { naziv: "Laptop Lenovo", kategorija: "Racunari" },
    { naziv: "Laptop HP", kategorija: "Racunari" },
    { naziv: "Desktop Dell", kategorija: "Racunari" },
    { naziv: "Monitor Samsung", kategorija: "Monitori" },
    { naziv: "Monitor LG", kategorija: "Monitori" },
    { naziv: "Tastatura Logitech", kategorija: "Periferija" },
    { naziv: "Mis Logitech", kategorija: "Periferija" },
    { naziv: "USB kabl", kategorija: "Periferija" }
];

app.get("/pretraga", (req, res) => {

    const naziv = req.query.naziv ?? "";
    const kategorija = req.query.kategorija ?? "Sve";

    if (typeof naziv !== "string" ||
        typeof kategorija !== "string") {

        return res.status(400).json({
            greska: "Neispravni parametri."
        });
    }

    const trazeniNaziv = naziv.trim().toLowerCase();

    const rezultati = katalog.filter(p => {

        const nazivOdgovara =
            p.naziv.toLowerCase().includes(trazeniNaziv);

        const kategorijaOdgovara =
            kategorija === "Sve" ||
            p.kategorija === kategorija;

        return nazivOdgovara && kategorijaOdgovara;

    });

    setTimeout(() => {
        res.json(rezultati);
    }, 1000);

});

app.listen(8080, () => {
    console.log("Server pokrenut na portu 8080");
});
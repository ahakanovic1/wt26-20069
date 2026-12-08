const express = require("express");

const app = express();

const ponude = [
    { id: 1, naziv: "Laptop", cijena: 1200 },
    { id: 2, naziv: "Monitor", cijena: 300 },
    { id: 3, naziv: "Tastatura", cijena: 80 },
    { id: 4, naziv: "Mis", cijena: 40 }
];

// Prvo definisemo specificnu rutu
app.get("/ponude/izvjestaj", (req, res) => {

    const ukupno = ponude.reduce(
        (suma, p) => suma + p.cijena, 0
    );

    res.json({
        brojPonuda: ponude.length,
        ukupnaVrijednost: ukupno
    });
});

// Zatim definisemo parametarsku rutu
app.get("/ponude/:id", (req, res) => {

    const id = Number(req.params.id);

    const ponuda = ponude.find(p => p.id === id);

    if (!ponuda) {
        return res.status(404).json({
            greska: "Ponuda nije pronadjena"
        });
    }

    res.json(ponuda);
});

app.listen(8080, () => {
    console.log("Server pokrenut na portu 8080");
});

/*

app.get("/ponude/:id", (req, res) => {

    // Pronalazenje ponude

});

app.get("/izvjestaj/ponude", (req, res) => {

    // Generisanje izvjestaja

});

*/
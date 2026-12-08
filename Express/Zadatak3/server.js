const express = require("express");

const app = express();

//Postavljanje Middleware-a, za razlicite tipove podataka koje moze primiti putem POST

//Content-Type koji obradjuje application/json
app.use(express.json());

//Content-Type koji obradjuje application/x-ww-form-urlencoded(HTML forma)
app.use(express.urlencoded({ extended: true }));

app.post("/procjena", (req, res) => {

    const {naziv, trajanje} = req.body || {};

    if(typeof naziv !== "string" || !naziv.trim()){
        return res.status(400).json({
            greska: "Naziv aktivnosti je obavezan."
        });
    }

    //U ovisnosti od forme trajanje moze biti ili string ili broj
    if(typeof trajanje !== "number" &&
       typeof trajanje !== "string"){

        return res.status(400).json({
            greska: "Neispravan tip trajanja."
        });
    }

    const broj = Number(trajanje);

    if(!Number.isFinite(broj) || broj<= 0) {

        return res.status(400).json({
            greska: "Trajanje mora biti pozitivan konacan broj."
        });
    }

    const oznaka = broj < 60 ? "kratka" : "duga";

    res.json({
        naziv: naziv.trim(),
        oznaka: oznaka
    });
});

app.listen(8080, () => {

    console.log("Server pokrenut na portu 8080, zadatak_3");

});
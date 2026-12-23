const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();

app.use(express.json());

app.use(session({
    secret: "lv8-tajna-sifra",
    resave: false,
    saveUninitialized: false
}));

app.set("view engine", "pug");

app.set("views", path.join(__dirname, "views"));

app.use(express.static(
    path.join(__dirname, "public")
));

const kategorije = [
    "Sport",
    "Edukacija",
    "Kultura",
    "Ostalo"
];

app.get("/", function(req, res) {

    res.render("index", {
        kategorije: kategorije
    });
});

app.get("/nacrt", function(req, res) {

    return res.json({
        nacrt: req.session.nacrt ?? null
    });
});

app.post("/nacrt", function(req, res) {

    const{
        naslov,
        opis,
        kategorija
    } = req.body ?? {};

    if(!kategorije.includes(kategorija)){

        return res.status(400).json({
            uspjeh: false,
            poruka: "Odabrana kategorija nije ispravna."
        });
    }

    if(typeof naslov !== "string" ||
       typeof opis !== "string"){

        return res.status(400).json({
            uspjeh: false,
            poruka: "Podaci nisu ispravni."
        });
    }

    req.session.nacrt = {
        naslov: naslov,
        opis: opis,
        kategorija: kategorija
    };

    return res.json({
        uspjeh: true,
        poruka: "Nacrt je uspješno sačuvan!"
    });
});

app.delete("/nacrt", function(req,res){

    delete req.session.nacrt;

    return res.json({
        uspjeh: true,
        poruka: "Nacrt je uspješno obrisan."
    });
});

app.listen(3000, function(){

    console.log(
        "Server radi na http://localhost:3000"
    );
});

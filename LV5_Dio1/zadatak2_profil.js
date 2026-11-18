// 1. Početni modul iz zadatka.
function napraviProfilPocetni() {
    let profil = { naziv: "Početni" };

    return {
        pregled: function () {
            return profil;
        },

        postaviNaziv: function (n) {
            profil.naziv = n;
        }
    };
}

const pocetniProfil = napraviProfilPocetni();

const referenca = pocetniProfil.pregled();
referenca.naziv = "Promijenjeno izvana";

console.log("Početna verzija:");
console.log(pocetniProfil.pregled());
// { naziv: 'Promijenjeno izvana' }


// 2. Ispravljeni modul s dodatnim primitivnim svojstvom.
function napraviProfil() {
    let profil = {
        naziv: "Početni",
        aktivan: true
    };

    return {
        pregled: function () {
            return {
                naziv: profil.naziv,
                aktivan: profil.aktivan
            };
        },

        postaviNaziv: function (naziv) {
            profil.naziv = naziv;
        }
    };
}

const mojProfil = napraviProfil();

const kopija = mojProfil.pregled();
kopija.naziv = "Promijenjeno izvana";
kopija.aktivan = false;

console.log("Ispravljena verzija nakon izmjene kopije:");
console.log(mojProfil.pregled());
// { naziv: 'Početni', aktivan: true }

mojProfil.postaviNaziv("Novi naziv");

console.log("Nakon poziva postaviNaziv:");
console.log(mojProfil.pregled());
// { naziv: 'Novi naziv', aktivan: true }
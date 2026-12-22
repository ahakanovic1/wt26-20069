//const regexVrijeme = /^([01]\d|2[0-3]):[0-5]\d$/;
//(?<!\S)  Negative lookbehind prije vremena mora biti whitespace
//(?!\S)   Negative lookahead

// Regularni izraz za validaciju kompletnog vremena

const regexVrijeme = /^([01]\d|2[0-3]):[0-5]\d$/;


// Regularni izraz za pronalazenje svih vremena

const regexPretraga =
    /(?<!\S)([01]\d|2[0-3]):[0-5]\d(?!\S)/g;


// Funkcija za provjeru vremena

function provjeriVrijeme() {

    const vrijeme =
        document.getElementById("vrijeme").value;

    const rezultat =
        document.getElementById("rezultatVrijeme");

    if (regexVrijeme.test(vrijeme)) {

        rezultat.textContent = "Vrijeme je ispravno!";
        rezultat.style.color = "green";

    } else {

        rezultat.textContent = "Vrijeme nije ispravno!";
        rezultat.style.color = "red";

    }
}


// Funkcija za pronalazenje vremena

function pronadjiVremena() {

    const tekst =
        document.getElementById("tekst").value;

    const rezultat =
        document.getElementById("rezultatPretrage");

    const vremena = tekst.match(regexPretraga);

    if (vremena === null) {

        rezultat.textContent =
            "Nema ispravno zapisanih vremena.";

    } else {

        rezultat.textContent =
            "Pronadjena vremena: " + vremena.join(", ");

    }
}

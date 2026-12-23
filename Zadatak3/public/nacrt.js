window.onload = function() {

    const forma =
        document.getElementById("forma");

    const naslov =
        document.getElementById("naslov");

    const opis =
        document.getElementById("opis");

    const kategorija =
        document.getElementById("kategorija");

    const poruka =
        document.getElementById("poruka");

    const sacuvaj =
        document.getElementById("sacuvaj");

    const obrisi =
        document.getElementById("obrisi");

    forma.addEventListener("submit", function(event) {
        event.preventDefault();
    });

    function postaviStanje(cekanje) {
        sacuvaj.disabled = cekanje;
        obrisi.disabled = cekanje;
        naslov.disabled = cekanje;
        opis.disabled = cekanje;
        kategorija.disabled = cekanje;
    }

    postaviStanje(true);
    ucitajNacrt();

    sacuvaj.addEventListener("click", function() {

        const podaci = {
            naslov: naslov.value,
            opis: opis.value,
            kategorija: kategorija.value
        };

        postaviStanje(true);
        posaljiAjax(
            "POST",
            "/nacrt",
            podaci,
            function(rezultat) {
                postaviStanje(false);

                poruka.textContent = rezultat.poruka;

                poruka.style.color =
                    rezultat.uspjeh ? "green" : "red";
            }
        );
    });

    obrisi.addEventListener("click", function() {

        postaviStanje(true);
        posaljiAjax(
            "DELETE",
            "/nacrt",
            null,
            function(rezultat) {
                postaviStanje(false);

                poruka.textContent = rezultat.poruka;

                poruka.style.color =
                    rezultat.uspjeh ? "green" : "red";

                if (rezultat.uspjeh) {

                    naslov.value = "";
                    opis.value = "";
                    kategorija.value = "";
                }
            }
        );
    });

    function ucitajNacrt() {

        posaljiAjax(
            "GET",
            "/nacrt",
            null,
            function(rezultat) {
                postaviStanje(false);

                if (rezultat.uspjeh === false) {

                    poruka.textContent =
                        rezultat.poruka;

                    poruka.style.color = "red";

                    return;
                }

                if (rezultat.nacrt !== null) {

                    naslov.value =
                        rezultat.nacrt.naslov;

                    opis.value =
                        rezultat.nacrt.opis;

                    kategorija.value =
                        rezultat.nacrt.kategorija;

                    poruka.textContent =
                        "Prethodni nacrt je učitan.";

                    poruka.style.color = "green";

                } else {

                    poruka.textContent =
                        "Nema sačuvanog nacrta.";

                    poruka.style.color = "gray";
                }
            }
        );
    }
};

function posaljiAjax(metoda, url, podaci, fnCallback) {

    const ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {

        if (ajax.readyState === 4) {

            try {

                const rezultat =
                    JSON.parse(ajax.responseText);

                fnCallback(rezultat);

            } catch (e) {

                fnCallback({
                    uspjeh: false,
                    poruka: "Greška pri komunikaciji sa serverom."
                });
            }
        }
    };

    ajax.open(metoda, url, true);

    if (podaci !== null) {

        ajax.setRequestHeader(
            "Content-Type",
            "application/json"
        );

        ajax.send(JSON.stringify(podaci));

    } else {

        ajax.send();
    }
}

function dodajDva(broj) {
    return broj + 2;
}

function jednom(fun) {
    let izvrseno = false;
    let rezultat;
    return function (broj) {
        if (!izvrseno) {
            rezultat = fun(broj);
            izvrseno = true;
        }
        return rezultat;
    };
}

console.log(dodajDva(1));
console.log(dodajDva(2));
console.log(dodajDva(10));

console.log("Primjer 2:")

let jednomFunkcija = jednom(dodajDva);
console.log(jednomFunkcija(4));
console.log(jednomFunkcija(10));
console.log(jednomFunkcija(9001));

console.log("Primjer 2:")

let jednomFunkcija2 = jednom(dodajDva);
console.log(jednomFunkcija2(3));
console.log(jednomFunkcija2(1));
console.log(jednomFunkcija2(2));

const brojackiObjekat = (function () {
    let brojac = 0;
    return {
        dodaj() {
            brojac += 1;
            return brojac;
        },
        resetuj() {
            brojac = 0;
        }
    };
})();

console.log(brojackiObjekat.dodaj());
console.log(brojackiObjekat.dodaj());
brojackiObjekat.resetuj();
console.log(brojackiObjekat.dodaj());

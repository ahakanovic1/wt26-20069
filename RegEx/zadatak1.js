//Zadatak 1a Provjeriti brojčanu vrijednost praćenu donjom crtom _ i dva ili više znakova.

const re1 = /^\d+_.{2,}$/;
console.log("Testovi za prvi RegEx")

console.log(re1.test("123_AB"));
console.log(re1.test("45_ac"));
console.log(re1.test("8_ETF"));

console.log(re1.test("ABC_123"));
console.log(re1.test("123_A"));
console.log(re1.test("123AB"));

//Zadatak 1b Provjeriti datum zapisan u formatu dd-mm-yyyy.

const re2 = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;
console.log("Testovi za drugi RegEx")

console.log(re2.test("22-12-2026"));
console.log(re2.test("01-01-2025"));
console.log(re2.test("31-10-2026"));

console.log(re2.test("32-12-2026"));
console.log(re2.test("15-13-2026"));
console.log(re2.test("1-5-2026"));

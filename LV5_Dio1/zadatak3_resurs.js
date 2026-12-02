function napraviResurs(pocetnaKolicina) {
    if (!Number.isSafeInteger(pocetnaKolicina) || pocetnaKolicina < 0) {
        throw new RangeError("Početna količina mora biti nenegativan siguran cijeli broj.");
    }
    let stanje = pocetnaKolicina;
    return {
        potrosi(kolicina) {
            if (!Number.isSafeInteger(kolicina) || kolicina < 0 || kolicina > stanje) {
                return false;
            }
            stanje -= kolicina;
            return true;
        },
        preostalo() {
            return stanje;
        }
    };
}

const papirA = napraviResurs(10);
const papirB = napraviResurs(4);
console.log(papirA.potrosi(3), papirA.preostalo(), papirB.preostalo());
console.log(papirA.potrosi(-2), papirA.preostalo());
console.log(papirB.potrosi(5), papirB.preostalo());
console.log(papirB.potrosi(4), papirB.preostalo(), papirA.preostalo());

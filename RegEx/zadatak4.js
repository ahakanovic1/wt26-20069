
// Regularni izraz za pronalazenje for petlji

const regex =
    /\bfor\s*\(\s*([^;]*);\s*([^;]*);\s*([^)]*)\)\s*\{([^{}]*)\}/g;


// Funkcija za transformaciju for u while

function pretvoriPetlje(kod) {

    return kod.replace(
        regex,
        (poklapanje, inicijalizacija, uslov,
         promjena, tijelo) => {

            return inicijalizacija.trim() + ";\n" +
                   "while (" + uslov.trim() + ") {\n" +
                   "    " + tijelo.trim() + "\n" +
                   "    " + promjena.trim() + ";\n" +
                   "}";

        }
    );

}


// Originalni C kod

const kod = `
#include <stdio.h>
#include <math.h>

int main() {
    int i, x;

    scanf("%d", &x);

    for (i=1; i<=10; i++) {
        printf("%d %f\\n", i, pow(x,i));
    }

    return 0;
}
`;


// Ispis originalnog koda

console.log("ORIGINALNI KOD:");
console.log(kod);


// Transformacija programskog koda

const noviKod = pretvoriPetlje(kod);


// Ispis rezultata

console.log("TRANSFORMISANI KOD:");
console.log(noviKod);

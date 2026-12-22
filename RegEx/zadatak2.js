//zadatak 2
//Capturing groups omogučavaju da određene dijelove pronađenog teksta zasebno izdvojim i kasnije ponovo koristimo
//imamo dvije capturing groups

/*match()
const tekst = "ABC-1234";

rezultat=tekst.match(re3);

//Prvi element je potpuno preklapanje 
//dok su ostali djelomicno
console.log(rezultat[0]);
console.log(rezultat[1]);
console.log(rezultat[2]);

*/

/*
const tekst = "Zdravo svijete";

//prvi dio je regex, tekst se podlaze regex u i 
//nalazi se dio u njemu koji odgovara regexu
//zamjenjuje se sa drugim argumentom
const rezultat = tekst.replace(/svijete/, "Ajnure");

console.log(rezultat); 

VAZNO ako dodamo u regex modifikator g
zamjenjuje se svako poklapanje
*/

const regex = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

function potpunoMaskiranje(tekst) {
    return tekst.replace(regex, "[$1-****]");
}


// Funkcija za djelimicno maskiranje cifara

function djelimicnoMaskiranje(tekst) {
    return tekst.replace(regex, "[$1-**$3]");
}


// Testni tekst

const tekst =
    "Prva oznaka je [ABC-1234], " +
    "druga je [ETF-5678], " +
    "a treca je [XYZ-9012]. " +
    "Neispravna oznaka je [abC-1234].";


// Ispis rezultata

console.log("Originalni tekst:");
console.log(tekst);

console.log("\nPotpuno maskiranje:");
console.log(potpunoMaskiranje(tekst));

console.log("\nDjelimicno maskiranje:");
console.log(djelimicnoMaskiranje(tekst));

//$1, $2 i $3 predstavljaju reference na sadržaj 
//capturing grupa koje 
//smo definisali običnim zagradama () 
//unutar regularnog izraza.
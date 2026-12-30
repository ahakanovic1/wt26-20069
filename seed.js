
const sequelize = require("./database");

const Artikal = require("./models/Artikal");
const Prijava = require("./models/Prijava");

async function inicijalizujBazu() {

    try {

        await sequelize.authenticate();//Provjeravamo mozemo li se povezati sa bazom

        console.log("Konekcija uspjesna.");//ispis da je povezivanje uspjelo
        /*
        kreiranje nedostajuce tabele na osnovu ucitanih podataka
        da smo stavili {force:true} brise postojece tabele modela i ponovo ih kreira
        da smo stavili {alter:true} pokusava prilagoditi semu postojecih tabela modelima
        */
        await sequelize.sync();

        console.log("Tabele kreirane.");

        //ako nemamo podataka u tabeli objekta Artikal
        //onda sa bulkCreate() omogucava unos vise zapisa odjednom u tabelu
        if (await Artikal.count() === 0) {

            await Artikal.bulkCreate([
                { naziv: "Laptop", kolicina: 10 },
                { naziv: "Tastatura", kolicina: 15 },
                { naziv: "Mis", kolicina: 20 },
                { naziv: "Monitor", kolicina: 0 }
            ], { validate: true });

        }

        if (await Prijava.count() === 0) {

            await Prijava.bulkCreate([
                {
                    naziv: "Prijava A",
                    kontakt: "a@example.com",
                    internaNapomena: "Potrebna provjera"
                },
                {
                    naziv: "Prijava B",
                    kontakt: "b@example.com",
                    internaNapomena: "Interna obrada"
                },
                {
                    naziv: "Prijava C",
                    kontakt: "c@example.com",
                    internaNapomena: "Odobreno interno"
                }
            ], { validate: true });

        }

        console.log("Baza uspjesno pripremljena.");

    } catch (err) {

        console.error(err);
        process.exitCode = 1;

    } finally {

        //zatvaramo sequelize konekciju sa bazom 
        await sequelize.close();

    }
}

inicijalizujBazu();

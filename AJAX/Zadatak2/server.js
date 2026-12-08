const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(
    path.join(__dirname, "public")
));

app.get("/sala1", (req, res) => {

    setTimeout(() => {

        res.json({
            naziv: "Sala 1",
            slobodnaMjesta: 12
        });

    }, 3000);

});

app.get("/sala2", (req, res) => {

    setTimeout(() => {

        res.json({
            naziv: "Sala 2",
            slobodnaMjesta: 25
        });

    }, 1000);

});

app.listen(8080, () => {

    console.log("Server pokrenut na portu 8080");

});
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    if (req.method !== 'GET') {
        res.writeHead(405, { Allow: 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Dozvoljena je samo GET metoda.');
    }
    if (req.url.split('?')[0] !== '/') {
        res.writeHead(404);
        return res.end('Ruta nije pronađena.');
    }
    // Callback se izvršava tek kada je čitanje završeno.
    fs.readFile(path.join(__dirname, 'imenik.txt'), (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            return res.end('Greška pri čitanju imenika.');
        }
        const redovi = data.toString('utf-8').split(/\r?\n/).filter(r => r.trim());
        const imenik = [];
        for (const red of redovi) {
            const polja = red.split(',').map(p => p.trim());
            if (polja.length !== 4 || polja.some(p => !p)) {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                return res.end('Neispravan zapis u imeniku.');
            }
            const [ime, prezime, adresa, broj_telefona] = polja;
            imenik.push({ ime, prezime, adresa, broj_telefona });
        }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(imenik, null, 2));
    });
});
if (require.main === module) server.listen(Number(process.env.PORT || 8080), '127.0.0.1', () => console.log(`Zadatak 1: http://localhost:${server.address().port}`));
module.exports = server;

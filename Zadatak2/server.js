const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

function greska(res, status, poruka, dodatna = {}) {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...dodatna });
    res.end(poruka);
}
const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost:8080');
    if (url.pathname !== '/sazetak') return greska(res, 404, 'Ruta nije pronađena.');
    if (req.method !== 'GET') return greska(res, 405, 'Dozvoljen je samo GET.', { Allow: 'GET' });
    // Podrazumijevani format je JSON samo ako parametar ne postoji.
    const format = url.searchParams.get('format') ?? 'json';
    if (format !== 'json' && format !== 'xml') return greska(res, 400, 'Nepodržan format. Koristi json ili xml.');

    fs.readFile(path.join(__dirname, 'podaci.csv'), 'utf8', (err, data) => {
        if (err) return greska(res, 500, 'Greška pri čitanju podaci.csv.');
        const redovi = data.trim().split(/\r?\n/).slice(1).filter(r => r.trim());
        const sazetak = { broj_zapisa: redovi.length, ukupno_sati: 0, ukupno_jedinica: 0 };
        for (const red of redovi) {
            const polja = red.split(',').map(p => p.trim());
            const [aktivnost, sati, jedinice] = polja;
            if (polja.length !== 3 || !aktivnost || !sati || !jedinice ||
                !Number.isFinite(Number(sati)) || !Number.isFinite(Number(jedinice))) {
                return greska(res, 500, 'Neispravan CSV zapis.');
            }
            sazetak.ukupno_sati += Number(sati);
            sazetak.ukupno_jedinica += Number(jedinice);
        }
        if (format === 'json') {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            return res.end(JSON.stringify(sazetak, null, 2));
        }
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sazetak>\n` +
            Object.entries(sazetak).map(([k, v]) => `  <${k}>${v}</${k}>`).join('\n') + '\n</sazetak>';
        res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
        res.end(xml);
    });
});
if (require.main === module) server.listen(Number(process.env.PORT || 8080), '127.0.0.1', () => console.log(`Zadatak 2: http://localhost:${server.address().port}/sazetak`));
module.exports = server;

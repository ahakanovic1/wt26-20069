const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL, URLSearchParams } = require('url');

function greska(res, status, poruka, dodatna = {}) {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...dodatna });
    res.end(poruka);
}
function xmlEscape(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
}
const server = http.createServer((req, res) => {
    if (new URL(req.url, 'http://localhost:8080').pathname !== '/provjera')
        return greska(res, 404, 'Ruta nije pronađena.');
    if (req.method !== 'POST') return greska(res, 405, 'Dozvoljen je samo POST.', { Allow: 'POST' });
    const tip = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    if (tip !== 'application/x-www-form-urlencoded') return greska(res, 415, 'Potreban je x-www-form-urlencoded format.');

    let tijelo = '';
    req.setEncoding('utf8');
    req.on('data', dio => {
        if (tijelo.length <= 65536) tijelo += dio;
    });
    req.on('error', () => { if (!res.headersSent) greska(res, 400, 'Greška pri prijemu zahtjeva.'); });
    req.on('end', () => {
        if (tijelo.length > 65536) return greska(res, 413, 'Preveliko tijelo zahtjeva.');
        const parametri = new URLSearchParams(tijelo);
        const sifra = (parametri.get('sifra') || '').trim();
        const tekstKolicine = parametri.get('kolicina') || '';
        const kolicina = Number(tekstKolicine);
        if (!sifra || !/^\d+$/.test(tekstKolicine) || !Number.isSafeInteger(kolicina) || kolicina <= 0)
            return greska(res, 400, 'Unesi šifru i pozitivnu cijelu količinu.');

        fs.readFile(path.join(__dirname, 'katalog.csv'), 'utf8', (err, data) => {
            if (err) return greska(res, 500, 'Greška pri čitanju kataloga.');
            const redovi = data.trim().split(/\r?\n/).slice(1).filter(r => r.trim());
            const artikli = [];
            for (const red of redovi) {
                const polja = red.split(',').map(p => p.trim());
                const [sifra, naziv, stanje] = polja;
                if (polja.length !== 3 || !sifra || !naziv || !/^\d+$/.test(stanje) || !Number.isSafeInteger(Number(stanje)))
                    return greska(res, 500, 'Neispravan zapis kataloga.');
                artikli.push({ sifra, naziv, dostupno: Number(stanje) });
            }
            const artikl = artikli.find(a => a.sifra === sifra);
            if (!artikl) return greska(res, 404, 'Nepoznata šifra artikla.');
            const moguce = kolicina <= artikl.dostupno;
            const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<provjera>\n` +
                `  <sifra>${xmlEscape(artikl.sifra)}</sifra>\n` +
                `  <trazeno>${kolicina}</trazeno>\n  <dostupno>${artikl.dostupno}</dostupno>\n` +
                `  <moguce>${moguce}</moguce>\n  <poruka>${moguce ? 'Izdavanje je moguće.' : 'Nedovoljna količina.'}</poruka>\n</provjera>`;
            // Provjera ne mijenja katalog.csv ni dostupnu količinu.
            res.writeHead(moguce ? 200 : 409, { 'Content-Type': 'application/xml; charset=utf-8' });
            res.end(xml);
        });
    });
});
if (require.main === module) server.listen(Number(process.env.PORT || 8080), '127.0.0.1', () => console.log(`Zadatak 3: POST http://localhost:${server.address().port}/provjera`));
module.exports = server;

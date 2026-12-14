import sharp from 'sharp';
import fs from 'fs';
const R = '/home/claude/geraldine-auret-maquette/assets/images/';
const items = [['oeuvres/cosmose-4',3,4],['oeuvres/cosmose-5',3,4],['oeuvres/cosmose-1',3,4],['oeuvres/cosmose-3',3,4],['oeuvres/beyond-blue',3,4],['oeuvres/noir-calme-volupte',3,4],['oeuvres/ncv-1',3,4],['oeuvres/ncv-2',3,4],['oeuvres/ncv-3',4,3],['oeuvres/encre-1',0.707,1],['oeuvres/encre-4',0.707,1],['oeuvres/encre-6',0.707,1],['oeuvres/courbe-bleue',1,4],['oeuvres/courbe-blanche',1,4],['oeuvres/courbe-noire',1,4],['oeuvres/resonances',3,4],['oeuvres/femme-peau-bleue',3,4],['oeuvres/vibrations',3,4],['oeuvres/vase',3,4],['artiste/portrait',4,5]];
for (const [n,a,b] of items) {
  fs.mkdirSync(R + n.split('/')[0], { recursive: true });
  for (const w of [640, 1280]) {
    const h = Math.round(w * b / a);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#1d2a8a"/><rect x="6%" y="6%" width="88%" height="88%" fill="none" stroke="#7c89ff" stroke-width="${w/120}"/><text x="50%" y="50%" font-family="Arial" font-size="${w/14}" fill="#fff" text-anchor="middle">PROVISOIRE</text></svg>`;
    await sharp(Buffer.from(svg)).webp({ quality: 60 }).toFile(`${R}${n}-${w}.webp`);
  }
}
console.log('ok');

import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

// Keep this card in the portfolio's warm paper and muted green palette.
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#faf9f6" />
  <g font-family="Segoe UI, Arial, sans-serif">
    <text x="80" y="126" font-size="54" font-weight="600" letter-spacing="-4" fill="#252822">ai<tspan fill="#49664a">.</tspan></text>
    <text x="1120" y="116" text-anchor="end" font-size="18" letter-spacing="2" fill="#666a60">ATYRAU, KAZAKHSTAN</text>
    <text x="80" y="300" font-size="88" font-weight="600" letter-spacing="-4" fill="#252822">Alikhan Ikhlassov<tspan fill="#49664a">.</tspan></text>
    <text x="84" y="370" font-size="36" fill="#49664a">full-stack developer</text>
    <line x1="80" y1="488" x2="1120" y2="488" stroke="#e5e4dc" stroke-width="2" />
    <text x="82" y="548" font-size="24" fill="#585b54">web products · backend systems · useful automations</text>
  </g>
</svg>`

const image = await sharp(Buffer.from(svg)).png().toBuffer()
await writeFile(new URL('../public/social-preview.png', import.meta.url), image)
console.log('Generated public/social-preview.png (1200 × 630)')

/* Hero mehraab: WEDDING.photo ho to Ganesh ji ki tasveer, warna Om emblem */
export function archSVG(WEDDING){
const arch="M12 562V196A188 188 0 0 1 388 196V562Z", arch2="M30 562V198A170 170 0 0 1 370 198V562Z";
const beads=`<g fill="#F2CB6B">${Array.from({length:44},(_,i)=>{const a=Math.PI*(1-i/43),x=200+178*Math.cos(a),y=196-178*Math.sin(a);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4"/>`}).join("")}</g>`;
const inner=WEDDING.photo
  ? `<image href="${WEDDING.photo}" x="30" y="28" width="340" height="534" preserveAspectRatio="xMidYMin slice" clip-path="url(#gar)"/>
     <g clip-path="url(#gar)"><rect width="400" height="562" fill="url(#vig)"/></g>`
  : `<g clip-path="url(#gar)"><rect width="400" height="562" fill="url(#gbg)"/></g>${ganeshArt()}`;
return `<svg viewBox="0 0 400 562" role="img" aria-label="Shri Ganesh ji">
<defs>
 <clipPath id="gar"><path d="${arch2}"/></clipPath>
 <radialGradient id="gbg" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#FFF8E4"/><stop offset=".7" stop-color="#F7E4BC"/><stop offset="1" stop-color="#E9C994"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#260810" stop-opacity="0"/><stop offset="1" stop-color="#260810" stop-opacity=".45"/></radialGradient>
 <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9B84E"/><stop offset=".5" stop-color="#C08A22"/><stop offset="1" stop-color="#8A5A12"/></linearGradient>
</defs>
<path d="${arch}" fill="#5A1424"/>
<path d="${arch}" fill="none" stroke="url(#gold)" stroke-width="6"/>
${beads}
${inner}
<path d="${arch2}" fill="none" stroke="url(#gold)" stroke-width="3"/>
</svg>`;
}

/* Sacred emblem: Om with Shri Ganeshaya Namah (typography, no drawn deity) */
function ganeshArt(){
let petals="";for(let i=0;i<16;i++){petals+=`<path d="M200 156 C190 146 192 134 200 126 C208 134 210 146 200 156Z" fill="none" stroke="url(#gold)" stroke-width="1.6" transform="rotate(${i*22.5} 200 268)"/>`;}
return `
<circle cx="200" cy="268" r="112" fill="none" stroke="url(#gold)" stroke-width="3"/>
<circle cx="200" cy="268" r="104" fill="none" stroke="url(#gold)" stroke-width="1" stroke-dasharray="2 5"/>
${petals}
<circle cx="200" cy="268" r="92" fill="#FFF8E4" stroke="url(#gold)" stroke-width="1.6"/>
<text x="200" y="318" text-anchor="middle" font-family="Tiro Devanagari Hindi,Noto Serif Devanagari,serif" font-size="150" fill="url(#gold)">ॐ</text>
<path d="M120 432H184M216 432H280" stroke="#B07A1A" stroke-width="1.2"/>
<path d="M200 424L208 432L200 440L192 432Z" fill="none" stroke="url(#gold)" stroke-width="1.6"/>
<text x="200" y="482" text-anchor="middle" font-family="Tiro Devanagari Hindi,Noto Serif Devanagari,serif" font-size="25" fill="#7A4E0E">॥ श्री गणेशाय नमः ॥</text>
<text x="200" y="516" text-anchor="middle" font-family="Jost,Arial,sans-serif" font-size="11" letter-spacing="4" fill="#8A6A28">SHUBH VIVAH</text>`;
}

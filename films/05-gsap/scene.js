const W=innerWidth,H=innerHeight,v=W<H, paper='#fff6dd',red='#ff703c';
// The two routes have their own viewBox coordinates and the same timing.
const d=v?'M155 1400 C900 1330 280 1110 690 1060 S265 835 420 710 S870 755 796 470':'M200 760 C510 720 345 480 640 554 S850 263 1110 430 S1280 323 1665 296';
const [x,y]=v?[796,470]:[1665,296];
function ridge(i){const r=i*14+55;return `<path d="M${-r} 0C${-1.6*r} ${-.9*r} ${-.1*r} ${-1.2*r} ${.4*r} ${-.8*r} S${1.45*r} ${.6*r} ${.5*r} ${.72*r} S${-.72*r} ${1.23*r} ${-r} 0Z" stroke-width="${i%5?1.4:3}"/>`}
const contours=Array.from({length:39},(_,i)=>ridge(i)).join('');
document.body.innerHTML=`<svg width="${W}" height="${H}" style="background:#102e36;font-family:Arial,sans-serif">
<g stroke="#29515a" fill="none"><g transform="translate(${x} ${y}) rotate(36)">${contours}</g><g transform="translate(90 ${H-180}) rotate(-25)">${contours}</g></g>
<g fill="${paper}"><text x="${W*.1}" y="${H*.17}" font-size="78" font-weight="bold" letter-spacing="-4">Kairn</text></g>
<g fill="none" stroke-linecap="round"><path d="${d}" stroke="#81a19e" stroke-width="6" stroke-dasharray="1 21"/><path id="trail" d="${d}" stroke="${red}" stroke-width="15"/></g>
<circle cx="${v?155:200}" cy="${v?1400:760}" r="19" stroke="${paper}" stroke-width="7" fill="#102e36"/>
<circle id="walker" r="16" fill="${paper}"/><g transform="translate(${x} ${y})"><g id="pin"><path d="M0 0 Q-64 -67 -64 -108 A64 64 0 1 1 64 -108 Q64 -67 0 0" fill="${red}"/><path d="M-38 -91 L-9 -132 L4 -114 L17 -128 L42 -91Z" fill="#102e36"/></g></g>
<text id="end" x="${W/2}" text-anchor="middle" y="${H*.85}" fill="${paper}" font-size="${v?58:73}" letter-spacing="-2">Le sentier, même sans barre.</text></svg>`;
const line=document.querySelector('#trail'),l=line.getTotalLength(),tl=gsap.timeline({paused:true});
line.style.strokeDasharray=l;
tl.fromTo(line,{strokeDashoffset:l},{strokeDashoffset:0,duration:6.4,ease:'sine.inOut'},0)
.from('#pin',{scale:0,svgOrigin:`${x} ${y}`,duration:.74,ease:'power2.out'},6.32)
.from('#end',{opacity:0,duration:1.15},7.12).to('#walker',{opacity:0,duration:.35},6.4);
window.draw=t=>{tl.seek(t);const p=line.getPointAtLength(l-parseFloat(line.style.strokeDashoffset));gsap.set('#walker',{attr:{cx:p.x,cy:p.y}})};

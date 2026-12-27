// Visualizaciones de la configuración (pasos 1–4): iconos de clima, métodos de arranque,
// densidad suelta, magnitud del objetivo y acoplamiento con el camión. Solo dibuja: no calcula el modelo.
const fmt=(v,d=0)=>v.toLocaleString('es-ES',{maximumFractionDigits:d,minimumFractionDigits:d})

// ---------- clima ----------
const nube=(x=0,y=0,col='#cfd6dc',sw='#9aa6ae')=>`<path transform="translate(${x} ${y})" d="M12 33h22a8 8 0 0 0 0-16 11 11 0 0 0-21-2 8 8 0 0 0-1 18z" fill="${col}" stroke="${sw}" stroke-width="1.4"/>`
const solG=(x,y,r=8)=>`<g transform="translate(${x} ${y})"><g stroke="#f0a400" stroke-width="2.4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a})" d="M0 ${-r-3}v-4"/>`).join('')}</g><circle r="${r}" fill="#ffc21a" stroke="#e59a00" stroke-width="1.4"/></g>`
export const ICONO_CLIMA={
  media:`${solG(17,16,7)}${nube(4,6)}<text x="36" y="45" font-size="10" font-weight="800" fill="#cd003a" text-anchor="middle">Ø</text>`,
  sol:solG(24,24,10),
  nubes:`${nube(-4,2,'#e3e8ec')}${nube(6,8)}`,
  calor:`${solG(30,15,7)}<rect x="9" y="9" width="9" height="25" rx="4.5" fill="#fff" stroke="#b9473f" stroke-width="1.6"/><circle cx="13.5" cy="37" r="6.5" fill="#e0453a" stroke="#b9473f" stroke-width="1.6"/><rect x="11.5" y="17" width="4" height="18" rx="2" fill="#e0453a"/>`,
  lluvia:`${nube(1,0)}<g stroke="#2d82c8" stroke-width="2.6" stroke-linecap="round"><path d="M15 38l-3 6M24 38l-3 6M33 38l-3 6"/></g>`,
  tormenta:`${nube(1,0,'#7e8a94','#56616a')}<path d="M24 31l-6 10h6l-4 8 11-12h-6l4-6z" fill="#ffcd1f" stroke="#c98d00" stroke-width="1"/><g stroke="#2d82c8" stroke-width="2.2" stroke-linecap="round"><path d="M13 39l-2 4M36 39l-2 4"/></g>`,
  nieve:`${nube(1,-2,'#eef3f7','#a9b8c4')}<g stroke="#5aa5dc" stroke-width="1.8" stroke-linecap="round">${[[14,40],[24,43],[34,40]].map(([x,y])=>`<path d="M${x-3} ${y}h6M${x} ${y-3}v6M${x-2} ${y-2}l4 4M${x+2} ${y-2}l-4 4"/>`).join('')}</g>`,
  polvo:`<g fill="none" stroke="#a9784a" stroke-width="2.6" stroke-linecap="round"><path d="M5 17h24a5 5 0 1 0-5-5"/><path d="M5 26h33a5 5 0 1 1-5 5"/><path d="M5 35h16"/></g><g fill="#c79a6a">${[[30,15],[40,22],[26,40],[38,42],[12,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g>`,
  niebla:`${nube(1,-6,'#e6eaed','#b3bcc2')}<g stroke="#9aa6ae" stroke-width="2.6" stroke-linecap="round"><path d="M7 32h30M11 38h28M7 44h24"/></g>`
}
export const iconoClima=k=>`<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">${ICONO_CLIMA[k]||ICONO_CLIMA.media}</svg>`

// ---------- método de arranque (escenas ilustradas 240×140, animadas al pasar/seleccionar) ----------
const rnd=s=>()=>((s=Math.imul(s^s>>>15,2246822507)+0x9e3779b9|0)>>>0)/4294967296
const cielo=(p,a,b)=>`<linearGradient id="${p}cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const comunes=p=>`${cielo(p,'#9fd0ee','#eef6fa')}
 <linearGradient id="${p}am" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd54a"/><stop offset=".55" stop-color="#f2b200"/><stop offset="1" stop-color="#c98a00"/></linearGradient>
 <linearGradient id="${p}ac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b747b"/><stop offset="1" stop-color="#2b3136"/></linearGradient>
 <linearGradient id="${p}vi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9f1fb"/><stop offset=".5" stop-color="#8cc6e0"/><stop offset="1" stop-color="#4f8fb0"/></linearGradient>
 <linearGradient id="${p}ro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff3d6a"/><stop offset="1" stop-color="#a8002f"/></linearGradient>
 <linearGradient id="${p}su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a98360"/><stop offset="1" stop-color="#6e4e33"/></linearGradient>
 <radialGradient id="${p}sol"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#fff1b0"/><stop offset="1" stop-color="#fff1b0" stop-opacity="0"/></radialGradient>`
// bancos lejanos de una corta
const corta=(y,c1,c2)=>`<path d="M0 ${y} L28 ${y} L34 ${y-7} L84 ${y-7} L90 ${y-14} L150 ${y-14} L156 ${y-21} L240 ${y-21} V${y+40} H0z" fill="${c1}"/><path d="M0 ${y+8} L50 ${y+8} L56 ${y+2} L120 ${y+2} L126 ${y-5} L196 ${y-5} L202 ${y-11} L240 ${y-11} V${y+40} H0z" fill="${c2}"/>
 <path d="M28 ${y}L34 ${y-7}M84 ${y-7}L90 ${y-14}M150 ${y-14}L156 ${y-21}" stroke="#fff" stroke-opacity=".45" stroke-width="1"/>`
const rocas=(n,x0,x1,y0,y1,cols,seed,rmax=5,clip)=>{const r=rnd(seed);let s='';for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0);if(clip&&!clip(x,y))continue;const k=1.5+r()*rmax,a=r()*6.28,pts=[];for(let j=0;j<6;j++){const t=a+j*1.047,q=k*(.7+r()*.45);pts.push((x+Math.cos(t)*q).toFixed(1)+' '+(y+Math.sin(t)*q*.8).toFixed(1))}s+=`<path d="M${pts.join('L')}z" fill="${cols[i%cols.length]}"/>`}return s}
const oruga=(x,y,w,h,p)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="#1f2326"/><rect x="${x+1.5}" y="${y+1.5}" width="${w-3}" height="${h-3}" rx="${h/2-1.5}" fill="none" stroke="#4a5157" stroke-width="2.2" stroke-dasharray="2.4 2"/>
 ${Array.from({length:Math.round(w/12)},(_,i)=>{const cx=x+h/2+i*(w-h)/(Math.round(w/12)-1);return `<circle cx="${cx.toFixed(1)}" cy="${y+h/2}" r="${i==0||i==Math.round(w/12)-1?h/2-3:h/2-5}" fill="url(#${p}ac)" stroke="#15181a" stroke-width=".8"/><circle cx="${cx.toFixed(1)}" cy="${y+h/2}" r="1.4" fill="#9aa3a9"/>`}).join('')}`
const diente=(x,y,rot,p,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -3.6 L-11 -1.2 L-13 0 L-11 1.2 L0 3.6z" fill="url(#${p}ro)" stroke="#6d0020" stroke-width=".6"/><path d="M-1 -2.4 L-9 -.8" stroke="#ff9fb6" stroke-width=".8" stroke-linecap="round"/></g>`
const polvo=(cx,cy,r,col,op,cls='')=>`<g class="${cls}" fill="${col}" opacity="${op}"><circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx+r*.8}" cy="${cy-r*.3}" r="${r*.75}"/><circle cx="${cx-r*.7}" cy="${cy-r*.2}" r="${r*.7}"/><circle cx="${cx+r*.1}" cy="${cy-r*.75}" r="${r*.65}"/></g>`

const ESC1=(p='a1')=>`<defs>${comunes(p)}
 <linearGradient id="${p}fr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b7550"/><stop offset=".8" stop-color="#b98f63"/><stop offset="1" stop-color="#d2a979"/></linearGradient></defs>
 <rect width="240" height="140" fill="url(#${p}cielo)"/><circle cx="206" cy="22" r="22" fill="url(#${p}sol)"/><circle cx="206" cy="22" r="7" fill="#fff8d8"/>
 ${corta(70,'#e2d1bb','#d3bc9f')}
 <rect y="102" width="240" height="38" fill="url(#${p}su)"/><path d="M110 112h130M118 120h122M126 129h114" stroke="#5b3f28" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="6 4"/>
 <path d="M0 34 L58 32 L76 40 L90 52 L96 74 L100 102 H0z" fill="url(#${p}fr)"/>
 <path d="M0 34 L58 32 L76 40 L90 52" fill="none" stroke="#7a5534" stroke-width="2"/>
 <g fill="none" stroke="#6d4b2e" stroke-opacity=".55" stroke-width="1.3"><path d="M0 48 Q40 44 82 50"/><path d="M0 62 Q46 58 92 64"/><path d="M0 78 Q48 74 96 80"/><path d="M0 92 Q50 88 99 94"/></g>
 ${rocas(26,4,90,40,100,['#8a6644','#7a5735','#c49b6e'],7,3,(x,y)=>x<90+(y-52)*.2)}
 <g stroke="#3e2a18" stroke-width="1.2" fill="none" stroke-linecap="round"><path d="M92 62 l-8 4 -5 -3 -6 5"/><path d="M93 72 l-10 1 -4 5"/><path d="M95 82 l-9 -2 -6 6"/></g>
 <g class="arCae">${rocas(7,84,104,84,100,['#7a5735','#a27b55','#5e4329'],21,3.5)}</g>
 ${polvo(96,72,7,'#e8d6bf',.75,'arPolvo')}
 <g class="arMaq">
  ${oruga(136,108,90,16,p)}
  <path d="M142 106 L142 86 L214 86 L230 96 L230 106z" fill="url(#${p}am)" stroke="#5a4300" stroke-width="1"/>
  <rect x="214" y="88" width="16" height="18" rx="2" fill="#c98a00" stroke="#5a4300" stroke-width=".8"/><rect x="142" y="99" width="88" height="3.5" fill="#cd003a"/>
  <path d="M146 86 L146 60 L174 60 L181 86z" fill="url(#${p}am)" stroke="#5a4300" stroke-width="1"/><path d="M150 82 L150 64 L171 64 L176 82z" fill="url(#${p}vi)"/><path d="M152 80 L152 66 L158 66z" fill="#fff" opacity=".55"/>
  <rect x="196" y="74" width="4" height="12" fill="#3a3f44"/><g class="arHumo" fill="#5a5f64" opacity=".45"><circle cx="199" cy="68" r="3.5"/><circle cx="203" cy="61" r="4.5"/><circle cx="209" cy="54" r="5.5"/></g>
  <g class="arBrazo">
   <path d="M174 92 L186 84 L158 28 L143 33z" fill="url(#${p}am)" stroke="#5a4300" stroke-width="1"/>
   <path d="M192 90 L162 46" stroke="#cfd4d8" stroke-width="3.4" stroke-linecap="round"/><path d="M192 90 L176 66" stroke="#7d868c" stroke-width="5" stroke-linecap="round"/>
   <path d="M144 27 L156 34 L118 66 L109 58z" fill="#e3a400" stroke="#5a4300" stroke-width="1"/><circle cx="150" cy="31" r="3" fill="#3a3f44"/>
   <path d="M118 52 L98 58 L91 80 L106 92 L126 72z" fill="url(#${p}ac)" stroke="#15181a" stroke-width="1"/><path d="M101 60 L95 79 L106 88" fill="none" stroke="#8e979d" stroke-width="1.3"/><circle cx="114" cy="62" r="2.6" fill="#9aa3a9"/>
   ${diente(95,63,8,p)}${diente(93,72,6,p)}${diente(94,81,0,p)}
  </g>
 </g>
 <g class="arFlecha"><path d="M128 128 H104" stroke="#cd003a" stroke-width="2.6" stroke-linecap="round"/><path d="M106 123 L98 128 L106 133z" fill="#cd003a"/></g>`

const ESC2=(p='a2')=>{const holes=[22,46,70,94,118,142];return `<defs>${cielo(p,'#9bc6e4','#f7e6d2')}
 <linearGradient id="${p}ba" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9da1"/><stop offset="1" stop-color="#5d6064"/></linearGradient>
 <radialGradient id="${p}fu" cx=".5" cy=".55"><stop offset="0" stop-color="#fffbe0"/><stop offset=".25" stop-color="#ffd23c"/><stop offset=".6" stop-color="#ff7a00"/><stop offset="1" stop-color="#e01e00" stop-opacity="0"/></radialGradient>
 <radialGradient id="${p}gl"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
 <linearGradient id="${p}ex" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcb3d"/><stop offset="1" stop-color="#ff6a00"/></linearGradient></defs>
 <rect width="240" height="140" fill="url(#${p}cielo)"/><circle cx="178" cy="54" r="70" fill="url(#${p}gl)"/>
 ${corta(66,'#cfc9c2','#bdb6ae')}
 <path d="M0 58 H160 L172 66 L178 106 V140 H0z" fill="url(#${p}ba)"/><path d="M0 58 H160 L172 66" fill="none" stroke="#45484c" stroke-width="2"/>
 <path d="M178 112 H240 V140 H178z" fill="#6c6f73"/>
 <g fill="none" stroke="#3f4246" stroke-opacity=".4"><path d="M0 76 Q80 72 170 78"/><path d="M0 96 Q86 92 176 98"/><path d="M0 118 Q90 114 178 120"/></g>
 ${holes.map((x,i)=>`<g class="arBarr" style="--i:${i}"><rect x="${x-2.2}" y="58" width="4.4" height="48" rx="1" fill="#2d3033"/><rect x="${x-1.6}" y="60" width="3.2" height="16" fill="#8c8f93"/><rect x="${x-1.6}" y="76" width="3.2" height="29" fill="url(#${p}ex)"/><path d="M${x} 58 v-7" stroke="#cd003a" stroke-width="1.4"/><path d="M${x} 51 l6 2 -6 2z" fill="#cd003a"/></g>`).join('')}
 <path d="M${holes[0]} 57 ${holes.map(x=>`Q${x+12} 61 ${x+24} 57`).join(' ')}" fill="none" stroke="#ffcf3a" stroke-width="1.3" stroke-dasharray="3 1.5"/>
 ${rocas(18,0,170,62,104,['#6e7175','#85888c','#55585c'],5,2.6)}
 <g class="arNube">${polvo(186,48,22,'#b9a896',.7)}${polvo(204,30,16,'#cbbcab',.6)}${polvo(160,40,14,'#a99886',.55)}</g>
 <g class="arFuego"><circle cx="176" cy="70" r="30" fill="url(#${p}fu)"/><path d="M176 70 L160 44 L178 58 L182 30 L190 58 L210 40 L196 66 L224 64 L198 76 L214 94 L190 84 L180 104 L174 82 L152 92 L166 74 L146 64z" fill="#ffc22e" stroke="#ff6a00" stroke-width="1.6" stroke-linejoin="round" opacity=".92"/><circle cx="180" cy="68" r="7" fill="#fffbe0"/></g>
 <g fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.2" stroke-linecap="round" class="arChispa"><path d="M140 30 l-8 -6"/><path d="M216 26 l8 -6"/><path d="M226 84 l9 3"/><path d="M150 100 l-8 5"/></g>
 <g class="arFrag">${[[132,22,5,-26,-14],[150,12,4,-10,-22],[214,14,4,14,-20],[230,48,5,22,-6],[204,104,4,16,8],[120,44,3,-20,-4],[196,4,3,6,-24]].map(([x,y,r,dx,dy])=>`<g style="--dx:${dx}px;--dy:${dy}px"><path d="M${x} ${y} l${-dx*.5} ${-dy*.5}" stroke="#5e6266" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="2 2"/><path d="M${x-r} ${y} l${r*.6} ${-r} l${r*1.1} ${r*.2} l${r*.4} ${r*.9} l${-r*.8} ${r*.6}z" fill="#4a4d51"/></g>`).join('')}</g>
 <g>${rocas(34,176,240,108,126,['#55585c','#6e7175','#3f4246','#8a8d91'],13,5)}</g>`}

const ESC3=(p='a3')=>`<defs>${comunes(p)}
 <linearGradient id="${p}ca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c7a68"/><stop offset="1" stop-color="#5c4d40"/></linearGradient></defs>
 <rect width="240" height="140" fill="url(#${p}cielo)"/><circle cx="34" cy="22" r="22" fill="url(#${p}sol)"/><circle cx="34" cy="22" r="7" fill="#fff8d8"/>
 <path d="M0 74 Q40 58 80 66 T160 60 T240 66 V100 H0z" fill="#cdbfa8"/><path d="M0 84 Q60 72 120 80 T240 76 V100 H0z" fill="#bca98d"/>
 <rect y="98" width="240" height="12" fill="#a98360"/><rect y="110" width="240" height="30" fill="url(#${p}ca)"/>
 <g fill="none" stroke="#3e3128" stroke-opacity=".45" stroke-width="1.2"><path d="M0 118 Q120 114 240 119"/><path d="M0 128 Q120 125 240 130"/></g>
 ${rocas(20,0,240,112,138,['#4f4237','#6d5c4d','#7d6b5b'],9,3)}
 <path d="M0 98 L6 94 L12 99 L20 93 L28 98 L36 94 L44 99 L52 96 L52 100 H0z" fill="#6e4e33"/>
 <g class="arLosa"><path d="M4 96 l12 -8 9 3 -4 8z" fill="#7d6b5b" stroke="#3e3128" stroke-width=".8"/><path d="M24 98 l10 -9 10 4 -6 7z" fill="#6d5c4d" stroke="#3e3128" stroke-width=".8"/><path d="M40 97 l6 -5 6 2 -2 4z" fill="#8c7a68" stroke="#3e3128" stroke-width=".8"/></g>
 <g stroke="#2a211b" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="M44 120 l-7 4 -4 -2 -6 6"/><path d="M48 124 l4 6 6 1"/><path d="M42 114 l-10 -3"/></g>
 <g class="arMaq">
  ${oruga(66,80,104,20,p)}
  <path d="M62 74 L48 74 L46 78 L62 80" fill="#3a3f44"/>
  <path d="M60 70 L68 70 L62 120 L54 126 L52 118z" fill="url(#${p}ac)" stroke="#15181a" stroke-width="1"/><path d="M52 118 L46 124 L54 126z" fill="#cd003a" stroke="#6d0020" stroke-width=".6"/>
  <path d="M86 72 L66 66" stroke="#cfd4d8" stroke-width="3" stroke-linecap="round"/>
  <path d="M84 80 L84 60 L94 58 L94 36 L128 36 L132 58 L162 60 L172 68 L172 80z" fill="url(#${p}am)" stroke="#5a4300" stroke-width="1"/>
  <path d="M98 56 L98 40 L111 40 L111 56z M114 56 L114 40 L126 40 L128 56z" fill="url(#${p}vi)"/><path d="M100 54 L100 42 L105 42z" fill="#fff" opacity=".55"/>
  <path d="M92 36 H130" stroke="#3a3f44" stroke-width="2.4"/><rect x="84" y="72" width="88" height="3" fill="#cd003a"/>
  <g stroke="#5a4300" stroke-width="1" opacity=".7"><path d="M140 63v14M146 63v14M152 64v13M158 64v13"/></g>
  <rect x="148" y="46" width="4" height="14" fill="#3a3f44"/><g class="arHumo" fill="#4f555a" opacity=".45"><circle cx="151" cy="40" r="3.5"/><circle cx="155" cy="32" r="4.5"/><circle cx="161" cy="24" r="5.5"/></g>
  <path d="M170 86 L182 80" stroke="#3a3f44" stroke-width="4" stroke-linecap="round"/>
  <path d="M182 60 Q198 80 190 102 L178 102 Q184 82 178 62z" fill="url(#${p}ac)" stroke="#15181a" stroke-width="1"/><path d="M183 62 Q197 80 190 101" fill="none" stroke="#f2b200" stroke-width="1.6"/><path d="M178 102 H192 L194 104 H176z" fill="#9aa3a9"/>
 </g>
 <g class="arVel" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"><path d="M200 70h22M206 78h26M200 86h18"/></g>
 <g class="arFlecha arDer"><path d="M196 54 H224" stroke="#e0a100" stroke-width="2.6" stroke-linecap="round"/><path d="M222 49 L230 54 L222 59z" fill="#e0a100"/></g>`

const ESC4=(p='a4')=>{const pila=(x,y)=>y>40+Math.abs(x-86)*.98;return `<defs>${comunes(p)}
 <linearGradient id="${p}pi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d1a877"/><stop offset=".5" stop-color="#b48a5e"/><stop offset="1" stop-color="#7d5a3a"/></linearGradient></defs>
 <rect width="240" height="140" fill="url(#${p}cielo)"/><circle cx="212" cy="20" r="20" fill="url(#${p}sol)"/><circle cx="212" cy="20" r="6" fill="#fff8d8"/>
 ${corta(76,'#dfd2c0','#cfbea6')}
 <rect y="112" width="240" height="28" fill="url(#${p}su)"/><path d="M150 122h90M160 131h80" stroke="#5b3f28" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="6 4"/>
 <g stroke="#5d6368" stroke-width="1.4" fill="none"><path d="M0 26 L76 12"/><path d="M0 34 L76 18"/>${Array.from({length:7},(_,i)=>`<path d="M${i*11} ${26-i*2.03} L${i*11+11} ${34-(i+1)*2.1}"/>`).join('')}<path d="M30 30 L30 112 M24 112 L36 112 M30 60 L22 112 M30 60 L38 112"/></g>
 <path d="M0 24 L78 10" stroke="#2c3135" stroke-width="3"/><circle cx="78" cy="12" r="4" fill="#3a3f44" stroke="#15181a"/>
 <g class="arChorro" fill="#8a6644">${Array.from({length:9},(_,i)=>`<circle cx="${80+(i%3)*2-1}" cy="${18+i*2.4}" r="${1.2+(i%2)*.6}" style="--i:${i}"/>`).join('')}</g>
 <path d="M4 114 Q60 50 86 40 Q112 50 168 114z" fill="url(#${p}pi)"/>
 ${rocas(70,8,166,42,114,['#8a6644','#c49b6e','#6e4e33','#a27b55','#d9b38a'],11,2.4,pila)}
 <path d="M86 40 Q64 52 40 80" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>
 <g class="arMaq">
  <g class="arBrazo">
   <path d="M198 94 L168 94 L164 100 L198 102z" fill="#e3a400" stroke="#5a4300" stroke-width="1"/>
   <path d="M168 86 L146 92 L141 110 L162 114 L170 100z" fill="url(#${p}ac)" stroke="#15181a" stroke-width="1"/>
   <path d="M146 92 Q156 80 168 86 L166 92z" fill="#b48a5e"/>${rocas(5,148,166,84,91,['#8a6644','#c49b6e'],3,2.2)}
   ${diente(143,98,-8,p,.8)}${diente(142,104,-8,p,.8)}${diente(141,110,-8,p,.8)}
  </g>
  <path d="M176 104 L176 86 L200 82 L204 66 L228 66 L230 84 L236 88 L236 106z" fill="url(#${p}am)" stroke="#5a4300" stroke-width="1"/>
  <path d="M207 82 L208 70 L225 70 L226 82z" fill="url(#${p}vi)"/><path d="M209 80 L209 72 L214 72z" fill="#fff" opacity=".55"/><rect x="176" y="96" width="60" height="3" fill="#cd003a"/>
  <rect x="228" y="56" width="3.6" height="12" fill="#3a3f44"/><g class="arHumo" fill="#5a5f64" opacity=".4"><circle cx="230" cy="50" r="3"/><circle cx="234" cy="43" r="4"/></g>
  ${[[188,112],[226,112]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="#1f2326"/><circle cx="${x}" cy="${y}" r="14" fill="none" stroke="#3b4146" stroke-width="3" stroke-dasharray="3 2.4"/><circle cx="${x}" cy="${y}" r="6.5" fill="#f2b200" stroke="#5a4300"/><circle cx="${x}" cy="${y}" r="2" fill="#5a4300"/>`).join('')}
 </g>`}

export const ARRANQUE={
  'Excavación directa':{txt:'El cazo ataca el banco sin preparar.',exige:'Exige penetración',col:'#1d6fa5',svg:ESC1()},
  'Voladura':{txt:'Roca fragmentada con explosivo antes de cargar.',exige:'Exige impacto y abrasión',col:'#cd003a',svg:ESC2()},
  'Escarificado':{txt:'Un bulldózer con ripper rompe el terreno por capas.',exige:'Fragmentos medianos',col:'#e0a100',svg:ESC3()},
  'Reexcavación':{txt:'Material ya suelto en acopio o pila.',exige:'Poca resistencia, abrasión',col:'#146b40',svg:ESC4()}
}
export const iconoArranque=k=>`<svg class="arEsc" viewBox="0 0 240 140" aria-hidden="true">${ARRANQUE[k]?.svg||''}</svg>`

// ---------- densidad suelta ----------
const REF_DENS=[[1,'Agua'],[1.3,'Carbón'],[1.6,'Tierra'],[1.85,'Granito'],[2.2,'Cobre/hierro'],[2.65,'Hematita']]
const MIN=.6,MAX=3.6,pos=v=>(v-MIN)/(MAX-MIN)*100
export function escalaDensidad(dens,tipico,nombre){
  return `<div class="densEscala" aria-hidden="true"><span class="zona"></span>
   ${REF_DENS.map(([v,n],i)=>`<span class="ref${i%2?' baja':''}" style="left:${pos(v)}%"><i></i>${n} ${fmt(v,2)}</span>`).join('')}
   <span class="tip" style="left:${pos(tipico)}%" title="Valor típico de ${nombre}">▼</span>
   <span class="cur" style="left:${pos(dens)}%"></span></div>`
}
// cubo de 1 m³ con piedras: más densidad → más piedras y menos huecos
export function cuboDensidad(dens,col){
  const f=Math.max(0,Math.min(1,(dens-MIN)/(MAX-MIN))),n=Math.round(14+f*46)
  const sem=i=>{const x=Math.sin(i*12.9898)*43758.5453;return x-Math.floor(x)}
  let piedras=''
  for(let i=0;i<n;i++){
    const u=sem(i+1),v=sem(i+101),r=4.2+sem(i+7)*3.4+f*2.6
    // proyección isométrica del interior del cubo (cara frontal 20..80 × 38..98)
    const x=22+u*56,y=96-((i/n)*0.85+v*.15)*(48+f*10)
    const s=Math.round(70+sem(i+3)*40)
    piedras+=`<path d="M${(x-r).toFixed(1)} ${y.toFixed(1)}l${(r*.6).toFixed(1)} ${(-r*.8).toFixed(1)}l${(r*.9).toFixed(1)} ${(r*.1).toFixed(1)}l${(r*.5).toFixed(1)} ${(r*.75).toFixed(1)}l${(-r*.7).toFixed(1)} ${(r*.6).toFixed(1)}z" fill="${col}" style="filter:brightness(${s}%)" stroke="#0003" stroke-width=".6"/>`
  }
  const lleno=96-(48+f*10)
  return `<svg viewBox="0 0 110 112" class="cubo" role="img" aria-label="Un metro cúbico de material suelto a ${fmt(dens,2)} t/m³">
   <path d="M20 38l18-14h60l-18 14z" fill="#f2f4f6" stroke="#9aa4ab"/><path d="M80 38l18-14v60l-18 14z" fill="#e3e7ea" stroke="#9aa4ab"/>
   <rect x="20" y="38" width="60" height="60" fill="#fafbfc" stroke="#9aa4ab"/>
   <rect x="20" y="${lleno.toFixed(1)}" width="60" height="${(98-lleno).toFixed(1)}" fill="${col}" opacity=".18"/>
   ${piedras}
   <path d="M20 38h60v60H20zM80 38l18-14M80 98l18-14V24H38L20 38" fill="none" stroke="#5f6a72" stroke-width="1.3"/>
   <text x="50" y="110" text-anchor="middle" font-size="8.5" fill="#5b6065">1 m × 1 m × 1 m</text></svg>`
}
export function fichaDensidad({dens,tipico,nombre,col,cazo,carga,limitada,contenedor,pasadas,objetivo,maquina}){
  const kg=dens*1000,dif=(dens/tipico-1)*100,personas=Math.round(kg/80)
  const aviso=Math.abs(dif)>15?`<p class="densAviso">⚠ ${dif>0?'+':''}${fmt(dif)} % respecto al valor típico de ${nombre.toLowerCase()} (${fmt(tipico,2)} t/m³). Confírmalo pesando varias cargas.</p>`
    :`<p class="densOk">✓ Dentro del rango típico de ${nombre.toLowerCase()} (${fmt(tipico,2)} t/m³ ±15 %).</p>`
  return `${cuboDensidad(dens,col)}<div class="densDatos">
   <p class="densPeso"><b>${fmt(kg)} kg</b> pesa 1 m³ suelto · como ${personas} personas de 80 kg</p>
   <div class="personas" aria-hidden="true">${'<i></i>'.repeat(Math.min(45,personas))}</div>
   <dl><div><dt>Palada en ${maquina}</dt><dd>${fmt(carga,carga<2?2:1)} t${limitada?' · limitada':''}</dd><small>${fmt(cazo,2)} m³ al 90 %</small></div>
   <div><dt>Camión de ${fmt(contenedor)} t</dt><dd>${pasadas} paladas</dd><small>${fmt(contenedor/dens,1)} m³ sueltos</small></div>
   <div><dt>Objetivo</dt><dd>${fmt(objetivo/dens)} m³</dd><small>volumen suelto a mover</small></div></dl>
   ${aviso}</div>`
}

// ---------- toneladas que hay que mover ----------
const camionSVG=(col='#e0a100')=>`<svg viewBox="0 0 34 20" aria-hidden="true"><path d="M2 4h20l-2 10H3z" fill="${col}" stroke="#5a4a12" stroke-width="1"/><path d="M22 7h6l4 5v3H21z" fill="#3a4045"/><rect x="24" y="8" width="4" height="3" fill="#9cc3d3"/><circle cx="8" cy="16" r="3" fill="#222"/><circle cx="27" cy="16" r="3" fill="#222"/></svg>`
export function vistaToneladas({objetivo,dens,contenedor,camion,pasadas,th,jornadaH,maquina,material}){
  const vol=objetivo/dens,camiones=Math.ceil(objetivo/contenedor),paladas=camiones*pasadas
  const horas=objetivo/th,dias=horas/jornadaH,piscinas=vol/2500,campo=vol/7140,eiffel=objetivo/10100
  // convoy: cada icono = un número redondo de camiones
  const escalas=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000]
  const porIcono=escalas.find(e=>camiones/e<=40)||Math.ceil(camiones/40)
  const iconos=Math.ceil(camiones/porIcono)
  // calendario: días (≤ 70) o semanas
  const enSemanas=dias>70,uds=enSemanas?dias/7:dias,celdas=Math.min(Math.ceil(uds),104)
  const escala=objetivo<50000?['Obra pequeña',12]:objetivo<300000?['Obra mediana',35]:objetivo<2e6?['Campaña de cantera o mina',62]:['Campaña minera mayor',88]
  return `<div class="tonGrande">
    <div><b>${fmt(camiones)}</b><span>viajes de ${camion}</span></div>
    <div><b>${fmt(paladas)}</b><span>paladas · ${pasadas} por camión</span></div>
    <div><b>${fmt(dias,dias<10?1:0)}</b><span>días con ${maquina} · ${jornadaH} h/día</span></div>
    <div><b>${fmt(vol)}</b><span>m³ sueltos de ${material.toLowerCase()}</span></div></div>
   <div class="tonFila"><h4>Convoy de camiones <small>cada icono = ${fmt(porIcono)} ${porIcono===1?'viaje':'viajes'}</small></h4><div class="convoy">${camionSVG().repeat(iconos)}</div></div>
   <div class="tonFila"><h4>Plazo nominal <small>cada casilla = 1 ${enSemanas?'semana':'día'} de ${jornadaH} h${celdas<Math.ceil(uds)?' · se muestran 2 años':''}</small></h4>
    <div class="calendario">${Array.from({length:celdas},(_,i)=>`<i style="--f:${Math.min(1,uds-i)}"></i>`).join('')}</div>
    <small>${fmt(horas)} h de excavación a ${fmt(th)} t/h nominales, sin cambios de diente, paradas ni clima.${dias<7?' <b class="aviso">Menos de una semana: la comparativa A/B tendrá pocos cambios de dientes.</b>':''}</small></div>
   <div class="tonEquiv"><div>${piscinas>=1?`<b>${fmt(piscinas,piscinas<10?1:0)}</b> piscinas olímpicas llenas`:`<b>${fmt(piscinas*100)} %</b> de una piscina olímpica`}</div>
    <div><b>${fmt(campo,campo<10?1:0)} m</b> de altura sobre un campo de fútbol</div>
    <div><b>${fmt(eiffel,eiffel<10?1:0)}</b> veces el peso de la torre Eiffel</div></div>
   <div class="tonEscala" aria-label="Tamaño del proyecto: ${escala[0]}"><span style="left:${escala[1]}%">${escala[0]}</span><i>10 000 t</i><i>100 000 t</i><i>1 Mt</i><i>10 Mt</i></div>`
}

// ---------- acoplamiento excavadora–camión ----------
export function vistaAcople({t,volumen,limite,contenedor,pasadas,segCiclo,maniobra,relevo,th,camion,col,motivo}){
  const resto=contenedor-t*(pasadas-1),pctResto=resto/t*100
  const n=Math.min(pasadas,16),W=240,x0=150,cw=W/ n
  const caja=Array.from({length:n},(_,i)=>{const ult=i===n-1,h=ult?Math.max(.08,resto/t):1
    return `<rect x="${(x0+i*cw+1).toFixed(1)}" y="${(70-38*h).toFixed(1)}" width="${(cw-2).toFixed(1)}" height="${(38*h).toFixed(1)}" fill="${col}" ${ult?'opacity=".75"':''} stroke="#0003"/>${cw>13&&h>.3?`<text x="${(x0+i*cw+cw/2).toFixed(1)}" y="${(70-38*h+11).toFixed(1)}" font-size="9" text-anchor="middle" fill="#fff" font-weight="800">${pasadas>16&&i===n-2?'…':ult?pasadas:i+1}</text>`:''}`}).join('')
  const svg=`<svg viewBox="0 0 410 112" class="acopleSVG" role="img" aria-label="${pasadas} paladas de ${fmt(t,2)} t llenan un camión de ${fmt(contenedor)} t">
   <path d="M0 98h410" stroke="#9aa4ab"/>
   <g transform="translate(4 30)"><rect x="6" y="52" width="74" height="15" rx="7" fill="#2c3135"/><path d="M10 52V30h44l10 22z" fill="#e0a100" stroke="#333"/><rect x="40" y="16" width="20" height="16" fill="#e0a100" stroke="#333"/><rect x="44" y="19" width="12" height="9" fill="#9cc3d3"/>
    <path d="M60 30L92 0l40 6" stroke="#e0a100" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M122 2l14 4 2 18-14 4-8-12z" fill="#3a4045"/><path d="M126 24l4 10M132 22l4 10" stroke="${col}" stroke-width="3" stroke-dasharray="3 4"/></g>
   <g><path d="M${x0-6} 32h${W+12}l-6 40H${x0}z" fill="#f4f1ea" stroke="#5a4a12" stroke-width="1.5"/>${caja}
    <path d="M${x0+W+6} 46h14l10 12v14h-24z" fill="#3a4045"/><rect x="${x0+W+12}" y="50" width="9" height="8" fill="#9cc3d3"/>
    <rect x="${x0-4}" y="72" width="${W+40}" height="8" fill="#5a4a12"/>${[x0+20,x0+60,x0+W-20,x0+W+22].map(x=>`<circle cx="${x}" cy="88" r="9" fill="#222"/><circle cx="${x}" cy="88" r="3.5" fill="#888"/>`).join('')}
    <text x="${x0+W/2}" y="26" font-size="10" text-anchor="middle" fill="#202020" font-weight="800">${/\d\s*t\b/.test(camion)?camion:camion+' · '+fmt(contenedor)+' t'}</text></g></svg>`
  // línea de tiempo de un camión completo
  const total=pasadas*segCiclo+relevo,dig=segCiclo-maniobra,seg=s=>(100*s/total).toFixed(2)+'%'
  const nb=Math.min(pasadas,30)
  const linea=`<div class="cicloBar" role="img" aria-label="Un camión cada ${fmt(total)} s">${Array.from({length:nb},()=>`<i class="dig" style="width:${seg(dig*pasadas/nb)}"></i>${maniobra?`<i class="man" style="width:${seg(maniobra*pasadas/nb)}"></i>`:''}`).join('')}<i class="rel" style="width:${seg(relevo)}"></i></div>
   <div class="cicloLey"><span><i class="dig"></i>Ciclo de excavación ${fmt(dig,1)} s × ${pasadas}</span>${maniobra?`<span><i class="man"></i>Maniobra +${maniobra} s × ${pasadas}</span>`:''}<span><i class="rel"></i>Relevo de camión ${relevo} s</span><b>${fmt(total)} s por camión · ${fmt(3600/total,1)} camiones/h</b></div>`
  const porLim=limite&&volumen>limite
  return `${svg}
   <div class="acopleKPI"><div><small>Palada efectiva</small><b>${fmt(t,2)} t</b><span class="${porLim?'lim':''}">${motivo}</span></div>
    <div><small>Llenado</small><b>${pasadas} paladas</b><span>Última al ${fmt(pctResto)} % · ${fmt(resto,2)} t</span></div>
    <div><small>Producción nominal</small><b>${fmt(th)} t/h</b><span>${fmt(segCiclo,1)} s por palada</span></div></div>
   ${linea}`
}

// ---------- créditos de las fotos de material (Wikimedia Commons) ----------
export const CRED_MAT={
  tierra:['AnRo0002','CC0','https://commons.wikimedia.org/wiki/File:20160928Hockenheim3.jpg'],
  arcilla:['Michael Rieger / FEMA','Dominio público','https://commons.wikimedia.org/wiki/File:FEMA_-_43227_-_Clay_pit_used_for_levees_and_dikes_in_North_Dakota.jpg'],
  arena:['Anne Burgess','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Sand_and_Gravel_Extraction_-_geograph.org.uk_-_868354.jpg'],
  carbon:['Sharon Loxton','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Coal_stockpile_at_Avonmouth_docks_-_geograph.org.uk_-_575556.jpg'],
  caliza:['kainita','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Cantera_de_Benz%C3%BA_03.jpg'],
  granito:['Johan Jönsson (Julle)','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:F%C3%A5gelviken_abandoned_quarry.jpg'],
  kimberlita:['James St. John','CC BY 2.0','https://commons.wikimedia.org/wiki/File:Kimberlite_(Morin_Kimberlite_Pipe,_T%C3%A9miscamingue_Kimberlite_Field;_gravel_pit_near_Lac_des_Quinze,_T%C3%A9miscamingue_County,_Quebec,_Canada)_1.jpg'],
  mineral:['Martin Tuchscherer','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Sub_vertical_band_of_iron_ore_-_panoramio.jpg'],
  sulfuros:['Robert M. Lavinsky','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Chalcopyrite-199453.jpg'],
  skarn:['Siim Sepp (Sandatlas)','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:00031_6_cm_grossular_calcite_augite_skarn.jpg'],
  hematita:['Graeme Churchard','CC BY 2.0','https://commons.wikimedia.org/wiki/File:Banded_iron_formation_Dales_Gorge.jpg'],
  dolerita:['ceridwen','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Spotted_dolerite_-_geograph.org.uk_-_1451526.jpg'],
  congelado:['Boris Radosavljevic','CC BY 2.0','https://commons.wikimedia.org/wiki/File:Permafrost_in_Herschel_Island_002.jpg']
}
export const COLOR_MAT={tierra:'#9a7656',arcilla:'#a8714d',arena:'#c9a873',carbon:'#3a3a3c',caliza:'#cbbd9f',granito:'#8d8b88',kimberlita:'#5d6b6f',mineral:'#8a5a3c',sulfuros:'#836953',skarn:'#556962',hematita:'#823f32',dolerita:'#52565d',congelado:'#9fb4c0'}

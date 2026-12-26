// Solo «dato» procede de la fuente. El resto define ejercicios editables de un frente.
export const MINAS={
 escondida:{nombre:'Escondida',pais:'cl',zona:'Atacama',recurso:'Cobre',terreno:'sulfuros',objetivo:500000,maquina:'r9800',camion:218,cazo:40.52,
  dato:'A 3.050 m de altitud. La flota histórica incluía palas eléctricas de 50 a 55 yd³ y camiones de 218 t. Usamos el volumen de 53 yd³ como referencia para una retro hidráulica.',url:'escondida'},
 antamina:{nombre:'Antamina',pais:'pe',zona:'Áncash',recurso:'Cobre y zinc',terreno:'skarn',objetivo:490000,maquina:'pc4000',camion:227,
  dato:'Skarn polimetálico a 4.300 m, con unos 1.500 mm de lluvia anual. El objetivo equivale a siete días de molienda a la referencia histórica de 70.000 t/d. No es el ritmo de una sola pala.',url:'antamina'},
 jwaneng:{nombre:'Jwaneng',pais:'bw',zona:'Kalahari',recurso:'Diamantes',terreno:'kimberlita',objetivo:250000,maquina:'pc4000',camion:250,
  dato:'Explotación de chimeneas de kimberlita con trituración en el tajo. La referencia de transporte a planta es de 250 t por camión. El ejercicio plantea 1.000 cargas completas.',url:'jwaneng-diamond-mine'},
 sishen:{nombre:'Sishen',pais:'za',zona:'Cabo Norte',recurso:'Hierro',terreno:'hematita',objetivo:600000,maquina:'r9800',camion:363,
  dato:'Hematita en formación de hierro bandeado. Perforación y voladura, transporte por camión a la planta de beneficio. En 2019 la relación de gruesos a finos fue de 71 a 29.',url:'sishen-mine'},
 fimiston:{nombre:'Super Pit',pais:'au',zona:'Fimiston · Kalgoorlie',recurso:'Oro',terreno:'dolerita',objetivo:257000,maquina:'pc4000',camion:227,
  dato:'Filones de oro en dolerita de Golden Mile. Perforación, voladura y carga a camiones. La campaña equivale a una semana aproximada de la capacidad publicada de planta de 13,4 Mt/año.',url:'superpit'},
 bingham:{nombre:'Bingham Canyon',pais:'us',zona:'Utah',recurso:'Cobre',terreno:'sulfuros',objetivo:436000,maquina:'r9800',camion:218,
  dato:'La trituradora giratoria semimóvil del tajo alimenta una cinta de 8 km hasta Copperton. El ejercicio toma como referencia los camiones de 218 t de la flota histórica.',url:'bingham'},
 morenci:{nombre:'Morenci',pais:'us',zona:'Arizona',recurso:'Cobre',terreno:'sulfuros',objetivo:267000,maquina:'pc4000',camion:267,
  dato:'El pórfido de cobre contiene óxidos y sulfuros primarios y secundarios. La flota histórica descrita incluía 146 camiones de 267 t. El ejercicio propone 1.000 cargas de sulfuros.',url:'morenci'},
 riotinto:{nombre:'Riotinto',pais:'es',zona:'Cerro Colorado · Huelva',recurso:'Cobre y plata',terreno:'sulfuros',objetivo:288000,maquina:'cat6015',sistema:'veemet',camion:90,
  dato:'En Cerro Colorado se perfora y se vuela el banco. La planta de flotación de Riotinto tiene capacidad para 15 Mt al año y recupera plata como subproducto. El objetivo aproxima una semana de capacidad de planta.',url:'https://atalayamining.com/operations/riotinto-district/cerro-colorado/'},
 whaleback:{nombre:'Mount Whaleback',pais:'au',zona:'Pilbara',recurso:'Hierro',terreno:'hematita',objetivo:726000,maquina:'r9800',camion:363,
  dato:'Abierta en 1968, la corta supera los 5 km de longitud y alcanza 1,5 km de ancho. El mineral de hierro se transporta por ferrocarril a Port Hedland.',url:'https://en.wikipedia.org/wiki/Mount_Whaleback_mine'}
}
export const fuenteMina=m=>m.url.startsWith('https://')?m.url:'https://www.mining-technology.com/projects/'+m.url+'/'
export const sitio=c=>MINAS[c.mina]?.nombre

// Vista de bancos y pistas. Esquema de contexto sin escala topográfica.
export function paisaje(P){
 const roca=P.frio?'#abbac7':P.suelo
 return `<svg viewBox="0 0 540 208" role="img" aria-label="Ilustración de una corta a cielo abierto">
 <defs>
 <linearGradient id="luzCorta" x2="0" y2="1"><stop stop-color="#6396b0"/><stop offset="1" stop-color="#f8e2c6"/></linearGradient>
 <g id="du"><path fill="#fcb62c" d="M0 0h34l-6 10H6zm30 5h10l4 9H7v-4h22"/><path fill="#263643" d="M34 6h5l2 4h-7"/>
 ${[11,20,37].map(x=>`<circle cx="${x}" cy="14" r="4.3" fill="#262b31" stroke="#131619"/><circle cx="${x}" cy="14" r="1.8" fill="#9c8d79"/>`).join('')}</g></defs>
 <path fill="url(#luzCorta)" d="M0 0h540v130H0z"/><circle cx="417" cy="50" r="30" fill="#fff5ce"/>
 <path fill="${P.lejos}" d="M0 58l33 -14 40 14 90 -34 39 15 32 -7 68 31 64 -19 96 24 78 -36v110H0z"/>
 <path fill="#fff" opacity=".27" d="M0 58l33 -14 40 14 90 -34 -19 21 51 -5 39 -8 -33 29 107 5 58 -22 -21 19 117 5 78 -36v110H0z"/>
 <path fill="${roca}" d="M0 38l101 25 86 -13 75 13 113 5 48 -10 32 1 85 -18v167H0z"/>
 ${[0,1,2,3,4,5].map(i=>`<g transform="translate(${i*25} ${i*19}) scale(${1-i*.093} 1)"><path fill="#302b32" opacity="${.28+i*.056}" d="M0 59L92 78 191 71 306 85 448 69 540 58V73L444 86 305 101 192 88 93 94 0 73z"/><path d="M0 76L92 97 195 91 305 104 448 88 540 76" fill="none" stroke="#ffdfa1" opacity=".55" stroke-width="3"/></g>`).join('')}
 <path fill="none" stroke="${roca}" stroke-width="21" d="M-25 81L198 134Q238 144 178 153L0 178"/>
 <path fill="none" stroke="#ffe0a6" opacity=".6" stroke-width="10" d="M-25 81L198 134Q238 144 178 153L0 178"/>
 <use href="#du" transform="translate(95 98) rotate(13) scale(.54)"/><use href="#du" transform="translate(392 98) rotate(-8) scale(.4)"/>
 <path fill="#483c39" d="M0 164l48 7 28 -4 57 19 108 16 117 -19 54 -18 50 2 78 -24v65H0z"/>
 <path fill="#232834" d="M0 176l138 19 179 13 223 -35v35H0z"/>
 <use href="#du" transform="translate(411 158) scale(1.45)"/>
 <g transform="translate(339 162)"><rect x="-16" y="12" rx="6" width="50" height="12" fill="#20232c"/><path d="M-18 10V-4H6V-19H21V10Z" fill="#fdb530"/><path fill="#243340" d="M9 -16h10v13H9z"/><path d="M21 5l13 -31 26 -18 12 38" stroke="#3b3430" stroke-width="9" fill="none"/><path d="M21 5l13 -31 26 -18 12 38" stroke="#fdb530" stroke-width="6" fill="none"/><path d="M72 -12l6 9 -4 5 -17 -2z" fill="#282d35"/></g></svg>`
}

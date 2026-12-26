import {RIVALES} from './competencia.js?v=29bdc2d1a761'
// v13 · Catálogo técnico: infografía de sistemas de fijación, arte de dientes y mapa de posicionamiento.
// (D) = dato publicado por MTG (catálogos/flyers en data/mtg-mina/fuentes) · (W) = contrastado en fuentes web (model.js FUENTES_WEB) · (S) = supuesto del modelo.
import {tallaTwinmet,disenosPara,minutos,riesgoDiente,SISTEMAS,DISENOS,diente,ciclo,estado,reparto,encaje,TERRENOS,advertencias,sistemasPara} from './model.js?v=29bdc2d1a761'

const f0=(v,d=0)=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:d,minimumFractionDigits:d})
export const COLSIS={ultralok:'#008477',zenith:'#ac5315',comet:'#f2ae1c',starmet:'#2f8fd8',veemet:'#cd003a',twinmet:'#7a4fd0',martillo:'#7d858c'}

// ---------- Ficha técnica de cada sistema ----------
export const INFO={...RIVALES,
  comet:{lema:'Sin martillo para máquinas pequeñas',piezas:['Diente reversible','Adaptador soldable','Retenedor elastomérico con pestaña'],
    bloqueo:'Retenedor elastomérico con pestaña que evita la pérdida del diente (D)',herramienta:'Destornillador',
    pasos:['Colocar el diente sobre la nariz','Girar el retenedor con el destornillador · listo'],
    pros:['Cambio en 2 pasos, sin martillo (D)','Diente reversible: dura más (D)','Contacto en la punta +30 % → menos deformación (D)','Protege adaptador y soldaduras del flujo de material (D)'],
    contras:['Solo máquinas de 1,5–15 t (D)','Retenedor de elastómero: revisar con calor o frío extremos (S)','Precio ≈1,5× el genérico (W)','Menos diseños (5) que VEEMET/STARMET (D)'],
    ideal:'Miniexcavadoras, minicargadoras y retros en obra urbana'},
  starmet:{lema:'El todoterreno: de 1 a 250 t',piezas:['Diente','Portadiente (adaptador)','Pasador sin martillo'],
    bloqueo:'Anclaje sin martillo con efecto de autoapriete del encaje (D)',herramienta:'Sin martillo · herramienta manual (S)',
    pasos:['Encajar el diente en el portadiente','Insertar y girar el anclaje · el encaje se autoaprieta al cargar'],
    pros:['Gama más amplia: construcción, minería, cargadoras y dragalinas (D)','Diseños específicos Coal (C) e Impacto (I) (D)','Excelente retención, evita la pérdida de dientes (D)','Autoafilable (D)'],
    contras:['Encaje convencional: menos área de contacto que la V de VEEMET (S)','Cambio algo más lento que VEEMET: 2 min/diente (W: el mercado sin martillo va de 45 s a 2 min)','Los finos compactados pueden dificultar sacar el anclaje: limpiar antes del cambio (W, patentes)','Precio ≈1,5× el diente genérico (W)'],
    ideal:'Flotas mixtas, carbón, trabajos de impacto'},
  veemet:{lema:'Nueva generación: encaje en V',piezas:['Diente autoafilable con vaciado inferior','Adaptador con nariz en V','Pasador reforzado','Wear cap con indicador'],
    bloqueo:'Anclaje sin martillo en 2 pasos con confirmación acústica (D)',herramienta:'Sin martillo · llave estándar (S)',
    pasos:['Insertar el pasador en el diente','Girar hasta oír el «clic» de confirmación'],
    pros:['Área de contacto +80 % y nariz 5 % más esbelta (D)','Pasador 52 % más resistente al doblado (D)','Vaciado inferior → mejor penetración toda la vida (D)','Tallas ≥190 compatibles con GET DETECTION (D)','Cambio de los más rápidos: 1,5 min/diente (W: 45 s–2 min en sistemas sin martillo comparables)'],
    contras:['Solo 15–250 t: no cubre miniexcavadoras ni grandes mineras (D)','Precio por diente ≈1,6× el genérico a martillo (W: el original cuesta 1,2–4× el de importación)','Requiere su herramienta y limpiar los finos del alojamiento (W, patentes)'],
    ideal:'Excavadoras y cargadoras de cantera y minería media'},
  twinmet:{lema:'Minería pesada: 3 piezas reversibles',piezas:['Diente reversible','Portadiente intermedio reversible','Nariz soldada / labio fundido','Anclaje dual sin martillo'],
    bloqueo:'Sistema de anclaje dual sin martillo (D)',herramienta:'Herramienta extractora MTG (D)',
    pasos:['Retirar el anclaje con la herramienta extractora','Cambiar o invertir el diente','Asegurar el anclaje · el intermedio se cambia a otro ritmo'],
    pros:['Diente e intermedio reversibles → más vida (D)','Nariz y encaje reforzados, grandes superficies de estabilización (D)','Labio fundido 4 % más delgado, 5 % más ligero, +19 % carga (D)','Solo cambias la pieza gastada (S)'],
    contras:['Solo 250–1000 t (D)','3 piezas: más referencias en stock (S)','Piezas pesadas: el cambio exige medios de elevación, 3 min/diente (W/S)','Precio ≈1,6× el genérico (W)'],
    ideal:'Excavadoras y palas mineras de gran tonelaje'},
  martillo:{lema:'Referencia convencional (no MTG)',piezas:['Diente','Adaptador','Pasador + retén de goma'],
    bloqueo:'Pasador introducido a golpe de maza (S)',herramienta:'Maza y botador',
    pasos:['Golpear el pasador para sacarlo','Cambiar el diente','Volver a golpear el pasador'],
    pros:['Pieza barata y universal: 1,5–4× más barata que la original (W)','No requiere herramienta específica (S)'],
    contras:['Golpear genera proyecciones: esquirlas clavadas en brazo e ingle en cambios de dientes (Queensland 2011 · W); riesgo ×10 (S)','Cambio lento: 10 min/diente (W: 3–5 min experto, 8–12 min con pasador agarrotado o resina)','El diente se redondea y pierde ~50 % de penetración (S)','Mayor riesgo de que el diente se suelte (S)'],
    ideal:'Solo como referencia de comparación'},
}

// ---------- Diagramas del mecanismo (sección lateral, numerada) ----------
const AC='#1b2a33'
function etiq(n,x,y,tx,ty){return `<g class="call"><path d="M${x} ${y}L${tx} ${ty}" stroke="#cd003a" stroke-width="1" fill="none"/><circle cx="${x}" cy="${y}" r="2.6" fill="#cd003a"/><circle cx="${tx}" cy="${ty}" r="9" fill="#cd003a"/><text x="${tx}" y="${ty+3.6}" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">${n}</text></g>`}
const DEFS=`<defs><linearGradient id="gAc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f3"/><stop offset=".5" stop-color="#b9c0c6"/><stop offset="1" stop-color="#7d868e"/></linearGradient>
 <linearGradient id="gAd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dde0"/><stop offset="1" stop-color="#6f777e"/></linearGradient>
 <linearGradient id="gLb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b545c"/><stop offset="1" stop-color="#262c31"/></linearGradient>
 <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="#5d666e" stroke-width="1"/></pattern>
 <marker id="fl" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#cd003a"/></marker></defs>`
export function mecanismoSVG(sis,dos=false){
  const grid=`<g stroke="#e7eaed" stroke-width=".6">${Array.from({length:23},(_,i)=>`<path d="M${i*20} 0V230"/>`).join('')}${Array.from({length:12},(_,i)=>`<path d="M0 ${i*20}H460"/>`).join('')}</g>`
  const lip=`<path d="M0 70h70v90H0z" fill="url(#gLb)"/><text x="10" y="178" font-size="9" fill="#5d666e">LABIO DEL CAZO</text>`
  let body='',calls=''
  if(RIVALES[sis]){
    const z=sis==='zenith'
    body=`<path d="M66 74H135L241 98V132L135 156H66Z" fill="url(#gAd)" stroke="#223244"/>
      <path d="M137 74H243L370 110V120L243 155H137L145 140L235 126V104L145 89Z" fill="url(#gAc)" stroke="#223244"/>
      <path d="M138 89L235 104V126L138 140" fill="none" stroke="#667789" stroke-dasharray="4 3"/>
      ${z?'<circle cx="181" cy="115" r="15" fill="#ee883f"/><path d="M172 115h18M149 93a39 39 0 0 1 64 0" fill="none" stroke="#343f4e" stroke-width="3"/>':'<path d="M181 66h24v22h-6v37h-12V88h-6z" fill="#008477"/>'}`
    return wrap(body,etiq(1,105,107,81,39)+etiq(2,189,z?115:72,231,32)+etiq(3,325,111,366,182),['Adaptador',z?'Pasador horizontal preinstalado':'Cierre integrado en la punta','Esquema orientativo sin escala'])
  }
  if(sis==='veemet'){
    body=`<path d="M70 82h60l120 22v22l-120 22H70z" fill="url(#gAd)" stroke="${AC}"/>
     <path d="M130 96l110 18-110 18z" fill="url(#hatch)" stroke="${AC}" stroke-dasharray="3 2"/>
     <path d="M126 78h110q28 6 96 34q4 3 0 6q-60 18-96 30l-34 6q-30-6-76-6z" fill="url(#gAc)" stroke="${AC}" stroke-width="1.2" opacity=".93"/>
     <path d="M130 96l110 18-110 18" fill="none" stroke="#cd003a" stroke-width="3"/>
     <path d="M250 150q30-8 60-28" fill="none" stroke="#cd003a" stroke-width="1.6" stroke-dasharray="4 3"/>
     <rect x="176" y="70" width="14" height="88" rx="4" fill="#ffd6df" stroke="${AC}"/>
     <path d="M183 60a10 10 0 1 1 9 6" fill="none" stroke="#cd003a" stroke-width="1.6" marker-end="url(#fl)"/>
     <g stroke="#cd003a" stroke-width="1.4" fill="none"><path d="M200 50q6 6 0 12M207 46q10 10 0 20"/></g><text x="214" y="58" font-size="10" font-weight="800" fill="#cd003a">«clic»</text>
     <path d="M86 140h58v18H86z" fill="#ffe9a8" stroke="${AC}"/><text x="90" y="152" font-size="8">WEAR CAP</text>`
    calls=etiq(1,200,111,232,195)+etiq(2,183,108,150,30)+etiq(3,300,112,360,60)+etiq(4,288,138,330,190)+etiq(5,109,158,100,205)
    return wrap(body,calls,['Encaje en V: área de contacto +80 %','Pasador reforzado (+52 % a flexión), cierre en 2 pasos con clic','Punta autoafilable','Vaciado inferior: perfil esbelto','Wear cap con indicador de desgaste'])
  }
  if(sis==='comet'){
    body=`<path d="M70 90h50l70 16v18l-70 16H70z" fill="url(#gAd)" stroke="${AC}"/>
     <path d="M118 84h90q40 10 110 30q-70 20-110 30h-90z" fill="url(#gAc)" stroke="${AC}" stroke-width="1.2" opacity=".93"/>
     <path d="M122 100q30 2 64 10M122 130q30-2 64-10" fill="none" stroke="#cd003a" stroke-width="3"/>
     <rect x="150" y="76" width="18" height="16" rx="3" fill="#2b2b2b"/><path d="M156 76v-10h6v10" fill="#2b2b2b"/>
     <g transform="translate(158 26) rotate(12)"><rect x="-4" y="0" width="8" height="34" fill="#cd003a"/><rect x="-7" y="-26" width="14" height="28" rx="4" fill="#202020"/></g>
     <path d="M178 40a14 14 0 1 1-6-12" fill="none" stroke="#cd003a" stroke-width="1.5" marker-end="url(#fl)"/>
     <path d="M290 98l18 16-18 16M300 98l18 16-18 16" fill="none" stroke="#9aa3aa" stroke-width="1.2"/>`
    calls=etiq(1,159,84,110,40)+etiq(2,150,110,140,190)+etiq(3,240,100,250,40)+etiq(4,305,114,380,170)
    return wrap(body,calls,['Retenedor elastomérico con pestaña · gira con destornillador','Contacto en la punta +30 %','Diente autoafilable y reversible','Perfil protegido del flujo de material'])
  }
  if(sis==='starmet'){
    body=`<path d="M70 84h56l100 20v26l-100 20H70z" fill="url(#gAd)" stroke="${AC}"/>
     <path d="M122 78h96q40 8 108 36q-68 26-108 36h-96z" fill="url(#gAc)" stroke="${AC}" stroke-width="1.2" opacity=".93"/>
     <path d="M126 96l96 12M126 138l96-12" fill="none" stroke="#cd003a" stroke-width="3"/>
     <circle cx="170" cy="117" r="14" fill="#ffd6df" stroke="${AC}"/><path d="M162 117h16M170 109v16" stroke="${AC}" stroke-width="2"/>
     <path d="M188 101a22 22 0 0 1 0 32" fill="none" stroke="#cd003a" stroke-width="1.6" marker-end="url(#fl)"/>
     <path d="M330 117h-36" stroke="#cd003a" stroke-width="2" marker-end="url(#fl)"/><text x="296" y="108" font-size="9" fill="#cd003a" font-weight="700">CARGA</text>
     <path d="M232 100l-14-6M232 134l-14 6" stroke="#cd003a" stroke-width="1.6" marker-end="url(#fl)"/>`
    calls=etiq(1,170,117,150,195)+etiq(2,200,104,220,40)+etiq(3,290,117,370,60)+etiq(4,96,96,96,40)
    return wrap(body,calls,['Anclaje sin martillo de giro','Autoapriete: la carga cierra el encaje','Diseños C (carbón), I (impacto), P, V, W…','Portadiente soldable o de esquina'])
  }
  if(sis==='twinmet'&&dos){
    body=`<path d="M66 74H148L270 101V129L148 156H66Z" fill="url(#gAd)" stroke="${AC}"/>
     <path d="M144 76H221Q258 81 368 110V120Q258 149 221 154H144L153 141L259 126V104L153 89Z" fill="url(#gAc)" stroke="${AC}"/>
     <path d="M145 88L261 104V126L145 142" stroke="#cd003a" fill="none" stroke-dasharray="4 3"/>
     <rect x="176" y="69" width="14" height="90" rx="4" fill="#ffd6df" stroke="${AC}"/>`
    return wrap(body,etiq(1,111,113,80,40)+etiq(2,182,89,217,32)+etiq(3,302,119,343,186),['Portadiente soldable','Pasador y retenedor','Punta reversible'])
  }
  if(sis==='twinmet'){
    body=`<path d="M60 70h40l40 20v50l-40 20H60z" fill="#5a636b" stroke="${AC}"/>
     <path d="M100 82h50l70 18v30l-70 18h-50z" fill="url(#gAd)" stroke="${AC}"/>
     <path d="M206 84h50q50 10 120 30q-70 22-120 32h-50z" fill="url(#gAc)" stroke="${AC}" stroke-width="1.2" opacity=".93"/>
     <rect x="128" y="74" width="12" height="82" rx="4" fill="#ffd6df" stroke="${AC}"/><rect x="232" y="78" width="12" height="74" rx="4" fill="#ffd6df" stroke="${AC}"/>
     <path d="M160 190a40 14 0 1 0 60 0" fill="none" stroke="#cd003a" stroke-width="1.5" marker-end="url(#fl)"/><text x="160" y="214" font-size="9" fill="#cd003a" font-weight="700">REVERSIBLE 180°</text>
     <path d="M300 190a40 14 0 1 0 60 0" fill="none" stroke="#cd003a" stroke-width="1.5" marker-end="url(#fl)"/>`
    calls=etiq(1,80,100,70,30)+etiq(2,175,115,180,40)+etiq(3,134,150,110,200)+etiq(4,310,114,390,60)
    return wrap(body,calls,['Nariz soldada o labio fundido TWINMET','Portadiente intermedio reversible','Anclaje dual sin martillo (2 cierres)','Diente reversible autoafilable'])
  }
  body=`<path d="M70 84h60l110 20v26l-110 20H70z" fill="url(#gAd)" stroke="${AC}"/>
   <path d="M126 80h96q30 6 90 34q-60 26-90 34l-96 2z" fill="url(#gAc)" stroke="${AC}" stroke-width="1.2" opacity=".93"/>
   <rect x="168" y="72" width="10" height="86" fill="#c9ced2" stroke="${AC}"/>
   <g transform="translate(173 22) rotate(-25)"><rect x="-4" y="0" width="8" height="40" fill="#8a5a2b"/><rect x="-18" y="-14" width="36" height="16" rx="2" fill="#444"/></g>
   <g stroke="#f2ae1c" stroke-width="1.6"><path d="M186 66l18-12M190 74l22-4M160 64l-16-14M182 60l4-18"/></g>
   <path d="M312 114q-20 18-60 26" fill="none" stroke="#9aa3aa" stroke-width="1.6"/><text x="250" y="170" font-size="9" fill="#7d858c">PUNTA QUE SE REDONDEA</text>`
  calls=etiq(1,173,58,120,30)+etiq(2,200,62,250,36)+etiq(3,300,118,370,70)
  return wrap(body,calls,['Pasador golpeado a maza','Proyecciones al golpear (GEN.2.2.1)','La punta se redondea y pierde penetración'])
  function wrap(b,cl,leyenda){
    return `<figure class="mec"><svg viewBox="0 0 460 230" role="img" aria-label="Sección del sistema ${SISTEMAS[sis].nombre}">${DEFS}${grid}${lip}${b}${cl}
      <text x="452" y="16" text-anchor="end" font-size="9" fill="#9aa3aa" letter-spacing="1">SECCIÓN LATERAL · ESQUEMA</text></svg>
      <figcaption><ol>${leyenda.map(t=>`<li>${t}</li>`).join('')}</ol></figcaption></figure>`
  }
}

// ---------- Comparativa de sistemas (barras normalizadas) ----------
const METS=[
  ['min','Cambio por diente',s=>s.min,v=>f0(v,1)+' min',true],
  ['riesgo','Riesgo de lesión en el cambio',(s,c,k)=>riesgoDiente(c,k)*1e4,v=>f0(v,2)+' / 10 000',true],
  ['perdida','Riesgo de perder el diente',s=>s.perdida*1e5,v=>f0(v,0)+' / 100 000 h',true],
  ['afilado','Penetración retenida al gastarse',s=>100*(1-s.afilado),v=>f0(v)+' %',false],
  ['prima','Precio por diente',s=>(s.prima-1)*100,v=>v?'+'+f0(v)+' %':'base',true],
]
export function comparativa(sel,validos,c){
  const ks=Object.keys(SISTEMAS)
  return `<div class="comp"><div class="comp-h"><span></span>${ks.map(k=>`<b style="--c:${COLSIS[k]}" class="${k===sel?'sel':''}${validos.includes(k)?'':' off'}">${SISTEMAS[k].nombre.replace('Pasador a martillo','Martillo')}</b>`).join('')}</div>
   ${METS.map(([id,nom,get,fmt,menos])=>{const vs=ks.map(k=>get(SISTEMAS[k],c,k)),mx=Math.max(...vs)
     const best=menos?Math.min(...vs):Math.max(...vs)
     return `<div class="comp-r"><span>${nom}<small>${menos?'menos es mejor':'más es mejor'}</small></span>${ks.map((k,i)=>`<div class="${k===sel?'sel':''}${validos.includes(k)?'':' off'}"><i style="width:${Math.max(4,vs[i]/mx*100)}%;background:${COLSIS[k]}"></i><em>${fmt(vs[i])}${vs[i]===best?' ★':''}</em></div>`).join('')}</div>`}).join('')}
   <div class="comp-r"><span>Máquinas<small>toneladas</small></span>${ks.map(k=>{const [a,b]=SISTEMAS[k].rango,l=x=>Math.log10(x)/3*100
     return `<div class="${k===sel?'sel':''}${validos.includes(k)?'':' off'}"><i class="rng" style="left:${l(a)}%;width:${l(b)-l(a)}%;background:${COLSIS[k]}"></i><em>${a}–${b} t</em></div>`}).join('')}</div></div>`
}

export function infografia(sis,c,validos){
  const dos=sis==='twinmet'&&tallaTwinmet(c.peso)==='TM1'
  const S=SISTEMAS[sis],I=dos?{...INFO.twinmet,lema:'TWINMET 1 para labio laminado de 140 mm',
    piezas:['Portadiente soldable','Punta reversible','Pasador y retenedor'],bloqueo:'Anclaje sin martillo',
    pasos:['Retirar el anclaje con la herramienta extractora','Cambiar o invertir el diente','Confirmar cierre y retención'],
    pros:['Sin adaptador intermedio','Punta reversible',INFO.twinmet.pros[1]],contras:['Requiere verificar el espesor del labio',INFO.twinmet.contras[2]]}:INFO[sis],tot=minutos(c)*c.n+6
  return `<article class="infog" style="--c:${COLSIS[sis]}">
   <header><div><span class="kick">${sis==='martillo'?'Referencia':RIVALES[sis]?'Competencia · '+(sis==='zenith'?'rango supuesto':'catálogo'):'Sistema MTG'} · ${S.rango[0]}–${S.rango[1]} t</span><h3>${S.nombre}</h3><p>${I.lema}</p></div>
    <div class="big"><b>${f0(minutos(c),1)}<small> min</small></b><span>por diente</span></div>
    <div class="big"><b>${f0(tot)}<small> min</small></b><span>cambio de ${c.n} dientes</span></div>
    <div class="big"><b>${f0(100*(1-S.afilado))}<small> %</small></b><span>penetración al final</span></div></header>
   <div class="infog-c">${mecanismoSVG(sis,dos)}
    <div class="infog-t">
     <div class="pc"><div class="pro"><h5>Ventajas</h5><ul>${I.pros.map(t=>`<li>${t}</li>`).join('')}</ul></div>
      <div class="con"><h5>Desventajas</h5><ul>${I.contras.map(t=>`<li>${t}</li>`).join('')}</ul></div></div>
     <dl class="ft"><dt>Piezas</dt><dd>${sis==='twinmet'?(dos?2:3)+' piezas · ':''}${I.piezas.join(' · ')}</dd><dt>Bloqueo</dt><dd>${I.bloqueo}</dd><dt>Herramienta</dt><dd>${I.herramienta}</dd><dt>Ideal para</dt><dd>${I.ideal}</dd></dl>
     <div class="pasos"><h5>Principio de cierre · consulta el manual</h5><ol>${I.pasos.map((t,i)=>`<li><b>${i+1}</b>${t}</li>`).join('')}</ol></div>
    </div></div>
   ${validos.includes(sis)?'':`<p class="alerta">No disponible para una máquina de ${f0(c.peso,1)} t.</p>`}
  </article>`
}

// ---------- Métricas por producto (en la máquina y terreno actuales) ----------
export function metricas(c,sis,k){
  const cc={...c,sistema:sis,diseno:k},d=diente(cc),S=SISTEMAS[sis]
  const vida=d.vida*c.umbral/100/Math.max(...reparto(c.n))
  const q=ciclo(cc,estado(cc),d),pasadas=Math.ceil(c.contenedor/q.ton),th=c.contenedor*3600/(q.seg*pasadas+c.relevo)
  const coste=d.coste*c.n+(minutos(cc)*c.n+6)/60*c.coste_hora
  const [nombre,pen,abr,imp]=DISENOS[sis][k]
  return {sis,k,nombre,pen,abr,imp,vida,th,ekt:coste/(vida*3600/q.base*c.contenedor/pasadas)*1000,enc:encaje(c,sis,k),penG:d.penF*(1-d.afilado)*100,
    precio:d.coste,rot:d.rotura*1e4,ok:sistemasPara(c.peso).includes(sis)&&disenosPara(sis,c.peso).includes(k),adv:advertencias(c,sis,k)}
}
export const todos=c=>Object.keys(DISENOS).flatMap(s=>Object.keys(DISENOS[s]).map(k=>metricas(c,s,k)))

// ---------- Arte del diente: vista lateral + planta, generada por diseño ----------
function forma(k){ // [longitud punta, ancho filo, grosor, tipo]
  if(/^(V|C|EP)$/.test(k))return {lp:1,wt:.18,t:.55,tipo:'v'}
  if(k==='W'||k==='T')return {lp:.9,wt:.2,t:.6,tipo:'w'}
  if(/^(EX|EXX|EHD|H|A|R)$/.test(k))return {lp:.55,wt:.95,t:.9,tipo:'ex'}
  if(/^(PR|ROCA)$/.test(k))return {lp:.75,wt:.45,t:.85,tipo:'pr'}
  if(k==='I')return {lp:.5,wt:.7,t:1,tipo:'pr'}
  if(k==='P'||k==='PEN'||k==='AP')return {lp:.85,wt:.4,t:.65,tipo:'pr'}
  if(k==='F')return {lp:.6,wt:1.25,t:.6,tipo:'f'}
  if(k==='L'||k==='EPL')return {lp:1.15,wt:.65,t:.6,tipo:'u'}
  return {lp:.7,wt:.8,t:.7,tipo:'u'}
}
let uid=0
export function dienteArte(sis,k,{w=360,cotas=false,oscuro=false}={}){
  const F=forma(k),id='da'+(uid++),col=COLSIS[sis],mtg=sis!=='martillo'&&!RIVALES[sis]
  const L=110+F.lp*70,X0=20,cav=70,H=26+F.t*20,yc=62
  // lateral: base rectangular (cavidad), punta que converge; vaciado inferior en MTG
  const xt=X0+L,ytop=yc-H/2,ybot=yc+H/2,tipH=sis==='martillo'?9:3
  const side=`M${X0} ${ytop}H${X0+cav}Q${X0+cav+L*.35} ${ytop+2} ${xt} ${yc-tipH}V${yc+tipH/2}`+
    (mtg?`Q${X0+cav+L*.5} ${ybot-2} ${X0+cav+20} ${ybot-6}Q${X0+cav} ${ybot} ${X0+cav-10} ${ybot}`:`Q${X0+cav+L*.4} ${ybot} ${X0+cav} ${ybot}`)+`H${X0}z`
  // planta
  const pw=30+F.t*8,py=168,wt=10+F.wt*30,xb=X0+cav+10
  let plan
  if(F.tipo==='v')plan=`M${X0} ${py-pw}H${xb}L${xt} ${py-3}V${py+3}L${xb} ${py+pw}H${X0}z`
  else if(F.tipo==='w')plan=`M${X0} ${py-pw}H${xb}L${xt} ${py-pw*.55}L${xt-18} ${py}L${xt} ${py+pw*.55}L${xb} ${py+pw}H${X0}z`
  else plan=`M${X0} ${py-pw}H${xb}L${xt} ${py-wt/2}V${py+wt/2}L${xb} ${py+pw}H${X0}z`
  const fg=oscuro?'#cfd6dc':'#1b2a33',dim=oscuro?'#8fa0ad':'#9aa3aa'
  return `<svg class="arte" viewBox="0 0 ${xt+40} 215" width="${w}" role="img" aria-label="Diente ${k}">
   <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".45" stop-color="#bfc6cc"/><stop offset="1" stop-color="#6c757c"/></linearGradient>
    <linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b949b"/><stop offset=".5" stop-color="#e9ecee"/><stop offset="1" stop-color="#8b949b"/></linearGradient></defs>
   <ellipse cx="${(X0+xt)/2}" cy="${ybot+10}" rx="${L*.55}" ry="5" fill="#000" opacity=".18"/>
   <path d="${side}" fill="url(#${id}s)" stroke="${fg}" stroke-width="1.1"/>
   <path d="M${X0} ${ytop+6}H${X0+cav-12}l10 ${H/2-6}-10 ${H/2-6}H${X0}" fill="none" stroke="${dim}" stroke-dasharray="3 2"/>
   <circle cx="${X0+cav*.6}" cy="${yc}" r="5" fill="${oscuro?'#20262b':'#fff'}" stroke="${fg}"/>
   ${mtg?`<path d="M${X0+cav+14} ${ytop+5}Q${X0+cav+L*.4} ${ytop+8} ${xt-16} ${yc-6}" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/>
     <path d="M${X0+cav+24} ${ybot-9}Q${X0+cav+L*.45} ${ybot-10} ${xt-24} ${yc+4}" fill="none" stroke="${col}" stroke-width="2"/>`:''}
   <rect x="${X0}" y="${ytop}" width="5" height="${H}" fill="${col}"/>
   <path d="${plan}" fill="url(#${id}p)" stroke="${fg}" stroke-width="1.1"/>
   <path d="M${X0} ${py}H${xt+8}" stroke="${dim}" stroke-dasharray="6 2 1 2" stroke-width=".7"/>
   <rect x="${X0}" y="${py-pw}" width="5" height="${pw*2}" fill="${col}"/>
   ${cotas?`<g font-size="9" fill="${dim}" stroke="${dim}" stroke-width=".7"><path d="M${X0} 12H${xt}M${X0} 8v8M${xt} 8v8"/><text x="${(X0+xt)/2}" y="9" stroke="none" text-anchor="middle">L ∝ penetración</text>
     <path d="M${xt+14} ${py-wt/2}V${py+wt/2}M${xt+10} ${py-wt/2}h8M${xt+10} ${py+wt/2}h8"/><text x="${xt+20}" y="${py+3}" stroke="none">filo</text>
     <path d="M${xt+14} ${ytop}V${ybot}M${xt+10} ${ytop}h8M${xt+10} ${ybot}h8"/><text x="${xt+20}" y="${yc+3}" stroke="none">H</text></g>
     <text x="${X0}" y="${ybot+22}" font-size="9" fill="${dim}" letter-spacing="1">LATERAL${mtg&&!RIVALES[sis]?' · VACIADO INFERIOR':''}</text><text x="${X0}" y="212" font-size="9" fill="${dim}" letter-spacing="1">PLANTA</text>`:''}
  </svg>`
}

// ---------- Radar P/A/I con la exigencia del terreno superpuesta ----------
export function radar(p,a,i,T,{oscuro=false,col='#cd003a'}={}){
  const R=58,cx=80,cy=74,ang=[-90,30,150].map(g=>g*Math.PI/180),pt=(v,j)=>[cx+Math.cos(ang[j])*R*v/4,cy+Math.sin(ang[j])*R*v/4]
  const pol=vs=>vs.map((v,j)=>pt(v,j).join(',')).join(' ')
  const ln=oscuro?'#3d474f':'#dde1e4',tx=oscuro?'#cfd6dc':'#1b2a33'
  return `<svg class="radar" viewBox="-39 0 238 145" role="img" aria-label="Penetración ${p}, abrasión ${a}, impacto ${i} de 4">
   ${[1,2,3,4].map(v=>`<polygon points="${pol([v,v,v])}" fill="none" stroke="${ln}"/>`).join('')}
   ${[0,1,2].map(j=>`<path d="M${cx} ${cy}L${pt(4,j).join(' ')}" stroke="${ln}"/>`).join('')}
   ${T?`<polygon points="${pol([T.pen,T.abr,T.imp])}" fill="none" stroke="${tx}" stroke-dasharray="4 3" stroke-width="1.2"/>`:''}
   <polygon points="${pol([p,a,i])}" fill="${col}" fill-opacity=".28" stroke="${col}" stroke-width="2"/>
   ${[p,a,i].map((v,j)=>`<circle cx="${pt(v,j)[0]}" cy="${pt(v,j)[1]}" r="3" fill="${col}"/>`).join('')}
   <g font-size="10" font-weight="700" fill="${tx}" text-anchor="middle"><text x="${cx}" y="10">Penetración ${p}</text><text x="${cx+62}" y="${cy+46}">Abrasión ${a}</text><text x="${cx-62}" y="${cy+46}">Impacto ${i}</text></g></svg>`
}

// ---------- Mapa de posicionamiento ----------
export const EJES={
  abr:['Durabilidad (abrasión)',m=>m.abr,v=>f0(v,1)+'/4',[0,4]],
  pen:['Penetración',m=>m.pen,v=>f0(v,1)+'/4',[0,4]],
  imp:['Resistencia al impacto',m=>m.imp,v=>f0(v,1)+'/4',[0,4]],
  vida:['Vida del juego (h)',m=>m.vida,v=>f0(v)+' h'],
  ekt:['Coste por 1000 t (€)',m=>m.ekt,v=>f0(v,1)+' €',null,true],
  penG:['Penetración gastado (%)',m=>m.penG,v=>f0(v)+' %'],
  enc:['Encaje con el terreno',m=>m.enc,v=>f0(v)+'/100',[0,100]],
  th:['Producción (t/h)',m=>m.th,v=>f0(v)+' t/h'],
}
export function mapaSVG(items,ex,ey,{sel,T,soloOk}){
  const W=900,H=500,ml=72,mr=20,mt=24,mb=56,iw=W-ml-mr,ih=H-mt-mb
  const vis=items.filter(m=>!soloOk||m.ok)
  const rango=e=>{const E=EJES[e];if(E[3]){const [a,b]=E[3],p=(b-a)*.06;return [a-p,b+p]}const vs=vis.map(E[1]);let a=Math.min(...vs),b=Math.max(...vs);const p=(b-a)*.08||1;return [Math.max(0,a-p),b+p]}
  const [x0,x1]=rango(ex),[y0,y1]=rango(ey),sx=v=>ml+(v-x0)/(x1-x0)*iw,sy=v=>mt+ih-(v-y0)/(y1-y0)*ih
  // separar puntos coincidentes en un pequeño círculo
  const grupos={};for(const m of vis){const key=Math.round(sx(EJES[ex][1](m)))+','+Math.round(sy(EJES[ey][1](m)));(grupos[key]??=[]).push(m)}
  // girasol: cada punto del grupo en espiral de ángulo áureo (sin solaparse)
  const pts=[];for(const g of Object.values(grupos)){g.sort((a,b)=>(b.sis+b.k===sel)-(a.sis+a.k===sel)||a.sis.localeCompare(b.sis))
    g.forEach((m,i)=>{const a=i*2.39996,r=g.length>1?13*Math.sqrt(i+.35):0
    pts.push([m,sx(EJES[ex][1](m))+Math.cos(a)*r,sy(EJES[ey][1](m))+Math.sin(a)*r])})}
  // relajación: separa puntos que se tocan (ejes continuos)
  for(let it=0;it<60;it++){let mov=0
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const A=pts[i],B=pts[j],dx=B[1]-A[1],dy=B[2]-A[2],d=Math.hypot(dx,dy)||.01
      if(d<23){const k=(23-d)/2/d;A[1]-=dx*k;A[2]-=dy*k;B[1]+=dx*k;B[2]+=dy*k;mov++}}
    if(!mov)break}
  for(const P of pts){P[1]=Math.min(ml+iw-6,Math.max(ml+6,P[1]));P[2]=Math.min(mt+ih-6,Math.max(mt+6,P[2]))}
  const ticks=(a,b)=>{const st=niceStep((b-a)/5),out=[];for(let v=Math.max(0,Math.ceil(a/st)*st);v<=b+1e-9;v+=st)out.push(+v.toFixed(6));return out}
  const cxm=(x0+x1)/2,cym=(y0+y1)/2,mx=!!EJES[ex][4],my=!!EJES[ey][4],nm=e=>EJES[e][0].split(' (')[0].toLowerCase()
  let s=`<svg viewBox="0 0 ${W} ${H}" class="mapa-svg" role="img" aria-label="Mapa de posicionamiento: ${EJES[ex][0]} frente a ${EJES[ey][0]}">
   <rect x="${ml}" y="${mt}" width="${iw}" height="${ih}" fill="#fbfbfc" stroke="#d5d7d9"/>
   <rect x="${mx?ml:sx(cxm)}" y="${my?sy(cym):mt}" width="${mx?sx(cxm)-ml:ml+iw-sx(cxm)}" height="${my?mt+ih-sy(cym):sy(cym)-mt}" fill="#cd003a" opacity=".05"/>
   ${ticks(x0,x1).map(v=>`<path d="M${sx(v)} ${mt}V${mt+ih}" stroke="#eceef0"/><text x="${sx(v)}" y="${mt+ih+16}" text-anchor="middle" class="tk">${EJES[ex][2](v)}</text>`).join('')}
   ${ticks(y0,y1).map(v=>`<path d="M${ml} ${sy(v)}H${ml+iw}" stroke="#eceef0"/><text x="${ml-8}" y="${sy(v)+4}" text-anchor="end" class="tk">${EJES[ey][2](v)}</text>`).join('')}
   <path d="M${sx(cxm)} ${mt}V${mt+ih}M${ml} ${sy(cym)}H${ml+iw}" stroke="#b9bec3" stroke-dasharray="5 4"/>
   <text x="${mx?ml+8:ml+iw-8}" y="${my?sy(cym)+16:mt+16}" text-anchor="${mx?'start':'end'}" class="q">★ Zona óptima: ${mx?'menos':'más'} ${nm(ex)} · ${my?'menos':'más'} ${nm(ey)}</text>
   <text x="${ml+iw/2}" y="${H-12}" text-anchor="middle" class="ax">${EJES[ex][0]} →</text>
   <text transform="translate(16 ${mt+ih/2}) rotate(-90)" text-anchor="middle" class="ax">${EJES[ey][0]} →</text>`
  const ejeT={pen:'pen',abr:'abr',imp:'imp'}
  if(T&&ejeT[ex]&&ejeT[ey])s+=`<g class="obj"><circle cx="${sx(T[ex])}" cy="${sy(T[ey])}" r="16" fill="none" stroke="#202020" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M${sx(T[ex])-22} ${sy(T[ey])}h44M${sx(T[ex])} ${sy(T[ey])-22}v44" stroke="#202020" stroke-width=".8"/>
    <text x="${sx(T[ex])+(sx(T[ex])>ml+iw*.7?-20:20)}" y="${sy(T[ey])-20}" text-anchor="${sx(T[ex])>ml+iw*.7?'end':'start'}" class="tk" style="font-weight:800;fill:#202020">Lo que pide ${T.nombre.toLowerCase()}</text></g>`
  pts.sort((a,b)=>(a[0].sis+a[0].k===sel)-(b[0].sis+b[0].k===sel))
  for(const [m,x,y] of pts){const on=m.sis+m.k===sel,c=COLSIS[m.sis]
    s+=`<g class="pt${on?' on':''}${m.ok?'':' no'}${m.adv.length?' malo':''}" data-sis="${m.sis}" data-k="${m.k}" tabindex="0" role="button" aria-label="${m.sis.toUpperCase()} ${m.k} ${m.nombre}">
     <title>${m.sis==='martillo'?'Martillo':m.sis.toUpperCase()} ${m.k} · ${m.nombre}\n${EJES[ex][0]}: ${EJES[ex][2](EJES[ex][1](m))}\n${EJES[ey][0]}: ${EJES[ey][2](EJES[ey][1](m))}\nVida ${f0(m.vida)} h · ${f0(m.ekt,1)} €/1000 t · encaje ${m.enc}${m.ok?'':'\n(no compatible con esta máquina)'}</title>
     ${on?`<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="${c}" stroke-width="2"><animate attributeName="r" values="13;19;13" dur="2s" repeatCount="indefinite"/></circle>`:''}
     <circle cx="${x}" cy="${y}" r="${on?13:10.5}" fill="${m.ok?c:'#fff'}" stroke="${m.ok?'#fff':c}" stroke-width="${m.ok?1.5:2}"/>
     <text x="${x}" y="${y+3.2}" text-anchor="middle" class="lb${m.ok?'':' h'}" style="font-size:${m.k.length>2?7.5:m.k.length>1?8.5:10}px">${m.k}</text>
     ${on?`<text x="${x}" y="${y-20}" text-anchor="middle" class="sel-lb">${m.sis==='martillo'?'Martillo':m.sis.toUpperCase()} ${m.k} · equipado</text>`:''}</g>`}
  return s+'</svg>'
}
function niceStep(r){const p=10**Math.floor(Math.log10(r)),n=r/p;return (n<1.5?1:n<3?2:n<7?5:10)*p}

// Estilo plano (blueprint): fondo azul marino, línea clara, cuadrícula y tramas de distinta
// orientación y densidad. Esquema de montaje del paso 5, guía de talla y cazo isométrico.
// Solo dibuja: no calcula el modelo.
export const BP={fondo:'#0c2a4d',fino:'#174070',grueso:'#22548a',linea:'#dcefff',tenue:'#8fb8de',rojo:'#ff5d7e',ambar:'#ffc857',cian:'#72f0d2'}
const esc=x=>String(x??'').replace(/[<>"'&]/g,k=>'&#'+k.charCodeAt(0)+';')
const r1=v=>Math.round(v*10)/10

// Definiciones compartidas. p = prefijo único por dibujo (varios SVG en la misma página).
export function bpDefs(p,{paso=10}={}){
  const L=BP.linea,raya=(id,s,ang,col=L,w=.8,op=.6)=>`<pattern id="${p}${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})"><path d="M0 0V${s}" stroke="${col}" stroke-width="${w}" opacity="${op}"/></pattern>`
  const punto=(id,s,r,col=L,op=.7)=>`<pattern id="${p}${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="${col}" opacity="${op}"/></pattern>`
  return `<defs>
  <pattern id="${p}gf" width="${paso}" height="${paso}" patternUnits="userSpaceOnUse"><path d="M${paso} 0H0V${paso}" fill="none" stroke="${BP.fino}" stroke-width=".7"/></pattern>
  <pattern id="${p}g" width="${paso*5}" height="${paso*5}" patternUnits="userSpaceOnUse"><rect width="${paso*5}" height="${paso*5}" fill="url(#${p}gf)"/><path d="M${paso*5} 0H0V${paso*5}" fill="none" stroke="${BP.grueso}" stroke-width="1"/></pattern>
  ${raya('h45',7,45)}${raya('h135',4,-45,L,.7,.55)}${raya('h0',3.2,90,L,.6,.5)}${raya('h90',5,0,L,.6,.45)}
  <pattern id="${p}hx" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7M0 0H7" stroke="${L}" stroke-width=".7" opacity=".5"/></pattern>
  ${punto('d',6,.9)}${punto('dd',3,.65,L,.75)}${punto('dc',4,.9,BP.cian,.8)}
  ${raya('hr',4,35,BP.rojo,1,.75)}${raya('hrd',2.6,35,BP.rojo,.9,.85)}${raya('ha',4,-35,BP.ambar,1,.8)}${raya('hc',4,60,BP.cian,.9,.7)}
  <marker id="${p}fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${BP.tenue}"/></marker>
 </defs>`
}
// Línea de cota con flechas y texto
export const cota=(p,x1,y1,x2,y2,t,dy=-6)=>`<g class="bpCota"><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${BP.tenue}" stroke-width="1" marker-start="url(#${p}fl)" marker-end="url(#${p}fl)"/><text x="${r1((x1+x2)/2)}" y="${r1((y1+y2)/2+dy)}" text-anchor="middle" class="bpT bpS">${esc(t)}</text></g>`
// Cajetín del plano
export const cajetin=(x,y,w,filas)=>`<g class="bpCaj"><rect x="${x}" y="${y}" width="${w}" height="${filas.length*14+6}" fill="${BP.fondo}" stroke="${BP.linea}" stroke-width="1"/>${filas.map((f,i)=>`${i?`<path d="M${x} ${y+i*14+3}H${x+w}" stroke="${BP.tenue}" stroke-width=".6"/>`:''}<text x="${x+6}" y="${y+i*14+14}" class="bpT ${i?'bpS':''}">${esc(f)}</text>`).join('')}</g>`

// ---------- esquema de montaje y desmontaje (paso 5) ----------
// Texto por sistema: cierre y gesto de desmontaje. Conceptual, no sustituye al manual.
export const CIERRE={
  comet:['Retenedor elastomérico','Haz palanca en el retenedor con un destornillador.'],
  starmet:['Pasador de autoapriete','Libera el pasador con la herramienta, sin golpes.'],
  veemet:['Pasador en V','Gira el pasador con la herramienta de MTG hasta notar y oír que se libera.'],
  twinmet:['Cierre TWINMET','Libera el cierre de la punta y, si lo hay, el del intermedio.'],
  martillo:['Pasador a martillo','Saca el pasador a golpes. Riesgo de proyecciones: protege a quien mira.'],
}
const cierre=s=>CIERRE[s]||['Cierre del fabricante','Libera el cierre siguiendo el manual del fabricante.']
export function montajeSVG(p,{sistema,nombre,diseno,talla,sensor}){
  const [pinNom]=cierre(sistema),L=BP.linea
  return `<svg class="montajeSVG" viewBox="0 0 900 340" role="img" aria-label="Esquema de montaje de ${esc(nombre)}: cazo, labio, adaptador, nariz, diente y cierre">${bpDefs(p)}
  <rect width="900" height="340" fill="${BP.fondo}"/><rect width="900" height="340" fill="url(#${p}g)"/>
  <path d="M20 197H880" stroke="${BP.tenue}" stroke-width=".8" stroke-dasharray="22 4 3 4"/>
  <g stroke="${L}" stroke-width="1.6" stroke-linejoin="round">
   <path d="M26 44Q14 207 128 222H270V184H145Q66 172 70 44Z" fill="url(#${p}h45)"/>
   <path d="M34 60Q30 196 128 212" fill="none" stroke-width=".8" stroke-dasharray="3 3"/>
   <path d="M158 178H327V222H146Z" fill="url(#${p}hx)"/>
   ${[178,206,234,262,290].map(x=>`<circle cx="${x}" cy="200" r="2.4" fill="none" stroke-width="1"/>`).join('')}
   <path d="M254 155H404L434 168V226L404 237H254L235 225H335V176H235Z" fill="url(#${p}h135)"/>
   <path d="M246 165L266 155M246 228L262 237" stroke-width=".8"/>
   <g class="nariz"><path d="M406 160L565 184V209L406 234Z" fill="url(#${p}dd)" stroke="${BP.cian}"/><path d="M406 160L565 184V209L406 234Z" fill="none" stroke="${BP.cian}" stroke-width="3" opacity="0" class="brillo"/></g>
   <path d="M403 159V235" stroke-dasharray="4 4" stroke-width="1.2"/>
   <circle cx="470" cy="197" r="13" fill="${BP.fondo}" stroke-width="1.4"/><path d="M462 197h16M470 189v16" stroke-width=".7"/>
  </g>
  <g class="pt" stroke="${BP.rojo}" stroke-width="1.8" stroke-linejoin="round">
   <path d="M407 131L560 143Q610 148 721 191V205L564 249L407 258V236L568 211V182L407 157Z" fill="url(#${p}hr)"/>
   <path d="M640 158Q690 176 721 191V205L680 216Z" fill="url(#${p}hrd)" stroke-width="1"/>
   <path d="M415 148L540 158L612 175" fill="none" stroke-width="1" stroke-dasharray="5 3"/>
   <circle cx="470" cy="144" r="5" fill="${BP.fondo}" stroke-width="1.2"/><circle cx="470" cy="247" r="5" fill="${BP.fondo}" stroke-width="1.2"/>
   <g stroke="${BP.tenue}" stroke-width="1" fill="none"><path d="M644 171L685 113H737"/><path d="M535 213L568 285H626"/></g>
   <text x="738" y="108" text-anchor="end" class="bpT">DIENTE ${esc(diseno||'')}</text><text x="632" y="289" class="bpT bpS">CAVIDAD</text>
   ${cota(p,407,302,721,302,'LONGITUD DE LA PUNTA')}
  </g>
  <g class="pin" stroke="${BP.ambar}" stroke-width="1.6"><rect x="461" y="126" width="18" height="136" rx="6" fill="url(#${p}ha)"/><path d="M458 138h24M458 250h24" stroke-width="1"/><path d="M470 126V100" stroke="${BP.tenue}" stroke-width="1"/><text x="470" y="91" text-anchor="middle" class="bpT" style="fill:${BP.ambar}">${esc(pinNom.toUpperCase())}</text></g>
  <g stroke="${BP.tenue}" fill="none" stroke-width="1"><path d="M45 94H115"/><path d="M185 222V284H138"/><path d="M315 166V112"/><path d="M443 222V284H407"/></g>
  <text x="120" y="98" class="bpT">CAZO</text><text x="132" y="288" text-anchor="end" class="bpT">LABIO</text><text x="315" y="104" text-anchor="middle" class="bpT">ADAPTADOR</text><text x="400" y="288" text-anchor="end" class="bpT" style="fill:${BP.cian}">NARIZ</text>
  ${sensor?`<g class="sens"><circle cx="506" cy="197" r="7" fill="url(#${p}dc)" stroke="${BP.cian}" stroke-width="2"/><path d="M506 188L528 60H600" fill="none" stroke="${BP.cian}" stroke-dasharray="4 3" stroke-width="1.2"/><text x="604" y="64" class="bpT" style="fill:${BP.cian}">SENSOR MFS</text></g>`:''}
  <g class="aviso"><text x="610" y="40" class="bpT bpS" style="fill:${BP.cian}">QUEDA A LA VISTA: NARIZ DEL ADAPTADOR</text><text x="610" y="54" class="bpT bpS">REVISA SU DESGASTE ANTES DE MONTAR</text></g>
  <g class="leyenda" transform="translate(24 300)">${[['h45','Cazo'],['hx','Labio'],['h135','Adaptador'],['dd','Nariz'],['hr','Punta'],['ha','Cierre']].map(([k,t],i)=>`<g transform="translate(${i*58} 0)"><rect width="14" height="14" fill="url(#${p}${k})" stroke="${k==='hr'?BP.rojo:k==='ha'?BP.ambar:k==='dd'?BP.cian:L}"/><text x="18" y="11" class="bpT bpS">${t}</text></g>`).join('')}</g>
  ${cajetin(96,10,170,['MTG · '+(nombre||'').toUpperCase()+(talla?' · T'+talla:''),'ESQUEMA DE MONTAJE','SIN ESCALA · CONCEPTUAL'])}
 </svg>`
}
export const PASOS_MONTAJE=s=>{const [pin,gesto]=cierre(s);return {
  desmontar:[['Asegura la máquina','Cazo apoyado en el suelo, motor parado y bloqueo puesto.'],['Retira el cierre',gesto],['Saca la punta','Desliza la punta hacia delante: se suelta de la nariz.'],['Revisa la nariz','Comprueba desgaste y grietas antes de poner una punta nueva.']],
  montar:[['Limpia la nariz','Quita tierra y restos de la cavidad y de la nariz.'],['Encaja la punta','Empújala sobre la nariz hasta el tope.'],['Coloca el cierre',pin+': inserta y confirma que queda trabado.'],['Comprueba','Tira de la punta con la mano: no debe moverse.']]}}

// ---------- guía de talla ----------
export const GAMAS_TALLA={
  twinmet:{fuente:'Catálogo Minería MTG',items:[['TM1',250,400],['TM3',350,500],['TM5',450,700],['TM7',650,1000]]},
  comet:{fuente:'Orientativo: confirma con MTG',items:[['5',1.5,5],['8',4,8],['10',7,11],['15',10,15]]},
}
export function guiaTalla({sistema,peso,talla,sugerida,nombre,maquina}){
  const g=GAMAS_TALLA[sistema]
  let escala=''
  if(g){
    const lo=Math.min(...g.items.map(x=>x[1])),hi=Math.max(...g.items.map(x=>x[2])),X=v=>8+(v-lo)/(hi-lo)*284
    const pm=Math.max(lo,Math.min(hi,peso))
    escala=`<svg class="tallaEscala" viewBox="0 0 300 ${30+g.items.length*16}" role="img" aria-label="Tallas por peso de máquina">
    ${g.items.map(([t,a,b],i)=>`<g class="tallaFila${String(t)===String(sugerida)?' sug':''}"><rect x="${r1(X(a))}" y="${8+i*16}" width="${r1(X(b)-X(a))}" height="12" rx="3"/><text x="${r1(X(a)+4)}" y="${18+i*16}">${t} · ${a}–${b} t</text></g>`).join('')}
    <path d="M${r1(X(pm))} 2V${14+g.items.length*16}" stroke="#cd003a" stroke-width="2"/><text x="${r1(Math.min(250,Math.max(30,X(pm))))}" y="${27+g.items.length*16}" text-anchor="middle" class="tallaMaq">${esc(maquina)} · ${String(peso).replace('.',',')} t</text></svg>`
  }
  const chips=g?g.items.filter(([,a,b])=>peso>=a&&peso<=b).map(([t])=>`<button type="button" class="usaTalla" data-talla="${t}"${String(t)===String(talla)?' aria-pressed="true"':''}>Usar ${t}</button>`).join(''):''
  return `<div class="tallaGuia"><div class="tgTxt"><h4>¿Qué talla pongo?</h4>
  <ol><li><b>Mira la pieza.</b> El código va grabado en el lateral de la punta y del adaptador (dibujo).</li><li><b>Busca un pedido anterior.</b> La talla aparece en la referencia de la factura o del albarán.</li><li><b>Pregunta a MTG</b> con el modelo exacto de máquina y de cazo.</li></ol>
  ${g?`<p><b>Por peso de máquina</b> (${esc(g.fuente)}). ${chips?'Encaja con':'Ninguna gama cubre'} ${esc(maquina)}:</p>${escala}<div class="tgChips">${chips}</div>`:`<p>En ${esc(nombre)} la talla no se deduce del peso: depende del brazo, del cazo y del labio.</p>`}
  <p class="tgNota">¿No la sabes? Deja <b>Pendiente</b>. El cálculo de rendimiento no cambia; la talla solo hace falta para el sensor MFS y para pedir piezas.</p></div>
  <svg class="tgDib" viewBox="0 0 220 130" role="img" aria-label="Dónde está grabado el código">${bpDefs('tg')}<rect width="220" height="130" rx="6" fill="${BP.fondo}"/><rect width="220" height="130" rx="6" fill="url(#tgg)"/>
   <path d="M14 46H92L110 58V84L92 96H14Z" fill="url(#tgh135)" stroke="${BP.linea}" stroke-width="1.4"/>
   <path d="M92 38L150 44Q172 48 206 66V76L152 98L92 104V92L150 82V60L92 52Z" fill="url(#tghr)" stroke="${BP.rojo}" stroke-width="1.5"/>
   <rect x="112" y="64" width="30" height="13" rx="2" fill="${BP.fondo}" stroke="${BP.ambar}" stroke-width="1.2"/><text x="127" y="74" text-anchor="middle" font-size="8" font-weight="800" fill="${BP.ambar}">${esc(talla||'Nº')}</text>
   <rect x="32" y="64" width="34" height="13" rx="2" fill="${BP.fondo}" stroke="${BP.ambar}" stroke-width="1.2"/><text x="49" y="74" text-anchor="middle" font-size="8" font-weight="800" fill="${BP.ambar}">${esc(talla||'Nº')}</text>
   <path d="M127 64L140 22H170M49 64L40 22H18" fill="none" stroke="${BP.tenue}"/><text x="172" y="25" class="bpT bpS">PUNTA</text><text x="16" y="17" class="bpT bpS">ADAPTADOR</text>
   <text x="110" y="122" text-anchor="middle" class="bpT bpS">CÓDIGO GRABADO = TALLA</text></svg></div>`
}

// ---------- cazo isométrico ----------
export function cazoIso({n,aviso,cazo,ancho,protecciones,sel}){
  const p='ci',W=170,k=.866,ox=64,oy=128
  const P=(x,y,z)=>[r1(ox+(x-y)*k),r1(oy+(x+y)*.5-z)],pt=a=>a.map(q=>P(...q).join(' ')).join(' L')
  const perfil=[[0,0],[40,-6],[68,6],[84,36],[80,66],[60,90],[22,80]] // (fondo d, altura z) del lateral
  const at=(x,[d,z])=>[x,-d,z]
  const lado=x=>'M'+pt(perfil.map(q=>at(x,q)))+'Z'
  let s=`<svg class="cazoIso" viewBox="0 0 310 280" role="img" aria-label="Cazo en perspectiva isométrica con ${n} dientes">${bpDefs(p,{paso:12})}<rect width="310" height="280" rx="8" fill="${BP.fondo}"/><rect width="310" height="280" rx="8" fill="url(#${p}g)"/>`
  s+=`<g stroke="${BP.linea}" stroke-width="1.3" stroke-linejoin="round">`
  s+=`<path d="${lado(0)}" fill="url(#${p}dd)"/>`
  const tramas=['h90','h0','h135','h45','hx','d']
  for(let i=perfil.length-2;i>=0;i--){const a=perfil[i],b=perfil[i+1]
    s+=`<path d="M${pt([at(0,a),at(0,b),at(W,b),at(W,a)])}Z" fill="${BP.fondo}"/><path d="M${pt([at(0,a),at(0,b),at(W,b),at(W,a)])}Z" fill="url(#${p}${tramas[i]})"/>`}
  // orejetas de articulación
  for(const x of [W*.28,W*.72]){const [cx,cy]=P(x,-62,96);s+=`<path d="M${pt([[x-9,-50,86],[x-9,-74,92],[x+9,-74,92],[x+9,-50,86]])}Z" fill="url(#${p}h45)"/><ellipse cx="${cx}" cy="${cy-4}" rx="7" ry="5" fill="${BP.fondo}"/><ellipse cx="${cx}" cy="${cy-4}" rx="3" ry="2" fill="${BP.linea}"/>`}
  s+=`<path d="${lado(W)}" fill="${BP.fondo}"/><path d="${lado(W)}" fill="url(#${p}hx)"/>`
  s+=`<path d="M${pt([[W,-10,6],[W,-38,0],[W,-62,8]])}" fill="none" stroke-width="2.4" stroke="${BP.tenue}"/>` // placa de desgaste lateral
  // labio
  s+=`<path d="M${pt([[0,0,0],[0,10,0],[W,10,0],[W,0,0]])}Z" fill="url(#${p}h135)"/><path d="M${pt([[W,0,0],[W,10,0],[W,10,-6],[W,0,-6]])}Z" fill="url(#${p}dd)"/><path d="M${pt([[0,10,0],[0,10,-6],[W,10,-6],[W,10,0]])}Z" fill="url(#${p}h0)"/>`
  if(protecciones)for(let i=0;i<n-1;i++){const x=W*(i+1)/n;s+=`<path d="M${pt([[x-5,2,0],[x-5,12,0],[x+5,12,0],[x+5,2,0]])}Z" fill="url(#${p}ha)" stroke="${BP.ambar}"/>`}
  s+='</g>'
  const col=aviso?BP.rojo:BP.linea,ft=aviso?'hr':'h45'
  for(let i=0;i<n;i++){const x=W*(i+.5)/n,w=Math.min(12,W/n*.38)
    s+=`<g stroke="${col}" stroke-width="1.2" stroke-linejoin="round"><path d="M${pt([[x-w,0,1],[x-w,14,1],[x+w,14,1],[x+w,0,1]])}Z" fill="url(#${p}h135)" stroke="${BP.linea}"/>
    <path d="M${pt([[x-w,14,2],[x-w*.5,48,-2],[x+w*.5,48,-2],[x+w,14,2]])}Z" fill="${BP.fondo}"/><path d="M${pt([[x-w,14,2],[x-w*.5,48,-2],[x+w*.5,48,-2],[x+w,14,2]])}Z" fill="url(#${p}${ft})"/>
    <path d="M${pt([[x+w,14,2],[x+w*.5,48,-2],[x+w*.5,48,-6],[x+w,14,-7]])}Z" fill="url(#${p}dd)"/></g>`
    const [tx,ty]=P(x,52,-4)
    s+=`<g class="ciNum${sel===i+1?' sel':''}" role="button" tabindex="0" data-lip="${i+1}" aria-label="Diente ${i+1}"><circle cx="${tx}" cy="${ty+12}" r="8.5"/><text x="${tx}" y="${ty+15.5}" text-anchor="middle">${i+1}</text></g>`}
  const [a1,a2]=[P(0,10,-22),P(W,10,-22)]
  s+=`<path d="M${P(0,10,-8).join(' ')}L${a1.join(' ')}M${P(W,10,-8).join(' ')}L${a2.join(' ')}" stroke="${BP.tenue}" stroke-width=".7"/>`
  s+=`<path d="M${a1.join(' ')}L${a2.join(' ')}" stroke="${BP.tenue}" marker-start="url(#${p}fl)" marker-end="url(#${p}fl)"/><text transform="translate(${r1((a1[0]+a2[0])/2-8)} ${r1((a1[1]+a2[1])/2+14)}) rotate(30)" text-anchor="middle" class="bpT bpS">ANCHO ${ancho?esc(ancho)+' mm':'—'}</text>`
  const [vx,vy]=P(W*.5,-40,30)
  s+=`<text x="${vx}" y="${vy}" text-anchor="middle" class="bpT" style="fill:${BP.cian}">${Number(cazo).toLocaleString('es-ES',{maximumFractionDigits:2})} m³</text>`
  s+=`<text x="14" y="22" class="bpT">CAZO · ISOMÉTRICO</text><text x="14" y="36" class="bpT bpS">${n} POSICIONES · TOCA UN NÚMERO</text></svg>`
  return s
}
// Vista frontal enriquecida
export function cazoFrente({n,aviso,sel}){
  const p='cf',w=250/n
  let s=`<svg class="cazoFrente" viewBox="0 0 300 150" role="img" aria-label="Cazo equipado, vista frontal">${bpDefs(p,{paso:10})}<rect width="300" height="150" rx="8" fill="${BP.fondo}"/><rect width="300" height="150" rx="8" fill="url(#${p}g)"/>
  <g stroke="${BP.linea}" stroke-width="1.3" stroke-linejoin="round">
   <path d="M16 18h268v60q-134 28-268 0z" fill="url(#${p}h45)"/>
   <path d="M16 18h14v66l-14-6zM284 18h-14v66l14-6z" fill="url(#${p}hx)"/>
   <path d="M42 30h216M42 44h216" stroke="${BP.tenue}" stroke-width=".8" stroke-dasharray="6 4"/>
   <path d="M16 78q134 28 268 0v8q-134 28-268 0z" fill="url(#${p}h135)"/>
  </g><path d="M150 8V142" stroke="${BP.tenue}" stroke-width=".7" stroke-dasharray="14 3 2 3"/>`
  for(let i=0;i<n;i++){const x=25+i*w+w/2,yb=86-(Math.abs(i-(n-1)/2)/((n-1)/2||1))**2*8,a=w*.32
    s+=`<g stroke="${aviso?BP.rojo:BP.linea}" stroke-width="1.1" stroke-linejoin="round"><rect x="${r1(x-a)}" y="${r1(yb-10)}" width="${r1(a*2)}" height="12" fill="url(#${p}h135)" stroke="${BP.linea}"/>
    <path d="M${r1(x-a)} ${r1(yb+2)}h${r1(a*2)}l${r1(-a*.55)} 30h${r1(-a*.9)}z" fill="url(#${p}${aviso?'hr':'h0'})"/><circle cx="${r1(x)}" cy="${r1(yb-4)}" r="1.8" fill="${BP.ambar}" stroke="none"/></g>`}
  s+=Array.from({length:n},(_,i)=>`<g class="ciNum${sel===i+1?' sel':''}" role="button" tabindex="0" data-lip="${i+1}" aria-label="Diente ${i+1}"><circle cx="${r1(25+i*w+w/2)}" cy="54" r="10"/><text x="${r1(25+i*w+w/2)}" y="58" text-anchor="middle">${i+1}</text></g>`).join('')
  s+=`${cota(p,16,10,284,10,'',0)}<text x="22" y="140" class="bpT bpS">VISTA FRONTAL · ESQUINAS ${1} Y ${n}</text></svg>`
  return s
}

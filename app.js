import {CAT_CONS,CAT_MIN,limites,usgs} from './metodo.js?v=e0aa982ce4a2'
import {taller,variante,limitar,ajuste,despiece,energiaUI,energiaTexto,lectura,esc} from './taller.js?v=e0aa982ce4a2'
import {funcion,referencia} from './contrato.js?v=e0aa982ce4a2'
import {compras,evaluacion,desglose} from './compras.js?v=e0aa982ce4a2'
import {jornada,aptitud} from './operacion.js?v=e0aa982ce4a2'
import {estadoSensor,origenPAI,paginaMineria,riesgoDetectado} from './model.js?v=e0aa982ce4a2'
import {iniciaIdiomas,traducir} from './idiomas.js?v=e0aa982ce4a2'
import {motores} from './flota.js?v=e0aa982ce4a2'
import {perspectiva} from './perfiles.js?v=e0aa982ce4a2'
import {fotoLugar,estadistica} from './fotos.js?v=e0aa982ce4a2'
import {preguntas} from './faq.js?v=e0aa982ce4a2'
import {disenosPara,tallaTwinmet,avisoInsights,insightsCompatible,conSensor,ritmo,balanceSensor} from './model.js?v=e0aa982ce4a2'
import {MINAS,fuenteMina,paisaje,sitio} from './lugares.js?v=e0aa982ce4a2'
import {RIVALES,criterio} from './competencia.js?v=e0aa982ce4a2'
import {metaCambio,medida,clave,minutos,FUENTES_WEB,proyectarEstado,proyectar,TERRENOS,DISENOS,FUENTE_DISENOS,SISTEMAS,sistemasPara,MAQUINAS,desdeMaquina,capacidad,advertencias,defecto,diente,estado,paso,ciclo,resumen,comparar,reparto,encaje,PAISES,TIEMPOS,tiempoEn,pAccidente} from './model.js?v=e0aa982ce4a2'
import {GALERIA,PAGINAS,GENERAL,img} from './galeria.js?v=e0aa982ce4a2'
import {iconoClima,ARRANQUE,iconoArranque,escalaDensidad,fichaDensidad,vistaToneladas,vistaAcople,CRED_MAT,COLOR_MAT} from './visual.js?v=e0aa982ce4a2'
import {cazoIso,cazoFrente} from './plano.js?v=e0aa982ce4a2'
import {resumenPlan,mapaMundi} from './resumen.js?v=e0aa982ce4a2'
import {infografia,comparativa as comparaSis,todos,metricas,dienteArte,radar,mapaSVG,EJES,COLSIS} from './catalogo.js?v=e0aa982ce4a2'
const $=id=>document.getElementById(id)
const nombresPaso=[...document.querySelectorAll('.paso .actions .next')].map(b=>b.textContent)
// v14 · Render oficial de cada diseño, recortado de los catálogos MTG (PDF públicos de mtgcorp.com)
const ORIGEN={veemet:['Catálogo Construcción y Canteras 2025, p. 19',CAT_CONS+'#page=19'],starmet:['Catálogo Construcción y Canteras 2025, p. 21',CAT_CONS+'#page=21'],
  comet:['Catálogo Construcción y Canteras 2025, p. 25',CAT_CONS+'#page=25'],twinmet:['Catálogo Minería 2024, p. 23',CAT_MIN+'#page=23']}
// Las miniaturas permanecen por debajo de la resolución de origen, incluso con pantallas HiDPI.
function miniatura(sis,k){
 if(sis==='starmet'&&['E','EXX'].includes(k))return ''
 const alt=SISTEMAS[sis].nombre+' '+k+' · original MTG'
 if(sis==='twinmet'&&['I','P'].includes(k))return `<span class="recorte" role="img" aria-label="${alt}" style="background-position:${k==='I'?-366:-424}px -31px"></span>`
 return `<img class="miniOriginal" src="img/dientes/${sis}-${k}.webp" alt="${alt}">`
}
function verImagen(src,pie,credito){
 $('pieVisor').textContent=pie
 $('mediaVisor').innerHTML=`<img src="${src}" alt="${pie}">`
 $('mediaVisor').querySelector('img').onclick=e=>e.target.classList.toggle('ampliada')
 $('creditoVisor').innerHTML=credito
 $('visor').showModal()
 $('visor').scrollTop=0
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-cerrar]')
 if(b)b.closest('dialog').close()
 if(e.target.matches('#visor,#faq'))e.target.close()
 const a=e.target.closest('.gal a')
 if(a){e.preventDefault();const im=a.querySelector('img')
   verImagen(im.src,im.alt,`© MTG · <a href="${a.href}" target="_blank" rel="noopener">Página del fabricante ↗</a>`)}
})
function pintarFAQ(todas=false){
 const fase=vista==='simulacion'?8:vista==='comparar'?9:numPaso
 $('faqLista').innerHTML=preguntas(c,ORIGEN,fase,todas)
 $('faq').scrollTop=0
}
$('faqLista').onclick=e=>{
 const b=e.target.closest('[data-todas]')
 if(!b)return
 pintarFAQ(b.dataset.todas==='1')
 $('faqLista').querySelector('[aria-pressed=true]').focus({preventScroll:true})
}
$('abrirFAQ').onclick=()=>{
 if(jugando){jugando=false;pintaPlay()}
 pintarFAQ()
 $('faq').showModal();$('faq').scrollTop=0
}
const fmt=(v,d=0)=>v.toLocaleString('es-ES',{maximumFractionDigits:d,minimumFractionDigits:d})
const horas=h=>h===0?'0 min':h>0&&h<1/120?'<1 min':h<1?fmt(h*60)+' min':h<48?fmt(h,1)+' h':fmt(h/jornada(c),1)+' días de trabajo'

// ---------- configuración (en la URL para poder compartirla) ----------
const campos=['limiteCarga','maniobra','riesgoBase','riesgoSensor','tarifaSensor','relevo','densidad','objetivo','n','cazo','umbral','contenedor','coste_hora','coste_trituradora','coste_diente','acc']
const codigo=o=>o.sistema+'.'+o.diseno
const etq=o=>SISTEMAS[o.sistema].nombre+' '+o.diseno
const opcion=id=>{const [sistema,diseno]=id.split('.');return {sistema,diseno}}
const disponible=id=>typeof id==='string' && sistemasPara(c.peso,c).some(k=>disenosPara(k,c.peso,c).some(d=>id===k+'.'+d))
let c={...defecto,vel:14400,horizonte:0},fija='',alternativa=''
try{
  const h=JSON.parse(decodeURIComponent(location.hash.slice(1))||'{}')
  if(typeof h.maquina==="string"&&Object.hasOwn(MAQUINAS,h.maquina))Object.assign(c,desdeMaquina(h.maquina))
  if(typeof h.terreno==="string"&&Object.hasOwn(TERRENOS,h.terreno))c.terreno=h.terreno
  if(typeof h.pais==="string"&&Object.hasOwn(PAISES,h.pais))c.pais=h.pais
  if(typeof h.mina==='string'&&Object.hasOwn(MINAS,h.mina)&&MINAS[h.mina].pais===c.pais)c.mina=h.mina
  c.densidad=TERRENOS[c.terreno].dens
  if([8,10,12].includes(h.turno)&&[1,2,3].includes(h.turnos)&&h.turnos*h.turno<=24)Object.assign(c,{turno:h.turno,turnos:h.turnos})
  if(['mineria','construccion'].includes(h.aplicacion))c.aplicacion=h.aplicacion
  if(typeof h.arranque==='string'&&[...$('arranque').options].some(o=>o.value===h.arranque))c.arranque=h.arranque
  for(const [s,t] of Object.entries(h.tallas||{}))if(Object.hasOwn(SISTEMAS,s)&&/^[A-Z0-9]{1,10}$/.test(t)&&typeof t==='string')c.tallas[s]=t
  limitar(c)
  if(disponible(codigo(h)))Object.assign(c,opcion(codigo(h)))
  if(!disponible(codigo(c))){
    c.sistema=sistemasPara(c.peso,c)[0]
    c.diseno=disenosPara(c.sistema,c.peso,c)[0]
  }
  for(const k of campos){
    if(!Number.isFinite(h[k]))continue
    const input=$(k)
    input.value=h[k]
    if(input.validity.valid && input.valueAsNumber===h[k]&&(k!=='limiteCarga'||h[k]===0||h[k]>=.01))c[k]=h[k]
  }
  if(typeof h.insights==='boolean')c.insights=h.insights&&insightsCompatible(c)
  if(typeof h.clima==='string'&&Object.hasOwn(TIEMPOS,h.clima))c.clima=h.clima
  if([10,60,600,3600,14400,86400].includes(h.vel))c.vel=h.vel
  if([...$('horizonte').options].some(o=>+o.value===h.horizonte))c.horizonte=h.horizonte
  if(disponible(h.a))fija=h.a
  if(disponible(h.b))alternativa=h.b
}catch{}
const guardar=()=>{
 const {equipo,energia,medidas,mfs,tallas,coste_diente,coste_hora,coste_trituradora,tarifaSensor,insights,...publico}=c
 const t=Object.fromEntries(Object.entries(tallas).filter(([k,v])=>['twinmet','comet','veemet'].includes(k)&&/^(TM)?[0-9]+$/.test(v)))
 const datos=c.maquina==='cliente'||equipo.id||equipo.placa||equipo.variante?{pais:c.pais,terreno:c.terreno,objetivo:c.objetivo}:{...publico,tallas:t,a:fija,b:alternativa}
 history.replaceState(null,'','#'+encodeURIComponent(JSON.stringify(datos)))
}
$('existente').onclick=()=>{irPaso(4);$('taller').open=true}
$('proyecto').onclick=()=>{$('taller').open=false;$('pais').scrollIntoView({block:'center'})}
$('arranque').onchange=e=>cambia({arranque:e.target.value})
$('durTurno').onchange=e=>cambia({turno:+e.target.value,turnos:Math.min(c.turnos,Math.floor(24/+e.target.value))})
$('turnos').onchange=e=>cambia({turnos:+e.target.value})


// Silueta lateral del diente según la familia del diseño (lectura de las fichas del catálogo)
const silueta=k=>/^(V|W|C)$/.test(k)?'M4 6h30l32 10-32 10H4z':/^(EX|EXX|X)$/.test(k)?'M4 3h40l14 7v12l-14 7H4z':
  /^(PR|I|P)$/.test(k)?'M4 4h38l18 8v8l-18 8H4z':k==='F'?'M4 6h36l20 2v16l-20 2H4z':k==='L'?'M4 7h46l16 9-16 9H4z':'M4 5h38l20 11-20 11H4z'
const puntos=(v,cls='',max=4)=>{let h='';for(let i=1;i<=max;i++)h+=`<i class="${v>=i?'on':v>=i-.5?'half':''} ${cls}"></i>`;return `<span class="dots" role="img" aria-label="${fmt(v,Number.isInteger(v)?0:1)} de ${max}">${h}</span>`}

function elegirMaquina(k){Object.assign(c,desdeMaquina(k))
  const v=sistemasPara(c.peso,c);if(!v.includes(c.sistema))c.sistema=v.find(x=>x!=='martillo')||v[0]
  if(!disenosPara(c.sistema,c.peso,c).includes(c.diseno))c.diseno=mejorDiseno(c.sistema)
  Object.assign(c,ajustesMina(c.mina,k))}
function ajustesMina(id,k){
  const m=MINAS[id]
  if(!m||m.maquina!==k)return {}
  return {contenedor:m.camion,cazo:m.cazo??MAQUINAS[k].cazo}
}
const mejorDiseno=sis=>disenosPara(sis,c.peso,c).slice().sort((a,b)=>encaje(c,sis,b)-encaje(c,sis,a))[0]

// ---------- dibujos técnicos: máquina (lateral, con persona a escala) y diente ----------
const COLOR={volvo:['#e8af24','#272e34'],cliente:['#e5a331','#1e3341'],cat:['#f2ae1c','#1d1d1d'],komatsu:['#f5c518','#2d3e66'],liebherr:['#f3efe4','#f2b61b']}
function maqSVG(m,{cotas=false}={}){
  // Alzado del equipo con escala humana, tren de rodaje y cilindros hidráulicos.
  const [paint]=COLOR[m.marca],mine=m.clase==='mineria'
  const H=2.6+Math.cbrt(m.peso)*1.1,ph=1.8*79/H,reach=mine?1:1.07
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  return `<svg viewBox="0 0 310 134" role="img" aria-label="Alzado de ${m.nombre}">
  <ellipse cx="148" cy="120" rx="136" ry="3" fill="#121821" opacity=".14"/>
  <path d="M5 119H303" stroke="#82878a" stroke-width=".7"/>
  <g transform="translate(15 119) scale(${ph/40})" fill="${cotas?'#edf0f2':'#34393c'}">
   <path d="M-3 -32h6l3 13-2 1-2-9 1 11 1 16h-3l-1-15-2 15h-3l2-18 1-9-3 9-2-1z"/><circle cy="-36" r="3.3"/><path d="M-4 -36q1-9 8-2l1 2z" fill="#ed9626"/>
  </g>
  <g stroke="#262a2e" stroke-linejoin="round" fill="${paint}">
   <rect x="47" y="95" width="116" height="23" rx="11" fill="#2b3034" stroke-width="2"/>
   <rect x="49" y="97" width="112" height="19" rx="10" stroke="#6b7074" stroke-dasharray="4 1" stroke-width="2" fill="#121518"/>
   ${repeat(9,i=>`<circle cx="${60+11.25*i}" cy="107" r="${i===0||i===8?8:5.5}" fill="#555d62"/><circle cx="${60+11.25*i}" cy="107" r="2" fill="#22282a"/>`)}
   <path d="M77 95l5-8h50l8 8z" fill="#454b50"/><path d="M36 81h126v8H39z" fill="#202327"/>
   <path d="M35 81l-3-15 4-9 26-4h52v29z"/><path d="M33 69h74v11H35z" fill="#141719" stroke="none"/>
   <path d="M43 56h54v-5H44z" fill="#383c40"/><path d="M71 51v-7l5-3" stroke-width="4" fill="none"/>
   ${repeat(7,i=>`<path d="M${76+i*4} 57v9" stroke-width="2"/>`)}
   <text x="40" y="78" fill="white" stroke="none" font-family="system-ui" font-weight="900" font-size="${m.marca==='cat'?10:6}">${m.marca.toUpperCase()}</text>
   <path d="M109 82V${mine?37:42}h26l12 27v13z"/>
   <path d="M113 70V${mine?40:45}h20l10 25z" fill="${cotas?'#95bbca':'#3e5b69'}" stroke-width="2"/>
   <path d="M114 66l12-22h-6l-6 10z" fill="#cee7eb" opacity=".45" stroke="none"/><path d="M128 42v39M116 75h6" stroke-width="2"/>
   ${mine?`<path d="M35 58V40h28v13m-28-6h28M49 40v15M85 53V39h20v14m-20-8h20m-10-6v14M42 83l-9 23m16-23-9 23m-6-4h8m-6-5h8m-6-5h8m-6-5h8" fill="none" stroke="${cotas?'#b0b6b9':'#464d50'}" stroke-width="1.5"/>`:''}
   <g class="brazoMaq" transform="translate(145 0) scale(${reach} 1)">
    <path d="M3 73L39 13l11-3 57 19 1 9-60-10-35 55z" stroke-width="1.6"/>
    <path d="M4 73l41-52 62 15-1 3-58-11-34 55z" fill="#201800" stroke="none" opacity=".18"/>
    <path d="M2 80l49-48M51 12l54 13M111 37l13 51" stroke="#292c30" stroke-width="5"/>
    <path d="M2 80l49-48M51 12l54 13M111 37l13 51" stroke="#c7cdd1" stroke-width="3"/>
    <path d="M2 80l32-32M51 12l35 9M111 37l8 31" stroke="#222629" stroke-width="8"/>
    <path d="M2 80l32-32M51 12l35 9M111 37l8 31" stroke="${paint}" stroke-width="6"/>
    <path d="M93 19l11 1 14 75-8 2-14-55z" stroke-width="1.6"/>
    <path d="M109 83l15 5-6 8z"/><path d="M112 92l12 4q2 21-15 22l-29-1 11-5 12-15z" fill="#363d42"/>
    <path d="M84 116l26-2 11-13-3 12-7 4z" fill="#64696b"/>
    ${[ [7,75],[47,34],[101,34],[114,95]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#818384"/>`).join('')}
   </g>
  </g>
  ${cotas?`<g stroke="#a2afb8" stroke-width=".7"><path d="M284 38h12m-6 0v81m-6 0h12"/></g><text x="296" y="91" transform="rotate(-90 296 91)" font-size="9" fill="#f3f3f3">≈ ${fmt(H,1)} m</text>`:`<g class="humoMaq" aria-hidden="true">${[0,1,2,3,4].map(i=>`<circle cx="76" cy="40" r="3.4" style="--i:${i}"/>`).join('')}</g>`}</svg>`
}
function dienteSVG(k,[,p,a,i]){
  // plano técnico: vista lateral y planta, con cotas relativas
  const sil=silueta(k)
  return `<svg viewBox="0 0 320 160" aria-label="Plano del diente ${k}"><defs><pattern id="hx" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="#8a8f96" stroke-width="1"/></pattern></defs>
   <g transform="translate(14,14) scale(2.4)" stroke="#1b2a33" stroke-width=".5"><path d="${sil}" fill="#d6d2c8"/><path d="M4 9h18v14H4z" fill="url(#hx)"/><circle cx="16" cy="16" r="2.4" fill="#fff"/></g>
   <text x="20" y="98" font-size="10" fill="#333">VISTA LATERAL · cavidad para la nariz del adaptador</text>
   <g transform="translate(14,108)" stroke="#1b2a33" stroke-width="1"><path d="M0 4h${110+p*8}l${14} ${10-a*1.6}v${8+a*3}l-14 ${10-a*1.6}H0z" fill="#d6d2c8" transform="scale(.9,.9)"/></g>
   <text x="159" y="124" font-size="9" fill="#333">PLANTA · ancho de filo ∝ abrasión</text>
   <g font-size="10" fill="#1b2a33" font-family="system-ui"><text x="200" y="30">P penetración ${p}</text><text x="200" y="46">A abrasión ${a}</text><text x="200" y="62">I impacto ${i}/4</text><text x="200" y="84" fill="#7a5a10">Código diseño: ${k}</text></g></svg>`
}
function nominal(k){
  const base=k===c.maquina?c:{...desdeMaquina(k),...ajustesMina(c.mina,k)}
  const {t,seg,volumen}=capacidad(base,{...TERRENOS[c.terreno],dens:c.densidad})
  const pasadas=Math.ceil(base.contenedor/t),th=3600*base.contenedor/(pasadas*(seg/ritmo(c)+base.maniobra)+c.relevo)
  return {t,th,pasadas,volumen,seg:seg/ritmo(c)+base.maniobra,dias:c.objetivo/th/jornada(c),contenedor:base.contenedor,maniobra:base.maniobra||0}
}
function pintaMaquinas(){
  const lista=Object.entries(MAQUINAS).map(([id,m])=>{
    const v=nominal(id,m)
    return {id,m,...v,coste:(id===c.maquina?c.coste_hora:m.coste_hora)/v.th}
  })
  const orden=$('ordenMaq').value,max=Math.max(...lista.map(q=>q.th))
  lista.sort((a,b)=>orden==='coste'?a.coste-b.coste:orden==='th'?b.th-a.th:a.m.peso-b.m.peso)
  $('maquinas').innerHTML=lista.map(({id,m,dias,pasadas,th,coste})=>`<button class="maq ${m.clase==='mineria'?'bocina':'pala'}" role="radio" data-k="${id}">
   <span class="cl">${m.clase==='mineria'?'Minería':'Construcción'} · ${fmt(m.peso,1)} t</span>${maqSVG(m)}<b>${m.nombre}</b>
   <small>${fmt(m.cazo,m.cazo<2?2:1)} m³ · ${m.n} dientes</small><span class="maqmeta">${fmt(th)} t/h · ${fmt(coste,3)} €/t</span>
   <span class="barraMaq"><i style="width:${100*th/max}%"></i></span>
   <small>${fmt(dias,2)} días · ${pasadas} paladas/camión</small></button>`).join('')
  const m=MAQUINAS[c.maquina],varM=variante(c),k=nominal(c.maquina,m),resto=c.contenedor-k.t*(k.pasadas-1)
  $('maniobraOut').textContent='+'+c.maniobra+' s'
  $('estadoCarga').textContent=m.nombre+' · '+k.pasadas+' paladas/camión · '+fmt(k.th)+' t/h'
  $('detalleCarga').innerHTML=`<strong>${fmt(Math.min(k.t,c.contenedor),2)} t · ${fmt(k.seg,1)} s</strong>
    <span>${k.t>c.contenedor?'Límite del camión':k.t<k.volumen?'Límite de carga neta':'Llenado nominal al 90 %'}</span>
    <small>Última palada · ${fmt(resto,2)} t · ${fmt(resto/k.t*100)} %</small>`
  $('acopleViz').innerHTML=vistaAcople({t:Math.min(k.t,c.contenedor),volumen:k.volumen,limite:c.limiteCarga,contenedor:c.contenedor,pasadas:k.pasadas,segCiclo:k.seg,maniobra:c.maniobra,relevo:c.relevo,th:k.th,
    camion:m.camion.t===c.contenedor?m.camion.nombre:'Camión personalizado',col:COLOR_MAT[c.terreno]||'#8a6a4a',
    motivo:k.t>c.contenedor?'Limitada por el camión':k.t<k.volumen?'Limitada por la carga neta máxima':'Cazo de '+fmt(c.cazo,2)+' m³ al 90 %'})
  const cargas=Array.from({length:Math.min(24,k.pasadas)},(_,i)=>`<i style="--pct:${i===Math.min(24,k.pasadas)-1?100*resto/k.t:100}%"></i>`).join('')
  $('fichaMaq').innerHTML=`<div class="blueprint"><span>Ficha técnica</span><strong>${m.nombre}</strong>${maqSVG(m,{cotas:true})}</div>
   <dl class="ft"><dt>${varM?m.nombre+' · '+varM[0]:m.tipo}</dt><dd>${fmt(m.peso,1)} t · ${fmt(m.kw)} kW</dd>
   <dt>Cazo de referencia · ${varM?.[3]||m.n} dientes</dt><dd>${fmt(varM?.[1]||m.cazo,2)} m³</dd>
   ${m.ficha?`<dt>Fuerza de arranque ISO</dt><dd>${fmt(varM?.[5]||m.fuerza)} kN · <a href="${m.ficha}" target="_blank" rel="noopener">Komatsu PDF ↗</a></dd>`:`<dt>Rango de cazo</dt><dd>${fmt(m.cazoR[0],2)}–${fmt(m.cazoR[1],2)} m³</dd>`}
   ${m.url?`<dt>Datos de fabricante</dt><dd><a href="${m.url}" target="_blank" rel="noopener">Ficha regional ↗</a></dd>`:''}
   <dt>Alcance orientativo</dt><dd>${fmt(varM?.[6]||m.alcance,1)} m</dd><dt>Camión</dt><dd>${m.camion.t===c.contenedor?m.camion.nombre:c.contenedor+" t · personalizado"}</dd><dt>Cazo configurado</dt><dd>${fmt(c.cazo,2)} m³</dd>
   <dt>Producción nominal</dt><dd>≈ ${fmt(Math.min(k.t,c.contenedor),1)} t/pasada · ${fmt(k.th)} t/h</dd>
   <dt>Sistemas por peso y aplicación</dt><dd>${sistemasPara(m.peso,c).filter(x=>x!=='martillo').map(x=>SISTEMAS[x].nombre).join(', ')}</dd></dl>
   <div class="pasadas"><b>${k.pasadas} paladas/camión · ${c.contenedor} t</b><div>${cargas}</div><small>${k.pasadas>24?'… · ':''}Última palada · ${fmt(resto,2)} t · ${fmt(100*resto/k.t)} %</small></div>`
}
$('ordenMaq').onchange=()=>pintarConfig()
$('maquinas').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return
 if(b.dataset.k!==c.maquina){cambiaMaquina(b.dataset.k);celebraMaquina(b.dataset.k)}
 if(e.isTrusted&&e.detail>0&&matchMedia('(max-width:930px)').matches)$('fichaMaq').scrollIntoView({block:'start'})}
$('pais').innerHTML=Object.entries(PAISES).map(([k,p])=>`<button class="paisb" role="radio" data-k="${k}"><span class="flag">${p.bandera}</span><b>${p.nombre}</b></button>`).join('')
$('minas').innerHTML=Object.entries(MINAS).map(([id,m])=>`<button data-mina="${id}"><span>${m.nombre}</span><small>${PAISES[m.pais].nombre} · ${m.recurso}</small></button>`).join('')
$('minas').onclick=e=>{
 const m=e.target.closest('button')?.dataset.mina,ref=MINAS[m]
 if(!ref)return
 const {pais,terreno,objetivo,maquina}=ref
 for(const k of numeros)errorCampo(k,'')
 const sistema=ref.sistema||'twinmet',frente={...c,terreno,...desdeMaquina(maquina)}
 const diseno=disenosPara(sistema,frente.peso,frente).slice().sort((a,b)=>advertencias(frente,sistema,a).length-advertencias(frente,sistema,b).length||encaje(frente,sistema,b)-encaje(frente,sistema,a))[0]
 cambia({...desdeMaquina(maquina),...ajustesMina(m,maquina),mina:m,pais,clima:'',terreno,densidad:TERRENOS[terreno].dens,objetivo,sistema,diseno},true)
}
for(const id of ['pais','minas'])$(id).addEventListener('click',e=>{
 if(e.isTrusted&&e.detail>0&&matchMedia('(max-width:900px)').matches)$('sitio').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
})
const lugar=()=>sitio(c)||PAISES[c.pais].nombre
$('atajos').innerHTML=[10000,100000,500000,1000000].map(t=>`<button data-t="${t}">${fmt(t)} t</button>`).join('')
$('atajos').onclick=e=>{if(e.target.dataset.t){errorCampo('objetivo','');cambia({objetivo:+e.target.dataset.t});$('objetivo').value=c.objetivo}}
function pintarLugar(){
 const P=PAISES[c.pais],m=MINAS[c.mina],T=TERRENOS[c.terreno],tot=Object.values(P.clima).reduce((a,b)=>a+b,0)
 const zona=m?.zona||P.zona,f=fotoLugar(m?c.mina:c.pais)
 for(const b of $('minas').children)b.setAttribute('aria-pressed',b.dataset.mina===c.mina)
 $('sitio').innerHTML=`<button class="verLugar" aria-label="Ampliar foto y ver créditos"><img src="${f.src}" alt="${f.pie}" style="object-position:50% ${c.mina==='antamina'?65:50}%"><span>${f.pie} <b>Ampliar ⤢</b></span></button><div class="sitioTxt"><small>${m?'MINA DE REFERENCIA · '+P.nombre:'ESCENARIO GENÉRICO'}</small><h3>${lugar()}</h3><span>${zona}</span>
 ${m?`<p>${m.dato} <a href="${fuenteMina(m)}" target="_blank" rel="noopener">Fuente ↗</a></p><p><b>Ejercicio editable</b> · ${T.nombre} · ${fmt(c.objetivo)} t · ${MAQUINAS[c.maquina].nombre} · camión de ${c.contenedor} t. La flota y el desgaste se simulan.</p>`:estadistica(c.pais)}
 <div id="climaPais"><div class="clima">${Object.entries(c.clima?{[c.clima]:tot}:P.clima).sort((a,b)=>b[1]-a[1]).map(([k,p])=>`<span>${TIEMPOS[k].icono} ${TIEMPOS[k].nombre} <b>${fmt(p/tot*100)} %</b></span>`).join('')}</div>
 <small>Clima simulado · ritmo medio del ${fmt(ritmo(c)*100,1)} %</small></div></div>`
 const boton=$('sitio').querySelector('.verLugar')
 boton.onclick=()=>verImagen(f.src,f.pie,f.credito)
 boton.querySelector('img').onerror=()=>{boton.outerHTML=paisaje(P)}
 $('resSitio').textContent=m?m.nombre+' · '+P.nombre:'Escenario genérico · '+P.nombre
 $('materialInfo').textContent=lugar()+' · Exigencia estimada sobre 3 en penetración y abrasión y sobre 4 en impacto.'
 $('materialTit').textContent=T.nombre+' · P '+T.pen+' / A '+T.abr+' / I '+T.imp
 $('densOut').textContent=fmt(c.densidad,2)+' t/m³'
 $('relevoOut').textContent=c.relevo+' s'
 $('volumen').innerHTML=`<small>${lugar()} · ${T.nombre}</small><b>${fmt(c.objetivo/c.densidad)} m³</b>Volumen suelto a ${fmt(c.densidad,2)} t/m³`
 const M=MAQUINAS[c.maquina],k=nominal(c.maquina),cam=M.camion.t===c.contenedor?M.camion.nombre:fmt(c.contenedor)+' t'
 $('densEscala').innerHTML=escalaDensidad(c.densidad,T.dens,T.nombre)
 $('densViz').innerHTML=fichaDensidad({dens:c.densidad,tipico:T.dens,nombre:T.nombre,col:COLOR_MAT[c.terreno]||'#8a6a4a',cazo:c.cazo,carga:Math.min(k.t,c.contenedor),limitada:k.t<k.volumen,contenedor:c.contenedor,pasadas:k.pasadas,objetivo:c.objetivo,maquina:M.nombre})
 $('tonViz').innerHTML=vistaToneladas({objetivo:c.objetivo,dens:c.densidad,contenedor:c.contenedor,camion:cam,pasadas:k.pasadas,th:k.th,jornadaH:jornada(c),maquina:M.nombre,material:T.nombre})
 $('resMaq').textContent=lugar()+' · '+T.nombre+' · '+fmt(c.objetivo)+' t. Compara jornadas de '+jornada(c)+' h con cazo al 90 % y cambios de camión de '+c.relevo+' s. Las posiciones, el alcance y las tarifas son supuestos de trabajo.'
}
$('enlacesMTG').innerHTML=[...GENERAL,...Object.values(PAGINAS).flat().filter(x=>!/manuals/.test(x[1]))].map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join('')
function galeria(sis,max=99){
  const G=GALERIA[sis],L=PAGINAS[sis]||[]
  if(RIVALES[sis])return `<a href="${RIVALES[sis].url}" target="_blank" rel="noopener">Ficha original de ${SISTEMAS[sis].nombre} · PDF ↗</a>`
  if(!G)return `<div class="gal-vacia">El pasador a martillo es la referencia convencional: no hay fotos de MTG. ${L.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join(' ')}</div>`
  return `<h4>${SISTEMAS[sis].nombre} en la web de MTG <span>Fotos y dibujos técnicos · mtgcorp.com</span></h4><div class="gal">${G.slice(0,max).map(([f,tipo,pie])=>`<a href="${L[0][1]}" target="_blank" rel="noopener" class="${tipo}"><img src="${img(f)}" alt="${pie}" loading="lazy"><span><em>${tipo==='dibujo'?'Dibujo técnico':'Foto'}</em>${pie}</span></a>`).join('')}</div>
   <p class="links">${L.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join('')}</p>`}
$('terreno').innerHTML=Object.entries(TERRENOS).map(([k,t])=>`<button class="carta matc" role="radio" data-k="${k}" aria-label="${t.nombre}: penetración ${t.pen} de 3, abrasión ${t.abr} de 3, impacto ${t.imp} de 4"><span class="matTxt"><b>${t.nombre}</b>
  <span class="req3"><span><em>Penetración</em>${puntos(t.pen,'p',3)}</span><span><em>Abrasión</em>${puntos(t.abr,'a',3)}</span><span><em>Impacto</em>${puntos(t.imp,'i')}</span></span><small class="matDens">${fmt(t.dens,2)} t/m³ suelto</small></span>
  <span class="matFoto" style="background:${COLOR_MAT[k]||'#999'}"><img src="img/materiales/${k}.webp" alt="" loading="lazy" onerror="this.remove()"></span></button>`).join('')
$('credMat').innerHTML='Wikimedia Commons · '+Object.entries(CRED_MAT).map(([k,[a,l,u]])=>`<a href="${u}" target="_blank" rel="noopener">${TERRENOS[k]?.nombre||k}</a> (${a}, ${l})`).join(' · ')
$('arranqueCards').innerHTML=Object.entries(ARRANQUE).map(([k,a])=>`<button class="arrc" role="radio" data-k="${k}" style="--ac:${a.col}">${iconoArranque(k)}<b>${k}</b><small>${a.txt}</small><em>${a.exige}</em></button>`).join('')
$('arranqueCards').onclick=e=>{const b=e.target.closest('[data-k]');if(b)cambia({arranque:b.dataset.k})}
$('climaChips').onclick=e=>{const b=e.target.closest('[data-k]');if(b)cambia({clima:b.dataset.k==='media'?'':b.dataset.k})}
function pintaClima(){
 const P=PAISES[c.pais],tot=Object.values(P.clima).reduce((a,b)=>a+b,0),sel=c.clima||'media'
 $('climaChips').innerHTML=[['media',{nombre:'Media de '+P.nombre,f:null}],...Object.entries(TIEMPOS)].map(([k,t])=>{
  const p=k==='media'?null:(P.clima[k]||0)/tot,r=k==='media'?ritmo({...c,clima:''}):t.f
  return `<button class="climc${k==='media'?' media':''}${p===0?' raro':''}" role="radio" data-k="${k}" aria-checked="${k===sel}" tabindex="${k===sel?0:-1}">${iconoClima(k)}<b>${t.nombre}</b>
   <small>Ritmo ${fmt(r*100)} %</small><span class="prob">${k==='media'?'Mezcla simulada':p?fmt(p*100)+' % del tiempo aquí':'Poco habitual aquí'}</span><i class="ritmo" style="--r:${r}"></i></button>`}).join('')
}

for(const [k,t] of Object.entries(TIEMPOS))$('clima').add(new Option(t.nombre,k))
$('clima').onchange=e=>cambia({clima:e.target.value})
function sensorUI(){
 const activo=conSensor(c),apto=insightsCompatible(c)
 $('insights').checked=activo
 $('insights').disabled=!apto
 $('notaSensor').textContent=estadoSensor(c)+(apto&&!estadoSensor(c).startsWith('Confirmado')?' · Solo simulación hipotética':'')
 $('datosSensor').hidden=!activo
 $('basePlan').value=c.riesgoBase
 $('basePlanOut').textContent=$('riesgoBaseOut').textContent=c.riesgoBase+' %'
 $('riesgoSensor').disabled=c.riesgoBase===0
 $('riesgoSensor').value=riesgoDetectado(c)
 $('riesgoSensorOut').textContent=riesgoDetectado(c)+' %'
 if(!activo)return
 const r=prevision(),{neto,equilibrio,sin,con}=balanceSensor(c,r)
 $('efectoSensor').innerHTML=`<div><small>Sin detección</small><b>${fmt(sin,2)} €</b></div>
 <div><small>Con detección</small><b>${fmt(con,2)} €</b></div>
 <div><small>Tarifa de equilibrio</small><b>${fmt(equilibrio,2)} €/h</b></div>
 <div><small>Saldo al objetivo</small><b>${neto>0?'+':''}${fmt(neto,2)} €</b></div>`
}
function pintarConfig(){
  limitar(c)
  $('durTurno').value=c.turno;$('turnos').value=c.turnos;$('turnos').lastElementChild.disabled=c.turno>8
  $('arranque').value=c.arranque||'Voladura'
  $('jornada').textContent=jornada(c)+' h/día'
  taller(c,cambia,cambiaMaquina,fija||codigo(c),id=>{fija=id;guardar();pintaMenu()})
  ajuste(c,cambia);despiece(c)
  pintaMaquinas()
  for(const k of campos)if(!$(k).hasAttribute('aria-invalid') && $(k)!==document.activeElement)$(k).value=c[k]
  $('clima').value=c.clima
  pintaClima()
  for(const b of $('arranqueCards').children){const on=b.dataset.k===(c.arranque||'Voladura');b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1}
  sensorUI()
  $('nOut').textContent=c.n;$('cazoOut').textContent=fmt(c.cazo,2)+' m³';$('umbralOut').textContent=c.umbral+' %'
  for(const b of $('terreno').children)b.setAttribute('aria-checked',b.dataset.k===c.terreno)
  $('terrenoNota').textContent=TERRENOS[c.terreno].nota
  pintarLugar()
  $('f_accOut').textContent=fmt(c.acc,1)+' / 10.000'
  $('f_accTxt').textContent=sistemasPara(c.peso,c)[0]==='martillo'?'Solo hay perfiles de formación para esta combinación.':`Lesiones por cada 10.000 dientes cambiados a martillo. Con este valor: ${fmt(pAccidente(c,'martillo')*100,2)} % por cambio a martillo y ${fmt(pAccidente(c,sistemasPara(c.peso,c)[0])*100,3)} % sin martillo (${SISTEMAS[sistemasPara(c.peso,c)[0]].nombre}). 0 = sin accidentes.`
  $('galeriaSis').innerHTML=galeria(c.sistema)
  if(c.sistema==='twinmet')$('galeriaSis').insertAdjacentHTML('afterbegin','<p class="callout">'+(c.maquina==='pc4000'&&tallaTwinmet(c.peso,c)==='TM3'?'Referencia de catálogo para PC4000 · labio TM3 de 3.760 mm, código 1MT3CL148, cinco posiciones.':c.maquina!=='r9800'?'Talla orientativa · '+tallaTwinmet(c.peso,c)+' · Confirma labio, número de posiciones y adaptador con el fabricante.':'La talla TM7 cubre la clase de 650 a 1.000 t con labios de cinco o seis posiciones. La compatibilidad con la R 9800 requiere confirmación.')+' <a href="'+CAT_MIN+'#page=21" target="_blank" rel="noopener">Catálogo MTG ↗</a></p>')
  // sistemas válidos para el peso de la máquina
  const val=sistemasPara(c.peso,c)
  $('sistemaNota').textContent=(val.length===1?'Solo hay perfiles de formación. Revisa la aplicación. ':'')+'Para la '+MAQUINAS[c.maquina].nombre+' de '+fmt(c.peso,1)+' t el filtro de peso es orientativo. Verifica labio, adaptador y talla. STARMET, Zenith, Cat y Nemisys fundido usan rangos orientativos. Los minutos son estimaciones, salvo la referencia de Zenith y los ajustes de campo.'
  $('sistema').innerHTML=Object.entries(SISTEMAS).sort(([a],[b])=>Number(val.includes(b))-Number(val.includes(a))).map(([k,s])=>`<button role="radio" data-k="${k}" aria-checked="${k===c.sistema}" ${val.includes(k)?'':'disabled'} title="${s.rango[0]}–${s.rango[1]} t" style="--c:${COLSIS[k]}"><span class="sbar"></span>${s.nombre}<small>${s.rango[0]}–${s.rango[1]} t${['starmet','zenith','advansys','nemicast'].includes(k)?' (S)':''}${val.includes(k)?'':' · no apto'}</small><b>${fmt(k===c.sistema?minutos(c):s.min,1)} min/diente</b><span class="mini">${(val.includes(k)?disenosPara(k,c.peso,c):Object.keys(DISENOS[k])).length} diseños · ${k==='martillo'?'con martillo':'sin martillo'}</span></button>`).join('')
  $('infog').innerHTML=infografia(c.sistema,c,val)
  const plano=$('infog').querySelector('.mec')
  plano.insertAdjacentHTML('beforeend','<button class="abrirPlano">Ampliar esquema ⤢</button>')
  plano.querySelector('button').onclick=()=>{
    $('pieVisor').textContent=SISTEMAS[c.sistema].nombre
    $('mediaVisor').innerHTML=plano.querySelector('svg').outerHTML.replace(/id="/g,'id="zoom-').replaceAll('url(#','url(#zoom-')
    $('creditoVisor').innerHTML=plano.querySelector('figcaption').innerHTML
    $('visor').showModal()
  }
  $('comparativa').innerHTML=comparaSis(c.sistema,val,c)
  pintaFuentes()
  // catálogo: métricas de todos los productos en la máquina y terreno actuales
  const TODOS=todos(c),deSis=TODOS.filter(m=>m.ok&&m.sis===c.sistema).sort((a,b)=>b.enc-a.enc)
  const mejorEkt=Math.min(...deSis.map(m=>m.ekt)),mejorVida=Math.max(...deSis.map(m=>m.vida))
  $('catSis').textContent=SISTEMAS[c.sistema].nombre+(c.sistema==='twinmet'?' '+tallaTwinmet(c.peso,c):'')+' · '+deSis.length+' diseños'
  $('disenos').innerHTML=deSis.map((m,i)=>{const {k,nombre:nom,pen:p,abr:a,imp:im,enc:e,adv}=m
    return `<button class="carta diseno${adv.length?' malo':''}" aria-haspopup="dialog" data-k="${k}" aria-pressed="${k===c.diseno}" title="${adv.length?'No adecuado: '+adv[0]:'Adecuado para el terreno'}" style="--c:${COLSIS[c.sistema]}">
    <span class="top"><b class="cod">${k}</b> ${nom}${i===0?' <em>encaje estimado</em>':''}${adv.length?'<span class="warn" aria-label="No adecuado">!</span>':''}</span>
    <span class="arte-w">${ORIGEN[c.sistema]?perspectiva(c.sistema,k):dienteArte(c.sistema,k,{w:'100%'})}</span>
    <span class="req">P ${puntos(p,'p',3)} A ${puntos(a,'a',3)} I ${puntos(im,'i')}</span>
    <span class="kp"><span><b>${fmt(m.vida)} h</b>vida${m.vida===mejorVida?' ★':''}</span><span><b>${fmt(m.ekt,1)} €</b>/1000 t${m.ekt===mejorEkt?' ★':''}</span></span>
    <span class="enc"><i style="width:${e}%"></i></span><small>encaje con el terreno ${e}/100</small></button>`}).join('')
  pintaHero(TODOS)
  pintaMapa(TODOS)
  $('fuenteDis').textContent=origenPAI(c)
  const d=diente(c)
  $('perfil').innerHTML=`<div><b>${fmt(vidaJuego(d))} h</b><small>vida del juego al ${c.umbral} %</small></div>
   <div><b>${fmt(d.penF*100)} → ${fmt(d.penF*(1-d.afilado)*100)} %</b><small>penetración nuevo → gastado</small></div>
   <div><b>${fmt(minutos(c)*c.n+6)} min</b><small>cambio de ${c.n} dientes</small></div>
   <div><b>${fmt(d.rotura*1e4,1)}</b><small>roturas / 10 000 h·diente</small></div>`
  pintaEquipo()
  for(const id of ['maquinas','terreno','sistema','pais']){
    for(const b of $(id).children){
      const on=b.dataset.k===c[id==='maquinas'?'maquina':id]
      b.setAttribute('aria-checked',on&&!(id==='pais'&&c.mina))
      b.tabIndex=on?0:-1
    }
  }
}
const vidaJuego=d=>d.vida*c.umbral/100/Math.max(...reparto(c.n))
// ---------- v13: héroe del diente equipado y mapa de posicionamiento ----------
function pintaHero(TODOS){
  const m=TODOS.find(x=>x.sis===c.sistema&&x.k===c.diseno)||metricas(c,c.sistema,c.diseno),T=TERRENOS[c.terreno],S=SISTEMAS[c.sistema]
  const comp=TODOS.filter(x=>x.ok),pos=(f,menor)=>1+comp.filter(x=>menor?f(x)<f(m):f(x)>f(m)).length
  $('heroDiente').innerHTML=`<div class="hd-arte foto"><span class="hd-kick">Diente equipado</span>${ORIGEN[c.sistema]?perspectiva(c.sistema,c.diseno):dienteArte(c.sistema,c.diseno,{w:'100%',cotas:true,oscuro:true})}<span class="hd-orig">Ilustración orientativa · sin escala</span></div>
   <div class="hd-info"><span class="hd-sis" style="--c:${COLSIS[c.sistema]}">${S.nombre}${c.sistema==='martillo'?'':' · sin martillo'}</span>
    <h3><b>${c.diseno}</b> ${m.nombre}</h3>
    <p>${m.adv.length?'⚠ '+m.adv[0]:'✓ Adecuado para '+T.nombre.toLowerCase()+' · encaje '+m.enc+'/100'}</p>
    <div class="hd-kpis">
     <div><b>${fmt(m.vida)}<small> h</small></b><span>vida del juego</span><em>nº ${pos(x=>x.vida)} de ${comp.length}</em></div>
     <div><b>${fmt(m.ekt,1)}<small> €</small></b><span>dientes + parada / 1000 t</span><em>nº ${pos(x=>x.ekt,true)} de ${comp.length}</em></div>
     <div><b>${fmt(m.penG)}<small> %</small></b><span>penetración gastado</span><em>nº ${pos(x=>x.penG)} de ${comp.length}</em></div>
     <div><b>${fmt(m.th)}<small> t/h</small></b><span>producción estimada</span><em>${fmt(m.precio)} €/diente</em></div></div>
    <div class="hd-acc"><button class="go" id="heroFicha">Ver ficha completa</button><button id="heroMapa">Ver en el mapa ↓</button></div></div>
   <div class="hd-radar">${radar(m.pen,m.abr,m.imp,T,{oscuro:true,col:COLSIS[c.sistema]==='#7d858c'?'#cfd6dc':'#ff3d6b'})}<small><i class="ln"></i> exigencia de ${T.nombre.toLowerCase()}</small><small>${origenPAI(c)}</small></div>`
  $('heroFicha').onclick=()=>abrirFicha(c.sistema,c.diseno,'foto')
  $('heroMapa').onclick=()=>{nivelDetalle(true);document.querySelector('.mapa').scrollIntoView({behavior:'smooth',block:'start'})}
}
let mapaX='abr',mapaY='pen'
const PRESETS=[['abr','pen','Durabilidad vs penetración'],['vida','ekt','Vida vs coste'],['imp','abr','Impacto vs durabilidad'],['ekt','penG','Coste vs penetración gastado'],['enc','th','Encaje vs producción']]
{const q=new URLSearchParams(location.search);if(Object.hasOwn(EJES,q.get('ejex')))mapaX=q.get('ejex');if(Object.hasOwn(EJES,q.get('ejey')))mapaY=q.get('ejey');if(q.has('soloOk'))$('soloOk').checked=true}
$('ejeX').innerHTML=$('ejeY').innerHTML=Object.entries(EJES).map(([k,e])=>`<option value="${k}">${e[0]}</option>`).join('')
$('ejeX').onchange=e=>{mapaX=e.target.value;pintaMapa()}
$('ejeY').onchange=e=>{mapaY=e.target.value;pintaMapa()}
$('soloOk').onchange=()=>pintaMapa()
$('mapaPre').onclick=e=>{const b=e.target.closest('[data-x]');if(b){mapaX=b.dataset.x;mapaY=b.dataset.y;pintaMapa()}}
const abreMapa=e=>{
 const g=e.target.closest('.pt');if(!g)return
 const ids=g.dataset.grupo.split(',')
 if(ids.length===1)return abrirFicha(g.dataset.sis,g.dataset.k,'foto')
 $('grupoMapa').innerHTML=ids.map(id=>'<button data-punto="'+id+'">'+etq(opcion(id))+'</button>').join('')
 $('grupoMapa').querySelector('button').focus()
}
$('grupoMapa').onclick=e=>{if(e.target.dataset.punto)abrirFicha(...e.target.dataset.punto.split('.'),'foto')}
$('funcionMapa').onchange=$('montajeMapa').onchange=()=>pintaMapa()
$('mapa').onclick=abreMapa
$('mapa').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abreMapa(e)}}
function pintaMapa(TODOS=todos(c)){
  $('ejeX').value=mapaX;$('ejeY').value=mapaY
  $('mapaPre').innerHTML=PRESETS.map(([x,y,t])=>`<button data-x="${x}" data-y="${y}" aria-pressed="${x===mapaX&&y===mapaY}">${t}</button>`).join('')
  $('grupoMapa').replaceChildren()
  const u=$('funcionMapa').value,misma=$('montajeMapa').checked
  $('mapa').innerHTML=mapaSVG(TODOS.filter(m=>(!u||funcion(m.k)===u)&&(!misma||m.sis===c.sistema)),mapaX,mapaY,{sel:c.sistema+c.diseno,T:TERRENOS[c.terreno],soloOk:$('soloOk').checked})
  $('mapaLey').innerHTML=Object.keys(DISENOS).map(s=>`<span><i style="background:${COLSIS[s]}"></i>${SISTEMAS[s].nombre}</span>`).join('')+'<span><i class="hueco"></i>No compatible con la máquina</span><span><i class="obj"></i>Exigencia del terreno</span>'
}
let vista='previa',numPaso=1
function nivelDetalle(experta){
 document.body.classList.toggle('basica',!experta)
 for(const b of $('modoDetalle').querySelectorAll('button'))b.setAttribute('aria-pressed',String((b.dataset.vista==='experta')===experta))
}
$('modoDetalle').onclick=e=>{if(e.target.dataset.vista)nivelDetalle(e.target.dataset.vista==='experta')}
nivelDetalle(!new URLSearchParams(location.search).has('basica'))
const porId=id=>document.querySelector('#'+id+' h2')
function navegar(id,n=numPaso,focus=true){
  if(id!=='simulacion' && jugando){jugando=false;pintaPlay()}
  if(id!=='simulacion'&&contando)contando.cancelar()
  if(vista==='simulacion'&&id!==vista){cerrarGET();pararVuelo();sonido.detener()}
  vista=id
  const portada=id==='previa'&&n===1
  document.querySelector('.disclaimer').hidden=!portada
  document.querySelector('.avisoBreve').hidden=portada
  $('modoDetalle').hidden=id!=='previa'||n<5
  for(const [i,x] of ['previa','simulacion','comparar'].entries()){
    $(x).hidden=x!==id
    const a=$('f'+(i+1)).firstElementChild
    if(id===x)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
    a.classList.toggle('hecho',i===0?etapa!=='prep':i===1&&etapa==='fin')
  }
  if(id==='previa'){
    numPaso=n
    for(const [i,a] of [...$('subpasos').querySelectorAll('a')].entries()){
      $('p'+(i+1)).hidden=i+1!==n
      if(i+1===n)a.setAttribute('aria-current','step')
      else a.removeAttribute('aria-current')
      a.classList.toggle('hecho',i+1<n)
    }
    if(n===7)pintaPlan()
  }
  if(id==='simulacion'){paneles();talla()}
  if(id==='comparar')comparativa()
  pintaMenu()
  if(focus){
    porId(id==='previa'?'p'+n:id).focus({preventScroll:true})
    window.scrollTo(0,0)
  }
}
function pintaMenu(){
  const m=MAQUINAS[c.maquina],num=advertencias(c).length+Number(c.n!==(variante(c)?.[3]||m.n))
  $('subpasos').querySelector('[href="#p6"]').classList.toggle('mal',!!num)
  $('resumenTop').innerHTML=`<span>${m.nombre}</span><span>${TERRENOS[c.terreno].nombre}</span><span>${etq(c)} × ${c.n}</span><span>${fmt(c.objetivo)} t</span>`+
    (num?`<button data-step="6">${num} aviso${num>1?'s':''}</button>`:'')
  if(!fija)$('pinStatus').textContent=''
  if(fija)$('pinStatus').textContent='Referencia A · '+etq(opcion(fija))+'. Cambia el sistema o el diente para probar otra opción B.'
  const siguiente=vista==='previa'&&numPaso<7
  $('arrancarTop').classList.toggle('next',siguiente||vista==='simulacion')
  $('arrancarTop').textContent=siguiente?nombresPaso[numPaso-1]:vista==='simulacion'?'Comparar A/B':vista==='previa'||etapa==='prep'?'Iniciar simulación':'Ver simulación'
  for(const b of document.querySelectorAll('.pin')){
    b.textContent=fija===codigo(c)?'✓ Actual fijada como A':'Fijar actual como A'
    b.disabled=fija===codigo(c)
  }
}
function irPaso(n){
  if(n>3&&!validar(['objetivo',...(n>4?['limiteCarga']:[]),...(n>5?['tarifaSensor']:[])]))return
  navegar('previa',n)
}
document.querySelector('.menu').onclick=e=>{
  const a=e.target.closest('a')
  if(!a)return
  e.preventDefault()
  if(a.hash==='#previa')navegar('previa')
  else if(validar())navegar(a.hash==='#escena'?'simulacion':'comparar')
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a')
  if(!b)return
  if(b.dataset.step)irPaso(+b.dataset.step)
  if(b.id==='editarSensor'&&numPaso===5)$('compatSensor').closest('section').scrollIntoView({block:'center'})
  if(b.closest('#subpasos')){e.preventDefault();irPaso(+b.hash.slice(2))}
  if(b.matches('.compare') && validar())navegar('comparar')
  if(b.matches('.pin') && validar())fijar()
  if(b.matches('.print') && validar()){informe();window.print()}
})
function cambiaMaquina(k){
  elegirMaquina(k)
  for(const id of ['limiteCarga','tarifaSensor','contenedor','coste_hora','coste_trituradora','coste_diente'])errorCampo(id,'')
  cambia({},true)
}
function cambia(patch,maquina=false){
  const keys=Object.keys(patch).filter(k=>c[k]!==patch[k])
  if(!maquina&&!keys.length)return
  const foco=document.activeElement,grupo=foco.parentElement?.id
  Object.assign(c,patch)
  if(!sistemasPara(c.peso,c).includes(c.sistema))c.sistema=sistemasPara(c.peso,c)[0]
  if(!disponible(codigo(c)))c.diseno=mejorDiseno(c.sistema)
  if(keys.some(k=>['cazo','n','limiteCarga','contenedor'].includes(k))&&!patch.equipo)c.equipo={...c.equipo,verificado:false}
  if(keys.some(k=>['cazo','n','limiteCarga','equipo'].includes(k)))c.mfs=''
  if(!insightsCompatible(c))c.insights=false
  if(!c.insights)errorCampo('tarifaSensor','')
  if(maquina||!disponible(fija))fija=''
  if(maquina||!disponible(alternativa)||keys.includes('diseno')||keys.includes('sistema'))alternativa=''
  guardar();pintarConfig();reiniciar();pintaMenu()
  if(numPaso===7)pintaPlan()
  if(!foco.isConnected){
    if(foco.dataset.k)$(grupo)?.querySelector('[data-k="'+foco.dataset.k+'"]')?.focus({preventScroll:true})
    if(foco.dataset.n)$('equipo').querySelector('[data-n="'+foco.dataset.n+'"]')?.focus({preventScroll:true})
  }
}
const numeros=campos.filter(k=>$(k).type==='number')
function errorCampo(k,msg){
  $('error-'+k).textContent=msg
  if(msg)$(k).setAttribute('aria-invalid','true')
  else $(k).removeAttribute('aria-invalid')
}
function comprobar(k){
  const el=$(k),ok=el.validity.valid&&(k!=='limiteCarga'||el.valueAsNumber===0||el.valueAsNumber>=.01)
  errorCampo(k,ok?'':k==='limiteCarga'?'Introduce 0 o una carga entre 0,01 y 200 t.':(el.step==='1'?'Escribe un número entero':'Escribe un importe con hasta dos decimales')+' entre '+fmt(+el.min)+' y '+fmt(+el.max)+'.')
  return ok
}
function validar(ids=numeros){
  const k=ids.find(x=>!comprobar(x))
  if(!k)return true
  const n=k==='objetivo'?3:k==='limiteCarga'?4:k==='tarifaSensor'?5:7
  if(n===4)$('ajusteEquipo').open=true
  if(n===7){nivelDetalle(true);$('ajustes').open=true}
  navegar('previa',n)
  $(k).focus()
  return false
}
for(const k of campos)$(k).oninput=()=>{
  if(numeros.includes(k)&&!comprobar(k))return
  cambia({[k]:$(k).valueAsNumber})
}
$('basePlan').oninput=e=>cambia({riesgoBase:e.target.valueAsNumber})
$('insights').onchange=e=>cambia({insights:e.target.checked})
$('pais').onclick=e=>{const b=e.target.closest('[data-k]');if(b)cambia({pais:b.dataset.k,mina:'',clima:''})}
for(const id of ['terreno','sistema'])$(id).onclick=e=>{
  const b=e.target.closest('[data-k]')
  if(!b||b.disabled||b.dataset.k===c[id])return
  const nuevo={...c,[id]:b.dataset.k}
  const diseno=disenosPara(nuevo.sistema,c.peso,c).slice().sort((a,b)=>encaje(nuevo,nuevo.sistema,b)-encaje(nuevo,nuevo.sistema,a))[0]
  cambia({[id]:b.dataset.k,diseno,...(id==='terreno'?{densidad:TERRENOS[b.dataset.k].dens}:{})})
}
$('disenos').onclick=e=>{const b=e.target.closest('[data-k]');if(b)abrirFicha(c.sistema,b.dataset.k,'foto')}
$('disenos').onkeydown=e=>{
  const delta={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]
  if(!delta)return
  e.preventDefault()
  const list=[...$('disenos').children]
  list[(list.indexOf(e.target)+delta+list.length)%list.length].focus()
}
let fotoVista='foto'
function abrirFicha(sis,k,vista){
  const D=DISENOS[sis][k],cc={...c,sistema:sis,diseno:k},d=diente(cc),S=SISTEMAS[sis],adv=advertencias(c,sis,k)
  const pag=paginaMineria(c,sis,k),foto=pag?['Catálogo Minería 2024, p. '+pag,CAT_MIN+'#page='+pag]:ORIGEN[sis];fotoVista=foto?vista||'foto':'plano';$('codigoFicha').textContent=S.nombre+' '+k+' · '+D[0]
  const G=GALERIA[sis]||[],L=PAGINAS[sis]||[]
  const vis=fotoVista==='web'&&G.length?`<div class="gal mini">${G.map(([f,tipo,pie])=>`<a href="${L[0][1]}" target="_blank" rel="noopener" class="${tipo}"><img src="${img(f)}" alt="${pie}" loading="lazy"><span><em>${tipo==='dibujo'?'Dibujo':'Foto'}</em>${pie}</span></a>`).join('')}</div>`
   :fotoVista==='foto'&&foto?`<div class="render-w">${perspectiva(sis,k)}<a class="referencia" href="${foto[1]}" target="_blank" rel="noopener">${miniatura(sis,k)} Original MTG ↗</a></div><small>Ilustración orientativa sin escala · <a href="${foto[1]}" target="_blank" rel="noopener">${foto[0]} ↗</a></small>`:`<div class="plano-w">${dienteArte(sis,k,{w:'100%',cotas:true})}${radar(D[1],D[2],D[3],TERRENOS[c.terreno],{col:COLSIS[sis]})}</div><small>${foto?'Perfil ilustrativo. El radar compara la punta con la exigencia del material (trazo discontinuo).':'Esquema orientativo. Las puntuaciones y la geometría son estimaciones.'}</small>`
  $('fichaCuerpo').innerHTML=`<div class="ficha"><div class="vis"><div class="tabs">${foto?`<button data-v="foto" aria-pressed="${fotoVista==='foto'}">Ilustración</button>`:''}<button data-v="plano" aria-pressed="${fotoVista==='plano'||!foto}">Esquema y perfil</button>${G.length?`<button data-v="web" aria-pressed="${fotoVista==='web'}">Galería MTG (${G.length})</button>`:''}</div>${vis}${L.length?`<p class="links">${L.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join('')}</p>`:''}</div>
   <div class="txt"><h4 id="fichaTit">${S.nombre} · ${k} <span style="color:var(--dim);font-weight:400">${D[0]}</span></h4>
   <span class="req">P ${puntos(D[1],'p',3)} A ${puntos(D[2],'a',3)} I ${puntos(D[3],'i')}</span>
   <p class="nota">${criterio(k)} ${S.url?`<a href="${S.url}" target="_blank" rel="noopener">Ficha del fabricante ↗</a> · P/A/I estimados.`:''}</p>
   <dl class="ft"><dt>Sistema</dt><dd>${S.nombre}${sis==='martillo'?'':' (sin martillo)'}</dd><dt>Máquinas</dt><dd>${S.rango[0]}–${S.rango[1]} t${['starmet','zenith','advansys','nemicast'].includes(sis)?' (S)':""}</dd>
   <dt>Vida del juego en ${TERRENOS[c.terreno].nombre.toLowerCase()}</dt><dd>${fmt(vidaJuego(d))} h</dd>
   <dt>Penetración nuevo → gastado</dt><dd>${fmt(d.penF*100)} → ${fmt(d.penF*(1-d.afilado)*100)} %</dd>
   <dt>Cambio de ${c.n} dientes</dt><dd>${fmt(minutos(cc)*c.n+6)} min</dd><dt>Precio por diente</dt><dd>${fmt(d.coste)} €</dd>
   <dt>Filo al retirar el juego</dt><dd>${fmt((1-d.afilado*c.umbral/100)*100,1)} % del inicial en esquina</dd>
   <dt>Roturas esperadas</dt><dd>${fmt(d.rotura*10000,2)} / 10.000 h por punta</dd>
   <dt>Exposición al cambio</dt><dd>${fmt(minutos(cc)*c.n,1)} min + 6 min de preparación</dd>
   <dt>Encaje con el terreno</dt><dd>${encaje(c,sis,k)}/100</dd><dt>Fuente</dt><dd>${origenPAI(c,sis,k)}</dd></dl>
   ${adv.length?`<div class="alerta"><b>⚠ No adecuado para ${TERRENOS[c.terreno].nombre.toLowerCase()}</b><br>${adv.join('<br>')}</div>`:`<div class="okmsg">✓ Adecuado para ${TERRENOS[c.terreno].nombre.toLowerCase()}</div>`}
   <p class="nota">Resultados simulados. ${Object.keys(medida(cc)).length?'Incluye ajustes de campo. ':''}Parar y consignar la máquina, asegurar el cazo y verificar la retención según el manual de la talla.</p>
   </div></div><div class="acc fichaAcc">${adv.length&&disponible(sis+'.'+k)?`<b>⚠ No adecuado para ${TERRENOS[c.terreno].nombre.toLowerCase()}</b>`:''}<button class="go" id="equipar">${adv.length?'Equipar igualmente':'Equipar el cazo'} · ${c.n} dientes</button></div>`
  if(sis==='twinmet'&&disponible(sis+'.'+k)){
    const talla=tallaTwinmet(c.peso,c),serie=referencia(cc).serie
    $('ficha').querySelector('.txt .ft').insertAdjacentHTML('afterbegin',`<dt>Talla de simulación</dt><dd>${talla}${serie===1?'':'/'+serie} · ${referencia(cc).inter?3:2} piezas</dd><dt>Referencia orientativa</dt><dd><a target="_blank" rel="noopener" href="${CAT_MIN}#page=23">MT${serie}${k} ↗</a></dd>`)
  }
  if(sis!=='twinmet'&&referencia(cc).codigo)$('ficha').querySelector('.txt .ft').insertAdjacentHTML('afterbegin','<dt>Referencia orientativa</dt><dd>'+esc(referencia(cc).codigo)+'</dd>')
  const dlg=$('ficha')
  if(!dlg.open)dlg.showModal()
  dlg.scrollTop=0
  dlg.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  if(!disponible(sis+'.'+k)){
    $('equipar').disabled=true
    $('equipar').textContent='Fuera de la talla o del rango de la máquina'
  }
  if(c.n!==(variante(c)?.[3]||MAQUINAS[c.maquina].n))$('equipar').parentNode.insertAdjacentHTML('beforebegin','<div class="alerta">El cazo de referencia tiene '+(variante(c)?.[3]||MAQUINAS[c.maquina].n)+' dientes.</div>')
  dlg.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>abrirFicha(sis,k,b.dataset.v))
  $('equipar').onclick=()=>{dlg.close();cambia({sistema:sis,diseno:k});irPaso(6);if(numPaso===6){$('heroFicha').focus({preventScroll:true})}}

}
$('ficha').addEventListener('click',e=>{if(e.target===$('ficha'))$('ficha').close()})
function sugerencias(){
  const ok=[];for(const a of sistemasPara(c.peso,c))for(const k of disenosPara(a,c.peso,c))if(!advertencias(c,a,k).length)ok.push([a,k,encaje(c,a,k)])
  ok.sort((x,y)=>y[2]-x[2])
  return ok.length?`<div class="sug">Adecuados para esta máquina y terreno: ${ok.slice(0,5).map(([a,k])=>`<button data-sug="${a}.${k}">${SISTEMAS[a].nombre} ${k}</button>`).join('')}</div>`:'<div class="sug">Ningún diseño disponible cubre del todo este terreno: elige el de mayor encaje.</div>'
}
function pintaEquipo(){
  const m=MAQUINAS[c.maquina],D=DISENOS[c.sistema][c.diseno],adv=advertencias(c),n=c.n,w=260/n
  const svg=`<div class="cazoVistas">${cazoIso({n,aviso:adv.length>0,cazo:c.cazo,ancho:c.equipo?.ancho,protecciones:c.equipo?.protecciones})}${cazoFrente({n,aviso:adv.length>0})}</div>`
  const dn=n-(variante(c)?.[3]||m.n),nMsg=dn===0?`<div class="okmsg">✓ ${n} dientes: configuración de referencia de la ${m.nombre}</div>`:
    `<div class="alerta"><b>⚠ El cazo de referencia de la ${m.nombre} · ${m.n} dientes</b><br>${dn<0?`Si mantienes el labio de referencia, quedarían ${-dn} posiciones sin proteger`:`Verifica que el labio admite ${n} posiciones`}</div>`
  $('equipo').innerHTML=`${svg}<div><h4>Cazo equipado: ${SISTEMAS[c.sistema].nombre} ${c.diseno} · ${D[0]}</h4>
   <div class="nsel">Nº de dientes <button data-n="-1" aria-label="Un diente menos">−</button><b>${n}</b><button data-n="1" aria-label="Un diente más">+</button>
   <small style="color:var(--dim)">referencia de la ${m.nombre} · ${m.n}</small></div>
   ${adv.length?`<div class="alerta"><b>⚠ Diente no adecuado para ${TERRENOS[c.terreno].nombre.toLowerCase()}</b><br>${adv.join('<br>')}</div>`:`<div class="okmsg">✓ Diente adecuado para ${TERRENOS[c.terreno].nombre.toLowerCase()}</div>`}
   ${nMsg}${adv.length?sugerencias():''}</div>`
  $('equipo').querySelectorAll('[data-lip]').forEach(x=>{x.onclick=()=>{despiece(c,+x.dataset.lip);$('despiece').scrollIntoView({block:'center'})};x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.onclick()}}})
  $('equipo').querySelectorAll('[data-sug]').forEach(b=>b.onclick=()=>{const [a,k]=b.dataset.sug.split('.');abrirFicha(a,k)})
  $('equipo').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>cambia({n:Math.max(3,Math.min(11,c.n+ +b.dataset.n))}))
}
for(const g of ['maquinas','terreno','sistema','pais','climaChips','arranqueCards'])$(g).addEventListener('keydown',e=>{
  const list=[...$(g).children].filter(b=>!b.disabled),i=list.findIndex(b=>b.getAttribute('aria-checked')==='true')
  const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return
  e.preventDefault();const b=list[(i+d+list.length)%list.length];b.click();$(g).querySelector(`[data-k="${b.dataset.k}"]`)?.focus()})

// ---------- simulación en vivo ----------
// etapa: prep (configurar) → run (simulando) → fin (objetivo o fin del plazo)
let etapa='prep',sucio=false,s,ev,fase=0,pausa=0,pausaReal=0,cambioMin=0,jugando=false,log=[],cont=0,camion=0,caida=[],chispas=[]
let zoomIso=1,anim=0,faseVista=0,siguiente=3,ultimoCamion=0,antesCambio=[],vuelo=0,proximoEvento=7,nEvento=0,esperaVisual=0
let amb=null,fuegos=null,cohetes=[],herido=false
const VEL=[[10,'×10 · palada a palada'],[60,'×60 · 1 min/s'],[600,'×600 · 10 min/s'],[3600,'×3600 · 1 h/s'],[14400,'×14400 · 4 h/s'],[86400,'×86400 · 1 día/s']]
for(const id of ['vel','vel0'])$(id).innerHTML=VEL.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')
c.vel=c.vel||14400;c.horizonte=c.horizonte??0
$('vel').value=$('vel0').value=c.vel;$('horizonte').value=c.horizonte
$('vel').onchange=$('vel0').onchange=e=>{c.vel=+e.target.value;$('vel').value=$('vel0').value=c.vel;guardar();pintaPlan()}
$('horizonte').onchange=e=>{cambia({horizonte:+e.target.value})}
const etiqueta=()=>`${SISTEMAS[c.sistema].nombre} ${c.diseno} (${DISENOS[c.sistema][c.diseno][0]})`
function ponEtapa(e){
  etapa=e;jugando=e==='run';pintaPlay()
  $('finAcciones').hidden=e!=='fin'
  if(e==='fin'&&document.activeElement===$('play'))$('sonido').focus({preventScroll:true})
  $('play').hidden=$('vel').parentElement.hidden=$('saltar').hidden=e==='fin'
  $('repetirVuelo').hidden=e!=='fin'
  $('play').disabled=e==='fin'
  $('vel').disabled=e==='fin'
  $('tituloEscena').textContent=e==='fin'?'Informe final · '+etq(c):MAQUINAS[c.maquina].nombre+' · '+etq(c)
  $('f1').firstElementChild.classList.toggle('hecho',e!=='prep')
  $('f2').firstElementChild.classList.toggle('hecho',e==='fin')
}
function pintaPlay(){const p=$('play');p.textContent=jugando?'❚❚':'▶';p.classList.toggle('listo',etapa==='prep')
  p.setAttribute('aria-label',etapa==='prep'?'Poner en marcha':jugando?'Pausar':'Continuar')
  $('estadoTxt').textContent=etapa==='prep'?'Preparado: pulsa ▶ para arrancar':etapa==='fin'?'Simulación terminada':jugando?'Simulando':'En pausa'}
let avisosGET=0,ultimoGET=null,temporizadorGET
function cerrarGET(){
 clearTimeout(temporizadorGET)
 $('alertaGET').hidden=true
}
function mostrarGET(evento,sonar=true){
 cerrarGET()
 const prueba=!evento
 const resultado=prueba?'Sin impacto en el cálculo ni en el registro.':evento.resultado
 $('alertaGET').classList.toggle('prueba',prueba)
 $('alertaGET').hidden=false
 $('textoGET').innerHTML=`<small>GET DETECTION · ${prueba?'Prueba de aviso':evento.hora}</small>
 <b>Desprendimiento detectado</b><span>Alerta visual y acústica en menos de 3 s</span><strong>${resultado}</strong>`
 if(sonar&&sonido.on){
   sonido.abrir()
   if(sonido.ctx)for(const d of [0,.24])sonido.tono(920,sonido.ctx.currentTime+d,.15,'sine',.065)
 }
 temporizadorGET=setTimeout(cerrarGET,10000)
}
function alarmaPerdida(e){
 const resultado=c.riesgoBase===0?'Frente sin exposición a trituradora':e.tri?'La pieza ha llegado a la trituradora':'Pieza recuperada antes de la trituradora'
 ultimoGET={hora:reloj(s.t).txt,resultado}
 $('estadoGET').textContent='Avisos de pérdida · '+(++avisosGET)+' · '+ultimoGET.hora
 $('ultimoGET').hidden=false
 anota('mal','GET DETECTION · Desprendimiento detectado',resultado+' · Cambio no planificado')
 mostrarGET(ultimoGET)
}
$('cerrarGET').onclick=cerrarGET
$('pruebaGET').onclick=()=>mostrarGET(null)
$('ultimoGET').onclick=()=>mostrarGET(ultimoGET,false)
function reiniciar(){
  pararVuelo();sonido.detener()
  cerrarGET();avisosGET=0;ultimoGET=null
  $('monitorGET').hidden=!conSensor(c)
  $('estadoGET').textContent='Sensor activo · '+estadoSensor(c)
  $('ultimoGET').hidden=true
  anim=faseVista=ultimoCamion=vuelo=nEvento=esperaVisual=0;siguiente=3;proximoEvento=7;antesCambio=[];$('cursorHist').value=100
  monton=voladura=null;mordida=fasePrev=0;nVoladuras=1;humo=[];piedras=[];climaPrev=''
  s=estado(c);ev=ciclo(c,s);fase=0;pausa=0;pausaReal=0;cont=0;camion=0;caida=[];log=[];amb=null;fuegos=null;cohetes=[];herido=false
  aviso();anota('ok','Preparado',`${etiqueta()} · ${TERRENOS[c.terreno].nombre}`);ponEtapa('prep');sucio=true}
function anota(cls,t,d){log.unshift({cls,t,d,h:s.t});if(log.length>80)log.pop();pintarLog()}
const reloj=h=>{const T=6+h%jornada(c),d=Math.floor(h/jornada(c))+1,m=Math.floor((T%24)*60);return {dia:d,hora:m/60,txt:`Día ${d} · ${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`}}
function pintarLog(){$('log').innerHTML=log.map(l=>`<li class="${l.cls}"><b>${l.t}</b> · ${reloj(l.h).txt}<br>${l.d}</li>`).join('')}
function avisosDe(o){
  const adv=advertencias(c,o.sistema,o.diseno)
  const n=variante(c)?.[3]||MAQUINAS[c.maquina].n
  if(n!==c.n)adv.push('El cazo de referencia tiene '+n+' dientes. Has elegido '+c.n+'.')
  const di=avisoInsights({...c,sistema:o.sistema||c.sistema});if(di)adv.push(di)
  return adv
}
function lista(adv){return adv.length?'<ul class="alerta">'+adv.map(x=>'<li>'+x+'</li>').join('')+'</ul>':''}
function arrancar(){
  if(!validar())return
  const adv=avisosDe(c)
  if(adv.length){
    $('avisos').innerHTML=lista(adv)
    $('confirmar').showModal()
    return
  }
  iniciar()
}
$('corregir').onclick=()=>{$('confirmar').close();irPaso(6)}
$('aceptar').onclick=()=>{$('confirmar').close();iniciar()}
// Cuenta atrás de 5 a 0: ilumina por turnos lo que conviene mirar durante la simulación
let contando=null
function cuentaAtras(fin){
  if(contando)return
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  const guia=[
    [5,()=>$('cv').closest('.lienzo')||$('cv'),'La mina','La excavadora carga el camión palada a palada. Aquí verás los cambios de dientes, el clima y los relevos.'],
    [4,()=>$('desg'),'Monitor de dientes','El desgaste de cada posición. El panel se vuelve rojo cuando se acerca el cambio.'],
    [3,()=>$('kDias')?.parentElement,'Marcador','Toneladas movidas, coste y calendario en directo.'],
    [2,()=>document.querySelector('#simulacion>.registro'),'Registro','Cada arranque, cambio y aviso queda anotado aquí, de izquierda a derecha.'],
    [1,()=>document.querySelector('#escena .mando'),'Mandos','Pausa, velocidad y vista. La barra espaciadora también pausa.'],
    [0,()=>null,'¡En marcha!','']]
  const capa=document.createElement('div');capa.className='cuenta';capa.setAttribute('role','status');capa.setAttribute('aria-live','assertive')
  capa.innerHTML='<div class="cuentaFoco"></div><div class="cuentaCaja"><b class="cuentaN"></b><div><strong></strong><p></p></div><button type="button" class="cuentaSaltar">Empezar ya ⏭</button></div>'
  document.body.append(capa)
  const foco=capa.querySelector('.cuentaFoco'),caja=capa.querySelector('.cuentaCaja')
  let i=0,timer=0,actual=null
  const sigue=()=>actual&&actual()
  addEventListener('scroll',sigue,{passive:true});addEventListener('resize',sigue)
  const cerrar=(ok=true)=>{clearTimeout(timer);removeEventListener('keydown',tecla,true);removeEventListener('scroll',sigue);removeEventListener('resize',sigue);capa.classList.add('fuera');setTimeout(()=>capa.remove(),350);contando=null;if(ok)fin()}
  const tecla=e=>{if(e.key==='Escape'||e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();cerrar()}}
  addEventListener('keydown',tecla,true)
  capa.querySelector('.cuentaSaltar').onclick=cerrar
  const paso=()=>{
    const [n,el,t,d]=guia[i],x=el()
    caja.querySelector('.cuentaN').textContent=n;caja.querySelector('strong').textContent=t;caja.querySelector('p').textContent=d
    caja.classList.remove('late');void caja.offsetWidth;caja.classList.add('late')
    capa.classList.toggle('cero',n===0)
    if(sonido.ctx&&sonido.on){const t0=sonido.ctx.currentTime;sonido.tono(n?660:990,t0,n?.14:.5,'sine',.09)}
    const coloca=()=>{
      if(!x){foco.style.cssText='left:50%;top:50%;width:0;height:0';caja.style.cssText='left:50%;top:50%;transform:translate(-50%,-50%)';return}
      const r=x.getBoundingClientRect(),m=8,vh=innerHeight
      foco.style.cssText=`left:${r.left-m}px;top:${r.top-m}px;width:${r.width+m*2}px;height:${r.height+m*2}px`
      const ancho=Math.min(420,innerWidth-24),izq=Math.max(12,Math.min(innerWidth-ancho-12,r.left+r.width/2-ancho/2))
      const abajo=r.bottom+m+14,arriba=r.top-m-14
      caja.style.cssText=`left:${izq}px;width:${ancho}px;`+(abajo+130<vh?`top:${abajo}px`:arriba>140?`top:${arriba}px;transform:translateY(-100%)`:`top:${Math.max(12,Math.min(vh-150,r.top+12))}px`)
    }
    actual=coloca
    if(x){x.scrollIntoView({block:'center',behavior:'instant'});coloca();setTimeout(coloca,120)}else{coloca()}
    timer=setTimeout(()=>{i++;i<guia.length?paso():cerrar()},n===0?700:1000)
  }
  contando={cerrar:()=>cerrar(),cancelar:()=>cerrar(false)};paso()
}
function iniciar(demo=false){
  if(etapa!=='prep')reiniciar();if(!demo)sonido.abrir()
  if(demo)return arranca(true)
  navegar('simulacion');cuentaAtras(()=>arranca(false))
}
function arranca(demo){ponEtapa('run');anota('ok','Arranque','Amanece en la mina: empieza el trabajo')
  const adv=advertencias(c),m=MAQUINAS[c.maquina];if(adv.length)anota('mal','Diente no adecuado',adv.join(' · '));if(c.n!==m.n)anota('mal','Nº de dientes',`Cazo de referencia · ${m.n}, equipado con ${c.n}`)
  navegar('simulacion');$('play').focus({preventScroll:true})}
$('arrancar').onclick=arrancar
$('play').onclick=()=>{if(contando)return contando.cerrar();if(etapa==='prep')return arrancar();if(etapa==='fin')return;jugando=!jugando;pintaPlay()}
$('arrancarTop').onclick=()=>{
  if(vista==='previa')return numPaso<7?irPaso(numPaso+1):arrancar()
  if(vista==='simulacion')navegar('comparar')
  else if(etapa==='prep')arrancar()
  else if(validar())navegar('simulacion')
}
$('reset').onclick=()=>{reiniciar();irPaso(1)}
document.addEventListener('keydown',e=>{if(e.key===' '&&!e.repeat&&vista==='simulacion'&&!document.querySelector('dialog[open]')&&!/INPUT|SELECT|BUTTON|A|SUMMARY/.test(e.target.tagName)){e.preventDefault();$('play').click()}})

// ---------- sonido (Web Audio, se abre con el clic de arranque) ----------
const sonido={ctx:null,on:true,
  abrir(){if(!this.ctx)try{this.ctx=new AudioContext()}catch{};this.ctx?.resume()},
  tono(f,t0,dur,tipo='sawtooth',vol=.18,f2){const a=this.ctx;if(!a||!this.on)return
    const o=a.createOscillator(),g=a.createGain(),lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800
    o.type=tipo;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.linearRampToValueAtTime(f2,t0+dur)
    g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol,t0+.03);g.gain.setValueAtTime(vol,t0+dur-.06);g.gain.linearRampToValueAtTime(0,t0+dur)
    o.connect(lp).connect(g).connect(a.destination);o.start(t0);o.stop(t0+dur+.05)},
  detener(){if(this.motor){this.motor.stop();this.motor=null}},
  celebrar(){this.detener();if(this.ctx&&this.on)this.motor=motores(this.ctx)},
  sirena(seg){const a=this.ctx;if(!a)return;const t=a.currentTime
    for(let i=0;i<seg*2;i++)this.tono(i%2?960:720,t+i*.5,.48,'triangle',.06)},
  bocina(n=1,grave=false){const a=this.ctx;if(!a||!this.on)return;const t=a.currentTime+.02,[f1,f2]=grave?[311,392]:[415,523]
    for(let i=0;i<n;i++){const t0=t+i*.36;this.tono(f1,t0,.26,'square',.05);this.tono(f2,t0,.26,'square',.04)}},
  rugido(){const a=this.ctx;if(!a||!this.on)return;const t=a.currentTime+.02,d=2.2
    // motor diésel: diente de sierra grave distorsionado + ruido filtrado, con acelerón
    const o=a.createOscillator(),o2=a.createOscillator(),ws=a.createWaveShaper(),lp=a.createBiquadFilter(),g=a.createGain(),cur=new Float32Array(256)
    for(let i=0;i<256;i++){const x=i/128-1;cur[i]=Math.tanh(x*4)}
    ws.curve=cur;lp.type='lowpass';lp.frequency.setValueAtTime(300,t);lp.frequency.linearRampToValueAtTime(1400,t+.5);lp.frequency.exponentialRampToValueAtTime(350,t+d)
    o.type='sawtooth';o.frequency.setValueAtTime(38,t);o.frequency.exponentialRampToValueAtTime(115,t+.45);o.frequency.exponentialRampToValueAtTime(52,t+d)
    o2.type='square';o2.frequency.setValueAtTime(19,t);o2.frequency.exponentialRampToValueAtTime(58,t+.45);o2.frequency.exponentialRampToValueAtTime(26,t+d)
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.12);g.gain.setValueAtTime(.2,t+.7);g.gain.exponentialRampToValueAtTime(.001,t+d)
    const n=a.sampleRate*d,buf=a.createBuffer(1,n,a.sampleRate),dd=buf.getChannelData(0);for(let i=0;i<n;i++)dd[i]=Math.random()*2-1
    const src=a.createBufferSource(),ng=a.createGain();src.buffer=buf;ng.gain.value=.35
    o.connect(ws);o2.connect(ws);src.connect(ng).connect(ws);ws.connect(lp).connect(g).connect(a.destination)
    for(const x of [o,o2,src]){x.start(t);x.stop(t+d+.05)}},
  golpe(){const a=this.ctx;if(!a||!this.on)return;const n=a.sampleRate*.5,buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0)
    for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/n*7)
    const src=a.createBufferSource(),g=a.createGain();g.gain.value=.22;src.buffer=buf;src.connect(g).connect(a.destination);src.start()}}
// excavadoras en el paso 4: humo y pala o bocina al pasar; al elegir, tres bocinazos, humo negro y rugido
const sonidoListo=()=>{if(!sonido.on||!(sonido.ctx||navigator.userActivation?.hasBeenActive))return false;sonido.abrir();return !!sonido.ctx}
let ultimaBocina=0
$('maquinas').addEventListener('pointerover',e=>{const b=e.target.closest('.maq');if(!b||b.contains(e.relatedTarget)||e.pointerType==='touch')return
 if(b.classList.contains('bocina')&&performance.now()-ultimaBocina>900&&sonidoListo()){ultimaBocina=performance.now();sonido.bocina(1,MAQUINAS[b.dataset.k]?.peso>200)}})
function celebraMaquina(k){
 const b=$('maquinas').querySelector(`[data-k="${k}"]`);if(!b)return
 b.classList.remove('ruge');void b.offsetWidth;b.classList.add('ruge');setTimeout(()=>b.classList.remove('ruge'),2600)
 if(sonidoListo()){sonido.rugido();setTimeout(()=>sonido.bocina(3,MAQUINAS[k]?.peso>200),350)}
}
$('sonido').onclick=()=>{sonido.on=!sonido.on;if(!sonido.on)sonido.detener();else sonido.abrir();$('sonido').textContent=sonido.on?'🔊':'🔇';$('sonido').setAttribute('aria-pressed',sonido.on)}

const CAMBIO_REAL=8,MIN_CAMBIO_REAL=CAMBIO_REAL
const progresoServicio=()=>pausaReal>CAMBIO_REAL?.51:Math.max(0,1-pausaReal/CAMBIO_REAL)
const faseServicio=f=>f<.23?'Llega la pickup':f<.4?'Equipo en posición · bloqueo':f<.68?'Sustitución de puntas':f<.82?'Comprobación y retirada':'Sale la pickup'
function desgasteVisible(){
 if(!pausaReal||!antesCambio.length)return s.desgaste
 const n=Math.floor((progresoServicio()-.4)/.28*c.n)
 return antesCambio.map((w,i)=>i<n?0:w)
}
function actividad(dt){
  anim+=dt
  if(vuelo>0)vuelo=Math.max(0,vuelo-dt)
  if(anim>=proximoEvento&&!pausaReal&&!amb){
    nEvento++;vuelo=6;proximoEvento=anim+19+Math.random()*18
    anota('',nEvento%2?'Dron de topografía':'Vehículo de inspección',nEvento%2?'Levantamiento del banco exterior':'Ronda por la pista de servicio')
  }
  if(pausaReal||amb)return
  if(camion>0)camion=Math.max(0,camion-dt/(c.vel===10?Math.max(.5,c.relevo/10):2.8))
  if(c.vel===10)faseVista=fase
  else if(!camion)faseVista=(faseVista+dt/3.5)%1
}
$('saltar').onclick=()=>{
 if(etapa!=='run'||pausaReal||amb)return
 jugando=true;pintaPlay()
 avanza(1e9,0)
 sucio=true
}

function avanza(segSim,dtReal){
  if(amb){if(!amb.hold)amb.t+=dtReal;if(amb.t>=amb.dur){amb=null;herido=false;aviso();anota('','Trabajo reanudado','Operario de relevo en la máquina')}return}
  if(pausaReal>0){pausaReal-=dtReal;if(pausaReal>0)return;pausaReal=0;pausa=0;aviso()}
  while(segSim>0&&etapa==='run'){
    if(esperaVisual>0){const d=Math.min(esperaVisual,segSim);esperaVisual-=d;segSim-=d;if(!segSim)return}
    if(pausa>0){const d=Math.min(pausa,segSim);pausa-=d;segSim-=d;if(pausa<=0)aviso();continue}
    const resto=(1-fase)*ev.seg,d=Math.min(resto,segSim)
    fase+=d/ev.seg;segSim-=d

    if(fase>=1-1e-10){
      fase=0;const e=paso(c,s);cont=s.contenedor
      if(e.lleno){
        esperaVisual=c.relevo
        if(!camion&&(c.vel===10||anim>=siguiente)&&dtReal>0){
          camion=1;ultimoCamion=s.contenedores;siguiente=anim+8;faseVista=0
          anota('ok','Relevo de camiones',`${c.contenedor} t enviadas · ${fmt(s.contenedores)} completos · ${c.relevo} s por maniobra`)
        }
      }
      if(e.perdido&&conSensor(c))alarmaPerdida(e)
      else if(e.perdido||e.roto)anota('mal',e.roto?'Diente roto por impacto':'Diente perdido',(e.tri?'La pieza ha llegado a la trituradora':'Recuperado en el frente')+' · cambio no planificado')
      ev=ciclo(c,s);sucio=true
      if(s.ton>=c.objetivo){fin(true);return}
      if(c.horizonte&&s.t>=c.horizonte*jornada(c)){fin(false);return}
      if(e.cambio){
        if(e.parcial)anota('','Salida parcial',fmt(e.parcial,1)+' t · se libera la zona de mantenimiento')
        antesCambio=e.antes;camion=0;faseVista=0;pausa=0;cambioMin=e.min;pausaReal=CAMBIO_REAL;sonido.golpe()
        anota('', `Parada · cambio de dientes nº ${s.cambios}`,`${c.n} dientes en ${fmt(e.min)} min · ${fmt(c.n*diente(c).coste)} € · ${SISTEMAS[c.sistema].nombre}`)
        aviso(c.sistema==='martillo'?`Máquina parada · cambio a martillo · ${fmt(e.min)} min`:`Máquina parada · cambio sin martillo · ${fmt(e.min)} min`,c.sistema==='martillo')
        if(e.lesion){
          herido=true;amb={t:0,dur:9};pausaReal=0;pausa=0;sonido.sirena(9)
          anota('mal','Accidente en el cambio de dientes',(c.sistema==='martillo'?'Golpe o proyección al extraer el pasador a martillo':'Atrapamiento en la manipulación')+` · probabilidad ${fmt(pAccidente(c)*100,3)} % por cambio`)
          anota('mal','Ambulancia','Evacúa al operario herido · la máquina queda parada')
          aviso('Accidente · ambulancia en camino',true);sucio=true;return}
        if(pausaReal>0){sucio=true;return}
      }
    }
  }
}
function fin(ok){
  camion=0;vuelo=0;faseVista=0;ponEtapa('fin');const r=resumen(c,s)
  if(ok){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)fuegos={t:0};sonido.celebrar()
    anota('ok','Objetivo alcanzado',`${fmt(s.ton)} t en ${horas(s.t)} · ${fmt(r.coste_dientes)} € en dientes`)
    aviso(`¡Objetivo cumplido! ${fmt(s.ton)} t en ${horas(s.t)}`)}
  else{anota('mal','Fin del plazo',`${fmt(s.ton)} t de ${fmt(c.objetivo)} (${fmt(s.ton/c.objetivo*100)} %)`)
    aviso(`Fin del plazo · ${fmt(s.ton)} t de ${fmt(c.objetivo)} t (${fmt(s.ton/c.objetivo*100,1)} %)`,true)}
  $('aviso').textContent+=' · '+fmt(r.coste,2)+' € · '+fmt(r.eur_t,3)+' €/t'
  informe()
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)volar()
  sucio=true
}
function aviso(t,mal){const a=$('aviso');a.hidden=!t;if(t){a.textContent=t;a.className=mal?'mal':''}}

// ---------- dibujo ----------
const cv=$('cv'),g2d=cv.getContext('2d'),nulo=Object.assign(document.createElement('canvas'),{width:1,height:1}).getContext('2d')
let g=g2d
// ---- vista 3D (Three.js) con órbita; ?vista=iso vuelve a la isométrica 2D ----
let e3d=null,modo3d=false
const lienzo=document.createElement('div');lienzo.className='lienzo';cv.before(lienzo);lienzo.append(cv,$('alertaGET'))
const cv3=document.createElement('canvas');cv3.id='cv3';cv3.tabIndex=0;cv3.setAttribute('aria-label','Escena 3D de la mina: arrastra para girar, rueda o pellizco para acercar, flechas para girar');lienzo.prepend(cv3)
async function pon3d(on){
  if(on&&!e3d){try{const m=await import('./scene3d.js?v=e0aa982ce4a2');e3d=m.crea(cv3);if(recorrido)volar()}catch(err){console.warn('3D no disponible',err);on=false}}
  modo3d=on;lienzo.classList.toggle('es3d',on);document.querySelectorAll('[data-vista]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.vista==='3d')===on)))
  $('giro3d').hidden=!on;sucio=true}
let recorrido=null
function volar(){
 recorrido={inicio:performance.now(),zoom:zoomIso}
 e3d?.recorrido(0)
 $('repetirVuelo').textContent='Detener vuelo'
 $('estadoTxt').textContent='Recorrido aéreo'
}
function pararVuelo(){
 if(!recorrido)return
 zoomIso=recorrido.zoom;recorrido=null
 $('repetirVuelo').textContent='Repetir vuelo'
 pintaPlay()
}
function camaraFinal(now){
 if(!recorrido)return
 const u=Math.max(0,Math.min(1,(now-recorrido.inicio)/12500))
 if(modo3d)e3d.recorrido(u)
 else zoomIso=lerp(recorrido.zoom,.68,Math.sin(Math.PI*u)**2)
 if(u>=1)pararVuelo()
}
$('repetirVuelo').onclick=()=>{
 if(recorrido){pararVuelo();sonido.detener();return}
 if(s.ton>=c.objetivo){sonido.abrir();sonido.celebrar()}
 volar()
}
for(const ev of ['pointerdown','wheel','keydown'])cv3.addEventListener(ev,pararVuelo,{passive:true})
document.querySelector('.mando').addEventListener('click',e=>{if(e.target.closest('.giro3d,.vistaSel'))pararVuelo()},true)
let W=0,H=0
function talla(){const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1)
  cv.width=r.width*dpr;cv.height=r.height*dpr;W=r.width;H=r.height;g.setTransform(dpr,0,0,dpr,0,0)}
new ResizeObserver(talla).observe(cv)
const estrellas=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),p:Math.random()*6,r:Math.random()<.15?2:1}))
const gemas=Array.from({length:22},(_,i)=>({x:Math.random(),y:Math.random(),p:Math.random()*6,r:2+Math.random()*2.5}))
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2
function pose(f){
  // r: alcance horizontal desde el eje, y: altura sobre el suelo, giro 0=frente 1=container, cazo: ángulo
  const k=[[0,{r:1.0,y:.62,giro:0,cazo:-.3}],[.12,{r:1.05,y:.05,giro:0,cazo:.2}],[.32,{r:.55,y:.04,giro:0,cazo:1.6}],
    [.42,{r:.62,y:.6,giro:0,cazo:1.7}],[.62,{r:.72,y:.62,giro:1,cazo:1.6}],[.74,{r:.78,y:.5,giro:1,cazo:1.6}],
    [.84,{r:.78,y:.5,giro:1,cazo:-.6}],[1,{r:1.0,y:.62,giro:0,cazo:-.3}]]
  let i=0;while(f>k[i+1][0])i++
  const [a,A]=k[i],[b,B]=k[i+1],t=ease((f-a)/(b-a))
  return Object.fromEntries(Object.keys(A).map(q=>[q,lerp(A[q],B[q],t)]))
}
// ---------- escena isométrica ----------
// Mundo en metros: X hacia la derecha-abajo, Y hacia la izquierda-abajo, Z arriba. Proyección 2:1.
const lluvia=Array.from({length:160},()=>({x:Math.random(),y:Math.random(),v:.6+Math.random()*.6}))
const veg=Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2;return {X:11+Math.cos(a)*(10.5+Math.random()*2),Y:9+Math.sin(a)*(8.5+Math.random()*2.5),s:.7+Math.random()*.6}}).filter(v=>!(v.X<7&&v.Y<16))
let rayo=0,climaPrev=''
// Frente vivo: el montón volado es un mapa de alturas que cada pasada del cazo va vaciando; al agotarse se vuela otro
let monton=null,fasePrev=0,mordida=0,voladura=null,nVoladuras=1,humo=[],piedras=[]
const lcv=document.createElement('canvas'),lg=lcv.getContext('2d')
function nuevoMonton(esc,XF,EY){const cel=.4,nx=Math.ceil(3.7*esc/cel),ny=Math.ceil(9.4/cel),h=[],H0=1.2+.45*esc
  for(let i=0;i<nx;i++){h.push([]);for(let j=0;j<ny;j++){const u=(i+.5)/nx,v=((j+.5)/ny-.5)*2,win=Math.max(0,1-Math.pow(Math.abs(v),4))
    h[i].push(Math.max(0,H0*Math.pow(1-u,1.15)*win*(.92+.16*Math.random())))}}
  const m={cel,nx,ny,h,H0,x0:XF,y0:EY-ny*cel/2,ruido:Array.from({length:nx*ny},()=>Math.random()),fresco:new Uint8Array(nx*ny)}
  m.vol0=m.vol=h.flat().reduce((a,b)=>a+b,0);return m}
function enCamino(m,yaw,EX,EY,esc,fn){const ux=Math.cos(yaw),uy=Math.sin(yaw),R=.7*esc
  for(let i=0;i<m.nx;i++)for(let j=0;j<m.ny;j++){const dx=m.x0+(i+.5)*m.cel-EX,dy=m.y0+(j+.5)*m.cel-EY,a=dx*ux+dy*uy,b=-dx*uy+dy*ux
    if(a>4.4*esc&&a<7.6*esc&&Math.abs(b)<R*1.8)fn(i,j,Math.exp(-(b*b)/(R*R)))}}
function eligeMordida(m,EX,EY,esc){let mejor=0,bv=-1
  for(let q=-4;q<=4;q++){const th=q*.11;let v=0;enCamino(m,Math.PI+th,EX,EY,esc,(i,j,w)=>v+=m.h[i][j]*w);v*=.85+.3*Math.random();if(v>bv){bv=v;mejor=th}}
  return mejor}
function muerde(m,yaw,EX,EY,esc){enCamino(m,yaw,EX,EY,esc,(i,j,w)=>{const d=.5*esc*w;if(m.h[i][j]>.02&&d>.05)m.fresco[i*m.ny+j]=1;m.h[i][j]=Math.max(0,m.h[i][j]-d)});m.vol=m.h.flat().reduce((a,b)=>a+b,0)}
const casco=pts=>{pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[]
  for(const p of pts){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}
  for(const p of pts.reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
  return lo.slice(0,-1).concat(up.slice(0,-1))}
const _q=new URLSearchParams(location.search),tiempoFijo=Object.hasOwn(TIEMPOS,_q.get('tiempo')||'')?_q.get('tiempo'):''
if(!location.hash&&Object.hasOwn(PAISES,_q.get('pais')||''))c.pais=_q.get('pais')
const hexa=(h,a)=>h+Math.round(a*255).toString(16).padStart(2,'0')
const tono=(hex,k)=>{const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function rotulo2D(txt,x,y){g.fillText(traducir(txt),x,y,Math.max(1,g.textAlign==='left'?Math.min(W-24,235):W-20))}
function dibuja(now){
  const t=anim,fase=faseVista,servicio=pausaReal>0?progresoServicio():-1
  const salida=1-camion,camX=10.5,camY=14.5+16*ease(Math.min(1,salida/.75))*(camion>0?1:0)
  const entrada=camion>0?ease(Math.max(0,(salida-.14)/.86)):0
  const entrante=camion>0?{x:camX+4.4*(1-entrada),y:30-15.5*entrada}:null
  const lleno=camion>0?1:Math.min(1,cont/c.contenedor)
  const pickup=servicio<0?null:{x:4.7,y:17.2+13*(1-ease(Math.min(1,servicio/.23,(1-servicio)/.18))),paso:ease(Math.max(0,Math.min(1,(servicio-.23)/.17,(.82-servicio)/.14)))}
  const evento=vuelo>0&&!pickup&&!amb?{dron:nEvento%2,x:nEvento%2?21-20*(1-vuelo/6):18.5,y:nEvento%2?4+Math.sin(vuelo)*1.6:29-31*(1-vuelo/6),z:nEvento%2?8+Math.cos(vuelo):0}:null
  const desg=desgasteVisible()

  const M=MAQUINAS[c.maquina],[C1,C2]=COLOR[M.marca],P=PAISES[c.pais]||PAISES.es
  const tiempo=c.clima||tiempoFijo||tiempoEn(c.pais,s.t),T0=TIEMPOS[tiempo]
  if(tiempo!==climaPrev){if(climaPrev&&etapa==='run'&&c.vel<=14400)anota('',`Tiempo: ${T0.icono} ${T0.nombre}`,`${P.nombre} · ${sitio(c)||P.zona}`);climaPrev=tiempo}
  const nieve=P.frio||tiempo==='nieve',moja=tiempo==='lluvia'||tiempo==='tormenta'
  // reloj de mina: amanece a las 06:00
  const R=reloj(s.t),hh=R.hora,sol=Math.sin((hh-6)/12*Math.PI)
  const nub={nubes:.5,lluvia:.7,tormenta:.85,nieve:.6,niebla:.5,polvo:.3}[tiempo]||0
  const luz=Math.max(0,Math.min(1,sol*1.6+.15))*(1-nub*.35),ocaso=Math.max(0,1-Math.abs(sol)*3.2)
  const mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k)),css=a=>`rgb(${a})`
  let arriba=mix(mix([8,12,30],[70,130,190],luz),[120,70,110],ocaso*.5),abajo=mix(mix([22,26,48],[205,215,225],luz),[250,140,70],ocaso*.8)
  if(nub){const gr=[120,125,135];arriba=mix(arriba,mix([20,22,30],gr,luz),nub*.8);abajo=mix(abajo,mix([30,32,40],[170,172,178],luz),nub*.7)}
  if(tiempo==='polvo'){abajo=mix(abajo,[200,160,110],.55*luz+.2)}
  if(tiempo==='calor'){abajo=mix(abajo,[255,214,150],.4*luz)}
  if(modo3d){g.clearRect(0,0,W,H);g=nulo}
  const cielo=g.createLinearGradient(0,0,0,H);cielo.addColorStop(0,css(arriba));cielo.addColorStop(.6,css(abajo));cielo.addColorStop(1,css(abajo))
  g.fillStyle=cielo;g.fillRect(0,0,W,H)
  if(luz<.6&&nub<.6){const a=1-luz/.6;for(const e of estrellas){g.fillStyle=`rgba(255,255,240,${a*(.5+.5*Math.sin(t*3+e.p))})`;g.fillRect(e.x*W,e.y*H*.35,e.r,e.r)}}
  const arco=(k,col,r)=>{const x=W*(.08+.84*k),y=H*.42-Math.sin(k*Math.PI)*H*.36;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();return [x,y]}
  if(hh>=5.5&&hh<=18.5){const k=(hh-6)/12;g.save();g.globalAlpha=1-nub*.8;g.shadowColor=tiempo==='calor'?'#ffb347':'#ffd27a';g.shadowBlur=tiempo==='calor'?70:30;arco(k,ocaso>.3?'#ffb24a':'#fff3c4',H*(tiempo==='calor'?.07:.05));g.restore()}
  else{const k=((hh+6)%24)/12;g.save();g.globalAlpha=1-nub*.8;g.shadowColor='#dfe8ff';g.shadowBlur=18;const [mx,my]=arco(k,'#eef2ff',H*.04);g.restore();g.globalAlpha=1-nub*.8;g.fillStyle=css(arriba);g.beginPath();g.arc(mx+H*.016,my-H*.01,H*.034,0,7);g.fill();g.globalAlpha=1}
  if(nub){for(let i=0;i<6;i++){const x=((i*.21+t*.004*(1+i%3))%1.2-.1)*W,y=H*(.06+(i%3)*.07);g.fillStyle=`rgba(${tiempo==='tormenta'?'70,74,84':'225,228,234'},${.35+nub*.4})`
    for(let j=0;j<4;j++){g.beginPath();g.ellipse(x+j*W*.035,y+(j%2)*6,W*.05,H*.035,0,0,7);g.fill()}}}
  // proyección
  const k=zoomIso*Math.min(W/33,H/28),ox=W*.5+4*k*.866,oy=Math.max(12.5*k,H*.5-1.5*k)
  const iso=(X,Y,Z=0)=>[ox+(X-Y)*k*.866,oy+(X+Y)*k*.5-Z*k]
  const poly=(pts,fill,stroke)=>{g.beginPath();pts.forEach((p,i)=>{const [x,y]=iso(...p);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke()}}
  // caja con giro yaw alrededor de su centro: caras visibles arriba, izquierda y derecha
  const caja=(X,Y,Z,w,d,h,col,yaw=0)=>{const cs=Math.cos(yaw),sn=Math.sin(yaw)
    const p=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([a,b])=>[X+a*cs-b*sn,Y+a*sn+b*cs])
    for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4],nx=(b[1]-a[1]),ny=-(b[0]-a[0]);if(nx+ny>0){const sh=nx>ny?.78:.62;poly([[...a,Z],[...b,Z],[...b,Z+h],[...a,Z+h]],tono(col,sh))}}
    poly(p.map(q=>[...q,Z+h]),tono(col,1.06))}
  const EX=9.2,EY=8,esc=M.esc,XF=EX-7.7*esc
  const noche=1-Math.max(0,Math.min(1,sol*1.6+.15))
  // sombras: el sol de la mañana viene del este (+Y) y el de la tarde del oeste
  const sv=luz>.15&&hh>6&&hh<18?(()=>{const a=(hh-6)/12*Math.PI,L=Math.min(3.2,.5/Math.max(.16,Math.sin(a)));return [L*.55,-Math.cos(a)*L]})():null
  // suelo
  const suelo=nieve?'#e9eef2':P.suelo
  poly([[-4,-3],[24,-3],[24,33],[-4,33]],tono(suelo,moja?.8:.95))
  g.fillStyle=hexa('#000000',.06);for(let i=0;i<70;i++){const [x,y]=iso((i*7.3)%26-2,(i*4.1)%22-2);g.fillRect(x,y,k*(.3+(i%4)*.15),k*.1)}
  // pista de trabajo compactada delante del frente, con rodadas
  poly([[XF,EY-5.4],[EX+3,EY-5.4],[EX+3,EY+5.4],[XF,EY+5.4]],tono(nieve?'#dfe5ea':P.suelo,moja?.68:.82))
  g.strokeStyle=hexa('#000000',.12);g.lineWidth=Math.max(1,k*.12);for(const yy of [EY-1.6*esc,EY+1.6*esc]){g.beginPath();g.moveTo(...iso(XF+3.4*esc,yy));g.lineTo(...iso(EX+3,yy));g.stroke()}
  // camino del camión
  poly([[EX+.2,13],[EX+2.9,13],[EX+2.9,22],[EX+.2,22]],tono(nieve?'#cfd6dc':'#7d6c5c',moja?.75:1));poly([[14.2,10],[16.2,10],[16.2,22],[14.2,22]],tono(nieve?'#d9dfe4':'#8a7a68',moja?.75:1))
  poly([[9,12],[16.4,12],[16.4,33],[9,33]],tono(nieve?'#cfd6dc':'#7d6c5c',moja?.75:1))
  poly([[3.5,14],[6,14],[6,33],[3.5,33]],'#907963')
  const roca0=({sulfuros:'#836953',skarn:'#556962',hematita:'#823f32',dolerita:'#52565d'})[c.terreno]||(c.terreno==='kimberlita'?'#5d6b6f':c.terreno==='mineral'?'#8a5a3c':c.terreno==='caliza'?'#cbbd9f':c.terreno==='carbon'?'#4a4a4c':'#8f8a86')
  // montaña: macizo con cumbre detrás del tajo; los bancos quedan excavados en su falda
  const MOFF=XF+3.4
  const Hm=(X0,Y)=>{const X=X0-MOFF,d1=Math.hypot((X+10)/4.6,(Y-10)/5.6),d2=Math.hypot((X+7.5)/3.2,(Y-1)/3.2),d3=Math.hypot((X+7)/3.2,(Y-19)/3.4)
      const r=Math.sin(X*1.7+Y*.9)*.35+Math.sin(Y*2.3-X*.6)*.25
      return Math.max(0,9.5*Math.exp(-d1*d1*.9)+5*Math.exp(-d2*d2)+5.5*Math.exp(-d3*d3)+5.6*Math.max(0,Math.min(1,(-3.2-X)/1.6))*Math.exp(-(((Y-9)/13)**6))+r*(1-Math.exp(-(-3-X)*.4)))}
  {const H=Hm
    const cel=.7,X0=-17+MOFF,X1=XF,Y0=-9,Y1=25,nx=Math.round((X1-X0)/cel),ny=Math.round((Y1-Y0)/cel)
    const frio=nieve||P.veg==='abeto',cota=frio?5.4:8.6,verde=P.veg==='abeto'||P.veg==='palmera'||P.veg==='olivo'
    const Lx=-.45,Ly=.75,Lz=.5
    for(let d=0;d<nx+ny-1;d++)for(let i=Math.max(0,d-ny+1);i<=Math.min(nx-1,d);i++){const j=d-i,X=X0+i*cel,Y=Y0+j*cel
      const h00=H(X,Y),h10=H(X+cel,Y),h11=H(X+cel,Y+cel),h01=H(X,Y+cel);if(h00+h10+h11+h01<.05)continue
      const gx=(h10+h11-h00-h01)/(2*cel),gy=(h01+h11-h00-h10)/(2*cel),nl=Math.hypot(gx,gy,1),lam=Math.max(0,(-gx*Lx-gy*Ly+Lz)/nl)
      const hm=(h00+h10+h11+h01)/4,ns=(Math.sin(X*12.9+Y*7.3)*43758.5)%1,cs=Math.abs(ns)
      let col=roca0;if(verde&&hm<5)col='#4f6a3a';else if(hm<2.5)col=P.suelo
      if(hm>cota+cs*1.4&&Math.hypot(gx,gy)<2.6)col='#eef3f7'
      const f=tono(col,(.5+.62*lam)*(.94+cs*.1)*(moja?.82:1))
      poly([[X,Y,h00],[X+cel,Y,h10],[X+cel,Y+cel,h11],[X,Y+cel,h01]],f,f)}}
  // frente de mina: bancos escalonados al fondo (X pequeño)
  const roca=c.terreno==='kimberlita'?'#5d6b6f':c.terreno==='mineral'?'#8a5a3c':c.terreno==='caliza'?'#cbbd9f':c.terreno==='tierra'||c.terreno==='arcilla'?'#9a7656':c.terreno==='carbon'?'#3a3a3c':c.terreno==='arena'?'#d8bf8a':roca0
  const st=Math.max(.75,(XF+4)/4.5),bx1=b=>XF-b*st
  for(const d of c.terreno==="kimberlita"?gemas:[]){const Y=EY-6+d.y*12,X=XF-.25-d.x*1.1,Z=Hm(X,Y)*(.35+.6*((d.p*7)%1)),[x,y]=iso(X,Y,Z),b=.5+.5*Math.sin(t*2+d.p)
    g.fillStyle=`rgba(170,246,255,${.35+.65*b})`;g.beginPath();g.moveTo(x,y-d.r*1.4);g.lineTo(x+d.r*.8,y);g.lineTo(x,y+d.r*1.4);g.lineTo(x-d.r*.8,y);g.fill()}
  // montón volado: se vacía con cada pasada del cazo
  const mkey=c.maquina+c.terreno
  if(!monton||monton.key!==mkey){monton=nuevoMonton(esc,XF,EY);monton.key=mkey}
  const m=monton,crece=voladura?ease(Math.min(1,voladura.t/1.3)):1
  if(fase<fasePrev-.3)mordida=eligeMordida(m,EX,EY,esc)
  if(fasePrev<.3&&fase>=.3&&!(pausa>0||pausaReal>0||amb)){muerde(m,Math.PI+mordida,EX,EY,esc)
    if(m.vol<m.vol0*.16&&!voladura){voladura={t:0};nVoladuras++;monton=nuevoMonton(esc,XF,EY);monton.key=mkey;sonido.boom?.()
      if(c.vel<=3600)anota('','Voladura',`Frente ${nVoladuras} volado · el montón vuelve a estar lleno`)
      for(let i=0;i<60;i++){const Y=EY-4.5+Math.random()*9,[x,y]=iso(XF+.2,Y,1+Math.random()*1.2);piedras.push({x,y,vx:(Math.random()*.6+.2)*k*.35,vy:-(Math.random()*.9+.3)*k*.4,l:1,r:1.5+Math.random()*3})
        if(i%3===0)humo.push({x,y,r:k*(.6+Math.random()),vx:(Math.random()-.3)*.4,vy:-.3-Math.random()*.5,a:.75,col:'176,150,118',g:.03})}}}
  fasePrev=fase
  {const mm=monton,gr=mm===m?crece:1,H=(i,j)=>i<0?mm.H0*1.15:i>=mm.nx||j<0||j>=mm.ny?0:mm.h[i][j]*gr
    for(let d=0;d<mm.nx+mm.ny-1;d++)for(let i=Math.max(0,d-mm.ny+1);i<=Math.min(mm.nx-1,d);i++){const j=d-i,hh=H(i,j);if(hh<.03)continue
      const X=mm.x0+i*mm.cel,Y=mm.y0+j*mm.cel,cl=mm.cel,hx=H(i+1,j),hy=H(i,j+1),n=mm.ruido[i*mm.ny+j],fr=mm.fresco[i*mm.ny+j]
      if(hh>hx){const f=tono(roca,.7+n*.06);poly([[X+cl,Y,hx],[X+cl,Y+cl,hx],[X+cl,Y+cl,hh],[X+cl,Y,hh]],f,f)}
      if(hh>hy){const f=tono(roca,.56+n*.06);poly([[X,Y+cl,hy],[X+cl,Y+cl,hy],[X+cl,Y+cl,hh],[X,Y+cl,hh]],f,f)}
      const sh=Math.max(-.22,Math.min(.22,(H(i-1,j)-hx)*.5+(H(i,j-1)-hy)*.25)),top=nieve&&!fr?tono('#eef3f6',.95+n*.05):tono(roca,(fr?1.08:.95)+sh*.6+(n-.5)*.14)
      poly([[X,Y,hh],[X+cl,Y,hh],[X+cl,Y+cl,hh],[X,Y+cl,hh]],top,top)
      if(n>.72){const [x,y]=iso(X+cl*.5,Y+cl*.5,hh),r=k*cl*(.25+n*.25);g.fillStyle=tono(roca,1.2);g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r*.3,y-r*.8);g.lineTo(x+r*.7,y-r*.5);g.lineTo(x+r,y+r*.2);g.lineTo(x,y+r*.45);g.fill();g.fillStyle=tono(roca,.62);g.beginPath();g.moveTo(x+r,y+r*.2);g.lineTo(x,y+r*.45);g.lineTo(x-r,y);g.lineTo(x-r*.2,y+r*.7);g.fill()}
      if(c.terreno==='kimberlita'&&n<.05){const [x,y]=iso(X+cl*.5,Y+cl*.5,hh),b=.5+.5*Math.sin(t*3+n*90);g.fillStyle=`rgba(190,250,255,${.4+.6*b})`;g.fillRect(x-1.5,y-1.5,3,3)}}}
  // sombras proyectadas por las máquinas
  if(sv){g.fillStyle=`rgba(20,16,30,${.22*luz})`;const sombra=(X,Y,dx,dy,z)=>{const c4=[[X-dx,Y-dy],[X+dx,Y-dy],[X+dx,Y+dy],[X-dx,Y+dy]],pts=casco(c4.concat(c4.map(([a,b])=>[a+sv[0]*z,b+sv[1]*z]))).map(([a,b])=>iso(a,b,0));g.beginPath();pts.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()}
    sombra(EX,EY,1.9*esc,2.2*esc,2.4*esc);const cy0=camY;if(!pickup)sombra(EX+1.3,cy0,1.3,3.1,2.4)}
  // objetos ordenados por profundidad
  const objs=[]
  const vegetal=(v)=>()=>{const [x,y]=iso(v.X,v.Y),z=k*v.s
    if(P.veg==='abeto'){for(let j=0;j<3;j++){g.fillStyle=j%2?'#24513a':'#2e6146';g.beginPath();g.moveTo(x,y-z*(2.6-j*.6));g.lineTo(x+z*(.7-j*.12),y-z*(.9-j*.5));g.lineTo(x-z*(.7-j*.12),y-z*(.9-j*.5));g.fill()}
      if(nieve){g.fillStyle='#f4f8fb';g.beginPath();g.moveTo(x,y-z*2.6);g.lineTo(x+z*.25,y-z*2.1);g.lineTo(x-z*.25,y-z*2.1);g.fill()}}
    else if(P.veg==='cactus'){g.fillStyle='#4f7a3a';g.fillRect(x-z*.12,y-z*1.5,z*.24,z*1.5);g.fillRect(x+z*.12,y-z*1.1,z*.3,z*.14);g.fillRect(x+z*.3,y-z*1.4,z*.14,z*.4)}
    else if(P.veg==='palmera'){g.strokeStyle='#7a5a3a';g.lineWidth=z*.16;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+z*.3,y-z,x+z*.1,y-z*2);g.stroke();g.fillStyle='#2f7d3a';for(let j=0;j<5;j++){g.beginPath();g.ellipse(x+z*.1+Math.cos(j*1.3)*z*.45,y-z*2+Math.sin(j*1.3)*z*.12,z*.55,z*.13,j*1.3,0,7);g.fill()}}
    else if(P.veg==='acacia'){g.fillStyle='#6b4c32';g.fillRect(x-z*.06,y-z*1.3,z*.12,z*1.3);g.fillStyle='#5d7d3a';g.beginPath();g.ellipse(x,y-z*1.4,z*.9,z*.22,0,0,7);g.fill()}
    else if(P.veg==='olivo'){g.fillStyle='#6b5a42';g.fillRect(x-z*.07,y-z*.8,z*.14,z*.8);g.fillStyle='#7d8f55';g.beginPath();g.arc(x,y-z*1.05,z*.5,0,7);g.fill()}
    else{g.strokeStyle=P.veg==='ichu'?'#c2a64e':'#b59a4a';g.lineWidth=1.5;for(let j=-3;j<=3;j++){g.beginPath();g.moveTo(x,y);g.lineTo(x+j*z*.12,y-z*(.6-Math.abs(j)*.05));g.stroke()}}}
  for(const v of veg)if(!(v.X<XF+4*esc&&v.Y<21)&&!(v.X>EX-.5&&v.X<EX+3.5&&v.Y>12))objs.push([v.X+v.Y,vegetal(v)])
  // torres de iluminación (remolque, mástil y 4 focos)
  const torres=[{X:XF+1.1,Y:EY-6.4,mira:[XF+2.4*esc,EY]},{X:EX+5.6,Y:5.2,mira:[EX+1.3,15]}]
  for(const T of torres){T.top=iso(T.X,T.Y,7.4);objs.push([T.X+T.Y,()=>{caja(T.X,T.Y,.35,1.2,2,.8,'#e8c22a');for(const sd of [-1,1]){const [x,y]=iso(T.X,T.Y+sd*.6,.35);g.fillStyle='#161616';g.beginPath();g.ellipse(x,y,k*.22,k*.26,0,0,7);g.fill()}
    const [x,y]=iso(T.X,T.Y,1.15),[x2,y2]=T.top;g.strokeStyle='#4b525c';g.lineWidth=Math.max(2,k*.16);g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()
    g.strokeStyle='#6b737e';g.lineWidth=1;for(let i=0;i<6;i++){const z=1.2+i;g.beginPath();g.moveTo(...iso(T.X-.08,T.Y,z));g.lineTo(...iso(T.X+.08,T.Y,z+.5));g.stroke()}
    g.fillStyle='#2d333b';g.fillRect(x2-k*.85,y2-k*.5,k*1.7,k*.62);for(let i=0;i<4;i++){const lx=x2-k*.72+i*k*.38;g.fillStyle=noche>.2?'#fffbe6':'#9aa0a8';g.fillRect(lx,y2-k*.4,k*.3,k*.42)}}])}
  // camión y container
  function dibujaCamion(camX,camY,lleno,nuevo=false){
  objs.push([camX+camY+1,()=>{
    for(const u of [-2.2,-.6,1.6])for(const sd of [-1.2,1.2]){const [x,y]=iso(camX+sd,camY+u,.5);g.fillStyle='#161616';g.beginPath();g.ellipse(x,y,k*.42,k*.5,0,0,7);g.fill()}
    caja(camX,camY,.5,2.6,6.2,.5,'#2b2b2b')
    caja(camX,camY+2.4,1,2.6,1.6,1.9,'#e0912a')
    poly([[camX-1.25,camY+1.62,2.3],[camX+1.25,camY+1.62,2.3],[camX+1.25,camY+1.62,2.75],[camX-1.25,camY+1.62,2.75]],noche>.3?'#ffd98a':'#9ad0e0')
    if(noche>.2){for(const sd of [-.8,.8]){const [x,y]=iso(camX+sd,camY+3.22,1.3);g.fillStyle='#fffbe6';g.beginPath();g.arc(x,y,k*.16,0,7);g.fill()}}
    caja(camX,camY-.7,1,2.6,4.4,1.6,'#d84b2a')
    if(lleno>0){const [x,y]=iso(camX,camY-.7,2.6);g.fillStyle=tono(roca,.95);g.beginPath();g.ellipse(x,y,k*2,k*1.1,0,0,7);g.fill();g.fillStyle=tono(roca,1.15);g.beginPath();g.ellipse(x,y-k*lleno*.9,k*1.5*lleno+2,k*.8*lleno+1,0,0,7);g.fill();for(let i=0;i<Math.round(lleno*14);i++){const a=i*2.4,rr=(i%5)/5*lleno;g.fillStyle=tono(roca,i%2?.8:1.3);g.fillRect(x+Math.cos(a)*k*1.3*rr-2,y-k*lleno*.9+Math.sin(a)*k*.6*rr-2-k*.3*(1-rr)*lleno,4+(i%3),3+(i%2))}}
    const [lx,ly]=iso(camX,camY-.7,3.4);g.fillStyle='#000a';g.font=`700 ${Math.max(10,k*.75)}px Raleway,system-ui`;g.textAlign='center';const tx=camion>0?(lleno?`Lleno · ${c.contenedor} t`:"Vacío"):`${fmt(cont,1)} / ${c.contenedor} t`,tw=g.measureText(tx).width+10
    g.fillRect(lx-tw/2,ly-k*1.6,tw,k*.95+4);g.fillStyle='#fff';rotulo2D(tx,lx,ly-k*.9)}])
  }
  if(!pickup)dibujaCamion(camX,camY,lleno)
  if(entrante)dibujaCamion(entrante.x,entrante.y,0,true)
  const parada=pausa>0||pausaReal>0||amb||camion>0,p=pickup?{r:.43,y:.33,cazo:-.15}:pose(parada?0:fase)
  const yaw=pickup?2.16:lerp(Math.PI+mordida,Math.PI*.42,p.giro)
  const operarios=pickup&&servicio>.23&&servicio<.82?[0,1].map(i=>({
    x:lerp(pickup.x+1.28+i*.5,EX+Math.cos(yaw)*6.35*esc+(i?1.12:-.9)*esc,pickup.paso),
    y:lerp(pickup.y-.7+i, EY+Math.sin(yaw)*6.35*esc+(i?1.35:.28)*esc,pickup.paso)
  })):[]
  const utilitario=pickup||evento&&!evento.dron&&evento
  if(utilitario){
   const {x,y}=utilitario
   objs.push([x+y,()=>{
    for(const a of [-.85,.85])for(const b of [-1.4,1.4])caja(x+a,y+b,0,.32,.76,.75,'#202328')
    caja(x,y,.44,1.9,4.6,.72,'#f3f5f7');caja(x,y-.25,1.16,1.8,1.9,.75,'#375569')
    caja(x,y-.25,1.91,1.9,1.95,.1,'#fafafa');caja(x,y,2.01,.92,.3,.2,Math.sin(t*14)>0?'#ff8b00':'#ffe796')
    caja(x,y+1.44,1.15,1.64,1.47,.35,'#454e56');caja(x,y,.81,1.94,4.65,.18,'#ff6329')
   }])
  }
  for(const {x,y} of operarios)objs.push([x+y+1,()=>{
    for(const a of [-.1,.1])caja(x+a,y,0,.15,.18,.65,'#203349')
    caja(x,y,.63,.45,.34,.76,'#fa7221');caja(x,y,.9,.46,.36,.13,'#fff757')
    caja(x,y,1.39,.27,.25,.26,'#d9aa82');caja(x,y,1.65,.39,.39,.14,'#ffd400')
    if(pickup.paso===1)caja(x,y-.21,1,.1,.7,.1,'#dedede')
  }])
  if(evento?.dron)objs.push([80,()=>{
    const [x,y]=iso(evento.x,evento.y,evento.z)
    g.fillStyle='#252b30';g.fillRect(x-k,y-2,2*k,4)
    for(const a of [-1,1]){g.fillStyle='#fff';g.fillRect(x+a*k-k*.45,y-4,k*.9,2)}
    g.fillStyle='#ff5330';g.fillRect(x-2,y,4,5)
  }])
  const ux=Math.cos(yaw),uy=Math.sin(yaw)
  objs.push([EX+EY,()=>{
    // orugas
    for(const sd of [-1,1])caja(EX+sd*1.35*esc,EY,0,1*esc,4.4*esc,.9*esc,'#2f3339')
    caja(EX,EY,.9*esc,1.4*esc,1.4*esc,.4*esc,'#3d4652')
    // superestructura girada
    const B=(dx,dy)=>[EX+ux*dx-uy*dy,EY+uy*dx+ux*dy]
    const [cx0,cy0]=B(-.5*esc,0);caja(cx0,cy0,1.3*esc,3.6*esc,2.7*esc,1.1*esc,C1,yaw)
    const [kx,ky]=B(.5*esc,-.75*esc);caja(kx,ky,2.4*esc,1.3*esc,1.1*esc,1.2*esc,C1,yaw)
    {const [a,b]=B(1.16*esc,-.75*esc);const q=[[a-uy*.45*esc,b+ux*.45*esc],[a+uy*.45*esc,b-ux*.45*esc]];poly([[...q[0],2.55*esc],[...q[1],2.55*esc],[...q[1],3.45*esc],[...q[0],3.45*esc]],noche>.3?'#ffd98a':'#244b5c')}
    {const [ex,ey]=B(-1.7*esc,.7*esc),[x,y]=iso(ex,ey,2.4*esc),[x2,y2]=iso(ex,ey,3.1*esc);g.strokeStyle='#222';g.lineWidth=Math.max(2,k*.14);g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()
      if(!parada&&Math.random()<(fase<.45?.5:.15))humo.push({x:x2,y:y2,r:k*.2,vx:.15+Math.random()*.2,vy:-.5-Math.random()*.3,a:fase<.45?.5:.25,col:'50,50,54',g:.035})}
    const [cwx,cwy]=B(-2.1*esc,0);caja(cwx,cwy,1.3*esc,.6*esc,2.6*esc,1*esc,'#2b2b2b',yaw)
    {const [x,y]=iso(cx0,cy0,2.5*esc);g.fillStyle=C2;g.font=`800 ${Math.max(9,k*.7*esc)}px system-ui`;g.textAlign='center';rotulo2D(M.marca.toUpperCase(),x,y+k*.35)}
    // brazo: IK de dos tramos en el plano vertical del giro
    const L1=4.3*esc,L2=3.3*esc,h0=2.2*esc,b0=.9*esc
    const dist=2.4*esc+p.r*4.6*esc,zt=Math.max(-.2,p.y*6*esc-.3)
    const dx=dist-b0,dz=zt-h0,d=Math.min(Math.hypot(dx,dz),L1+L2-.01),a0=Math.atan2(dz,dx),cA=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))))
    const ang=a0+cA,er=b0+L1*Math.cos(ang),ez=h0+L1*Math.sin(ang)
    const a2=Math.atan2(zt-ez,dist*(d/Math.hypot(dx,dz))+b0*(1-d/Math.hypot(dx,dz))-er)
    const wr=er+L2*Math.cos(a2),wz=ez+L2*Math.sin(a2)
    const at=(r,z)=>{const [X,Y]=B(r,0);return iso(X,Y,z)}
    const S0=at(b0,h0),E0=at(er,ez),W0=at(wr,wz)
    g.lineCap='round';g.strokeStyle=tono(C1,.8);g.lineWidth=k*.75*esc;g.beginPath();g.moveTo(...S0);g.lineTo(...E0);g.stroke()
    g.strokeStyle=C1;g.lineWidth=k*.55*esc;g.beginPath();g.moveTo(...S0);g.lineTo(...E0);g.stroke()
    g.strokeStyle=tono(C1,.85);g.lineWidth=k*.42*esc;g.beginPath();g.moveTo(...E0);g.lineTo(...W0);g.stroke()
    g.strokeStyle='#aab';g.lineWidth=k*.14*esc;const H1=at(b0+.6*esc,h0-.5*esc),H2=at(lerp(b0,er,.6),lerp(h0,ez,.6)-.3*esc);g.beginPath();g.moveTo(...H1);g.lineTo(...H2);g.stroke()
    // cazo: perfil en el plano del brazo, con dientes según desgaste
    const rot=p.cazo,bc=(r,z)=>{const cr=Math.cos(rot),sr=Math.sin(rot);return at(wr+(r*cr-z*sr)*esc,wz+(r*sr+z*cr)*esc)}
    const pts=[bc(0,0),bc(.25,-1.5),bc(1.25,-1.55),bc(1.6,-.8),bc(1.05,.15)]
    g.fillStyle='#3d4652';g.beginPath();pts.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill();g.strokeStyle='#22272d';g.lineWidth=1;g.stroke()
    if(fase>.3&&fase<.8&&!parada){const q=bc(.8,-.3);g.fillStyle=tono(roca,.9);g.beginPath();g.ellipse(q[0],q[1],k*.9*esc,k*.4*esc,0,0,7);g.fill()}
    const wmax=Math.max(...desg)/100,len=.65*(1-.7*wmax),romo=c.sistema==='martillo'?wmax:0
    g.fillStyle=wmax>.75?'#ef5b3b':'#d9d2c4'
    for(const o of [-.06,0,.06]){const a=bc(1.6,-.8+o),b=bc(1.6+len*.7,-.8-len*.7+o),m=bc(1.45,-.62+o);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...m);g.fill()
      if(romo>.2){g.beginPath();g.arc(b[0],b[1],k*.12*romo*esc,0,7);g.fill()}}
    // material cayendo al container
    if(fase>.76&&fase<.9&&Math.random()<.5){const [x,y]=iso(camX,camY-.7,2.6);humo.push({x:x+(Math.random()-.5)*k*2,y,r:k*.4,vx:(Math.random()-.5)*.4,vy:-.25,a:.4,col:'190,165,130',g:.04})}
    if(fase>.74&&fase<.95&&!parada){
      if(!caida.length)caida=Array.from({length:14},()=>({x:Math.random(),y:0,v:Math.random()*.3}))
      const q=bc(1,-1);for(const r of caida){r.y+=.04+r.v*.02;g.fillStyle=tono(roca,.8);g.fillRect(q[0]+(r.x-.5)*k*1.4,q[1]+r.y*k*3,3,3)}}else caida=[]
    if(noche>.2){const [x,y]=at(.9*esc,3.1*esc);g.fillStyle='#fff6cf';g.beginPath();g.arc(x,y,3,0,7);g.fill()}
  }])
  // ambulancia: llega por el camino, recoge al operario y se va con la sirena
  if(amb){const q=amb.t/amb.dur,AY=q<.35?lerp(26,11.5,ease(q/.35)):q<.65?11.5:lerp(11.5,26,ease((q-.65)/.35)),AX=15.2
    objs.push([AX+AY,()=>{for(const u of [-1.1,1.1])for(const sd of [-.8,.8]){const [x,y]=iso(AX+sd,AY+u,.35);g.fillStyle='#161616';g.beginPath();g.ellipse(x,y,k*.3,k*.35,0,0,7);g.fill()}
      caja(AX,AY-.3,.35,1.8,3,1.8,'#f6f6f2');caja(AX,AY+1.6,.35,1.8,1,1.2,'#f6f6f2')
      poly([[AX+.9,AY-1.8,1.1],[AX+.9,AY+1.2,1.1],[AX+.9,AY+1.2,1.4],[AX+.9,AY-1.8,1.4]],'#e23a2a')
      poly([[AX-.9,AY+2.1,1.4],[AX+.9,AY+2.1,1.4],[AX+.9,AY+2.1,.9],[AX-.9,AY+2.1,.9]],'#9ad0e0')
      const [cx,cy]=iso(AX+.92,AY-.3,1.6);g.fillStyle='#e23a2a';g.fillRect(cx-k*.12,cy-k*.4,k*.24,k*.8);g.fillRect(cx-k*.4,cy-k*.12,k*.8,k*.24)
      const b=Math.sin(t*16)>0,[bx,by]=iso(AX,AY,2.3);g.fillStyle=b?'#3b7bff':'#ff3b3b';g.fillRect(bx-k*.4,by-k*.2,k*.8,k*.3)
      g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(bx,by,0,bx,by,k*5);gl.addColorStop(0,b?'#3b7bff77':'#ff3b3b77');gl.addColorStop(1,'#0000');g.fillStyle=gl;g.fillRect(bx-k*5,by-k*5,k*10,k*10);g.restore()
      if(q>.2&&q<.62){const sx3=lerp(11.5,14,Math.min(1,(q-.2)/.38)),sy=lerp(9.5,AY-2.4,Math.min(1,(q-.2)/.38)),[x,y]=iso(sx3,sy,.6);g.fillStyle='#ddd';g.fillRect(x-k*.9,y-k*.2,k*1.8,k*.3);g.fillStyle='#f97c3c';g.fillRect(x-k*.6,y-k*.5,k*1,k*.3);g.fillStyle='#ffe594';g.beginPath();g.arc(x+k*.6,y-k*.38,4,0,7);g.fill()
        const [p1,p2]=iso(sx3+.8,sy,0);g.fillStyle='#2a6fd0';g.fillRect(p1-3,p2-k*1.5,6,k*1.2)}}])}
  if(herido&&amb&&amb.t/amb.dur<.2){objs.push([20,()=>{const [x,y]=iso(11.6,9.6,0);g.fillStyle='#f97c3c';g.fillRect(x-k*.6,y-k*.3,k*1.1,k*.3);g.fillStyle='#ffe594';g.beginPath();g.arc(x+k*.6,y-k*.2,4,0,7);g.fill()
    g.fillStyle='#ffd400';g.beginPath();g.moveTo(x,y-k*2.6);g.lineTo(x+k*.7,y-k*1.4);g.lineTo(x-k*.7,y-k*1.4);g.fill();g.fillStyle='#000';g.font=`800 ${k*.8}px system-ui`;g.textAlign='center';rotulo2D('!',x,y-k*1.55)}])}
  objs.sort((a,b)=>a[0]-b[0]);for(const [,f] of objs)f()
  for(const q of chispas){q.x+=q.vx;q.y+=q.vy;q.vy+=.4;q.l-=.04;g.fillStyle=`rgba(255,200,90,${q.l})`;g.fillRect(q.x,q.y,3,3)}
  chispas=chispas.filter(q=>q.l>0)
  g=g2d
  // tiempo atmosférico
  if(moja||tiempo==='nieve'||tiempo==='polvo'){const nv=tiempo==='nieve',pv=tiempo==='polvo'
    g.strokeStyle=pv?'rgba(205,170,120,.55)':'rgba(200,215,235,.55)';g.fillStyle='rgba(255,255,255,.9)';g.lineWidth=1
    for(const r of lluvia){r.y=(r.y+(nv?.0025:pv?.002:.02)*r.v)%1;if(pv)r.x=(r.x+.006*r.v)%1;else if(nv)r.x=(r.x+Math.sin(t+r.v*9)*.0006+1)%1
      const x=r.x*W,y=r.y*H;if(nv){g.beginPath();g.arc(x,y,1.2+r.v,0,7);g.fill()}else if(pv){g.beginPath();g.moveTo(x,y);g.lineTo(x+14*r.v,y+1);g.stroke()}else{g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y+12*r.v);g.stroke()}}}
  if(tiempo==='polvo'){g.fillStyle='rgba(196,150,96,.22)';g.fillRect(0,0,W,H)}
  if(tiempo==='niebla'){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(230,232,236,.15)');gr.addColorStop(1,'rgba(230,232,236,.55)');g.fillStyle=gr;g.fillRect(0,0,W,H)}
  if(tiempo==='calor'){g.fillStyle='rgba(255,170,60,.1)';g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.12)';for(let i=0;i<6;i++){const y=H*(.55+i*.07);g.beginPath();for(let x=0;x<=W;x+=12)g.lineTo(x,y+Math.sin(x*.05+t*4+i)*2);g.stroke()}}
  if(tiempo==='tormenta'){if(rayo<=0&&Math.random()<.006)rayo=1;if(rayo>0){g.fillStyle=`rgba(255,255,255,${rayo*.5})`;g.fillRect(0,0,W,H);g.strokeStyle=`rgba(255,255,230,${rayo})`;g.lineWidth=2;g.beginPath();let x=W*(.6+.1*Math.sin(now)),y=0;g.moveTo(x,y);while(y<H*.4){x+=(Math.random()-.5)*30;y+=20;g.lineTo(x,y)}g.stroke();rayo-=.08}}
  if(modo3d)g=nulo
  // humo, polvo y piedras de voladura
  if(camion>0&&Math.random()<.6){const [x,y]=iso(camX,camY-3,0);humo.push({x,y,r:k*.5,vx:-.2,vy:-.15,a:.35,col:'180,160,130',g:.05})}
  if(humo.length>220)humo.splice(0,humo.length-220)
  for(const q of humo){q.x+=q.vx;q.y+=q.vy;q.r+=k*q.g*.3;q.a*=.975;g.fillStyle=`rgba(${q.col},${q.a})`;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}
  humo=humo.filter(q=>q.a>.02)
  for(const q of piedras){q.x+=q.vx;q.y+=q.vy;q.vy+=k*.02;q.l-=.012;g.fillStyle=tono(roca,.7);g.fillRect(q.x,q.y,q.r,q.r)}
  piedras=piedras.filter(q=>q.l>0)
  if(voladura){voladura.t+=1/60;if(voladura.t<.25){g.fillStyle=`rgba(255,240,200,${.5*(1-voladura.t/.25)})`;g.fillRect(0,0,W,H)}if(voladura.t>2.5)voladura=null}
  g=g2d
  // noche: capa de oscuridad recortada por charcos de luz (focos, cabina, faros)
  if(noche>.04&&!modo3d){const dpr=cv.width/W;if(lcv.width!==cv.width||lcv.height!==cv.height){lcv.width=cv.width;lcv.height=cv.height}
    lg.setTransform(dpr,0,0,dpr,0,0);lg.globalCompositeOperation='source-over';lg.clearRect(0,0,W,H)
    const os=lg.createLinearGradient(0,0,0,H);os.addColorStop(0,`rgba(3,6,20,${.15*noche})`);os.addColorStop(.3,`rgba(3,6,20,${.8*noche})`);os.addColorStop(1,`rgba(3,6,20,${.84*noche})`);lg.fillStyle=os;lg.fillRect(0,0,W,H)
    const tip=[EX+ux*(2.4+p.r*4.6)*esc,EY+uy*(2.4+p.r*4.6)*esc],hum=moja||tiempo==='niebla'||tiempo==='polvo'||tiempo==='nieve'
    const charcos=[[...torres[0].mira,7.2*esc,1],[...torres[1].mira,5.5,1],[...tip,2.4*esc,.9],[EX,EY,3*esc,.7],[camX,camY+5,2.6,camion>0?.9:.5]]
    if(amb){const q=amb.t/amb.dur;charcos.push([15.2,q<.35?lerp(26,11.5,ease(q/.35)):q<.65?11.5:lerp(11.5,26,ease((q-.65)/.35)),3,.7])}
    const charco=(ctx,X,Y,r,a,col)=>{const [x,y]=iso(X,Y,0);ctx.save();ctx.translate(x,y);ctx.scale(1,.58);const gr=ctx.createRadialGradient(0,0,0,0,0,r*k);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(.55,`rgba(${col},${a*.55})`);gr.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,r*k,0,7);ctx.fill();ctx.restore()}
    lg.globalCompositeOperation='destination-out';for(const [X,Y,r,a] of charcos)charco(lg,X,Y,r,a,'0,0,0')
    g.drawImage(lcv,0,0,W,H)
    g.save();g.globalCompositeOperation='lighter'
    for(const [X,Y,r,a] of charcos)charco(g,X,Y,r*.7,a*.08*noche,'255,200,130')
    // haces de los focos, más visibles con lluvia, nieve, polvo o niebla
    for(const T of torres){const [x2,y2]=T.top,[ax,ay]=iso(...T.mira,0),wv=(T===torres[0]?5:3.8)*k,bg=g.createLinearGradient(x2,y2,ax,ay);bg.addColorStop(0,`rgba(255,240,200,${(hum?.2:.09)*noche})`);bg.addColorStop(.7,`rgba(255,240,200,${(hum?.06:.025)*noche})`);bg.addColorStop(1,'rgba(255,240,200,0)')
      g.fillStyle=bg;g.beginPath();g.moveTo(x2-k*.7,y2-k*.2);g.lineTo(x2+k*.7,y2-k*.2);g.lineTo(ax+wv,ay+wv*.3);g.lineTo(ax-wv,ay-wv*.1);g.closePath();g.fill()
      for(let i=0;i<4;i++){const lx=x2-k*.57+i*k*.38,fl=g.createRadialGradient(lx,y2-k*.2,0,lx,y2-k*.2,k*.7);fl.addColorStop(0,`rgba(255,250,225,${.7*noche})`);fl.addColorStop(1,'rgba(255,250,225,0)');g.fillStyle=fl;g.fillRect(lx-k*1.3,y2-k*1.5,k*2.6,k*2.6)}}
    // focos de trabajo de la excavadora hacia el cazo
    {const [cx,cy]=iso(EX+ux*.9*esc,EY+uy*.9*esc,3.2*esc),[bx2,by2]=iso(...tip,.4),bg=g.createLinearGradient(cx,cy,bx2,by2);bg.addColorStop(0,`rgba(255,245,215,${(hum?.3:.18)*noche})`);bg.addColorStop(1,'rgba(255,245,215,0)');g.fillStyle=bg;g.beginPath();g.moveTo(cx,cy-3);g.lineTo(cx,cy+3);g.lineTo(bx2+k*1.6,by2+k*.6);g.lineTo(bx2-k*1.6,by2-k*.2);g.fill()
      const fl=g.createRadialGradient(cx,cy,0,cx,cy,k*.9);fl.addColorStop(0,`rgba(255,250,225,${.6*noche})`);fl.addColorStop(1,'rgba(255,250,225,0)');g.fillStyle=fl;g.fillRect(cx-k,cy-k,k*2,k*2)}
    // faros del camión
    for(const sd of [-.8,.8]){const [x,y]=iso(camX+sd,camY+3.22,1.3),fl=g.createRadialGradient(x,y,0,x,y,k*.8);fl.addColorStop(0,`rgba(255,250,225,${.9*noche})`);fl.addColorStop(1,'rgba(255,250,225,0)');g.fillStyle=fl;g.fillRect(x-k,y-k,k*2,k*2)}
    g.restore()}
  if(modo3d&&e3d){e3d.render({P,roca0,roca,nieve,moja,XF,EX,EY,MOFF,Hm,veg,gemas:c.terreno==="kimberlita"?gemas:[],m:monton,gr:monton===m?crece:1,esc,perfil:c.diseno,maq:c.maquina,C1,C2,marca:M.marca,n:c.n,t,noche,arriba,abajo,tiempo,hh,luz,ocaso,
      yaw,p,fase,entrante,pickup,operarios,evento,parada:!!parada,desg,mart:c.sistema==='martillo',pausaR:pausa>0||pausaReal>0,amb,herido,camX,camY,lleno,torres,voladura})
    if(entrante){
      const [x,y]=e3d.proj(entrante.x,entrante.y,4)
      g.fillStyle='#135841';g.fillRect(x-26,y-15,52,19);g.fillStyle='white';g.font='700 12px system-ui';g.textAlign='center';rotulo2D('Vacío',x,y)
    }
    const [lx,ly,vis]=e3d.proj(camX,camY-.7,4.2);if(vis&&!pickup){g.fillStyle='#000a';g.font=`700 12px Raleway,system-ui`;g.textAlign='center';const tx=camion>0?`Lleno · ${c.contenedor} t`:`${fmt(cont,1)} / ${c.contenedor} t`,tw=g.measureText(tx).width+12;g.fillRect(lx-tw/2,ly-18,tw,20);g.fillStyle='#fff';rotulo2D(tx,lx,ly-4)}}
  // fuegos artificiales al cumplir el objetivo
  if(fuegos){fuegos.t+=(now-(fuegos.prev||now))/1000;fuegos.prev=now
    if(fuegos.t<5&&(Math.random()<.09||cohetes.length<40)){const x0=W*(.15+Math.random()*.7),y0=H*(.12+Math.random()*.3),hue=Math.random()*360
      for(let i=0;i<70;i++){const a=Math.random()*7,v=1+Math.random()*3.2;cohetes.push({x:x0,y:y0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,hue})}}
    g.save();g.globalCompositeOperation='lighter'
    for(const q of cohetes){q.x+=q.vx;q.y+=q.vy;q.vy+=.035;q.vx*=.985;q.l-=.011;g.fillStyle=`hsla(${q.hue},100%,65%,${q.l})`;g.fillRect(q.x,q.y,2.5,2.5)}
    g.restore();cohetes=cohetes.filter(q=>q.l>0)}
  // cambio de dientes: 2 s de parada visible con el tiempo añadido según el enganche
  if(pausaReal>0&&!amb){const mart=c.sistema==='martillo',bw=Math.min(W*.92,420),bx=(W-bw)/2,by=H-66
    g.fillStyle=mart?'#cd003aee':'#202020ee';g.fillRect(bx,by,bw,58);g.fillStyle='#fff';g.textAlign='center';g.font=`800 ${W<540?11:14}px Raleway,system-ui`
    rotulo2D(traducir(faseServicio(servicio)).toUpperCase(),W/2,by+20)
    g.font='600 13px Raleway,system-ui';rotulo2D(`+${fmt(cambioMin)} min de parada añadidos · ${c.n} dientes`,W/2,by+38)
    g.fillStyle='#ffffff40';g.fillRect(bx+10,by+46,bw-20,5);g.fillStyle='#fff';g.fillRect(bx+10,by+46,(bw-20)*servicio,5)}
  if(W>540){g.textAlign='right';g.fillStyle='#000a';g.fillRect(W-262,10,252,62);g.fillStyle='#fff';g.font='600 13px system-ui';rotulo2D(`${M.nombre} · ${fmt(M.peso,1)} t`,W-18,28)
    g.fillStyle='#ddd';g.font='12px system-ui';rotulo2D(`${SISTEMAS[c.sistema].nombre} ${c.diseno} × ${c.n} · ${c.contenedor} t`,W-18,45);rotulo2D(`${P.bandera} ${P.nombre} · ${sitio(c)||P.zona}`.slice(0,44),W-18,62)}
  g.textAlign='left'
  if(W<540){g.fillStyle='#000a';g.fillRect(6,6,W-12,24);g.fillStyle='#fff';g.font='600 11.5px system-ui';rotulo2D(`${R.txt} · ${T0.icono} ${T0.nombre} · ${pausaReal>0?'cambio':amb?'accidente':'ciclo '+fmt(ev.seg)+' s'}`,12,22);return}
  g.fillStyle='#000a';g.fillRect(10,10,250,80);g.fillStyle='#fff';g.font='600 15px system-ui'
  rotulo2D(`${R.txt}  ${hh>=6&&hh<18?'☀':'☾'}`,18,30);g.fillStyle='#ddd';g.font='12px system-ui'
  rotulo2D(`${T0.icono} ${T0.nombre} · ritmo medio ${fmt(ev.clima*100,1)} %`,18,48)
  rotulo2D(`Ciclo ${fmt(ev.seg)} s · llenado ${fmt(ev.llenado*100)} %`,18,64)
  rotulo2D(pausa>0||pausaReal>0?'Parada: cambio de dientes':amb?'Parada: accidente':etapa==='prep'?'Esperando arranque':etapa==='fin'?'Trabajo terminado':camion?'Relevo de camiones':evento?.dron?'Dron de topografía':evento?'Inspección de pista':'Excavando',18,80)
}

// ---------- previsión del plan (simulación determinista sin animación) ----------
let _prev=null,_key=''
function prevision(){
  const k=JSON.stringify(c)
  if(k!==_key){_key=k;_prev=proyectar(c)}
  return _prev
}
let horizonteKey='',conPlazo
function proyectarLimitado(){
 const k=JSON.stringify(c)
 if(horizonteKey!==k){conPlazo=proyectar(c,c.horizonte*jornada(c));horizonteKey=k}
 return conPlazo
}
function pintaPlan(){
  const r=prevision(),dias=r.horas/jornada(c),lim=c.horizonte&&dias>c.horizonte
  const real=Math.max(1,(r.horas*3600-r.cambios*r.min_cambio*60)/c.vel+r.cambios*MIN_CAMBIO_REAL)
  energiaUI(c,r,cambia)
  {const P=PAISES[c.pais],mn=MINAS[c.mina],f=fotoLugar(mn?c.mina:c.pais),M=MAQUINAS[c.maquina],T=TERRENOS[c.terreno]
   $('planHero').innerHTML=resumenPlan({foto:f.src,pie:f.pie,lugar:lugar(),bandera:P.bandera,zona:mn?.zona?mn.zona+' · '+P.nombre:P.zona,material:T.nombre,dens:fmt(c.densidad,2),fotoMat:'img/materiales/'+c.terreno+'.webp',
    clima:c.clima?TIEMPOS[c.clima].icono+' '+TIEMPOS[c.clima].nombre:'clima típico del país',maquina:M.nombre,maqSvg:maqSVG(M),peso:fmt(M.peso),cazo:fmt(c.cazo,2),camion:fmt(c.contenedor),
    diente:SISTEMAS[c.sistema].nombre+' '+c.diseno,dienteArte:ORIGEN[c.sistema]?perspectiva(c.sistema,c.diseno):dienteArte(c.sistema,c.diseno,{w:'100%',oscuro:true}),n:c.n,objetivo:fmt(c.objetivo),
    dias:dias<1?horas(r.horas):fmt(dias,dias<10?1:0)+' días',viajes:fmt(r.viajes),cambios:fmt(r.cambios),eur:fmt(r.eur_t,3),real:real<90?fmt(real)+' s':fmt(real/60,1)+' min',mapa:mapaMundi(mn?c.mina:c.pais,lugar())})
   $('pmArrancar').onclick=arrancar}
  $('planInfo').textContent=lugar()+' · '+MAQUINAS[c.maquina].nombre+' · '+TERRENOS[c.terreno].nombre+' · '+etq(c)+' × '+c.n+' · Objetivo de '+fmt(c.objetivo)+' t'+condiciones()
  $('estimacion').innerHTML=`<div><b>${dias<1?horas(r.horas):fmt(dias,2)+' días'}</b><small>hasta el objetivo</small></div>
   <div><b>${fmt(r.cambios)} ${r.cambios===1?'cambio':'cambios'}</b><small>${fmt(r.cambios*c.n)} puntas de recambio</small></div>
   <div><b>${fmt(r.coste_dientes)} €</b><small>repuestos · ${fmt(r.eur_t,3)} €/t en total</small></div>
   <div><b>${riesgo(r.lesiones)}</b><small>lesiones esperadas</small></div>
   <div><b>≈ ${real<90?fmt(real)+' s':fmt(real/60,1)+' min'}</b><small>de simulación hasta el objetivo</small></div>`
  const q=ciclo(c,estado(c)),m=medida(c)
  $('logistica').innerHTML=`<div><b>${fmt(Math.min(q.ton,c.contenedor,c.objetivo),2)} t</b><small>capacidad por palada nueva · ${fmt(q.seg,1)} s</small></div>
   <div><b>${fmt(r.viajes)} viajes</b><small>caja de ${c.contenedor} t · ${fmt(r.espera,1)} h en relevos</small></div>
   <div><b>${fmt(r.coste,2)} €</b><small>Coste total estimado al objetivo</small></div>`
  $('costePlan').innerHTML='<p>'+origenPAI(c)+' · '+fmt(r.eur_t,4)+' €/t</p><dl>'+[
    ['Máquina y operador',r.coste_maquina],['Repuestos por desgaste e incidencias',r.coste_dientes],['Daños esperados',r.coste_danos],
    ['Energía adicional',r.coste_energia],['Coste de detección',r.coste_sensor]
  ].map(([k,v])=>`<div><dt>${k}</dt><dd>${fmt(v,2)} €</dd></div>`).join('')+'</dl>'
  $('planSensor').textContent=(r.deteccion?'GET DETECTION · '+fmt(r.coste_sensor,2)+' € · '+riesgoDetectado(c)+' %':'Sin detección · '+c.riesgoBase+' %')+' · Llegada a trituradora por pérdida'
  if(r.deteccion){
    const {neto}=balanceSensor(c,r)
    $('planSensor').textContent+=' · Saldo al objetivo · '+(neto>0?'+':'')+fmt(neto,2)+' €'
  }
  $('baseMedida').textContent=etq(c)+' · '+MAQUINAS[c.maquina].nombre+' · '+TERRENOS[c.terreno].nombre+'. Introduce la vida observada al '+c.umbral+' % de desgaste máximo. Las casillas vacías usan el modelo. Los ajustes se conservan en esta sesión para el montaje y el frente.'
  for(const [k,val] of Object.entries({precio:m.precio,min:m.min,vida:m.vida?+vidaJuego(diente(c)).toFixed(1):undefined})){
    const i=$('medir').elements[k];i.value=val??'';i.placeholder=fmt({precio:diente(c).coste,min:minutos(c),vida:vidaJuego(diente(c))}[k],1)
  }
  $('calibrar').querySelector('summary').textContent=Object.keys(m).length?'Mediciones aplicadas · editar datos de campo':'Calibrar el diente con mediciones de campo'
  $('candidato').innerHTML=''
  $('extender').hidden=!!r.cambios
  if(!r.cambios){
    const t=metaCambio(c)
    $('extender').innerHTML='El primer juego cubre el objetivo. '+(t?`<button id="expandir">Ampliar a ${fmt(t)} t para ver el primer cambio</button>`:'')
    if(t)$('expandir').onclick=()=>cambia({objetivo:t})
  }
  $('planAvisos').innerHTML=(q.ton>c.contenedor?'<p class="alerta">La caja admite menos que una palada completa. La simulación limita la carga a la capacidad del camión.</p>':'')+(lim?`<p class="alerta">El plazo de ${c.horizonte} días terminará antes de llegar al objetivo. Se moverán unas ${fmt(proyectarLimitado().ton)} t.</p>`:'')+lista(avisosDe(c))
}
$('buscar').onclick=()=>{
 if(aptitud(c).length){$('candidato').textContent='Para una recomendación de flota completa Mi cazo y verifica la carga neta. Puedes comparar supuestos en A/B.';return}
 const validas=opciones().filter(r=>r.sistema!=='martillo'&&!advertencias(c,r.sistema,r.diseno).length)
 const best=validas[0],div=$('candidato')
 if(!best){div.textContent='Ninguna combinación pasa todos los criterios. Revisa las advertencias de penetración, abrasión e impacto.';return}
 const actual=prevision(),delta=actual.coste-best.coste
 const txt=delta>0?'Ahorro previsto de '+fmt(delta)+' € frente al actual.':delta<0?'El actual cuesta '+fmt(-delta)+' € menos, pero presenta avisos.':'Mismo coste previsto que el equipo actual.'
 div.innerHTML=`<b>${etq(best)} · ${fmt(best.eur_t,3)} €/t</b> · ${origenPAI(c,best.sistema,best.diseno)} · ${validas.length} opciones sin avisos para todo el objetivo. ${txt} ${codigo(best)!==codigo(c)?'<button id="verMejor">Comparar con el actual</button>':''}<br><small>Resultado del modelo. Verifica el montaje y realiza ensayos comparables antes de elegir proveedor.</small>`
 if($('verMejor'))$('verMejor').onclick=()=>{fija=codigo(c);alternativa=codigo(best);guardar();navegar('comparar')}
}
function calibrar(valores){
 const medidas={...c.medidas}
 if(valores)medidas[clave(c)]=valores
 else delete medidas[clave(c)]
 cambia({medidas})
}
$('medir').onsubmit=e=>{
 e.preventDefault()
 const valores={}
 for(const [k,v] of new FormData(e.target))if(v!=='')valores[k]=k==='vida'?+v*Math.max(...reparto(c.n))*100/c.umbral:+v
 calibrar(Object.keys(valores).length?valores:null)
}
$('borrarMed').onclick=()=>calibrar(null)
// ---------- paneles ----------
function paneles(){
  const r=resumen(c,s),pct=Math.min(1,s.ton/c.objetivo),est=prevision()
  const set=(id,v,sm)=>{$(id).querySelector('.v').textContent=v;$(id).querySelector('small').innerHTML=sm}
  $('vivoEnergia').textContent=energiaTexto(r)
  $('saltar').disabled=etapa!=='run'||!!amb||pausaReal>0
  $('saltar').textContent=(c.horizonte?proyectarLimitado().cambios:est.cambios)>s.cambios?'Ir al próximo cambio':'Ir al final'
  $('flotaInfo').innerHTML=`<b>${pausaReal?faseServicio(progresoServicio()):camion?'Relevo · camión '+fmt(ultimoCamion):'Carga · '+fmt(cont,1)+' / '+c.contenedor+' t'}</b><br><small>${fmt(s.contenedores)} completos · ${fmt(s.parciales)} parciales · ${fmt(s.espera,2)} h de relevo${c.vel>10?' · animación por muestreo':''}</small>`
  set('kTon',fmt(s.ton)+' t',`de ${fmt(c.objetivo)} t · ${fmt(pct*100,1)} % · ${fmt(s.ciclos)} paladas`)
  $('kTon').querySelector('i').style.width=pct*100+'%'
  set('kVel',fmt(r.min_cambio)+' min',`por juego de ${c.n} · ${s.cambios} ${s.cambios===1?'cambio':'cambios'} · ${horas(s.parado)} parado`)
  set('kRiesgo',riesgo(r.lesiones),`lesiones esperadas · ${fmt(s.perdidos+s.roturas,1)} dientes perdidos o rotos`)
  const v0=ciclo(c,estado(c)),vNow=Math.min(c.contenedor,ev.ton)/ev.seg*3600,vNew=Math.min(c.contenedor,v0.ton)/v0.seg*3600,caida=1-vNow/vNew
  set('kProd',fmt(vNow)+' t/h',`<span class="${caida>.03?'baja':'ok'}">${caida>.005?'−'+fmt(caida*100,1)+' % por pérdida de filo':'diente con filo'}</span> · penetración ${fmt(ev.pen*100)} % · media ${fmt(r.th)} t/h`)
  set('kCoste',fmt(r.coste_dientes)+' €',!s.ton?'Juego inicial · sin producción aún':`${fmt(s.dientes_cambiados+c.n)} dientes de juego · ${fmt(r.coste_dientes/Math.max(1,s.ton),3)} €/t en dientes · total ${fmt(r.eur_t,3)} €/t`)
  const R=reloj(s.t)
  set('kDias',`Día ${R.dia}`,`${horas(s.t)} de ~${horas(est.horas)}${c.horizonte?' · plazo '+c.horizonte+' días':''}`)
  const n=c.n,rep=reparto(n),w=260/n
  pintaDesgaste(r)
}

// ---------- Monitor de dientes: cazo en 3/4, perfil nuevo vs actual, vida restante e historia ----------
const lerpC=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t))
const heat=u=>{const g=[46,190,110],a=[242,174,28],r=[235,64,52];return `rgb(${(u<.5?lerpC(g,a,u/.5):lerpC(a,r,Math.min(1,(u-.5)/.5))).join(',')})`}
const DEFS=`<defs>
<linearGradient id="gAcero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8794"/><stop offset=".45" stop-color="#4a525d"/><stop offset="1" stop-color="#262b32"/></linearGradient>
<linearGradient id="gLabio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b2bc"/><stop offset=".5" stop-color="#5f6873"/><stop offset="1" stop-color="#3a4049"/></linearGradient>
<linearGradient id="gAdap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2f36"/><stop offset=".5" stop-color="#4b525b"/><stop offset="1" stop-color="#22262c"/></linearGradient>
<linearGradient id="gDiente" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f969e"/><stop offset=".38" stop-color="#e9edf0"/><stop offset=".62" stop-color="#b9c0c7"/><stop offset="1" stop-color="#6c737b"/></linearGradient>
<linearGradient id="gFondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20252c"/><stop offset="1" stop-color="#14171b"/></linearGradient>
<pattern id="gRejilla" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="#ffffff" stroke-opacity=".045"/></pattern>
<filter id="fBrillo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs>`
function pintaDesgaste(r){
  const n=c.n,rep=reparto(n),d=diente(c),U=c.umbral/100,mart=c.sistema==='martillo'
  const wVis=desgasteVisible(),wm=Math.max(...wVis)/100,imax=wVis.indexOf(Math.max(...wVis))
  const tasa=100*Math.max(...rep)/d.vida            // % por hora en la esquina
  const rest=Math.max(0,(c.umbral-wm*100)/tasa),cambiando=pausaReal>0&&cambioMin>0
  const est=cambiando?['CAMBIANDO','cambio']:wm>=U*.85?['CAMBIO PRÓXIMO','mal']:wm>.5?['VIGILAR','med']:['CON FILO','ok']
  $('desgEstado').textContent=est[0];$('desgEstado').className='est '+est[1]
  // El fondo vira de grafito a rojo según se acerca el umbral de cambio
  const uf=Math.max(0,Math.min(1,wm/U)),tono=uf<.5?0:((uf-.5)/.5)**1.4
  const mix=(a,b)=>a.map((v,i)=>Math.round(v+(b[i]-v)*tono))
  $('desg').style.setProperty('--fondoDesg',`rgb(${mix([20,23,27],[96,8,32]).join(',')})`)
  $('desg').style.setProperty('--panelDesg',`rgb(${mix([26,30,35],[120,14,40]).join(',')})`)
  $('desg').dataset.nivel=est[1]
  // ----- 1. Cazo en vista 3/4 -----
  const W=340,x0=26,x1=314,span=x1-x0,yl=70
  let g=DEFS+`<rect width="${W}" height="246" fill="url(#gFondo)"/><rect width="${W}" height="246" fill="#c8102e" opacity="${(tono*.62).toFixed(3)}"/><rect width="${W}" height="246" fill="url(#gRejilla)"/>`
  // carcasa del cazo (perspectiva desde arriba-delante)
  g+=`<path d="M40 14H300L318 ${yl-6}H22Z" fill="url(#gAcero)" stroke="#11141a" stroke-width="1.5"/>`
  g+=`<path d="M60 20H280L292 ${yl-12}H48Z" fill="#1b1f25" opacity=".85"/>`
  for(let k=1;k<6;k++){const t=k/6,xa=60+220*t,xb=48+244*t;g+=`<path d="M${xa} 20L${xb} ${yl-12}" stroke="#2b3038" stroke-width="1"/>`}
  g+=`<path d="M40 14H300" stroke="#b9c2cc" stroke-opacity=".55" stroke-width="2"/>`
  // cuchillas laterales
  g+=`<path d="M22 ${yl-6}L40 14L34 14L14 ${yl+4}Z" fill="#5c646e" stroke="#11141a"/><path d="M318 ${yl-6}L300 14L306 14L326 ${yl+4}Z" fill="#5c646e" stroke="#11141a"/>`
  // labio fundido
  g+=`<path d="M14 ${yl-8}Q170 ${yl+12} 326 ${yl-8}L326 ${yl+6}Q170 ${yl+28} 14 ${yl+6}Z" fill="url(#gLabio)" stroke="#11141a" stroke-width="1.2"/>`
  const yLip=t=>yl+8+16*(1-((t-.5)*2)**2)   // curva del labio
  const w=span/n
  // protectores entre dientes (wear caps)
  for(let i=0;i<n-1;i++){const t=(i+1)/n,x=x0+span*t,y=yLip(t);g+=`<path d="M${x-w*.14} ${y-3}h${w*.28}l-${w*.04} 9h-${w*.2}z" fill="#3c434c" stroke="#11141a" stroke-width=".8"/>`}
  for(let i=0;i<n;i++){
    const t=(i+.5)/n,x=x0+span*t,y=yLip(t),u=Math.min(1,wVis[i]/100),crit=u>=U*.85
    const Lnew=Math.min(96,w*2.5),L=Lnew*(1-.72*u),hw=w*.36,tip=mart?hw*(.18+.6*u):hw*.18
    // adaptador
    g+=`<path d="M${x-hw*1.15} ${y-6}h${hw*2.3}l-${hw*.25} ${16}h-${hw*1.8}z" fill="url(#gAdap)" stroke="#0d1014" stroke-width=".8"/>`
    g+=`<circle cx="${x}" cy="${y+3}" r="${Math.max(1.6,hw*.16)}" fill="#c9cfd5" stroke="#0d1014" stroke-width=".6"/>`
    g+=`<text x="${x}" y="48" fill="#b9c9d6" font-size="10" text-anchor="middle">${i+1}</text>`
    const yb=y+10
    // silueta nueva (fantasma)
    g+=`<path d="M${x-hw} ${yb}L${x-hw*.18} ${yb+Lnew}H${x+hw*.18}L${x+hw} ${yb}Z" fill="none" stroke="#9fb0c0" stroke-opacity=".35" stroke-dasharray="3 2.5" stroke-width="1"/>`
    // halo de criticidad
    if(crit)g+=`<ellipse cx="${x}" cy="${yb+L}" rx="${hw*1.3}" ry="${hw*.8}" fill="${heat(u)}" opacity=".55" filter="url(#fBrillo)" class="pulso"/>`
    // diente actual
    const pk=yb+L
    g+=`<path d="M${x-hw} ${yb}L${x-tip} ${pk}${mart?`Q${x} ${pk+tip*.9} ${x+tip} ${pk}`:`H${x+tip}`}L${x+hw} ${yb}Z" fill="url(#gDiente)" stroke="#20252c" stroke-width=".9"/>`
    // arista central y zona gastada (color de calor)
    g+=`<path d="M${x} ${yb+2}V${pk-2}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1"/>`
    g+=`<path d="M${x-hw*.62} ${pk-Math.min(L*.4,10)}L${x-tip} ${pk}H${x+tip}L${x+hw*.62} ${pk-Math.min(L*.4,10)}Z" fill="${heat(u)}" opacity="${.25+.6*u}"/>`
    // indicador
    const yi=yb+Lnew+12,bw=Math.min(w*.8,26)
    g+=`<rect x="${x-bw/2}" y="${yi}" width="${bw}" height="4" rx="2" fill="#2d333b"/><rect x="${x-bw/2}" y="${yi}" width="${bw*Math.min(1,u/U)}" height="4" rx="2" fill="${heat(u)}"/>`
    if(n<=11)g+=`<text x="${x}" y="${yi+15}" fill="${i===imax?'#fff':'#9aa5b0'}" font-size="${n>8?9:10.5}" font-weight="${i===imax?800:600}" text-anchor="middle">${fmt(u*100)}%</text>`
  }
  if(cambiando)g+=`<rect x="0" y="0" width="${W}" height="246" fill="#cd003a" opacity=".16" class="pulso"/><text x="170" y="32" fill="#fff" font-size="13" font-weight="800" text-anchor="middle" letter-spacing="2">CAMBIO DE JUEGO · ${fmt(cambioMin)} MIN</text>`
  $('frente').innerHTML=g
  // ----- 2. Perfil lateral del diente más gastado -----
  const u=wm,PX=36,PY=64,Ln=230,Lc=Ln*(1-.72*u)
  let p=`<rect width="340" height="128" fill="#f6f7f8"/>`
  for(let k=0;k<=4;k++)p+=`<path d="M${PX+Ln*k/4} 16V112" stroke="#e2e5e8"/>`
  // adaptador + pasador
  p+=`<path d="M4 ${PY-30}H${PX+10}L${PX+40} ${PY-8}V${PY+8}L${PX+10} ${PY+30}H4Z" fill="#3e454e"/><circle cx="${PX+6}" cy="${PY}" r="6" fill="#cfd4d9" stroke="#20252c"/>`
  // diente nuevo (contorno)
  const prof=(L,sharp)=>{const e=PX+L,h1=26*(1-.25*(1-L/Ln)),tipH=sharp?2.5:4+14*(1-L/Ln)
    return `M${PX} ${PY-28}C${PX+L*.45} ${PY-26} ${e-24} ${PY-h1*.55} ${e} ${PY-tipH}${sharp?`L${e} ${PY+tipH}`:`Q${e+tipH*.9} ${PY} ${e} ${PY+tipH}`}C${e-24} ${PY+h1*.45} ${PX+L*.45} ${PY+22} ${PX} ${PY+26}Z`}
  p+=`<path d="${prof(Ln,true)}" fill="none" stroke="#8a96a3" stroke-dasharray="4 3" stroke-width="1.2"/>`
  p+=`<path d="${prof(Lc,!mart)}" fill="#c9ced3" stroke="#20252c" stroke-width="1.2"/>`
  p+=`<path d="M${PX+Lc*.72} ${PY-18}L${PX+Lc} ${PY}L${PX+Lc*.72} ${PY+16}" fill="${heat(u)}" opacity="${.2+.55*u}"/>`
  // umbral de cambio
  const xu=PX+Ln*(1-.72*U)
  p+=`<path d="M${xu} 12V116" stroke="#cd003a" stroke-width="1.4" stroke-dasharray="5 3"/><text x="${xu-4}" y="30" fill="#cd003a" font-size="10" font-weight="800" text-anchor="end">cambio ${c.umbral}%</text>`
  p+=`<path d="M${PX+Lc} ${PY+27}H${PX+Ln}" stroke="${heat(u)}" stroke-width="3"/><text x="${(PX*2+Lc+Ln)/2}" y="${PY+40}" fill="#3a3f45" font-size="10" text-anchor="middle">${fmt(u*100)} % simulado</text>`
  p+=`<text x="${PX+Ln}" y="${PY-34}" fill="#6b737c" font-size="10" text-anchor="end">nuevo</text><text x="8" y="14" fill="#202020" font-size="10.5" font-weight="800">PERFIL · diente ${imax+1} de ${n} (${imax===0||imax===n-1?'esquina':'centro'})</text>`
  p+=`<text x="8" y="124" fill="#5b6065" font-size="10">${mart?'Convencional · punta redondeada al desgastarse':SISTEMAS[c.sistema].nombre+' · filo retenido según modelo'}</text>`
  $('perfilDiente').innerHTML=p
  // ----- 3. Cifras -----
  const pen=ev?.pen??1
  $('dStats').innerHTML=[
    ['Horas de corte restantes',cambiando?'—':fmt(rest,1)+' h','al ritmo de '+fmt(tasa,2)+' %/h'],
    ['Penetración',cambiando?'—':fmt(pen*100)+' %',mart?'cae con el redondeo':'casi constante'],
    ['Juegos usados',fmt(s.cambios+1),fmt(s.dientes_cambiados+c.n)+' dientes con el inicial'],
    ['Esquinas vs centro','+'+fmt((Math.max(...rep)/Math.min(...rep)-1)*100)+' %','más desgaste']
  ].map(([a,b,c2])=>`<div><small>${a}</small><b>${b}</b><i>${c2}</i></div>`).join('')
  grafico()
  const tCorte=rest*3600/ev.base*c.contenedor/Math.ceil(c.contenedor/ev.ton)
  $('desgasteTxt').textContent=cambiando?'El gráfico registra la parada completa. El cazo muestra el cambio punta a punta.':
    `Esquinas 1 y ${n} · ${fmt(Math.max(0,c.umbral-wm*100),1)} puntos hasta el umbral. ${tCorte>c.objetivo-s.ton?'Queda vida de corte al completar el objetivo.':'Próximo cambio en unas '+fmt(rest,1)+' h de corte.'} Longitud esquemática.`
}
function grafico(){
  const actual=[s.t,s.ton,Math.max(...s.desgaste),s.desgaste.reduce((a,b)=>a+b)/c.n,s.cambios]
  const H=s.historia.filter(f=>(f[4]??s.cambios)>=s.cambios-3)
  if(!H.length||H.at(-1)[0]!==s.t)H.push(actual)
  const inicio=H[0][0],fin=Math.max(inicio+.01,s.t),x=t=>32+296*(t-inicio)/(fin-inicio),y=v=>128-Math.min(100,v)*.92
  const txt=(a,b,t,col='#455361',anchor='start')=>`<text x="${a}" y="${b}" font-size="10" font-weight="700" fill="${col}" text-anchor="${anchor}">${t}</text>`
  let svg=txt(4,13,'DESGASTE (%)')+txt(336,13,fmt(s.cambios)+(s.cambios===1?' cambio':' cambios'),'#37434e','end')+
   txt(5,27,'━ Máximo','#a52741')+txt(86,27,'━ Media','#13738c')+txt(167,27,'┄ Cambio al '+c.umbral+' %','#984110')+
   `<rect x="32" y="36" width="296" height="${y(c.umbral)-36}" fill="#ffe1df"/>`
  for(const v of [0,25,50,75,100]){
    svg+=txt(25,y(v)+3,v,'#637180','end')+`<path d="M32 ${y(v)}H328" stroke="#d7dee2" stroke-width=".75"/>`
  }
  for(const i of [0,1,2,3]){
    const t=inicio+(fin-inicio)*i/3
    svg+=txt(x(t),145,fmt(t,fin-inicio<1?2:1)+' h','#4a5766',i===0?'start':i===3?'end':'middle')
  }
  svg+=`<path d="M32 ${y(c.umbral)}H328" stroke="#c26b24" stroke-dasharray="4 3"/>`
  for(const [index,color] of [[3,'#13738c'],[2,'#a52741']]){
    const puntos=H.map(f=>x(f[0]).toFixed(2)+','+y(f[index]??f[2]).toFixed(2)).join(' ')
    svg+=`<polyline points="${puntos}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>`
  }
  for(let i=1;i<H.length;i++)if(H[i][4]>H[i-1][4]){
    const a=x(H[i-1][0]),b=y(H[i-1][2])
    svg+=`<circle cx="${a}" cy="${b}" r="3" fill="#a52741"><title>Juego ${H[i][4]} · ${fmt(H[i][1])} t</title></circle>`
  }
  const tiempo=inicio+(s.t-inicio)*$('cursorHist').valueAsNumber/100
  const f=H.reduce((a,b)=>Math.abs(a[0]-tiempo)<Math.abs(b[0]-tiempo)?a:b)
  svg+=`<path d="M${x(f[0])} 35V128" stroke="#233443" stroke-dasharray="2 2"/><circle cx="${x(f[0])}" cy="${y(f[2])}" r="3.5" stroke="white" fill="#a52741"/>`
  for(const l of log)if(l.h>=inicio&&l.h<=fin&&l.t.includes('GET DETECTION'))svg+=`<path d="M${x(l.h)} 35v93" stroke="#ad0031" stroke-width="2"/>`+txt(x(l.h),47,'!','#ad0031')
  $('bandas').innerHTML='<p>Desgaste por posición · % simulado · las esquinas se gastan más</p><div class="bandasFila">'+reparto(c.n).map((v,i)=>{
   const w=Math.min(100,f[2]*v/1.25),reg=lectura(c,i+1),u=Math.min(1,w/c.umbral)
   return `<div class="banda" style="--w:${w}%;--col:${heat(u)}" title="Posición ${i+1} · ${fmt(w,1)} %${reg.lote?' · lote '+esc(reg.lote):''}${reg.medido!=null?' · '+reg.medido+' mm':''}"><span class="bv">${fmt(w,0)}%</span><i><em style="bottom:${Math.min(100,c.umbral)}%"></em></i><b>${i+1}</b>${reg.medido!=null?`<small>${reg.medido} mm</small>`:''}</div>`
  }).join('')+'</div>'
  $('dHist').innerHTML=svg
  $('lectura').textContent=`${fmt(f[0],2)} h · ${fmt(f[1])} t · máx. ${fmt(f[2],1)} % · media ${fmt(f[3]??f[2],1)} %`
  $('cursorHist').setAttribute('aria-valuetext',$('lectura').textContent)
}
$('cursorHist').oninput=grafico
$('dHist').onclick=e=>{
 const b=e.currentTarget.getBoundingClientRect()
 $('cursorHist').value=Math.max(0,Math.min(100,((e.clientX-b.left-8)/(b.width-16)*340-32)/2.96))
 grafico()
}

// ---------- A/B. Un único trabajo, dos combinaciones de sistema y diseño. ----------
const riesgo=v=>v>0&&v<.00005?'<0,0001':fmt(v,4)

function par(){
  const actual=codigo(c)
  const a=fija||actual
  const perfiles=sistemasPara(c.peso,c).flatMap(k=>disenosPara(k,c.peso,c).map(d=>k+'.'+d))
  const parA=opcion(a)
  const preferidas=perfiles.filter(id=>{
   const x=opcion(id)
   return funcion(x.diseno)===funcion(parA.diseno)&&!advertencias(c,x.sistema,x.diseno).length&&x.sistema!=='martillo'
  })
  const b=alternativa||[actual,...preferidas,...perfiles.filter(k=>k.split('.')[0]===a.split('.')[0]),...perfiles].find(id=>id&&id!==a)
  return [a,b]
}
$('opcionA').onchange=e=>{const [a,b]=par();fija=e.target.value;alternativa=fija===b?a:b;guardar();comparativa();pintaMenu()}
function fijar(){
  const [a,b]=par()
  fija=codigo(c)
  alternativa=b===fija?a:b
  guardar()
  $('pinStatus').textContent=''
  navegar('comparar')
}
$('opcionB').onchange=e=>{alternativa=e.target.value;guardar();comparativa()}
$('swap').onclick=()=>{
  const [a,b]=par()
  fija=b;alternativa=a;guardar();comparativa();pintaMenu()
}
$('usarB').onclick=()=>{
  const [a,b]=par()
  fija=a
  cambia(opcion(b))
  irPaso(7)
}
$('volverSim').onclick=()=>navegar('simulacion')
let cache='',rows=[]
function opciones(){
  const {sistema,diseno,vel,horizonte,...trabajo}=c
  const key=JSON.stringify(trabajo)
  if(cache!==key){rows=comparar(c);cache=key}
  return rows
}
const cifras=[
  ['Coste por tonelada','eur_t',3,' €/t',-1],
  ['Producción media','th',1,' t/h',1],
  ['Días de trabajo','dias',2,'',-1],
  ['Cambios de juego','cambios',0,'',-1],
  ['Tiempo por cambio','min_cambio',1,' min',-1],
  ['Viajes de camión','viajes',0,'',-1],
  ['Maniobras adicionales','maniobras',2,' h',-1],
  ['Tiempo de relevo','espera',2,' h',-1],
  ['Horas de parada','parado',3,' h',-1],
  ['Vida del juego','vida',1,' h',1],
  ['Lesiones esperadas','lesiones',4,'',-1],
  ['Desembolso inicial y parada','desembolso',2,' €',-1],
  ['Costes únicos y transporte','fijo',2,' €',-1],
  ['Desgaste imputado','desgaste',2,' €',-1],
  ['Valor residual del juego','residual',2,' €',1],
  ['Energía adicional','coste_energia',2,' €',-1],
  ['Máquina y operador','coste_maquina',2,' €',-1],
  ['Coste de detección','coste_sensor',2,' €',-1],
  ['Daños esperados','coste_danos',2,' €',-1],
  ['Coste total','coste',2,' €',-1]
]
function compararPar(){
  const q=evaluacion(c,...par().map(opcion)),a=q.x,b=q.y
  const dinero=+(a.coste-b.coste).toFixed(2)
  const diferencia=dinero>0?'Menor coste modelado de B':dinero<0?'Mayor coste modelado de B':'Mismo coste total'
  const delta=(v,d,u)=>Math.abs(v)<.5*10**-d?'Sin variación':(v>0?'+':'−')+fmt(Math.abs(v),d)+u
  const balance=`<div><small>${diferencia}</small><b>${fmt(Math.abs(dinero),2)} €</b></div>
    <div><small>Producción de B</small><b>${delta(b.th-a.th,1,' t/h')}</b></div>
    <div><small>Paradas de B</small><b>${delta(b.parado-a.parado,3,' h')}</b></div>`
  const datos=[a,b].map(r=>({...r,dias:r.horas/jornada(c),vida:vidaJuego(r.d)}))
  const sensor=datos.map(x=>`<td>${x.deteccion?'GET DETECTION · '+riesgoDetectado(c)+' %':'Sin detección · '+c.riesgoBase+' %'}</td>`).join('')
  const tabla=`<table class="ab" ><thead><tr><th>Indicador</th><th>A · ${etq(a)}</th><th>B · ${etq(b)}</th></tr></thead><tbody><tr><th>Origen de P/A/I</th>${datos.map(x=>'<td>'+origenPAI(c,x.sistema,x.diseno)+'</td>').join('')}</tr><tr><th>Llegada a trituradora por pérdida</th>${sensor}</tr><tr><th>Energía</th>${datos.map(x=>'<td>'+energiaTexto(x)+'</td>').join('')}</tr>${cifras.map(([label,k,dec,unit,dir])=>{
    const real=datos.map(x=>x[k])
    const val=real.map(v=>k==='lesiones'?riesgo(v):fmt(v,k==='dias'&&v<.01?3:dec))
    return `<tr><th scope="row">${label}</th>${val.map((v,i)=>`<td >${v}${unit}</td>`).join('')}</tr>`
  }).join('')}</tbody></table>`
  const alertas=[a,b].map((r,i)=>{
    const adv=advertencias(c,r.sistema,r.diseno)
    return adv.length?`<div class="alerta"><b>${i?'B':'A'} · ${etq(r)} · Diente no adecuado</b><br>${adv.join('. ')}</div>`:''
  }).join('')+(c.n===(variante(c)?.[3]||MAQUINAS[c.maquina].n)?'':`<div class="alerta">El cazo de referencia tiene ${variante(c)?.[3]||MAQUINAS[c.maquina].n} dientes. Ambos escenarios usan ${c.n}.</div>`)
  return {a,b,balance,tabla,alertas,q}
}
$('limitesAB').innerHTML=limites
const metodo='Previsión a igual objetivo, sin límite de días. Se ajusta la última palada. Repuestos prorrateados: cuenta lo gastado de cada juego, también del que queda montado. El relevo cuenta como tiempo de máquina. La conversión se imputa según la oferta. Se excluye el acarreo. P/A/I de competidores por analogía. Ahorro de B = coste de A menos coste de B, incluidos máquina, operador, repuestos y daños esperados en trituradora. Las lesiones son valores esperados del modelo, no accidentes registrados.'
function trabajo(){
  return lugar()+' · '+fmt(c.densidad,2)+' t/m³ · '+MAQUINAS[c.maquina].nombre+' · '+TERRENOS[c.terreno].nombre+' · '+fmt(c.objetivo)+' t · '+c.n+' dientes · Cambio al '+c.umbral+' %'+condiciones()
}
function condiciones(){
  return ' · '+(c.arranque||'Voladura')+' · '+c.turnos+' × '+c.turno+' h'+(c.clima?' · '+TIEMPOS[c.clima].nombre:'')+(c.limiteCarga?' · Carga neta máxima '+fmt(c.limiteCarga,2)+' t':'')+(c.maniobra?' · Maniobra adicional '+c.maniobra+' s':'')
}
function comparativa(){
  const {a,b,balance,tabla,alertas,q}=compararPar()
  compras(q,comparativa);opciones()
  $('detalleContrato').innerHTML=desglose(q)
  $('swap').disabled=codigo(a)===codigo(b)
  $('cmpTxt').textContent=trabajo()+(c.horizonte?' · Proyección sin el límite de '+c.horizonte+' días':'')
  $('opcionB').innerHTML=sistemasPara(c.peso,c).map(sistema=>`<optgroup label="${SISTEMAS[sistema].nombre}">${disenosPara(sistema,c.peso,c).map(diseno=>{
    const o={sistema,diseno}
    return `<option value="${codigo(o)}" >${etq(o)}</option>`
  }).join('')}</optgroup>`).join('')
  $('opcionA').innerHTML=$('opcionB').innerHTML
  $('opcionA').value=codigo(a)
  $('opcionB').value=codigo(b)
  $('opcionB').setAttribute('aria-label','Opción B · sistema y diente')
  $('opcionB').parentElement.classList.toggle('precaucion',!!avisosDe(b).length)
  $('opcionA').parentElement.classList.toggle('precaucion',!!avisosDe(a).length)
  $('usarB').disabled=codigo(c)===codigo(b)
  $('equipoActual').textContent='A · Equipo instalado / B · Alternativa · Cazo actual · '+etq(c)+(alertas?' · ⚠ Revisa los avisos bajo la tabla':'')
  const tope=q.tope
  $('limitePrecio').innerHTML=`<b>Umbral estimado de B · no es una cotización</b> · ${tope<0?'Incluso a coste cero por punta, B supera el coste de A.':fmt(tope,2)+' €/punta para igualar el coste total de A.'} Precio de B en el cálculo: ${fmt(b.d.coste,2)} €. Se mantienen las horas de vida y los demás costes. Se incluyen las reposiciones esperadas por rotura o pérdida.`
  $('balance').innerHTML=balance
  $('resultados').innerHTML=tabla
  $('avisosAB').innerHTML=alertas
  $('metodo').textContent=metodo+' '+[a,b].filter(r=>Object.keys(medida({...c,sistema:r.sistema,diseno:r.diseno})).length).map(r=>'Ajustes de campo en '+etq(r)+'.').join(' ')
  $('optimo').textContent='Orden por avisos y coste simulado. La posición depende de los supuestos. Para elegir proveedor se necesitan ensayos comparables.'
  $('tabla').innerHTML='<table><thead><tr><th>Opción</th><th>t/h</th><th>Días</th><th>Cambios</th><th>Parada (h)</th><th>Lesiones esp.</th><th>€/t</th></tr></thead><tbody>'+rows.map(r=>
    `<tr class="${codigo(r)===codigo(b)?'sel':''}"><th><button data-id="${codigo(r)}" ${codigo(r)===codigo(a)?'disabled':''}>${codigo(r)===codigo(a)?'A · ':codigo(r)===codigo(b)?'B · ':''}${etq(r)}${advertencias(c,r.sistema,r.diseno).length?' ⚠':''}<small>${r.d.nombre} · P${r.d.pen} A${r.d.abr} I${r.d.imp}</small><small>${origenPAI(c,r.sistema,r.diseno)}</small></button></th><td>${fmt(r.th,1)}</td><td>${fmt(r.horas/jornada(c),2)}</td><td>${r.cambios}</td><td>${fmt(r.parado,3)}</td><td>${riesgo(r.lesiones)}</td><td>${fmt(r.eur_t,3)}</td></tr>`).join('')+'</tbody></table>'
}
$('tabla').onclick=e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled)return
  alternativa=b.dataset.id;guardar();navegar('comparar')
}
function informe(){
  const {balance,tabla,alertas,a,b,q}=compararPar()
  const r=resumen(c,s),fin=etapa==='fin'
  const resultado=fin?`<h3>${r.ton>=c.objetivo?'Objetivo alcanzado':'Fin del plazo'} · ${etq(c)}</h3>
   <p>${fmt(r.ton,1)} t movidas en ${horas(r.horas)} · ${fmt(r.th,1)} t/h · ${fmt(r.cambios)} cambios de ${fmt(r.min_cambio,1)} min · ${fmt(r.parado,3)} h de parada<br>
   Desgaste máximo al cierre del último juego: ${fmt(Math.max(...s.desgaste),1)} % · ${riesgo(r.lesiones)} lesiones esperadas<br>
   ${energiaTexto(r)}<br>Repuestos ${fmt(r.coste_dientes,2)} € · <b>Total ${fmt(r.coste,2)} € · ${fmt(r.eur_t,3)} €/t</b></p>${lista(avisosDe(c))}`:''
  $('informe').innerHTML=`<header><img src="img/mtg-logo-mob.svg" width="86" alt="MTG"><img src="img/498a-logo.svg" height="40" alt="498advance"><h2>MTG Mina · ${fin?'Informe final':'Comparativa A/B'}</h2><time>${new Date().toLocaleDateString('es-ES')}</time></header>
   <p><b>${trabajo()}</b> · Relevo ${c.relevo} s<br>Cazo de ${fmt(c.cazo,2)} m³ · Camión de ${fmt(c.contenedor)} t · ${c.horizonte?'Plazo de '+c.horizonte+' días':'Sin límite de plazo'} · ${conSensor(c)?'GET DETECTION · '+fmt(c.tarifaSensor,2)+' €/h':'Sin detección'}<br>
   Máquina y operador ${fmt(c.coste_hora,2)} €/h · Diente base ${fmt(c.coste_diente,2)} € · Daño por incidente en trituradora ${fmt(c.coste_trituradora)} €</p>
   <p>${[a,b].map((r,i)=>(i?'B':'A')+' · '+etq(r)+' · '+fmt(r.d.coste,2)+' €/punta · '+fmt((r.min_cambio-6)/c.n,1)+' min/punta'+(Object.keys(medida({...c,sistema:r.sistema,diseno:r.diseno})).length?' · ajustes de campo':'')).join('<br>')}</p>
   ${resultado}<h3>Previsión A/B para ${fmt(c.objetivo)} t</h3><div class="balance">${balance}</div>${q.resumen.replaceAll('<details','<details open')}${tabla}${alertas}${desglose(q)}
   <footer><b>Ejercicio piloto de 498advance. No es una aplicación oficial de MTG.</b> ${metodo} ${limites}<a href="estudio.html" target="_blank" rel="noopener">Método y fuentes</a> · <a href="${usgs}" translate="no">USGS Mineral Commodity Summaries 2025</a> <span>(producción nacional)</span></footer>`
}
window.addEventListener('beforeprint',informe)
pintarConfig();reiniciar();navegar('previa',1,false)
if(!location.hash&&!_q.has('mina')&&Object.hasOwn(MAQUINAS,_q.get('maquina')||''))cambiaMaquina(_q.get('maquina'))
if(!location.hash&&Object.hasOwn(MINAS,_q.get('mina')||''))$('minas').querySelector('[data-mina="'+_q.get('mina')+'"]').click()

let last=performance.now(),acc=0
function frame(now){
  const dt=Math.min(.5,(now-last)/1000);last=now
  if(jugando){actividad(dt);avanza(dt*c.vel,dt)}
  if(vista==='simulacion'){camaraFinal(now);dibuja(now);acc+=dt;if((jugando&&acc>.15)||sucio){acc=0;sucio=false;paneles()}}
  requestAnimationFrame(frame)
}
paneles();requestAnimationFrame(frame)
document.querySelectorAll('[data-vista]').forEach(b=>b.onclick=()=>pon3d(b.dataset.vista==='3d'))
$('alejar').onclick=()=>modo3d?e3d.zoom(1/1.22):zoomIso=Math.max(.56,zoomIso/1.22)
$('acercar').onclick=()=>modo3d?e3d.zoom(1.22):zoomIso=Math.min(2,zoomIso*1.22)
$('giroIzq').onclick=()=>e3d?.gira(-Math.PI/8);$('giroDer').onclick=()=>e3d?.gira(Math.PI/8);$('giroCentro').onclick=()=>e3d?.inicio()
cv3.addEventListener('keydown',e=>{const a={ArrowLeft:-Math.PI/16,ArrowRight:Math.PI/16}[e.key];if(a){e.preventDefault();e3d?.gira(a)}else if(e.key==='+'||e.key==='='){e3d?.zoom(1.15)}else if(e.key==='-'){e3d?.zoom(1/1.15)}else if(e.key==='0')e3d?.inicio()})
pon3d(new URLSearchParams(location.search).get('vista')!=='iso').then(()=>{const gq=+new URLSearchParams(location.search).get('giro');if(gq)e3d?.gira(gq*Math.PI/180)})
function CAMBIO_REAL_DEMO(){pausaReal=1e9}
window.__mina={get s(){return s},get etapa(){return etapa},c,arrancar}
// Enlaces de demostración: ?demo=noche | cambio | accidente | final (arranca solo)
{const q=new URLSearchParams(location.search).get('demo')
 if(q==='sensor'&&insightsCompatible(c)){
  c.insights=true;pintarConfig();reiniciar();navegar('simulacion');mostrarGET(null,false)
 }
 if(['noche','cambio','accidente','final','relevo','taller'].includes(q)){iniciar(true);sonido.on=false;$('sonido').textContent='🔇';$('sonido').setAttribute('aria-pressed','false')
  const salta=h=>{while(s.t<h&&s.ton<c.objetivo*.98){paso(c,s,()=>1)}ev=ciclo(c,s);cont=s.contenedor;sucio=true}
  {const hq=+new URLSearchParams(location.search).get('hora');if(hq>0)salta(hq-6)}
  if(q==='relevo'){salta(4);camion=1;ultimoCamion=s.contenedores;siguiente=8}
  if(q==='noche'){salta(16.5);$('vel').value=$('vel0').value=c.vel=600}
  {const w=+new URLSearchParams(location.search).get('desg');if(w>0){const sq=new URLSearchParams(location.search).get('sis');if(sq&&sistemasPara(c.peso,c).includes(sq)){c.sistema=sq;c.diseno=mejorDiseno(sq)}const rep=reparto(c.n),m=Math.max(...rep);s.desgaste=rep.map(r=>w*r/m);for(let k=0;k<40;k++)s.historia.push([k*3,0,(k%14)/13*c.umbral]);s.cambios=2;s.t=Math.max(s.t,120)}}
  {const v=+new URLSearchParams(location.search).get('vel');if(VEL.some(([k])=>k===v))$('vel').value=$('vel0').value=c.vel=v}
  if(q==='taller')avanza(1e9,0)
  if(q==='cambio'){salta(1);antesCambio=reparto(c.n).map(v=>c.umbral*v/1.25);const min=minutos(c)*c.n+6;cambioMin=min;CAMBIO_REAL_DEMO();aviso('Máquina parada · cambio '+(c.sistema==='martillo'?'a':'sin')+' martillo · '+fmt(min)+' min')}
  if(q==='accidente'){salta(40);herido=true;amb={t:Math.max(0,Math.min(9,+new URLSearchParams(location.search).get('k')||4)),dur:9,hold:true};aviso('Accidente · ambulancia en camino',true)}
  if(q==='final'){s=proyectarEstado(c,c.horizonte?c.horizonte*jornada(c):Infinity);cont=s.contenedor;ev=ciclo(c,s);fin(s.ton>=c.objetivo)}}}
// ?ficha=<sistema>.<diseño>[.plano] abre la ficha técnica (enlace directo y QA)
{const f=new URLSearchParams(location.search).get('ficha');if(f){const [a,b,v]=f.split('.');if(Object.hasOwn(DISENOS,a)&&Object.hasOwn(DISENOS[a],b)){if(!location.hash&&!_q.has('mina')&&a==='twinmet'){
   cambiaMaquina(['E','PR','V'].includes(b)?'pc3000':'pc5500')
   cambia({sistema:a,diseno:b})
  }
  irPaso(6);$('disenos').querySelector('[data-k="'+b+'"]')?.focus();abrirFicha(a,b,['plano','web'].includes(v)?v:'foto')}}}
if(new URLSearchParams(location.search).has('mapa'))setTimeout(()=>document.querySelector('.mapa').scrollIntoView({block:'start'}),300)

// v14 · fuentes web con las que se contrastaron tiempos, riesgos, precios y desventajas
function pintaFuentes(){const el=$('fuentesWeb');if(!el||el.dataset.ok)return;el.dataset.ok=1
  const restringida=u=>/australianmining\.com|rshq\.qld|researchgate\.net/.test(u)
  const g={};for(const [t,txt,u] of FUENTES_WEB)(g[t]=g[t]||[]).push([txt,u])
  el.innerHTML=`<summary>Fuentes contrastadas en internet <span>${FUENTES_WEB.length} referencias · tiempos, riesgos, precios y desventajas</span></summary>
   <div class="fw">${Object.entries(g).map(([t,L])=>`<div><h5>${t}</h5><ul>${L.map(([x,u])=>`<li>${restringida(u)?x+' · '+new URL(u).hostname+' (acceso limitado)':`<a href="${u}" target="_blank" rel="noopener">${x} ↗</a>`}</li>`).join('')}</ul></div>`).join('')}</div>
   <p class="nota">Casi todas las cifras proceden de fabricantes o vendedores, no de estudios independientes. MTG no publica tiempos de cambio. No hay estadística pública de lesiones por diente cambiado: el riesgo sigue siendo un supuesto, apoyado en incidentes documentados.</p>`}
// Enlaces: ?paso=5 (fijación) · ?paso=6 (dientes) · &fuentes abre las fuentes
{const q=new URLSearchParams(location.search),n=+q.get('paso');if(n>=1&&Number.isInteger(n)&&n<=7&&!q.get('ficha')&&!q.get('demo')){irPaso(n);if(q.has('fuentes')){nivelDetalle(true);const d=$('fuentesWeb');if(d){d.open=true;setTimeout(()=>d.scrollIntoView({block:'start'}),300)}}}}

if(_q.has('faq'))$('abrirFAQ').click()
if(_q.get('vista')==='ofertas')navegar('comparar')
iniciaIdiomas()

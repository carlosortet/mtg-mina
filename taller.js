import {MAQUINAS,desdeMaquina,sistemasPara,disenosPara,SISTEMAS,tallasTM,tallaTwinmet,estadoSensor,insightsCompatible,origenPAI,clave} from './model.js?v=3d7445ce9262'
import {rango,cargaNeta,aptitud} from './operacion.js?v=3d7445ce9262'
import {referencia,funcion} from './contrato.js?v=3d7445ce9262'
import {montajeSVG,PASOS_MONTAJE,guiaTalla,BP,bpDefs,cota} from './plano.js?v=3d7445ce9262'
export const esc=x=>String(x??'').replace(/[<>"'&]/g,k=>'&#'+k.charCodeAt(0)+';')
export const f=(v,d=2)=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:d})
export const $=k=>document.getElementById(k)
export const campos=(o,lista)=>lista.map(([k,label,t='number',min=0,max=1e8,step='any'])=>{
 const x=o[k]
 if(t==='check')return `<label class="marca"><input type="checkbox" name="${k}" ${x?'checked':''}><span>${label}</span></label>`
 const input=Array.isArray(t)?`<select name="${k}">${t.map(v=>{const [key,txt]=Array.isArray(v)?v:[v,v];return `<option value="${esc(key)}" ${String(key)===String(x)?'selected':''}>${esc(txt)}</option>`}).join('')}</select>`:`<input type="${t}" name="${k}" value="${esc(x)}" ${t==='number'?`min="${min}" max="${max}" step="${step}"`:'maxlength="120"'}>`
 return `<label><span>${label}</span>${input}</label>`
}).join('')
export const leer=form=>Object.fromEntries([...form.elements].filter(x=>x.name).map(x=>[x.name,x.type==='number'?(x.value===''?undefined:x.valueAsNumber):x.type==='checkbox'?x.checked:x.value.trim()]))
const txt='text',num='number',sel=[['','Pendiente']],apls=[['construccion','Construcción y canteras'],['mineria','Minería']]
const equipoCampos=[['id','ID local de flota',txt],['placa','Código de placa',txt],['variante','Variante regional',txt],['brazo','Brazo / pluma',txt],['frontal','Configuración',[['retro','Retro'],['frontal','Frontal']]],['accion','Accionamiento',[['diesel','Diésel'],['electrica','Eléctrica']]],['fuerza','Arranque ISO · kN'],['ficha','Ficha y revisión del fabricante',txt],
 ['tipo','Servicio',['Mi cazo','Uso general','Roca','Roca severa']],['norma','Norma de volumen',txt],['masa','Masa equipada · kg'],['ancho','Ancho · mm'],['punta','Radio de punta · mm'],['altura','Altura de descarga · m'],['caja','Borde de caja · m'],['minVol','Mínimo de variante · m³',num,.15,100],['maxVol','Máximo de variante · m³',num,.15,100],
 ['forma','Labio',[...sel,'Fundido','Placa laminada']],['labio','Referencia de labio',txt],['adaptador','Adaptador / nariz',txt],['espesor','Espesor · mm'],['bisel','Bisel · °',num,0,90],['centros','Entre centros · mm'],['protecciones','Protecciones',txt],
 ['radio','Alcance de trabajo · m'],['base','Límite del fabricante',[['neta','Carga útil neta'],['bruta','Masa bruta suspendida']]],['bruta','Límite bruto · t',num,0,500],['otros','Otras masas a restar · kg'],['incluye','Masas incluidas en el límite',txt],['verificado','He verificado la variante y la tabla de carga al alcance indicado','check']]
const custom=[['nombre','Modelo',txt],['peso','Peso operativo · t',num,1,1000],['kw','Potencia · kW',num,1,20000],['alcance','Alcance · m',num,1,60],['clase','Aplicación',apls],['cazo','Volumen · m³',num,.15,100],['n','Posiciones',num,3,11,1],['contenedor','Camión · t',num,5,400,1],['coste_hora','Tarifa · €/h',num,1,20000]]
export function importar(o){
 if(!o||typeof o.nombre!=='string'||!/^[\p{L}0-9 ._()+/-]{1,60}$/u.test(o.nombre)||!['construccion','mineria'].includes(o.clase))throw Error('Revisa modelo y aplicación.')
 for(const [k,,t,a,b,st] of custom)if(t===num&&(!Number.isFinite(o[k])||o[k]<a||o[k]>b||st&&!Number.isInteger(o[k])))throw Error('Valor de máquina fuera de rango · '+k)
 const {nombre,peso,kw,alcance,clase,cazo,n,contenedor,coste_hora}=o
 return {nombre,peso,kw,alcance,clase,cazo,n,coste_hora,cazoR:[cazo,cazo],tipo:'Ficha local',camion:{nombre:contenedor+' t',t:contenedor},marca:'cliente',esc:Math.min(1.3,.6+Math.cbrt(peso)*.09)}
}
const inputs=(o,l)=>`<div class="rej">${campos(o,l)}</div>`
const submit=(t='Aplicar cambios')=>`<button class="go">${t}</button> <output role="status"></output>`
const fail=(form,t)=>{const a=form.querySelector('output');a.textContent=t;a.scrollIntoView({block:'center'})}
export function limitar(c){
 const [lo,hi]=rango(MAQUINAS[c.maquina],c.equipo)
 Object.assign($('cazo'),{min:lo,max:hi,disabled:lo===hi})
 c.cazo=Math.min(hi,Math.max(lo,c.cazo))
 $('limiteCarga').disabled=c.equipo?.base==='bruta'
}
// Capacidades estándar y dimensiones máximas. No equivalen a carga útil al alcance real.
const variantes={
 pc3000:[['retro',15,3260,5,9,890,16.2,'8,6 / 4 m','XS 252'],['frontal',16,3790,5,10.2,1066,13.3,'6 / 4,3 m','XS 252']],
 pc5500:[['retro',29,4661,5,9.73,1516,20,'11 / 5,1 m','XS 644'],['frontal',29,4816,6,13.1,1870,16.75,'7,6 / 5,6 m','XS 644']]
}
export const variante=c=>variantes[c.maquina]?.find(v=>v[0]===c.equipo?.frontal&&c.equipo.getOEM)
const volvoPDF='https://www.volvoce.com/-/media/aprimo/pdf/crawler-excavators/ec750e/brochure-ec750e-t4f-en-22-voe2230009420.pdf?v=SIF_Pw#page=17'
// EC750E T4F, VOE2230009420 p. 17. Pares máximos volumen / masa por columna de brazo.
const volvo=[
 ['GP',1.3,7.14,6069,5.72,4863,5.28,4487,4.81,4092],
 ['GP',1.5,6.53,5552,5.23,4449,4.83,4105,4.40,3744],
 ['GP',1.8,5.79,4924,4.64,3945,4.28,3641,3.91,3320],
 ['HD',1.8,5.48,5482,4.39,4393,4.05,4054,3.70,3696],
 ['HD',2,5.12,5117,4.10,4100,3.78,3783,3.45,3450],
 ['RL',1.8,4.95,6437,3.97,5158,3.66,4760,3.34,4340],
 ['RL',2,4.65,6047,3.73,4845,3.44,4471,3.14,4077]
]
const brazos=['6,6 / 2,9','7,7 / 2,9','7,7 / 3,55','7,7 / 4,2']
function guiaVolvo(c,form){
 const div=$('guiaVolvo')
 div.innerHTML=`<h4>EC750E · <a target="_blank" rel="noopener" href="${volvoPDF}">Volvo T4F · p. 17 ↗</a></h4>
 <p>Montaje directo. GP, HD y RL son categorías de Volvo. Uso general, roca y roca severa son agrupaciones del ejercicio. Los máximos de tabla sirven para contrastar tu ficha. Verifica masa equipada y carga al alcance real.</p>
 <label>Pluma / brazo · m <select id="brazoVolvo">${brazos.map((b,i)=>'<option value="'+i+'">'+b+'</option>').join('')}</select></label>
 <div class="barraTec" id="limitesVolvo"></div><p>Densidad suelta del frente · ${f(c.densidad)} t/m³. Se toma la siguiente densidad tabulada sin interpolar. Sin fila suficiente se desactiva la opción.</p>`
 const select=$('brazoVolvo')
 select.value=Math.max(0,brazos.indexOf(c.equipo.brazo))
 select.onchange=()=>{
   const i=+select.value,j=2+i*2
   const box=$('limitesVolvo');box.replaceChildren()
   for(const [k,t] of ['Uso general','Roca','Roca severa'].entries()){
    const cat=['GP','HD','RL'][k],r=volvo.find(x=>x[0]===cat&&x[1]>=c.densidad)
    const b=document.createElement('button')
    b.textContent=t+' · '+cat+(r?' · ≤ '+f(r[j])+' m³ / '+r[j+1]+' kg · '+f(r[1])+' t/m³':' · Fuera de tabla')
    b.disabled=!r;box.append(b)
    b.onclick=()=>{
      const values={variante:'EC750E T4F '+cat,frontal:'retro',brazo:brazos[i],tipo:t,ficha:'VOE2230009420 p. 17',maxVol:r[j],minVol:Math.min(3.29,r[j]),cazo:Math.min(c.cazo,r[j]),altura:[7,8.45,8.65,8.97][i],masa:'',neta:0,base:'neta'}
      for(const [k,v] of Object.entries(values))form.elements[k].value=v
      form.elements.verificado.checked=false;form.elements.base.onchange()
      form.dataset.volvo=cat
      form.elements.cazo.focus()
    }
   }
 }
 select.onchange()
}

const fleetKey='mtg.fichas.2'
let fotoURL
export function taller(c,cambia,elegir,actual,instala){
 const m=MAQUINAS[c.maquina],e=c.equipo||{},a=aptitud(c),[lo,hi]=rango(m,e)
 let fleet=[]
 try{fleet=JSON.parse(localStorage.getItem(fleetKey)||'[]')}catch{}
 const base={...e,n:c.n,contenedor:c.contenedor,cazo:c.cazo,neta:c.limiteCarga}
 const codigos=sistemasPara(c.peso,c).flatMap(k=>disenosPara(k,c.peso,c).map(d=>[k+'.'+d,SISTEMAS[k].nombre+' '+d]))
 $('tallerResumen').textContent=(e.id||m.nombre)+' · '+(e.tipo||'Mi cazo')+' · '+f(c.cazo)+' m³ · '+(a.length?'Validación pendiente':'Carga declarada verificada')
 $('boxTaller').innerHTML=`<div class="barraTec"><button type="button" id="crearMaq">Añadir máquina</button><select aria-label="Fichas locales" id="fichas"><option value="">Recuperar por ID local</option>${fleet.map((x,i)=>`<option value="${i}">${esc(x.equipo.id)}</option>`).join('')}</select><label class="archivo">Foto de placa<input type="file" id="placaLocal" accept="image/jpeg,image/png,image/webp"></label></div>
 <img id="prePlaca" alt="Placa del equipo" ${fotoURL?'src="'+fotoURL+'"':'hidden'}><p>La foto solo se previsualiza en este dispositivo. Las fichas se guardan en este navegador al pulsar Guardar. Las ofertas y las medidas privadas quedan fuera del enlace.</p>
 <form id="nuevaMaq" hidden><h4>Máquina del cliente</h4>${inputs({clase:'mineria'},custom)}<p>Importa un JSON con los mismos campos. <button type="button" id="plantilla">Descargar ejemplo</button></p><input type="file" id="jsonMaq" accept=".json?v=3d7445ce9262"> ${submit('Incorporar máquina')}</form>
 ${variantes[c.maquina]?`<div class="barraTec">${variantes[c.maquina].map(([x,v,a,n],i)=>`<button data-oem="${i}">${x==='retro'?'Retro':'Frontal'} · ${v} m³ · ${a} mm · ${n} dientes</button>`).join('')}<a target="_blank" rel="noopener" href="${m.ficha}">Komatsu PDF ↗</a></div><p>Paquete Heavy Duty · Hensley ${variantes[c.maquina][0][8]} · máximo 1,8 t/m³. Usar otra familia requiere comprobar la adaptación. La altura publicada es máxima.</p>`:''}
 ${c.maquina==='ec750'?'<div id="guiaVolvo"></div>':''}
 <form id="formEquipo"><h4>01 · Equipo instalado</h4>${inputs({...base,a:actual},[...equipoCampos.slice(0,8),['a','Punta instalada · oferta A',codigos]])}
 <h4>02 · Cazo y camión</h4><p>Rango de trabajo ${f(lo)}–${f(hi)} m³. Un solo valor indica la capacidad de referencia. Para otra variante registra ficha, mínimo y máximo. Las clases de servicio describen la aplicación. La masa y el volumen proceden de tu ficha.</p>
 <p>Uso general para material suelto, roca para material fragmentado y roca severa para abrasión e impactos altos. <a target="_blank" rel="noopener" href="https://www.cat.com/en_US/products/new/attachments/buckets-excavator.html">Familias de cazos Cat ↗</a></p>
 ${inputs(base,[...equipoCampos.slice(8,17),['cazo','Volumen · m³',num,.15,100,.01],['contenedor','Caja útil · t',num,5,400,1]])}
 <h4>03 · Labio y posiciones</h4>${inputs(base,[...equipoCampos.slice(17,24),['n','Posiciones',num,3,11,1]])}
 <h4>04 · Carga admisible</h4><p>Con carga neta se respeta el valor indicado. Con límite bruto se resta la masa equipada y las otras masas una sola vez. Escribe 0 si no hay otras masas.</p>
 ${inputs(base,[['neta','Carga neta · t',num,0,200,.0001],...equipoCampos.slice(24)])}
 <div class="barraTec">${submit('Aplicar equipo')}<button name="" value="save">Aplicar y guardar por ID</button></div></form>`
 $('crearMaq').onclick=()=>{$('nuevaMaq').hidden=!$('nuevaMaq').hidden}
 $('placaLocal').onchange=ev=>{const file=ev.target.files[0];if(!file||!/^image\/(png|jpeg|webp)$/.test(file.type))return
 if(fotoURL)URL.revokeObjectURL(fotoURL);fotoURL=URL.createObjectURL(file);Object.assign($('prePlaca'),{src:fotoURL,hidden:false})}
 $('plantilla').onclick=()=>{const l=document.createElement('a');l.download='maquina.json';l.href='data:application/json,'+encodeURIComponent(JSON.stringify(Object.fromEntries(custom.map(([k])=>[k,k==='contenedor'?m.camion.t:m[k]])),null,2));l.click()}
 $('jsonMaq').onchange=async ev=>{try{const file=ev.target.files[0];if(!file||file.size>30000)throw Error('JSON demasiado grande');const o=JSON.parse(await file.text());importar(o);for(const [k] of custom)$('nuevaMaq').elements[k].value=o[k]}catch(err){fail($('nuevaMaq'),err.message)}}
 $('nuevaMaq').onsubmit=ev=>{ev.preventDefault();try{MAQUINAS.cliente=importar(leer(ev.target));elegir('cliente')}catch(err){fail(ev.target,err.message)}}
 $('fichas').onchange=ev=>{
  const x=fleet[ev.target.value];if(!x)return
  try{
   if(x.maquina==='cliente')MAQUINAS.cliente=importar(x.custom)
   if(!Object.hasOwn(MAQUINAS,x.maquina))return
   const cfg=desdeMaquina(x.maquina)
   if(!Number.isInteger(x.n)||x.n<3||x.n>11||!(x.contenedor>=5&&x.contenedor<=400&&x.cazo>=.15&&x.cazo<=100&&x.limiteCarga>=0&&x.limiteCarga<=200))throw Error()
   const [sistema,diseno]=x.a.split('.')
   if(!sistemasPara(cfg.peso,{...cfg,aplicacion:x.aplicacion||cfg.aplicacion}).includes(sistema)||!disenosPara(sistema,cfg.peso,{...cfg,aplicacion:x.aplicacion,tallas:x.tallas}).includes(diseno))throw Error()
   cambia({...cfg,sistema,diseno,aplicacion:x.aplicacion||cfg.aplicacion,equipo:x.equipo,tallas:x.tallas,n:x.n,contenedor:x.contenedor,cazo:x.cazo,limiteCarga:x.limiteCarga},true)
   instala(x.a)
  }catch{fail($('formEquipo'),'Ficha local no válida.')}
 }
 const form=$('formEquipo')
 if(c.maquina==='ec750'){
  guiaVolvo(c,form)
  if(e.volvo)form.dataset.volvo=e.volvo
 }
 if(e.getOEM)form.dataset.oem=e.getOEM
 $('boxTaller').querySelectorAll('[data-oem]').forEach(btn=>btn.onclick=()=>{
  const [frontal,cazo,ancho,n,altura,fuerza,alcance,brazo,getOEM]=variantes[c.maquina][+btn.dataset.oem]
  const info={variante:m.nombre+' '+frontal,frontal,cazo,ancho,n,altura,fuerza,brazo,minVol:cazo,maxVol:cazo,ficha:m.nombre+' · Komatsu SP01 2021',protecciones:'Heavy Duty',adaptador:'',labio:'',masa:'',incluye:'',radio:'',bruta:'',otros:'',neta:0,base:'neta'}
  for(const [k,v] of Object.entries(info))form.elements[k].value=v
  form.dataset.oem=getOEM;form.elements.verificado.checked=false;lock()
 })
 form.addEventListener('change',ev=>{if(['frontal','cazo','n','ancho','variante'].includes(ev.target.name))delete form.dataset.oem;if(['brazo','frontal','tipo','variante'].includes(ev.target.name))delete form.dataset.volvo})
 const lock=()=>{const bruto=form.elements.base.value==='bruta';form.elements.neta.disabled=bruto;for(const k of ['bruta','otros'])form.elements[k].disabled=!bruto}
 form.elements.base.onchange=lock;lock()
 form.onsubmit=ev=>{
  ev.preventDefault()
  const {cazo,contenedor,n,neta,a,...equipo}=leer(form),limiteCarga=cargaNeta(equipo,neta||0)
  if(form.dataset.oem)equipo.getOEM=form.dataset.oem
  if(form.dataset.volvo){
   const cat=form.dataset.volvo,r=volvo.find(x=>x[0]===cat&&x[1]>=c.densidad),j=2+2*brazos.indexOf(equipo.brazo)
   if(!r||equipo.maxVol>r[j]||equipo.masa>r[j+1])return fail(form,'Capacidad, densidad o masa por encima de la tabla Volvo.')
   Object.assign(equipo,{volvo:cat,densidadMax:r[1]})
  }
  const [min,max]=rango(m,equipo)
  if(!n||!contenedor||!(cazo>=min&&cazo<=max)||((equipo.minVol||equipo.maxVol)&&(!equipo.ficha||!(equipo.minVol<=cazo&&equipo.maxVol>=cazo))))return fail(form,'Comprueba la ficha y el rango de capacidad. El cazo debe estar dentro de la variante.')
  if(equipo.base==='bruta'&&!(limiteCarga>=.01&&limiteCarga<=200)||equipo.base==='neta'&&limiteCarga>0&&limiteCarga<.01)return fail(form,'Faltan masas o la carga calculada queda fuera de 0,01–200 t.')
  if(equipo.verificado&&(!limiteCarga||!equipo.ficha||!equipo.radio||!equipo.incluye))return fail(form,'Para verificar indica carga, ficha, alcance y masas incluidas.')
  if(equipo.getOEM&&equipo.verificado&&c.densidad>1.8)return fail(form,'Densidad superior a los 1,8 t/m³ de la ficha Komatsu seleccionada.')
  const datos={equipo,n,cazo,contenedor,limiteCarga}
  const save=ev.submitter?.value==='save'
  if(save){
   if(!equipo.id)return fail(form,'Introduce un ID local.')
   const x={...datos,a,aplicacion:c.aplicacion,maquina:c.maquina,tallas:c.tallas,custom:{...m,contenedor:m.camion.t}}
   try{localStorage.setItem(fleetKey,JSON.stringify([x,...fleet.filter(t=>t.equipo.id!==equipo.id)]))}catch{return fail(form,'No hay almacenamiento disponible.')}
  }
  const [sistema,diseno]=a.split('.')
  cambia({...datos,sistema,diseno,mfs:'',energia:e.accion===equipo.accion?c.energia:{}})
  instala(a)
  $('formEquipo').querySelector('output').textContent=save?'Ficha guardada':'Equipo aplicado'
 }
}
const registros=new Map()
export const lectura=(c,i)=>registros.get(clave(c)+'#'+i)||{}
let pos=1,vista='Montado'
const cast={TM1:[[116,2950,5],[122,3100,5],[136,3450,5],[140,3560,6],[144,3650,6]],TM3:[[148,3760,5]],TM5:[[148,3760,5],[163,4150,5],[169,4300,6],[185,4700,6],[201,5100,6]],TM7:[[169,4300,5],[201,5100,6]]}
export function ajuste(c,cambia){
 const s=c.sistema,t=c.tallas[s],tm=tallaTwinmet(c.peso,c)
 const tallas={comet:[5,8,10,15],twinmet:tallasTM(c.peso),nemiplaca:['N65','N70','N80','N90'],nemicast:['N95','N1','N3','N5','N7']}[s]
 const inter={TM5:['5MT54','5MT56','MT5U'],TM7:['5MT76','5MT74']}[tm]
 const sen=['veemet','twinmet'].includes(s)
 $('tallas').innerHTML=`<div class="rej">${campos({aplicacion:c.aplicacion,talla:t},[['aplicacion','Catálogo por aplicación',apls],['talla','Talla del sistema',tallas?[...sel,...tallas]:s==='veemet'?num:txt,1,1000,1]])}
 ${s==='twinmet'&&inter?campos(c.tallas,[['inter','Intermedio / punta maciza',inter]]):''}
 ${sen?`<label class="marca"><input id="mfs" type="checkbox" ${estadoSensor(c).startsWith('Confirmado')?'checked':''} ${!insightsCompatible(c)||!t||!c.equipo.adaptador?'disabled':''}>He comprobado la talla y el adaptador preparado para MFS</label>`:''}</div>
 <p>${s==='twinmet'?`${t?'Talla seleccionada':'Hipótesis por peso'} · ${tm} · Labios fundidos de catálogo (mm / posiciones) · ${cast[tm].map(([l,w,n])=>'1MT'+tm[2]+'CL'+l+' · '+w+' / '+n).join(' · ')}`:s==='comet'?'COMET 5 admite L, U y V. Las tallas 8, 10 y 15 añaden F y W.':s==='veemet'?'F y U figuran en construcción. Para acreditar MFS indica también el adaptador en Mi cazo.':s==='starmet'?'E1 en construcción. E y EXX en minería.':'Verifica el catálogo de la talla con el proveedor.'}</p>`
 $('tallas').onchange=ev=>{
  const x=ev.target
  if(!x.reportValidity())return
  if(x.id==='mfs')cambia({mfs:x.checked?s+'.'+t:''})
  if(x.name==='aplicacion')cambia({aplicacion:x.value})
  if(x.name==='inter')cambia({tallas:{...c.tallas,inter:x.value},mfs:''})
  if(x.name==='talla')cambia({tallas:{...c.tallas,[s]:x.value.trim(),...(s==='twinmet'?{inter:''}:{})},mfs:''})
 }
 $('tallas').insertAdjacentHTML('beforeend',guiaTalla({sistema:s,peso:c.peso,talla:t,sugerida:s==='twinmet'?tm:null,nombre:SISTEMAS[s].nombre,maquina:MAQUINAS[c.maquina]?.nombre||'tu máquina'}))
 $('tallas').onclick=ev=>{const b=ev.target.closest('.usaTalla');if(!b)return
  cambia({tallas:{...c.tallas,[s]:b.dataset.talla,...(s==='twinmet'?{inter:''}:{})},mfs:''})}
 montaje(c)
}
let abierto=false,secuencia=0
function montaje(c){
 const d=$('montajeViz');if(!d)return
 const s=c.sistema,pasos=PASOS_MONTAJE(s),sen=['veemet','twinmet'].includes(s)
 const lista=(k,t)=>`<div class="mjPasos${(k==='desmontar')===abierto?' activo':''}"><h4>${t}</h4><ol>${pasos[k].map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol></div>`
 d.innerHTML=`<div class="mjCab"><div><h3>Así se monta y se desmonta</h3><p>Pulsa <b>Desmontar</b> para ver qué pieza sale primero y qué queda en el cazo.</p></div>
 <div class="mjBtns" role="group" aria-label="Estado del esquema"><button type="button" data-mj="montado" aria-pressed="${!abierto}">Montado</button><button type="button" data-mj="abierto" aria-pressed="${abierto}">Desmontar</button><button type="button" data-mj="play">▶ Ver secuencia</button></div></div>
 <figure class="mjFig">${montajeSVG('mj',{sistema:s,nombre:SISTEMAS[s].nombre,diseno:c.diseno,talla:c.tallas[s],sensor:sen&&insightsCompatible(c)})}</figure>
 <div class="mjLado">${lista('desmontar','Desmontar · cambio de punta')}${lista('montar','Montar · punta nueva')}</div>
 <small>Esquema conceptual sin escala. Sigue siempre el manual de ${esc(SISTEMAS[s].nombre)} y el procedimiento de seguridad de la mina.</small>`
 const svg=d.querySelector('svg');svg.classList.toggle('abierto',abierto)
 const pon=v=>{abierto=v;svg.classList.toggle('abierto',v);d.querySelectorAll('[data-mj]').forEach(b=>b.dataset.mj!=='play'&&b.setAttribute('aria-pressed',String((b.dataset.mj==='abierto')===v)));d.querySelectorAll('.mjPasos').forEach((x,i)=>x.classList.toggle('activo',(i===0)===v))}
 d.onclick=ev=>{const b=ev.target.closest('[data-mj]');if(!b)return
  if(b.dataset.mj==='play'){const id=++secuencia;pon(true);setTimeout(()=>{if(id===secuencia)pon(false)},2600)}
  else{secuencia++;pon(b.dataset.mj==='abierto')}}
}
function corte(c,w){
 const e=c.equipo,t=referencia(c),sep=vista==='Despiece',med=vista==='Desgaste',sensor=vista==='Sensor'
 const triple=!!t.inter,port=triple?138:210,gap=sep?75:0
 const base=port+(triple?123:0)+gap*(triple?2:1)
 const p=med&&w.nuevo&&w.medido!=null?w.medido/w.nuevo:1,lim=med&&w.nuevo&&w.limite!=null?w.limite/w.nuevo:0
 const L=BP.linea,P='ct'
 const pin=x=>`<g transform="translate(${x} ${sep?-64:0})" stroke="${BP.ambar}" stroke-width="1.4"><rect y="72" width="13" height="92" rx="4" fill="url(#${P}ha)"/><path d="M-3 84h19" stroke-width="3"/><path d="M6.5 72V48" stroke="${BP.tenue}" stroke-width=".8" stroke-dasharray="3 2"/></g>`
 const nombrePin={comet:'Retenedor elastomérico',veemet:'Encaje en V',starmet:'Autoapriete',ultralok:'Cierre integrado',advansys:'CapSure',nemicast:'Cierre integral',nemiplaca:'Adaptador soldable',zenith:'Nariz hexagonal',martillo:'Pasador convencional',twinmet:'TWINMET'}[c.sistema]
 const twin=['W','T','DS'].includes(c.diseno),wide=funcion(c.diseno)==='Abrasión'
 const tipD=ratio=>`M${base} 77h64L${base+84+125*ratio} ${twin?85:wide?102:114} ${twin?'l-49 32 49 32':'V'+(wide?135:122)} L${base+64} 159H${base}l8-21 62-13v-14l-62-13Z`
 const tip=(ratio,fill,stroke,dash='',sw=1.8)=>`<path d="${tipD(ratio)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`
 const label=(x,y,s,col=L)=>`<text x="${x}" y="${y}" text-anchor="middle" class="bpT" style="fill:${col}">${esc(String(s).toUpperCase())}</text>`
 const fund=c.sistema==='nemicast'||c.sistema!=='nemiplaca'&&e.forma==='Fundido'
 const fin=base+84+125*p
 return `<svg class="bpCorte" viewBox="0 0 640 235" role="img" aria-label="Corte del labio y la punta">${bpDefs(P)}<rect width="640" height="235" fill="${BP.fondo}"/><rect width="640" height="235" fill="url(#${P}g)"/>
 <path d="M4 118H636" stroke="${BP.tenue}" stroke-width=".7" stroke-dasharray="18 3 2 3"/>
 <g stroke="${L}" stroke-width="1.5" stroke-linejoin="round"><path d="M10 73H91L116 99V160H10Z" fill="url(#${P}hx)"/>
 ${[24,44,64].map(x=>`<circle cx="${x}" cy="116" r="2.2" fill="none" stroke-width=".9"/>`).join('')}
 <path d="M${fund?87:50} 65H${port}l75 46v14l-75 45H${fund?87:50}V146H101V91H${fund?87:50}Z" fill="url(#${P}h135)"/>
 <path d="M${port-58} 82L${port+75} 111v14L${port-58} 154" fill="url(#${P}dd)" stroke="${BP.cian}" stroke-width="1.2"/>
 ${c.sistema==='veemet'?`<path d="M${port-16} 89l80 28-80 28" stroke="${BP.rojo}" stroke-width="2.5" fill="none" stroke-dasharray="6 3"/>`:''}
 ${['advansys','ultralok','nemicast','nemiplaca'].includes(c.sistema)?`<path d="M${base+8} 66h47v16h-47Z" fill="url(#${P}hc)" stroke="${BP.cian}"/>`:''}
 ${e.protecciones?`<path d="M52 49h91l8 13H52Z" fill="url(#${P}ha)" stroke="${BP.ambar}"/>`:''}
 ${triple?`<path d="M${port+gap} 73h123l71 38v14l-71 38h-123l75-38v-14Z" fill="url(#${P}h45)" stroke="${BP.cian}"/>${pin(port+gap+27)}`:''}</g>
 ${med?tip(1,'none',L,'6 4',1.2):''}${tip(p,BP.fondo,BP.rojo)}${tip(p,`url(#${P}hr)`,BP.rojo)}
 <path d="M${base+70} 80L${base+70+(fin-base-70)*.8} ${twin?88:wide?104:114}" stroke="${BP.rojo}" stroke-width=".8" stroke-dasharray="4 3" fill="none"/>
 ${lim?tip(lim,'none',BP.ambar,'4 3',1.6):''}
 ${c.sistema==='zenith'||c.sistema==='comet'?`<circle cx="${base+33}" cy="117" r="13" fill="url(#${P}ha)" stroke="${BP.ambar}" stroke-width="1.4"/>`:pin(base+33)}
 ${sensor&&insightsCompatible(c)?`<circle cx="${base+58}" cy="118" r="7" fill="url(#${P}dc)" stroke="${BP.cian}" stroke-width="2"/><path d="M${base+58} 110V40h82" fill="none" stroke="${BP.cian}" stroke-dasharray="4 3"/>`:''}
 ${med&&w.nuevo?cota(P,base,178,base+209,178,'NUEVO '+w.nuevo+' mm',-5)+(w.medido!=null?cota(P,base,196,fin,196,'MEDIDO '+w.medido+' mm',-5):''):cota(P,base,178,base+209,178,'PUNTA',-5)}
 ${label(42,222,'Labio')}${label(port-12,222,'Nariz',BP.cian)}${triple?label(port+gap+67,222,t.inter):''}${label(Math.min(560,base+125),222,t.codigo||c.diseno,BP.rojo)}
 ${label(150,26,sensor?'MFS · '+estadoSensor(c).split(' ')[0]:med?'Nuevo / medido / límite':nombrePin)}
 <g transform="translate(470 8)"><rect width="162" height="34" fill="${BP.fondo}" stroke="${L}"/><path d="M0 17H162" stroke="${BP.tenue}" stroke-width=".6"/><text x="6" y="13" class="bpT bpS">${esc(SISTEMAS[c.sistema].nombre)} · ${esc(c.diseno)} · ${esc(vista.toUpperCase())}</text><text x="6" y="29" class="bpT bpS">CORTE A-A · SIN ESCALA</text></g>
 </svg>`
}

const ejemplo=(c,ref)=>({codigo:ref.codigo||`${SISTEMAS[c.sistema].nombre} ${c.diseno}${c.tallas[c.sistema]?'-'+c.tallas[c.sistema]:''}`,adaptador:c.equipo.adaptador||'ADP-'+(c.tallas[c.sistema]||'30')+'C',lote:'L2412-018',nuevo:300,medido:228,limite:170})
function miniDesgaste(w){
 const n=w.nuevo>0?w.nuevo:300,m=w.medido!=null&&w.nuevo>0?w.medido:null,l=w.limite!=null&&w.nuevo>0?w.limite:null,X=v=>40+Math.max(0,Math.min(1.05,v/n))*190
 const tipP=x=>`M40 26H70L${x} 44V52L70 70H40Z`,est=m==null||l==null?'':m<=l?'Cambiar ya':`Quedan ${f(m-l)} mm`
 return `<svg class="rpMini" viewBox="0 0 260 112" role="img" aria-label="Cómo medir la punta">${bpDefs('rp')}<rect width="260" height="112" rx="6" fill="${BP.fondo}"/><rect width="260" height="112" rx="6" fill="url(#rpg)"/>
 <path d="M8 30H40V66H8Z" fill="url(#rph135)" stroke="${BP.linea}"/><path d="M40 18V104" stroke="${BP.linea}" stroke-width="1.2" stroke-dasharray="4 2"/>
 <path d="${tipP(X(n))}" fill="none" stroke="${BP.linea}" stroke-dasharray="5 3"/>
 ${m!=null?`<path d="${tipP(X(m))}" fill="url(#rphr)" stroke="${BP.rojo}" stroke-width="1.5"/>`:''}
 ${l!=null?`<path d="M${X(l)} 18V74" stroke="${BP.ambar}" stroke-width="1.6" stroke-dasharray="4 2"/><text x="${X(l)}" y="14" text-anchor="middle" class="bpT bpS" style="fill:${BP.ambar}">RETIRADA</text>`:''}
 ${cota('rp',40,82,X(n),82,'NUEVO'+(w.nuevo>0?' '+w.nuevo:''),-3)}${m!=null?cota('rp',40,100,X(m),100,'MEDIDO '+m,-3):''}
 <text x="252" y="56" text-anchor="end" class="bpT" style="fill:${m!=null&&l!=null&&m<=l?BP.rojo:BP.cian}">${est}</text>
 <text x="12" y="104" class="bpT bpS" transform="rotate(-90 12 104)">REF.</text></svg>`
}
const AYUDA={
 codigo:['Referencia de la punta','Código grabado en la punta montada en esta posición, o el de la factura.','Ej. punta U de tu talla'],
 adaptador:['Adaptador de la posición','Código del adaptador soldado o fundido en el labio, bajo la punta.','Ej. ADP-30C'],
 lote:['Lote','Número de colada o lote de la caja. Sirve para rastrear una pieza defectuosa.','Ej. L2412-018'],
 nuevo:['Longitud nueva','Longitud de la punta sin estrenar, desde la referencia (borde del adaptador) hasta la punta. Viene en la ficha de la pieza.','Ej. 300'],
 medido:['Longitud medida hoy','Mide desde la misma referencia hasta la punta gastada, con cinta o calibre.','Ej. 228'],
 limite:['Longitud de retirada','Por debajo de este valor hay que cambiar la punta para no dañar el adaptador. Lo indica el fabricante.','Ej. 170'],
}
function formPosicion(c,w,ref){
 const campo=(k,tipo)=>{const [t,ayuda,ej]=AYUDA[k],v=w[k];return `<label class="rpCampo" data-tip="${esc(ayuda)}"><span>${t} <i aria-hidden="true">?</i></span><input name="${k}" type="${tipo}" ${tipo==='number'?'min="0" max="5000" step="any" inputmode="decimal"':'maxlength="120"'} value="${esc(v)}" placeholder="${esc(k==='codigo'&&ref.codigo?'Ej. '+ref.codigo:ej)}" title="${esc(ayuda)}" aria-description="${esc(ayuda)}"><small>${esc(ayuda.split('.')[0])}.</small></label>`}
 return `<form class="refPos" novalidate><div class="rpCab"><div><h4>Ficha de la posición ${pos}</h4><p>Anota qué pieza hay montada y cuánto se ha gastado. Pasa el ratón por cada campo para ver qué poner. Todo es opcional.</p></div><button type="button" class="rpEjemplo">Rellenar con un ejemplo</button></div>
 <div class="rpGrid"><fieldset><legend><b>1</b> ¿Qué pieza hay?</legend>${campo('codigo','text')}${campo('adaptador','text')}${campo('lote','text')}</fieldset>
 <fieldset><legend><b>2</b> ¿Cuánto se ha gastado? · mm</legend><div class="rpMed">${miniDesgaste(w)}<div class="rpNums">${campo('nuevo','number')}${campo('medido','number')}${campo('limite','number')}</div></div></fieldset></div>
 ${submit('Registrar posición')}</form>`
}
export function despiece(c,i){
 pos=Math.min(i||pos,c.n)
 const e=c.equipo,w=lectura(c,pos),ref=referencia(c),sensor=estadoSensor(c),d=$('despiece')
 const val=(x,u='')=>x!=null&&x!==''?esc(x)+u:'—'
 d.innerHTML=`<div class="barraTec"><h3>Labio y punta</h3><span>${esc(SISTEMAS[c.sistema].nombre)} · ${c.diseno} · ${val(c.tallas[c.sistema])}</span></div>
 <div class="montaje"><div><div class="posiciones">${Array.from({length:c.n},(_,j)=>`<button data-pos="${j+1}" aria-pressed="${pos===j+1}">${j+1}</button>`).join('')}</div>
 <h4>Posición ${pos} · ${pos===1?'Esquina izquierda':pos===c.n?'Esquina derecha':'Central'}</h4>
 <p>${val(e.forma)} · ${val(e.labio)} · ${val(e.espesor,' mm')} · ${val(e.bisel,'°')} · Entre centros ${val(e.centros,' mm')}</p>
 <p>Adaptador · ${val(w.adaptador||e.adaptador)}<br>Protección · ${val(e.protecciones)}<br>Punta · ${val(w.codigo||ref.codigo)} · Lote ${val(w.lote)}</p>
 ${ref.serie?`<p>${tallaTwinmet(c.peso,c)} → ${ref.inter?ref.inter+' → ':''}TM${ref.serie} · ${ref.inter?'3 piezas · 2 cierres':'2 piezas · 1 cierre'}<br>${ref.pasador} · ${ref.ret}${ref.segundo?'<br>'+ref.segundo+' · '+ref.ret2:''}</p>`:''}
 </div><div><div class="barraTec">${['Montado','Despiece','Desgaste','Sensor'].map(x=>`<button data-corte="${x}" aria-pressed="${x===vista}">${x}</button>`).join('')}</div>${corte(c,w)}
 <p>${vista==='Sensor'?sensor+' · Alerta solo por pérdida completa. Posición ilustrativa.':vista==='Desgaste'?w.nuevo&&w.medido!=null&&w.limite!=null?`Nuevo ${w.nuevo} · Medido ${w.medido} · Retirada ${w.limite} mm · ${w.medido<=w.limite?'Límite alcanzado':'Margen '+f(w.medido-w.limite)+' mm'}`:'Introduce tres longitudes desde la misma referencia para superponerlas.':'Esquema funcional sin escala. Confirma los códigos y cierres con el manual de cada variante.'}</p></div></div>
 ${formPosicion(c,w,ref)}`
 d.onclick=ev=>{const b=ev.target.closest('button');if(!b)return
 if(b.dataset.corte){vista=b.dataset.corte;despiece(c)}
 if(b.dataset.pos)despiece(c,+b.dataset.pos)}
 const fm=d.querySelector('form'),mini=()=>{const x=leer(fm);fm.querySelector('.rpMini').outerHTML=miniDesgaste(x)}
 fm.oninput=mini
 fm.querySelector('.rpEjemplo').onclick=()=>{const ej=ejemplo(c,ref);for(const k in ej)if(fm.elements[k])fm.elements[k].value=ej[k];mini();fm.querySelector('output').textContent='Ejemplo cargado: pulsa «Registrar posición» para verlo en el corte.'}
 fm.onsubmit=ev=>{
  ev.preventDefault();const w=leer(ev.target)
  if([w.nuevo,w.medido,w.limite].some(v=>v!=null)&&!(w.nuevo>w.limite&&w.medido<=w.nuevo))return fail(ev.target,'Revisa las tres longitudes y el límite.')
  registros.set(clave(c)+'#'+pos,w);vista='Desgaste';despiece(c)
 }
}
export function energiaTexto(r){
 const x=r.energia
 return x.ok?`${f(x.intensidad,4)} ${x.u}/t · ${f(x.turno)} ${x.u}/turno · ${f(x.total)} ${x.u} · ${x.tarifada?f(x.gasto/(r.ton||1),4)+' €/t':'Tarifa pendiente'} · +${f(x.extra)} €`:'Energía sin medir · pendiente de contador'
}
export function energiaUI(c,r,cambia){
 const e=c.energia,u=r.energia.u,t=u==='L'?'L/h':'kW',d=$('energiaPanel'),a=aptitud(c)
 $('estadoPlan').textContent=a.length?'Escenario exploratorio · '+a.join(' '):'Datos de carga verificados por el usuario. Revisa el montaje en Ofertas.'
 $('resEnergia').textContent=energiaTexto(r)+(e.incluida?' · Incluida en tarifa':'')
 d.innerHTML=`<p>Usa el contador de la variante seleccionada en Mi cazo. Se excluyen acarreo, trituración y cargos por potencia.</p>
 <form>${inputs(e,[['modo','Método',[['','Sin medir'],['periodo','Contador del periodo'],['fases','Por fases']]],['precio','€/ '+u],['baja','Tarifa baja'],['alta','Tarifa alta'],['incluida','La tarifa de máquina ya incluye energía','check']])}
 <section>${inputs(e,[['unidades','Lectura · '+u],['horas','Horas de contador'],['ton','Toneladas pesadas']])}</section>
 <section><p>Distribuye las horas activas entre carga, desplazamiento y el resto de giro y descarga. Las maniobras se suman al giro. Los relevos y las paradas se calculan aparte.</p>
 ${inputs(e,[['fraccion','Carga · %',num,0,100],['viaje','Desplazamiento · %',num,0,100],...['Carga','Giro y descarga','Espera','Desplazamiento','Parada'].map((l,i)=>[['carga','giro','espera','traslado','parada'][i],l+' · '+t])])}</section>
 ${submit('Aplicar energía')}</form><p>${r.energia.h.length?'Horas por fase · '+r.energia.h.map(v=>f(v)).join(' / '):''}</p>
 <p>Una diferencia medida de 0,01 L/t en 400.000 t equivale a 4.000 L o 4.800 € a 1,20 €/L. Es un ejemplo independiente del cálculo.</p>`
 const form=d.querySelector('form'),toggle=()=>d.querySelectorAll('section').forEach((el,i)=>el.hidden=form.elements.modo.value!==['periodo','fases'][i]);form.elements.modo.onchange=toggle;toggle()
 form.onsubmit=ev=>{
  ev.preventDefault();const x=leer(form)
  if(x.modo==='periodo'&&!(x.unidades>0&&x.horas>0&&x.ton>0)||x.modo==='fases'&&(!(x.fraccion>0&&x.fraccion+x.viaje<=100)||['carga','giro','espera','traslado','parada'].some(k=>x[k]==null))||x.baja>x.precio||x.alta<x.precio||x.baja>x.alta)return fail(form,'Revisa lecturas, porcentajes y tarifas. Todos los estados necesitan una tasa.')
  cambia({energia:x})
 }
}

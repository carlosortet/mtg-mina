import {diente,minutos,clave,proyectar,reparto,tallaTwinmet,aplicacion,advertencias,estadoSensor} from './model.js?v=0aabf28ee8ff'
import {aptitud} from './operacion.js?v=0aabf28ee8ff'
export function referencia(c){
 const t=c.tallas?.[c.sistema],k=c.diseno
 if(c.sistema==='twinmet'){
  const tm=tallaTwinmet(c.peso,c),op=c.tallas?.inter
  if(tm==='TM5'&&op==='MT5U')return {serie:5,codigo:op,pasador:'2MT5PSE',ret:'2MJ5 STR'}
  const serie=tm==='TM5'&&op==='5MT56'?6:tm==='TM7'&&op==='5MT74'?4:{TM1:1,TM3:2,TM5:4,TM7:6}[tm]
  const i=serie===1?undefined:'5MT'+tm[2]+serie
  const anclaje=tm==='TM3'?3:5
  return {codigo:'MT'+serie+k,inter:i,segundo:i?'2MT'+anclaje+'PSE':undefined,ret2:i?'2MJ'+anclaje+' STR':undefined,pasador:'2MT'+(serie===6?4:serie)+'PSE',ret:'2MJ'+(serie===6?4:serie)+' STR',serie}
 }
 if(c.sistema==='comet'&&t)return {codigo:'MO'+t+k,pasador:'2MO'+t+'P'}
 if(c.sistema==='nemiplaca'&&t==='N90'&&k==='S')return {codigo:'N90S'}
 if(c.sistema==='veemet'&&+t===130&&k==='V')return {codigo:'MV130V'}
 return {}
}
export const partidas=['Pasadores','Retenedores','Intermedios','Protectores','Adaptadores','Labio','Herramientas','Soldadura','Otros','Cierre del intermedio','Retén del intermedio']
export const funcion=k=>['W','T','DS'].includes(k)?'Doble punta':['EX','EXX','EHD','A','R','ROCA','SW','H','HD'].includes(k)?'Abrasión':['V','P','EP','PEN','SP','PP','C'].includes(k)?'Penetración':['PR','I'].includes(k)?'Impacto':k==='F'?'Fondo plano':'General'
export const idOferta=c=>JSON.stringify([!!c.misma,clave(c),c.equipo?.forma,c.equipo?.espesor,c.aplicacion,c.equipo?.centros,c.equipo?.bisel,c.equipo?.frontal])
export function montaje(c,a,b,A,B){
 const e=c.equipo||{},ta=A.talla||c.tallas?.[a.sistema],tb=B.talla||c.tallas?.[b.sistema]
 const datos=ta&&tb&&A.codigo&&B.codigo&&A.adaptador&&B.adaptador&&A.labio&&B.labio&&A.revision&&B.revision&&A.manual&&B.manual
 const mismos=Array.from({length:c.n},(_,i)=>(A['ad'+i]||A.adaptador)===(B['ad'+i]||B.adaptador)).every(Boolean)&&a.sistema===b.sistema&&ta===tb&&A.adaptador===B.adaptador&&A.labio===B.labio
 const instalado=e.labio&&e.adaptador&&e.labio===A.labio&&e.adaptador===A.adaptador&&A.validado
 const conversion=B.ruta==='conversion'
 const valido=(o,x)=>{
  const t=o.talla||c.tallas[x.sistema]
  if(c.tallas[x.sistema]&&c.tallas[x.sistema]!==t)return false
  if(c.insights&&x.sistema==='veemet'&&!(+t>=190))return false
  if(x.sistema==='twinmet'&&(t!==tallaTwinmet(c.peso,c)||!c.tallas.twinmet))return false
  if(x.sistema==='comet'&&(!['5','8','10','15'].includes(t)||t==='5'&&!['L','U','V'].includes(x.diseno)))return false
  return x.sistema!=='martillo'
 }
 const compatible=datos&&instalado&&B.validado&&B.evidencia&&A.evidencia&&valido(A,a)&&valido(B,b)
 const estado=compatible&&conversion?'Requiere conversión':compatible&&mismos&&B.ruta==='directo'?'Directo':'Sin verificar'
 const comparable=A.geometria&&B.geometria&&A.uso&&B.uso&&A.geometria===B.geometria&&A.uso===B.uso&&A.aplicacion===aplicacion(c)&&B.aplicacion===A.aplicacion&&B.equivalente&&ta&&tb
 const faltan=aptitud(c)
 if(!comparable)faltan.push('Verifica servicio, geometría, aplicación y equivalencia de tallas.')
 if(estado==='Sin verificar')faltan.push('Faltan referencias o validación documental del montaje A/B.')
 if(conversion&&(!B.proveedor||!B.confirma||!Number.isFinite(B.migracion)||!Number.isFinite(B.paro)))faltan.push('Confirma la conversión y la parada con el proveedor.')
 for(const [i,o] of [A,B].entries()){
   const x=i?b:a
   if(x.sistema==='martillo'||advertencias(c,x.sistema,x.diseno).length)faltan.push('Perfil de formación o con avisos de terreno.')
   if(c.insights&&estadoSensor(c,x.sistema)!=='No compatible'&&!estadoSensor(c,x.sistema).startsWith('Confirmado'))faltan.push('Detección pendiente de confirmación.')
   if(!o.masa||!o.dim||!o.fijacion||!o.precio||!o.vida||!o.min||!o.fecha||!o.validez||o.validez<o.fecha||o.fecha>new Date().toISOString().slice(0,10)||o.validez<new Date().toISOString().slice(0,10)||!o.proveedor||!o.cerrada||o.moneda!=='EUR'&&!o.fx)faltan.push('Oferta '+(i?'B':'A')+' pendiente de mediciones, desglose o cotización vigente.')
 }
 return {estado,faltan:[...new Set(faltan)],mismos}
}
export const cambio=o=>o.moneda&&o.moneda!=='EUR'?o.fx||0:1
export function costeContrato(c,o,extremo='',tarifa=c.energia?.precio){
 const fx=cambio(o)||1,central=diente(c)
 const precio=(o['precio'+extremo]??o.precio??central.coste/fx)*fx
 const min=o['min'+extremo]??o.min??minutos(c)
 const vida=o['vida'+(extremo==='Alta'?'Baja':extremo==='Baja'?'Alta':'')]??o.vida
 const calc={...c,energia:{...c.energia,precio:tarifa},medidas:{[clave(c)]:{precio,min,vida:vida?vida*Math.max(...reparto(c.n))*100/c.umbral:central.vida}}}
 const r=proyectar(calc)
 const porJuego=r.unidadesConsumidas/c.n
 let kit=0,inicial=0
 for(let i=0;i<partidas.length;i++){
   const v=(o['q'+i]||0)*(o['p'+i]||0)*fx
   if(o['f'+i]==='juego')kit+=v
   else inicial+=v
 }
 const posiciones=Array.from({length:c.n},(_,i)=>(o['dif'+i]||0)*fx)
 const ajuste=posiciones.reduce((x,y)=>x+y,0)
 const migracion=(o['migracion'+extremo]??o.migracion??0)*fx
 const parada=(o.paro||0)*c.coste_hora
 const fijo=inicial+migracion+parada+(o.porte||0)*fx
 const juego=precio*c.n+ajuste+kit
 const desembolso=fijo+juego
 const residual=Math.max(0,1+r.cambios+(r.perdidos+r.roturas)/c.n-porJuego)*juego
 const desgaste=juego*porJuego
 const total=r.coste-r.coste_dientes+fijo+desgaste
 const stock=o.demanda!=null&&o.sigma!=null&&o.plazo!=null?Math.ceil(o.demanda*o.plazo+1.645*o.sigma*Math.sqrt(o.plazo)):null
 return {...r,d:diente(calc),sistema:c.sistema,diseno:c.diseno,desembolso,residual,desgaste,fijo,stock,parado:r.parado+(o.paro||0),horas:r.horas+(o.paro||0),th:r.ton/(r.horas+(o.paro||0)),coste:total,eur_t:total/r.ton}
}
export function sensibilidad(c,a,b,A,B){
 const p=c.energia?.precio||0,vals=[c.energia?.baja??p,c.energia?.alta??p]
 const escenarios=['Baja','','Alta'].map(ext=>[costeContrato({...c,...a},A,ext),costeContrato({...c,...b},B,ext)])
 const deltas=[]
 for(const [x] of escenarios)for(const [,y] of escenarios)for(const t of vals){
   const variacion=c.energia?.incluida?0:(x.energia.total-y.energia.total)*(t-p)
   deltas.push(x.coste-y.coste+variacion)
 }
 const [x,y]=escenarios[1],dif=x.coste-y.coste,du=x.energia.total-y.energia.total
 return {x,y,escenarios,min:Math.min(...deltas),max:Math.max(...deltas),tope:y.d.coste+dif/y.unidadesConsumidas,umbral:!c.energia?.incluida&&Math.abs(du)>1e-8?p-dif/du:null}
}

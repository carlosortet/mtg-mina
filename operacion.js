// Datos acreditados por el usuario. Ningún límite se deduce de la potencia nominal.
export const jornada=c=>c.turno*(c.turnos||3)
export function cargaNeta(e,limite){
 if(e.base!=='bruta')return limite
 if(!(e.bruta>0&&e.masa>0&&Number.isFinite(e.otros)))return 0
 return Math.max(0,+(e.bruta-(e.masa+e.otros)/1000).toFixed(4))
}
export function rango(m,e={}){
 const [lo,hi]=m.cazoR||[m.cazo,m.cazo]
 if(e.ficha&&e.minVol>=.15&&e.maxVol>=e.minVol&&e.maxVol<=100)return [e.minVol,e.maxVol]
 return [lo,hi]
}
export function aptitud(c){
 const e=c.equipo||{},a=[]
 if(e.getOEM&&c.densidad>1.8||e.volvo&&c.densidad>e.densidadMax)a.push('Densidad fuera de la variante seleccionada.')
 if(!e.variante||!e.brazo||!e.ficha||!e.verificado)a.push('Verifica variante, brazo y ficha de carga.')
 if(!c.limiteCarga||!e.radio||!e.incluye)a.push('Falta carga neta al alcance real y detalle de masas.')
 if(!(e.minVol>0&&e.minVol<=c.cazo&&e.maxVol>=c.cazo)||!e.norma||!e.masa||!e.ancho||!e.punta)a.push('Completa el rango y la ficha del cazo equipado.')
 if(!e.altura||!e.caja||e.altura<=e.caja)a.push('Comprueba la holgura de descarga sobre la caja.')
 if(!e.labio||!e.adaptador||!e.forma||!e.espesor||!e.centros||e.bisel==null)a.push('Faltan cotas o referencias del montaje.')
 return a
}
export function consumo(c,s){
 const e=c.energia||{},u=c.equipo?.accion==='electrica'?'kWh':'L',turno=c.turno||8
 let total=0,h=[],ok=false,ritmo=0
 if(e.modo==='periodo'&&e.unidades>0&&e.horas>0&&e.ton>0){
   total=s.ton*e.unidades/e.ton;ritmo=e.unidades/e.horas;ok=true
 }else if(e.modo==='fases'){
   const tasas=[e.carga,e.giro,e.espera,e.traslado,e.parada]
   if(tasas.every(x=>Number.isFinite(x)&&x>=0)&&e.fraccion>0&&e.fraccion+e.viaje<=100){
    h=[s.activas*e.fraccion/100,s.activas*(100-e.fraccion-e.viaje)/100+s.maniobras,s.espera,s.activas*e.viaje/100,s.parado]
    total=h.reduce((v,t,i)=>v+t*tasas[i],0);ritmo=s.t?total/s.t:0;ok=true
   }
 }
 const gasto=total*(e.precio||0)
 return {ok,u,total,h,turno:ritmo*turno,intensidad:s.ton?total/s.ton:0,gasto,extra:e.incluida?0:gasto,tarifada:Number.isFinite(e.precio)}
}

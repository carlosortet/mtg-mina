// Resumen gráfico del plan (paso 7): lugar, mapamundi, máquina, diente y misión.
// Solo dibuja con datos que ya calcula app.js.
import {MUNDO} from './mundo.js?v=3d7445ce9262'
const esc=x=>String(x??'').replace(/[<>"'&]/g,k=>'&#'+k.charCodeAt(0)+';')
// Coordenadas aproximadas (lat, lon) de la zona de cada país y de cada mina de referencia
export const COORD={us:[33.1,-111.2],es:[37.1,-2.4],cl:[-24.3,-69.1],pe:[-9.5,-77.1],za:[-28.7,24.8],bw:[-24.6,24.7],au:[-22.5,118.6],ca:[64.7,-110.6],ru:[62.5,114],no:[60.4,5.3],br:[-6.1,-50.2],mx:[30.9,-110.2],ma:[32.9,-6.9],
  escondida:[-24.27,-69.07],antamina:[-9.54,-77.05],jwaneng:[-24.53,24.7],sishen:[-27.78,22.99],fimiston:[-30.78,121.5],bingham:[40.52,-112.15],morenci:[33.08,-109.36],riotinto:[37.69,-6.59],whaleback:[-23.36,119.67]}
const fmtGrados=(v,pos,neg)=>Math.abs(v).toLocaleString('es-ES',{maximumFractionDigits:1})+'° '+(v>=0?pos:neg)
export function mapaMundi(clave,nombre){
  const [lat,lon]=COORD[clave]||[0,0],x=lon+180,y=85-lat
  return `<svg class="pmMapa" viewBox="0 0 360 145" role="img" aria-label="Situación en el mapa: ${esc(nombre)}">
  <defs><pattern id="pmRej" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M15 0H0V15" fill="none" stroke="#2c3a48" stroke-width=".4"/></pattern>
  <radialGradient id="pmHalo"><stop offset="0" stop-color="#cd003a" stop-opacity=".55"/><stop offset="1" stop-color="#cd003a" stop-opacity="0"/></radialGradient></defs>
  <rect width="360" height="145" fill="#141a21"/><rect width="360" height="145" fill="url(#pmRej)"/>
  <path d="M0 85H360" stroke="#3b4a5a" stroke-width=".5" stroke-dasharray="3 2"/>
  <path d="${MUNDO}" fill="#3a4654" stroke="#56677a" stroke-width=".35" stroke-linejoin="round"/>
  <path d="M${x} 0V145M0 ${y}H360" stroke="#cd003a" stroke-width=".5" stroke-dasharray="2 2" opacity=".8"/>
  <circle cx="${x}" cy="${y}" r="16" fill="url(#pmHalo)"/>
  <circle class="pmPulso" cx="${x}" cy="${y}" r="3" fill="none" stroke="#ff4d6d" stroke-width="1.2"/>
  <circle cx="${x}" cy="${y}" r="2.6" fill="#cd003a" stroke="#fff" stroke-width="1"/>
  <text x="${x>270?x-6:x+6}" y="${y<20?y+12:y-6}" text-anchor="${x>270?'end':'start'}" class="pmEtq">${esc(nombre)}</text>
  <text x="6" y="140" class="pmCoord">${fmtGrados(lat,'N','S')} · ${fmtGrados(lon,'E','O')}</text></svg>`
}
// d = {foto,pie,lugar,bandera,zona,material,dens,fotoMat,clima,maquina,maqSvg,peso,cazo,camion,diente,dienteArte,n,objetivo,dias,cambios,viajes,eur,real,mapa}
export function resumenPlan(d){
  const tarjeta=(cls,kick,titulo,cuerpo,pie='')=>`<div class="pmCard ${cls}"><small class="pmKick">${kick}</small><h4>${titulo}</h4>${cuerpo}${pie?`<p class="pmPie">${pie}</p>`:''}</div>`
  return `<div class="pmHero">
   <div class="pmFoto" style="background-image:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(10,10,12,.88)),url('${esc(d.foto)}')" role="img" aria-label="${esc(d.pie)}">
    <span class="pmSello">MISIÓN LISTA</span>
    <div class="pmFotoTxt"><small>${d.bandera} ${esc(d.zona)}</small><h3>${esc(d.lugar)}</h3>
     <p><b>${esc(d.objetivo)}</b> t de ${esc(d.material.toLowerCase())} · ${esc(d.clima)}</p></div>
   </div>
   <div class="pmMapaBox">${d.mapa}</div>
  </div>
  <div class="pmFila">
   ${tarjeta('pmMaq','La máquina',esc(d.maquina),`<div class="pmArte">${d.maqSvg}</div>`,`${esc(d.peso)} t · cazo ${esc(d.cazo)} m³ · camión ${esc(d.camion)} t`)}
   ${tarjeta('pmDiente','El diente',esc(d.diente),`<div class="pmArte oscuro">${d.dienteArte}</div>`,`× ${d.n} posiciones`)}
   ${tarjeta('pmMat','El terreno',esc(d.material),`<div class="pmArte"><img src="${esc(d.fotoMat)}" alt="" onerror="this.remove()"></div>`,`${esc(d.dens)} t/m³ suelto`)}
  </div>
  <div class="pmMision">
   <div><b>${esc(d.dias)}</b><small>hasta el objetivo</small></div>
   <div><b>${esc(d.viajes)}</b><small>camiones cargados</small></div>
   <div><b>${esc(d.cambios)}</b><small>cambios de dientes previstos</small></div>
   <div><b>${esc(d.eur)}</b><small>€ por tonelada</small></div>
   <button type="button" class="go pmGo" id="pmArrancar"><span>▶</span> Poner en marcha<small>≈ ${esc(d.real)} de simulación · cuenta atrás de 5 s</small></button>
  </div>`
}

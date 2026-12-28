import {referencia,partidas,funcion,idOferta,montaje,sensibilidad,cambio} from './contrato.js?v=e0aa982ce4a2'
import {campos,leer,f,esc,$,lectura} from './taller.js?v=e0aa982ce4a2'
import {SISTEMAS,origenPAI,diente,minutos,aplicacion,tallaTwinmet} from './model.js?v=e0aa982ce4a2'
const ofertas=new Map(),borradores=new Map(),txt='text',num='number',check='check'
const service=['General','Abrasión','Impacto','Penetración','Fondo plano','Doble punta']
const nombre=c=>SISTEMAS[c.sistema].nombre+' '+c.diseno
function oferta(c){
 const ref=referencia(c),e=c.equipo,base={codigo:ref.codigo,adaptador:e.adaptador,labio:e.labio,talla:c.tallas[c.sistema],aplicacion:aplicacion(c),geometria:funcion(c.diseno),uso:funcion(c.diseno),proteccion:e.protecciones,moneda:'EUR',ref0:ref.pasador,ref1:ref.ret,ref2:ref.inter,ref9:ref.segundo,ref10:ref.ret2,fijacion:SISTEMAS[c.sistema].bloqueo||SISTEMAS[c.sistema].nombre}
 for(let i=0;i<c.n;i++){const w=lectura(c,i+1);base['pos'+i]=w.codigo||base.codigo;base['ad'+i]=w.adaptador||base.adaptador}
 return {...base,...ofertas.get(idOferta(c))}
}
const tramos=(k,t,min=0,max=1e7)=>['Baja','','Alta'].map((s,i)=>[k+s,t+' · '+['baja','central','alta'][i],num,min,max])
function formulario(c,o,b){
 const ref=referencia(c),id=b?'B':'A'
 const grid=l=>`<div class="rej">${campos(o,l)}</div>`
 return `<details id="oferta${id}"><summary>${id} · ${esc(nombre(c))} · ${b?'Alternativa':'Equipo instalado'}</summary>
 <form><p>${origenPAI(c)} · ${ref.codigo?'Referencia de catálogo '+ref.codigo:'Código por confirmar'} · ${c.sistema==='twinmet'?tallaTwinmet(c.peso,c):''}</p>
 <h4>01 · Encaje y trazabilidad</h4>
 ${grid([['codigo','Código de pedido',txt],['talla','Talla del proveedor',txt],['adaptador','Adaptador',txt],['labio','Labio',txt],['masa','Masa · kg'],['dim','L × A × H · mm',txt],['fijacion','Fijación',txt],['proteccion','Protecciones',txt],['manual','Manual / documento',txt],['revision','Revisión',txt],['aplicacion','Aplicación',[['construccion','Construcción y canteras'],['mineria','Minería']]],['geometria','Geometría funcional',service],['uso','Propósito de desgaste',service],['evidencia','Documento de conformidad',txt],['validado','He contrastado montaje y posiciones con el proveedor',check],...(b?[['ruta','Montaje propuesto',[['','Sin verificar'],['directo','Directo'],['conversion','Requiere conversión']]],['equivalente','He comprobado equivalencia funcional y talla con A',check]]:[])])}
 <h4>02 · Condiciones de suministro</h4>
 ${grid([['proveedor','Proveedor',txt],['fecha','Fecha','date'],['validez','Válida hasta','date'],['moneda','Moneda',['EUR','USD','CAD','AUD','CLP','PEN','MXN','BRL','ZAR','GBP','CNY']],['fx','€ por unidad de divisa',num,.000001],['porte','Transporte total'],['plazo','Plazo · días',num,0,5000,1],['moq','Pedido mínimo · uds.',num,0,1e7,1],['stock','Existencias · uds.',num,0,1e7,1],['demanda','Consumo medido · uds./día'],['sigma','Desviación diaria · uds.'],['soporte','Soporte',txt],['garantia','Garantía',txt]])}
 <h4>03 · Sensibilidad del contrato</h4>
 <p>Importes en la moneda de oferta. La vida corresponde a horas activas hasta el umbral del juego. En blanco se toman las cifras centrales o el modelo. Precio simulado ${f(diente(c).coste)} € · ${f(minutos(c))} min por punta.</p>
 <p>Frecuencia de pérdidas por 100.000 horas activas de una punta. Supuesto de la familia · ${f(SISTEMAS[c.sistema].perdida*1e5)}. Introduce una tasa propia para esta oferta si tienes registros.</p>
 ${grid([['perdidas100k','Pérdidas por 100.000 h',num,0,100000],...tramos('precio','Precio / punta',.000001),...tramos('vida','Vida observada · h',1,5000),...tramos('min','Cambio · min/punta',.1,240),...tramos('migracion','Conversión adicional'),['paro','Parada inicial · h',num,0,1e4],['confirma','Coste de conversión confirmado por el proveedor',check]])}
 <details><summary>Posiciones y lista de materiales</summary><p>Cada posición consume una punta por juego. El suplemento se suma a su precio base. Los campos vacíos de materiales se computan como cero. No repitas importes ya incluidos en la conversión.</p>
 ${Array.from({length:c.n},(_,i)=>grid([['pos'+i,'P'+(i+1)+' · Punta',txt],['ad'+i,'Adaptador',txt],['dif'+i,'Suplemento / punta']])).join('')}
 ${partidas.map((l,i)=>grid([['ref'+i,l,txt],['q'+i,'Unidades',num,0,10000,1],['p'+i,'Precio unitario'],['f'+i,'Frecuencia',[['inicio','Inicial'],['juego','Por juego']]]])).join('')}
 ${grid([['cerrada','Desglose, plazos y costes revisados',check]])}</details>
 <details><summary>Ensayo energético por etapa de desgaste</summary>
 <p>Media de tres ventanas equivalentes en toneladas. Atribución solo con mismo frente, operador, máquina, caja y giro. Los consumos de la simulación general se mantienen independientes.</p>
 ${grid([['operador','Operador / serie',txt],['angulo','Giro · °',num,0,360],...['inicio','mitad','fin'].map(k=>[k,(c.equipo.accion==='electrica'?'kWh/t':'L/t')+' · '+k,num,.000001]),['pareado','Condiciones y ventanas equivalentes verificadas',check]])}</details>
 <div class="barraTec"><button class="go">Aplicar oferta ${id}</button><button type="button" class="reset">Restablecer oferta</button><output role="alert"></output></div></form></details>`
}
export function evaluacion(c,a,b){
 const ca={...c,...a},cb={...c,...b,misma:a.sistema===b.sistema&&a.diseno===b.diseno},A=oferta(ca),B=oferta(cb)
 const par=[A,B].every(o=>o.pareado&&o.operador&&o.angulo!=null&&o.inicio&&o.mitad&&o.fin)&&A.operador===B.operador&&A.angulo===B.angulo
 const adaptar=o=>par?{energia:{...c.energia,modo:'periodo',unidades:(o.inicio+o.mitad+o.fin)/3,ton:1,horas:1}}:{}
 const q=sensibilidad(c,{...a,...adaptar(A)},{...b,...adaptar(B)},A,B)
 if(par)for(const x of [q.x,q.y])x.energia.turno=x.energia.intensidad*x.th*c.turno
 const {estado,faltan,mismos}=montaje(c,a,b,A,B)
 if(!q.x.energia.ok||(!q.x.energia.tarifada&&!c.energia.incluida))faltan.push('Faltan datos energéticos.')
 const cruza=q.min<0&&q.max>0
 const umbral=q.umbral!=null&&q.umbral>=0?' · Equilibrio energético '+f(q.umbral,4)+' €/'+q.x.energia.u:''
 const escenarios=q.escenarios.map((par,j)=>`<tr><th>${['Favorable','Central','Adverso'][j]}</th>${par.map(x=>'<td>'+f(x.coste)+' €</td>').join('')}</tr>`).join('')
 const diagnostico=`<p><b>Simulación exploratoria.</b> La comparación entre fabricantes requiere ensayos en las mismas condiciones.</p>
 <table class="ab"><thead><tr><th>Oferta</th><th>Central · €/t</th><th>Rango simulado · €/t</th></tr></thead><tbody>${[q.x,q.y].map((r,i)=>{
  const o=i?B:A,s=SISTEMAS[r.sistema],tasa=o.perdidas100k??s.perdida*1e5
  return `<tr><th>${i?'B':'A'} · ${s.nombre} ${r.diseno}<small>${origenPAI(c,r.sistema,r.diseno)}</small></th><td>${f(r.eur_t,5)}<small>${f(tasa)} pérdidas / 100.000 h · ${o.perdidas100k==null?'supuesto':'dato introducido'}</small></td><td>${q.rangos[i].map(v=>f(v,5)).join(' – ')}</td></tr>`
 }).join('')}</tbody></table>
 <p>El rango combina las ofertas y tarifas introducidas con dos escenarios de daños en trituradora, cero y el valor configurado. No expresa una probabilidad.</p>
 <details><summary>Qué supuestos cambian más el saldo A − B</summary>
 <p>Se modifica un factor cada vez. Se muestra el mayor cambio en euros respecto al saldo central, con su signo. Los extremos de cada oferta se editan en Sensibilidad del contrato.</p>
 <ul>${q.impacto.map(([k,v])=>`<li>${k} · <b>${v>0?'+':''}${f(v)} €</b></li>`).join('')}</ul>
 <p>El modelo asigna 40 pérdidas por 100.000 h al genérico a martillo y 4 a VEEMET. La relación de diez a uno es una hipótesis sin validación industrial.</p></details>`
 const resumen=`<div class="lecturaContrato"><div><h3>${estado}</h3>
 <p>${estado==='Directo'?'Solo punta sobre el adaptador instalado.':estado==='Requiere conversión'?'Cambio de sistema con costes de adaptación.':'Confirma si se conserva el adaptador o se convierte el labio.'}</p>
 <p>${par?'Ensayo energético pareado aplicado.':'Sin atribución de ahorro energético al perfil.'}</p></div>
 <div><h3>Saldo A − B · ${f(q.min)}${q.max-q.min>.005?' a '+f(q.max):''} €</h3>
 <p>${cruza?'Cambia la oferta más económica. Realiza un ensayo pareado antes de adjudicar.':q.max-q.min<.005?'Escenario central. Introduce los extremos de cotización, vida, tiempo de cambio y tarifa para probar la sensibilidad.':'Rango calculado con los valores introducidos.'}${umbral}</p></div></div>
 ${diagnostico}
 ${cb.misma?'<p>A y B comparten hipótesis de perfil. Introduce los precios y las condiciones de cada proveedor.</p>':''}
 ${faltan.length?`<details class="pendientes"><summary>Simulación exploratoria · ${faltan.length} comprobaciones pendientes</summary><ul>${faltan.map(t=>'<li>'+t+'</li>').join('')}</ul></details>`:'<p>Datos declarados completos para revisión de compras.</p>'}
 <details><summary>Escenarios y existencias</summary><table class="ab"><thead><tr><th>Escenario</th><th>A</th><th>B</th></tr></thead><tbody>${escenarios}</tbody></table>
 <p>Se cruzan los tres escenarios de cada oferta y los extremos de tarifa. La vida varía en sentido inverso al coste.</p>
 ${[q.x,q.y].map((r,i)=>{const o=i?B:A;return '<p><b>'+(i?'B':'A')+'</b> · '+(r.stock==null?'Stock pendiente de consumo, variabilidad y plazo':'Punto de pedido '+r.stock+' uds.'+(o.stock!=null?' · Reponer '+(o.stock<r.stock?Math.max(o.moq||0,r.stock-o.stock):0)+' uds.':''))+'</p>'}).join('')}
 <p>Cobertura al 95 % bajo demanda diaria independiente, aproximadamente normal y plazo fijo.</p></details>`
 return {...q,ca,cb,A,B,resumen}
}
export function compras(q,refrescar){
 const box=$('compras')
 const open=[...box.querySelectorAll('details')].map(e=>e.open)
 $('estadoAB').innerHTML=q.resumen
 const values=(c,o)=>borradores.get(idOferta(c))||o
 box.innerHTML=formulario(q.ca,values(q.ca,q.A),false)+formulario(q.cb,values(q.cb,q.B),true)
 box.querySelectorAll('details').forEach((el,i)=>el.open=!!open[i])
 box.querySelectorAll('form').forEach((form,i)=>{
  const c=i?q.cb:q.ca,key=idOferta(c)
  for(const [k,prefix] of [['codigo','pos'],['adaptador','ad']]){
   const el=form.elements[k];let prev=el.value
   el.addEventListener('change',()=>{for(let j=0;j<c.n;j++){
    const x=form.elements[prefix+j];if(!x.value||x.value===prev)x.value=el.value
   }prev=el.value})
  }
  form.oninput=()=>{borradores.set(key,leer(form));form.querySelector('output').textContent='El cálculo se actualiza al aplicar cada oferta.'}
  form.querySelector('.reset').onclick=()=>{ofertas.delete(key);borradores.delete(key);refrescar()}
  form.onsubmit=ev=>{
   ev.preventDefault();const o=leer(form),err=t=>{form.querySelector('output').textContent=t}
   if(!cambio(o))return err('Introduce el tipo de cambio a euros.')
   if(o.fecha&&o.validez&&o.fecha>o.validez)return err('Comprueba la validez de la oferta.')
   for(const k of ['precio','vida','min','migracion'])if((o[k+'Baja']!=null||o[k+'Alta']!=null)&&(o[k]==null||o[k+'Baja']>o[k]||o[k+'Alta']<o[k]))return err('Comprueba el orden baja, central y alta.')
   for(let j=0;j<c.n;j++)if(!o['pos'+j])o['pos'+j]=o.codigo
   borradores.delete(key);ofertas.set(key,o);refrescar();$('estadoAB').scrollIntoView({block:'center'})
  }
 })
}

export function desglose(q){
 const imp=(k,v)=>v!=null&&v!==''?'<p><b>'+k+'</b> '+esc(v)+'</p>':''
 return [q.A,q.B].map((o,i)=>{
  const c=i?q.cb:q.ca
  const posiciones=Array.from({length:c.n},(_,j)=>'P'+(j+1)+' · '+esc(o['pos'+j]||o.codigo||'—')+' / '+esc(o['ad'+j]||o.adaptador||'—')+' (+'+f(o['dif'+j]||0)+')').join(' · ')
  const lineas=partidas.map((l,j)=>o['q'+j]||o['ref'+j]?`<tr><th>${l}</th><td>${esc(o['ref'+j]||'—')}</td><td>${o['q'+j]??'—'}</td><td>${o['p'+j]??'—'}</td><td>${o['f'+j]==='juego'?'Por juego':'Inicial'}</td></tr>`:'').join('')
  return `<h4>${i?'B':'A'} · ${nombre(c)} · ${esc(o.proveedor||'—')} · ${esc(o.moneda)} · × ${f(cambio(o),6)} €</h4>
   ${imp('Oferta',o.fecha?o.fecha+' / '+(o.validez||'—'):'')}${imp('Soporte',o.soporte)}${imp('Garantía',o.garantia)}${imp('Labio',o.labio)}${imp('Talla',o.talla)}${imp('Manual',o.manual)}${imp('Revisión',o.revision)}${imp('Conformidad',o.evidencia)}
   <p>${posiciones}</p><p>Transporte · ${o.porte??'—'} · Conversión · ${o.migracion??'—'} · Parada · ${o.paro??'—'} h</p>
   ${lineas?'<table class="ab"><thead><tr><th>Material</th><th>Referencia</th><th>Uds.</th><th>Precio</th><th>Frecuencia</th></tr></thead><tbody>'+lineas+'</tbody></table>':''}`
 }).join('')
}

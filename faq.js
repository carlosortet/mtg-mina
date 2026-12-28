import {MAQUINAS,TERRENOS,SISTEMAS,PAISES} from './model.js?v=e0aa982ce4a2'
import {PAGINAS,GENERAL} from './galeria.js?v=e0aa982ce4a2'
import {MINAS,fuenteMina} from './lugares.js?v=e0aa982ce4a2'
export function preguntas(c,origen,fase=1,todas=false){
 const enlace=(url,t)=>`<a href="${url}" target="_blank" rel="noopener">${t} ↗</a>`
 const mtg=k=>enlace(origen[k][1],origen[k][0])
 const producto=k=>enlace(PAGINAS[k][0][1],PAGINAS[k][0][0])
 const ficha=MAQUINAS[c.maquina],s=SISTEMAS[c.sistema]
 const datos=[
 ['Compatibilidad y compra',[
 ['¿Qué necesito para cotizar una conversión de labio sin errores de talla?', 'Adjunta la referencia del cazo, el espesor y bisel del labio, la separación entre centros, el número de posiciones y fotos de los portadientes. Pide la lista de materiales con puntas, adaptadores, anclajes, protecciones, herramientas y trabajo de soldadura. El peso de la máquina solo permite preseleccionar la gama.',mtg('veemet')],
 ['¿Por qué TM1 y TM3/2 requieren listas de repuestos diferentes?', 'Para labio laminado, TM1 utiliza dos piezas y un espesor de 140 mm. TM3/2 combina una nariz de talla 3 con un intermedio y una punta de talla 2 para labios de 140 o 160 mm. En labios fundidos, la punta maciza MT5U tampoco necesita intermedio. Pide la referencia completa, incluido el anclaje.',mtg('twinmet')],
 ['¿Qué cambia al pasar de dos piezas a TWINMET?', 'La nariz, el portadiente intermedio y la punta forman tres piezas. El intermedio permite renovar la interfaz de la punta sin sustituir el labio completo. Al cotizar, incluye sus dos uniones, las holguras admisibles y el consumo de intermedios por juego. MTG indica que tanto el intermedio como el diente son reversibles.',producto('twinmet')],
 ['¿Se puede pedir cualquier perfil TWINMET para una pala minera?', 'La oferta depende de la talla. Por ejemplo, la tabla TM1 incluye PR y V. Para TM5 y TM7 se ofrecen perfiles más anchos, entre ellos U y W. Confirma la referencia exacta del labio y la disponibilidad de I o P antes de homologar el suministro.',mtg('twinmet')],
 ['¿Qué aporta COMET en una flota de obra con muchas máquinas pequeñas?', 'MTG indica un área de contacto media de las orejetas del adaptador un 30 % mayor que en KINGMET. La finalidad es reducir deformaciones locales. El retenedor elastomérico se acciona con destornillador. En la prueba de flota registra cambios por turno, limpieza del alojamiento y reutilización permitida del retenedor.',producto('comet')]
 ]],
 ['Penetración y desgaste',[
 ['¿Cómo compruebo si el autoafilado mantiene la productividad hasta el descarte?', 'En el mismo frente compara tiempo de llenado, factor de llenado y litros por tonelada al inicio, a media vida y al límite de retirada. Fotografía el filo con escala y registra la posición. El vaciado inferior de VEEMET favorece que se conserve el perfil de corte. El porcentaje de penetración de la simulación es una hipótesis.',producto('veemet')],
 ['¿Cuándo puede costar más por tonelada una punta con más acero de desgaste?', 'Un filo más ancho puede elevar el esfuerzo de entrada y alargar el ciclo en material mal fragmentado. Compara EX con una geometría de penetración en bancos equivalentes. Registra el número de paladas reales por camión. Una pasada adicional por caja puede anular el ahorro de recambios.',mtg('veemet')],
 ['¿Qué implica el aumento del área de contacto de VEEMET para la vida de la nariz?', 'MTG indica un aumento del 80 % en el área de contacto del encaje y un anclaje un 52 % más resistente al doblado del pasador. Son magnitudes de diseño. Mide la holgura de la nariz, el desgaste del adaptador y los pasadores deformados por cada mil horas antes de atribuir una mejora de vida útil.',producto('veemet')],
 ['¿Conviene invertir las puntas o rotar posiciones cuando se agotan las esquinas?', 'Registra desgaste residual por posición y el límite de protección del adaptador. La reversibilidad de COMET y TWINMET permite estudiar un giro cuando el manual lo admite. Verifica la compatibilidad de las esquinas y compara el coste de intervenir con el acero adicional aprovechable.',producto('twinmet')]
 ]],
 ['Paradas, seguridad y coste',[
 ['¿Qué debo cronometrar en una prueba de cambio sin martillo?', 'Separa consignación, limpieza, extracción, manipulación, instalación y verificación del cierre. VEEMET incorpora confirmación acústica. Un mecanismo sin martillo evita el golpe al pasador, pero siguen existiendo riesgos de atrapamiento y cargas suspendidas. Aplica el procedimiento de aislamiento y los útiles prescritos.',enlace(GENERAL[3][1],'Manuales de MTG')],
 ['¿Cómo justifico Digging Insights ante el responsable de trituración?', 'MTG anuncia detección del desprendimiento en menos de tres segundos. Mide cobertura, falsas alarmas, latencia hasta la parada y capacidad real de localizar la pieza. Calcula el daño esperado con la probabilidad de llegada a trituradora y el coste de parada. Confirma qué tallas admiten sensor y suma su coste al presupuesto.',enlace(GENERAL[1][1],'Digging Insights')],
 ['¿Cómo comparo ofertas MTG, ESCO y Bradken con distintos precios de entrada?', 'Divide el coste total de puntas, fijaciones, adaptadores, mano de obra, conversión y horas improductivas entre toneladas pesadas. Usa la misma fragmentación y el mismo criterio de retirada. El comparador permite calibrar precio, vida y tiempo de cambio. Añade aparte la conversión y los elementos auxiliares que no incluye el modelo.',enlace('estudio.html','Método y límites')]
 ]]]
 const metodo=enlace('estudio.html','Método y límites'),mina=MINAS[c.mina],di=enlace('https://mtgcorp.com/es/digital-solutions','GET DETECTION')
 const [[,compra],[,filo],[,paradas]]=datos
 const fases=[
 ['País',mina?.nombre||PAISES[c.pais].nombre,[
 ['¿Qué datos del yacimiento sirven para dimensionar el frente?', 'Distingue capacidad de planta, producción de la flota y toneladas por pala. Solo los datos citados en la ficha son referencias del lugar. El camión, el cazo y el objetivo forman un ejercicio editable. Valídalos con partes de carga del mismo banco.',mina?enlace(fuenteMina(mina),mina.nombre):metodo],
 ['¿Cómo comparo dos campañas en estaciones distintas?', 'Agrupa turnos por lluvia, heladas o polvo y mide humedad, densidad suelta y tiempos de ciclo. El mismo mes puede dar condiciones opuestas en dos cotas. El selector de clima modifica el ritmo del ciclo con factores supuestos. Las horas de cierre de pista se contabilizan aparte.',metodo]
 ]],
 ['Material',TERRENOS[c.terreno].nombre+' · '+c.densidad.toLocaleString('es-ES')+' t/m³',[
 ['¿Qué cambia entre arranque directo, ripado y voladura?', 'Registra el P80, tamaño por debajo del cual pasa el 80 % en masa, y la frecuencia de bloques que requieren rotura secundaria. Dos voladuras con el mismo P80 pueden producir distintos impactos en las esquinas. Separa los ensayos por método de arranque y frente.',metodo],
 ['¿Por qué no puedo usar la densidad en banco para calcular la palada?', 'Tras el arranque aumenta el volumen de huecos. Divide el peso neto de varias cargas entre su volumen suelto medido y conserva la misma base de humedad. Si partes de densidad en banco, divide por el cociente entre volumen suelto y volumen en banco.',metodo]
 ]],
 ['Objetivo',c.objetivo.toLocaleString('es-ES')+' t',[
 ['¿Cómo incluyo el estéril en una campaña de mineral?', 'Si la relación estéril/mineral es 2 a 1 en masa, cada tonelada de mineral exige mover tres en total. Con frentes de abrasividad distinta simula cada material por separado y divide la suma de costes entre la suma de toneladas movidas.',metodo],
 ['¿Qué ocurre si el contrato acaba antes del primer cambio?', 'El coste imputado reconoce la parte consumida del juego según su posición más gastada. Para prever tesorería presupuesta también el juego completo instalado y las existencias de seguridad. Distingue horas de trabajo continuo de días naturales con turnos y paradas.',metodo]
 ]],
 ['Máquina',ficha.nombre+' · '+c.cazo.toLocaleString('es-ES')+' m³ · '+c.contenedor+' t',[
 ['¿Qué carga puedo mover con el cazo equipado?', 'Consulta al fabricante para la pluma, el brazo, el radio y la altura de descarga reales. Si te da un límite bruto, descuenta los elementos incluidos en él, como cazo, acoplador y protecciones. Introduce solo la carga neta de material autorizada. Verifica también la estabilidad y la altura sobre la caja.',metodo],
 ['¿Cuánto cuesta una última palada casi vacía?', 'Una pasada parcial consume un ciclo completo. Compara los segundos de maniobra y las pasadas por camión con el parte de despacho. La ficha usa un llenado nominal del 90 %. El plan calcula el llenado con la geometría elegida y el desgaste.',metodo],compra[0]
 ]],
 ['Fijación',ficha.nombre+' · '+s.nombre,[
 ['¿El sensor está en la punta o en la nariz del adaptador?', 'En el folleto Digging Insights de 2026, MTG sitúa los sensores de GET DETECTION en las narices. La alerta visual y acústica de desprendimiento se anuncia en menos de tres segundos. No equivale a una lectura continua del desgaste ni garantiza recuperar la pieza. Para VEEMET, MTG cita tallas desde 190. Verifica la referencia instalada.',di],
 paradas[0],compra[1],compra[2],compra[4]
 ]],
 ['Diente',s.nombre+' '+c.diseno+' · '+TERRENOS[c.terreno].nombre,[filo[0],filo[1],filo[2],compra[3]]],
 ['Plan',ficha.nombre+' · '+s.nombre+' '+c.diseno+' · '+c.objetivo.toLocaleString('es-ES')+' t',[
 ['¿Cómo calibro una oferta con datos de campo?', 'Usa varios juegos del mismo perfil, con la misma máquina, material y umbral de retirada. Registra horas activas, minutos de cambio por posición y precio por punta. Separa las pérdidas prematuras por rotura de los juegos retirados por desgaste.',metodo],
 paradas[1],
 ['¿Qué porcentaje debo introducir para la llegada a trituradora?', 'Divide los dientes perdidos que llegaron a trituración entre todos los desprendimientos registrados de la misma ruta. Separa campañas con y sin detección. Incluye falsas alarmas y tiempo de búsqueda en el coste horario equivalente. Si faltan observaciones, compara varios escenarios y declara la incertidumbre.',di]
 ]],
 ['Simular',s.nombre+' '+c.diseno+' · '+c.n+' dientes',[
 ['¿Dónde se ven las alertas del sensor durante la simulación?', 'Con GET DETECTION activo, cada pérdida completa simulada aparece sobre la escena y en el registro con hora y resultado. Puedes repetir el último aviso. La prueba comprueba la presentación sin añadir incidentes ni costes. El recuento de avisos puede diferir de las pérdidas esperadas.',di],filo[3],
 ['¿Por qué cambia el juego si aún queda acero en el centro?', 'El modelo retira el conjunto cuando la posición más desgastada alcanza el umbral. Las esquinas reciben mayor desgaste por hipótesis. Contrasta el perfil con mediciones por posición y con el límite de protección del adaptador indicado por el fabricante.',metodo],
 ['¿Por qué el registro y las pérdidas esperadas no coinciden?', 'El registro muestra incidentes sorteados. La previsión suma probabilidades a lo largo de los ciclos. Una fracción de incidente representa una media entre campañas equivalentes. No predice qué turno tendrá una pérdida.',metodo]
 ]],
 ['Comparar',ficha.nombre+' · '+TERRENOS[c.terreno].nombre,[paradas[2],
 ['¿Cómo interpreto el precio de equilibrio de la oferta B?', 'Al precio central de B suma la diferencia de costes totales A menos B dividida entre las puntas consumidas de B. El saldo incluye energía adicional, conversión y reposiciones previstas. Si varían la vida o las paradas, vuelve a calcular el precio antes de negociar.',metodo]
 ]]
 ]
 const [nombre,contexto]=fases[fase-1],total=fases.reduce((n,f)=>n+f[2].length,0)
 return `<div class="contextoFAQ"><b>${nombre}</b><span>${contexto}</span></div>
 <div class="filtroFAQ"><button data-todas="0" aria-pressed="${!todas}">Esta fase</button><button data-todas="1" aria-pressed="${todas}">Todas las preguntas (${total})</button></div>`+
 (todas?fases:[fases[fase-1]]).map(([grupo,,qs])=>(todas?`<h3>${grupo}</h3>`:'')+qs.map(([q,a,l],i)=>`<details ${!todas&&!i?'open':''}><summary>${q}</summary><p>${a}</p>${l}</details>`).join('')).join('')
}

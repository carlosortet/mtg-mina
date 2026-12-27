// Traducciones locales. Los importes, capacidades y porcentajes proceden siempre del modelo.
// Los textos de controles de formulario conservan su value, id y relaciones ARIA.
const codigos=['en','de','fr','ru'],atributos=['title','alt','aria-label','aria-valuetext','placeholder','label']
const originales=new WeakMap(),numeros=/\d+(?:[.,]\d+)*/g
let idioma='es',col=-1,dic={},lectura,observador
const breves={
 'FAQ técnicas':['Technical FAQ','Fachfragen','FAQ technique','Вопросы'],
 'Simular':['Simulate','Simulation','Simuler','Симуляция'],
 'Configurar':['Configure','Einrichten','Configurer','Настройка'],
 'Comparar':['Compare','Vergleich','Comparer','Сравнение'],
 'Simulador de dientes':['Bucket tooth simulator','Zahnsimulator','Simulateur de dents','Симулятор зубьев'],
 'Ejercicio piloto de':['Pilot by','Pilotprojekt von','Projet pilote de','Пилотный проект'],
 'no oficial':['unofficial','inoffiziell','non officiel','неофициально'],
 'Fijación':['Lock','Halter','Fixation','Замок'],
 'Diente':['Tooth','Zahn','Dent','Зуб'],
 'Objetivo':['Target','Ziel','Objectif','Цель'],
 '¿Dónde vas a excavar?':['Where will you dig?','Wo möchten Sie graben?','Où allez-vous creuser ?','Где вы будете копать?'],
 'Elegir diente':['Choose tooth','Zahn wählen','Choisir la dent','Выбрать зуб'],
 'Elegir fijación':['Choose lock','Halter wählen','Choisir la fixation','Выбрать замок'],
 'Revisar el plan':['Review plan','Plan prüfen','Vérifier le plan','Проверить план'],
 'Iniciar simulación':['Start simulation','Simulation starten','Lancer la simulation','Запустить расчёт'],
 'Ver simulación':['View simulation','Simulation ansehen','Voir la simulation','К симуляции'],
 'Cambiar diente':['Change tooth','Zahn wechseln','Changer la dent','Сменить зуб'],
 'Imprimir informe / PDF':['Print report / PDF','Bericht / PDF','Imprimer / PDF','Печать / PDF'],
 'Esquema y perfil':['Profile','Profil','Profil','Профиль'],
 'Galería MTG (#)':['MTG gallery (#)','MTG-Bilder (#)','Galerie MTG (#)','Фото MTG (#)'],
 'Ilustración':['Illustration','Ansicht','Illustration','Эскиз'],
 'Cazo equipado:':['Equipped bucket:','Bestückter Löffel:','Godet équipé :','Ковш:'],
 'Alcance máximo':['Max. reach','Max. Reichweite','Portée maxi.','Макс. вылет'],
 'días':['days','Tage','jours','дн.'],
 'Idioma':['Language','Sprache','Langue','Язык'],
 'Aplicación no oficial de MTG (Metalogenia). Ejercicio piloto de':['Unofficial MTG (Metalogenia) simulator. A pilot by','Inoffizieller MTG-Simulator (Metalogenia). Pilotprojekt von','Simulateur non officiel de MTG (Metalogenia). Projet pilote de','Неофициальный симулятор MTG (Metalogenia). Пилотный проект'],
 'Catálogos de MTG, ESCO y Bradken.':['MTG, ESCO and Bradken catalogues.','Kataloge von MTG, ESCO und Bradken.','Catalogues MTG, ESCO et Bradken.','Каталоги MTG, ESCO и Bradken.'],
 'Las prestaciones, costes y riesgos son estimaciones. Confirma la talla y el adaptador con el fabricante.':['Performance, costs and risks are estimates. Check size and adapter with the manufacturer.','Leistung, Kosten und Risiken sind Schätzwerte. Größe und Adapter beim Hersteller prüfen.','Performances, coûts et risques sont estimés. Vérifiez la taille et l’adaptateur auprès du fabricant.','Производительность, затраты и риски оценочные. Уточните размер и адаптер у производителя.']
}
const clave=t=>t.trim().replace(/\s+/g,' ').replace(numeros,'#')
const sustitutos=['Pasador a martillo','días','dientes','Impacto','Penetración','Abrasión','Cambio al','Granito volado','nuevo','Esquinas']
const patron=new RegExp('(?<![\\p{L}])('+sustitutos.join('|')+')(?![\\p{L}])','gu')
function convertir(t){
 const key=clave(t)
 if(!key||!/[a-záéíóúñ]{2}/i.test(key))return t
 const valor=dic[key]?.[col]
 if(valor){
  const n=t.match(numeros)||[]
  if((valor.match(/#/g)||[]).length===n.length)return t.replace(t.trim(),()=>valor.replace(/#/g,()=>n.shift()))
 }
 const prefijo=['Vida del juego en','✓ Diente adecuado para','⚠ Diente no adecuado para','⚠ No adecuado para','✓ Adecuado para','exigencia de','Cazo equipado:','Tiempo:']
 const x=prefijo.find(p=>t.trim().startsWith(p+' '))
 if(x){
   const resto=t.trim().slice(x.length+1),nombre=resto[0].toUpperCase()+resto.slice(1)
   return (dic[x]?.[col]||x)+' '+convertir(nombre)
 }
 if(!key.startsWith('Granito volado.')&&key.includes('. Introduce la vida observada'))return convertir(t.split('. Introduce')[0])+'. '+(convertir('Granito volado. Introduce'+t.split('. Introduce')[1]).split('. ').slice(1).join('. '))
 if(t.includes('. ')&&t.includes('insuficiente'))return t.split('. ').map(x=>convertir(x)).join('. ')
 return t.replace(patron,k=>dic[k]?.[col]||k)
}
export function traducir(texto){
 if(col<0||!texto)return texto
 const t=String(texto).split(/(\s*·\s*|\n)/).map(convertir).join('')
 if(idioma==='de')return t
 // Agrupación española solo para magnitudes. Se conservan versiones, fechas y referencias de catálogo.
 return t.replace(/(?<![\d.])(?:\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d+)(?![\d.])/g,x=>
   idioma==='en'?x.replace(/[.,]/g,sep=>sep==='.'?',':'.'):x.replaceAll('.',' '))
}
function procesar(n,k){
 const actual=k?n.getAttribute(k):n.nodeValue
 if(!actual?.trim())return
 let registro=originales.get(n)
 if(!registro)originales.set(n,registro={})
 const original=registro[k]?.valor===actual?registro[k].base:actual
 const valor=traducir(original)
 registro[k]={base:original,valor}
 if(actual!==valor){if(k)n.setAttribute(k,valor);else n.nodeValue=valor}
}
function arbol(root){
 if(!root?.isConnected||root.parentElement?.closest('script,style,code,[translate=no]'))return
 if(root.nodeType===3){procesar(root,'');return}
 if(root.nodeType!==1||root.matches('script,style,code,[translate=no]'))return
 for(const k of atributos)if(root.hasAttribute(k))procesar(root,k)
 for(const n of root.childNodes)arbol(n)
}
const observar=()=>observador.observe(document.documentElement,{subtree:true,characterData:true,childList:true,attributes:true,attributeFilter:atributos})
export async function elegirIdioma(lang){
 const selector=document.getElementById('idioma')
 if(lang!=='es'&&!codigos.includes(lang))lang='es'
 if(lang!=='es'){
  lectura??=Promise.all(['ui','adicional','tecnica','operacion'].map(async k=>(await fetch('./locales/'+k+'.json?v=63998b152f82')).json()))
  const datos=await lectura
  if(selector.value!==lang)return
  dic=Object.assign({},...datos,breves)
 }
 idioma=lang;col=codigos.indexOf(lang)
 observador?.disconnect()
 document.documentElement.lang=lang
 for(const a of document.querySelectorAll('a[href^="estudio.html"],a[href^="./"]')){
   const u=new URL(a.href)
   u.searchParams.set('lang',lang)
   a.setAttribute('href',(u.pathname.endsWith('/')?'./':'estudio.html')+u.search+u.hash)
 }
 arbol(document.documentElement)
 if(col>=0){
  observador??=new MutationObserver(eventos=>{
   observador.disconnect()
   for(const e of eventos){
    if(e.type==='childList')e.addedNodes.forEach(arbol)
    else if(e.type==='attributes')procesar(e.target,e.attributeName)
    else arbol(e.target)
   }
   observar()
  })
  observar()
 }
}
export function iniciaIdiomas(){
 const selector=document.getElementById('idioma')
 let lang=new URL(location.href).searchParams.get('lang')
 try{lang||=localStorage.getItem('mtg.idioma')}catch{}
 selector.value=codigos.includes(lang)?lang:'es'
 selector.onchange=()=>{
   const u=new URL(location.href)
   u.searchParams.set('lang',selector.value);history.replaceState(null,'',u)
   try{localStorage.setItem('mtg.idioma',selector.value)}catch{}
   elegirIdioma(selector.value)
 }
 if(selector.value!=='es'||lang==='es')return elegirIdioma(selector.value)
}

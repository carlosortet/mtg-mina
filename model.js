import {consumo} from './operacion.js?v=e0aa982ce4a2'
import {RIVALES} from './competencia.js?v=e0aa982ce4a2'
// MTG Mina · modelo de trabajo de una excavadora con dientes MTG.
// D = dato publicado por MTG (catálogos 2024/2025, flyers, web mtgcorp.com/es).
// S = supuesto del modelo, editable: hay que sustituirlo por datos de campo.
// El mismo paso() mueve la animación en vivo y la comparativa/optimizador.

// ---- Terrenos: nivel requerido de penetración/abrasión/impacto (máximos 3/3/4) ----
// Los niveles son hipótesis, incluso cuando hay testimonios cualitativos.
// corte (0–1) y desgaste (0–3) conservan la carga física supuesta del modelo
// anterior. Separarlos evita que cambiar el baremo modifique el ciclo nominal.
export const TERRENOS={
  tierra:   {nombre:'Tierra y zahorra',       pen:1,abr:1,imp:1,corte:0.25,desgaste:0.75,dens:1.6, nota:'Excavación general, baja exigencia'},
  arcilla:  {nombre:'Arcilla compacta',       pen:3,abr:1,imp:1,corte:0.75,desgaste:0.75,dens:1.9, nota:'Pide penetración: dientes V / W'},
  arena:    {nombre:'Arena y grava',          pen:1,abr:3,imp:1,corte:0.25,desgaste:3,dens:1.7, nota:'Muy abrasivo y suelto: diseños de abrasión'},
  carbon:   {nombre:'Carbón',                 pen:3,abr:0,imp:1,corte:0.75,desgaste:0,dens:1.3, nota:'STARMET tiene diseño Coal (C) específico'},
  caliza:   {nombre:'Caliza / dolomita volada',pen:2,abr:2,imp:3,corte:0.5,desgaste:1.5,dens:1.75,nota:'Testimonio MTG (Volvo EC700, España): impacto alto, abrasión media'},
  granito:  {nombre:'Granito volado',         pen:2,abr:3,imp:4,corte:0.5,desgaste:3,dens:1.85,nota:'Testimonio MTG (CAT 385C): impacto alto, abrasión alta'},
  kimberlita:{nombre:'Kimberlita (diamante)', pen:2,abr:3,imp:3,corte:0.5,desgaste:2.25,dens:1.8, nota:'Roca de la isla: abrasiva, con bolos'},
  mineral:  {nombre:'Mineral de cobre / hierro',pen:2,abr:3,imp:3,corte:0.5,desgaste:2.25,dens:2.2,nota:'Minería metálica, alta densidad'},
  sulfuros:{nombre:'Sulfuros de cobre',pen:2,abr:3,imp:3,corte:0.5,desgaste:2.25,dens:2.1,nota:'Roca volada. El contenido en cuarzo y los bolos condicionan el desgaste.'},
  skarn:{nombre:'Skarn de cobre y zinc',pen:3,abr:3,imp:3,corte:0.75,desgaste:3,dens:2.25,nota:'Frente heterogéneo. Vigila los cambios de dureza entre contactos.'},
  hematita:{nombre:'Hematita bandeada',pen:2,abr:3,imp:3,corte:0.5,desgaste:3,dens:2.65,nota:'Mineral denso y abrasivo. Comprueba la carga admisible del cazo.'},
  dolerita:{nombre:'Dolerita aurífera',pen:2,abr:3,imp:4,corte:0.5,desgaste:2.25,dens:1.9,nota:'Roca competente volada. La fragmentación condiciona los impactos.'},
  congelado:{nombre:'Terreno congelado',      pen:3,abr:2,imp:3,corte:1,desgaste:1.5,dens:1.9, nota:'Testimonio STARMET en terreno congelado'},
}


// ---- País de la mina: caracteriza el paisaje y el clima de la animación (S) ----
// clima: probabilidad de cada tiempo atmosférico. efecto: factor de producción (S).
export const TIEMPOS={
  sol:     {nombre:'Soleado',          icono:'☀', f:1},
  nubes:   {nombre:'Nublado',          icono:'☁', f:1},
  calor:   {nombre:'Calor extremo',    icono:'🌡', f:.95},
  lluvia:  {nombre:'Lluvia',           icono:'🌧', f:.92},
  tormenta:{nombre:'Tormenta',         icono:'⛈', f:.75},
  nieve:   {nombre:'Nieve',            icono:'❄', f:.85},
  polvo:   {nombre:'Viento con polvo', icono:'🌪', f:.94},
  niebla:  {nombre:'Niebla',           icono:'🌫', f:.93},
}
export const PAISES={
  us:{nombre:'Estados Unidos',bandera:'🇺🇸',zona:'Suroeste árido · Arizona',suelo:'#b47955',lejos:'#966756',veg:'cactus',clima:{sol:.55,calor:.23,polvo:.11,nubes:.06,tormenta:.05}},
  es:{nombre:'España',      bandera:'🇪🇸',zona:'Cantera mediterránea (Almería)',  suelo:'#b9946a',lejos:'#c9b08a',veg:'olivo', clima:{sol:.62,nubes:.18,calor:.1,lluvia:.08,tormenta:.02}},
  cl:{nombre:'Chile',       bandera:'🇨🇱',zona:'Desierto de Atacama, 3.000 m',    suelo:'#c8845a',lejos:'#9b6b5a',veg:'cactus',clima:{sol:.7,nubes:.06,calor:.08,polvo:.14,nieve:.02}},
  pe:{nombre:'Perú',        bandera:'🇵🇪',zona:'Andes, 4.200 m',                  suelo:'#9a7a62',lejos:'#7d7f8f',veg:'ichu', clima:{sol:.34,nubes:.24,lluvia:.2,tormenta:.07,nieve:.1,niebla:.05}},
  za:{nombre:'Sudáfrica',   bandera:'🇿🇦',zona:'Kimberley, cuenca diamantífera',  suelo:'#b5764a',lejos:'#a48a5e',veg:'acacia',clima:{sol:.55,nubes:.15,calor:.12,tormenta:.1,polvo:.08}},
  bw:{nombre:'Botsuana',    bandera:'🇧🇼',zona:'Jwaneng, diamantes del Kalahari', suelo:'#cfa070',lejos:'#b49a6a',veg:'acacia',clima:{sol:.58,calor:.18,polvo:.14,tormenta:.06,nubes:.04}},
  au:{nombre:'Australia',   bandera:'🇦🇺',zona:'Pilbara, hierro',                 suelo:'#b3502e',lejos:'#9a5a3e',veg:'spinifex',clima:{sol:.6,calor:.2,polvo:.1,tormenta:.06,nubes:.04}},
  ca:{nombre:'Canadá',      bandera:'🇨🇦',zona:'Territorios del Noroeste, diamantes',suelo:'#e8eef2',lejos:'#9fb0bf',veg:'abeto',clima:{nieve:.42,nubes:.25,sol:.2,niebla:.08,lluvia:.05},frio:true},
  ru:{nombre:'Rusia',       bandera:'🇷🇺',zona:'Yakutia (Mir), permafrost',       suelo:'#e3e9ee',lejos:'#a8b4bf',veg:'abeto',clima:{nieve:.48,nubes:.22,sol:.2,niebla:.1},frio:true},
  no:{nombre:'Noruega',     bandera:'🇳🇴',zona:'Fiordo, cantera de granito',      suelo:'#8d8f86',lejos:'#6f8296',veg:'abeto',clima:{lluvia:.34,nubes:.28,nieve:.16,sol:.14,niebla:.08}},
  br:{nombre:'Brasil',      bandera:'🇧🇷',zona:'Carajás, Amazonía',               suelo:'#a0522d',lejos:'#3f6b3a',veg:'palmera',clima:{lluvia:.36,tormenta:.14,nubes:.2,sol:.24,calor:.06}},
  mx:{nombre:'México',      bandera:'🇲🇽',zona:'Sonora, cobre',                   suelo:'#c49264',lejos:'#a9876a',veg:'cactus',clima:{sol:.6,calor:.22,polvo:.08,tormenta:.06,nubes:.04}},
  ma:{nombre:'Marruecos',   bandera:'🇲🇦',zona:'Khouribga, fosfatos',             suelo:'#d2a874',lejos:'#c09a6e',veg:'palmera',clima:{sol:.62,calor:.16,polvo:.14,nubes:.06,lluvia:.02}},
}
// Factor medio de producción por clima del país (valor esperado; se aplica al ciclo)
export const factorClima=pais=>{const P=PAISES[pais];if(!P)return 1;let f=0,t=0;for(const [k,p] of Object.entries(P.clima)){f+=p*TIEMPOS[k].f;t+=p};return f/t}
// Tiempo en un instante (h de simulación): bloques de 6 h, sorteo determinista según el clima del país
export function tiempoEn(pais,h){
  const P=PAISES[pais]||PAISES.es,b=Math.floor(h/6),x=Math.sin(b*12.9898+pais.charCodeAt(0)*78.233)*43758.5453,u=x-Math.floor(x)
  let acc=0;const es=Object.entries(P.clima),tot=es.reduce((a,[,p])=>a+p,0)
  for(const [k,p] of es){acc+=p/tot;if(u<acc)return k}
  return es[0][0]
}

// ---- Diseños de diente para excavadora. MTG [penetración /3, abrasión /3, impacto /4]. Las dos ediciones coinciden en los códigos compartidos de cada familia. ----
const F='Catálogo Construcción y Canteras 2025'
export const DISENOS={
  veemet:{E:['Extra',2,2.5,2],EV:['Extra Vector',2.5,2,2],EX:['Extra X',2,3,3],F:['Flared',2,2,2],
    PR:['Penetración-Rock',2.5,1,4],U:['Universal',2,2,2],V:['Vector',3,1,1],W:['Doble Vector',3,1.5,2]},
  starmet:{E:['Extra',2.5,2.5,2],EXX:['Extra XX',1,3,2],C:['Coal',3,.5,1],E1:['Extra',2.5,2.5,2],EX:['Extra X',2,3,2],I:['Impacto',1,1,4],
    P:['Penetración',2.5,1,3],U:['Universal',2,2,2],V:['Vector',3,1,1],W:['Doble Vector',3,1.5,2]},
  comet:{F:['Flared',2,2.5,2],L:['Largo',2,1.5,3],U:['Universal',2,2,2],V:['Vector',3,1,1],W:['Doble Vector',3,1.5,1]},
  // Catálogo Minería 2024, p. 23. Gama por talla en DISENOS_TALLA.
  twinmet:{E:['Extra',2,2.5,2],EX:['Extra X',1.5,3,3],PR:['Penetración-Rock',2.5,1.5,4],V:['Vector',3,1,1],U:['Universal',2,2,2],W:['Doble Vector',3,1,2],
    I:['Impacto',3,1.5,4],P:['Penetración',2.5,2,2]},
  // Referencia del mercado: diente convencional con pasador a martillo (S)
  ...Object.fromEntries(Object.entries(RIVALES).map(([k,v])=>[k,v.perfiles])),
  martillo:{STD:['Estándar genérico',2,2,2],ROCA:['Roca genérico',1.5,2.5,3],PEN:['Penetración genérico',2.5,1,1.5]},
}
export const FUENTE_DISENOS={advansys:'Cat PEDJ0339-03 · P/A/I estimados por analogía',nemicast:'ESCO P3025MIN · P/A/I estimados por analogía',nemiplaca:'ESCO P3053MIN · P/A/I estimados por analogía',veemet:F+' p.19',starmet:F+' p.21',comet:F+' p.25 · Flyer COMET 2022',
  ultralok:'ESCO · perfiles de catálogo, puntuaciones estimadas',zenith:'Bradken · perfiles de catálogo, puntuaciones estimadas',twinmet:'Catálogo Minería 2024 p.23 · gama según talla (TM1/3/5/7)',martillo:'Supuesto (no MTG)'}

// ---- Sistemas de fijación ----
// rango: filtro orientativo de toneladas de máquina. STARMET y Zenith usan límites del modelo.
// min: minutos por diente (W, v14). MTG no publica tiempos. Referencias de mercado: sin martillo 45 s (WPA Super V,
//   Feurst) – 1 min (Bradken Zenith) – 2 min (FieldFix); a martillo 3–5 min experto, 8–10 si el pasador se agarrota
//   (FieldFix), 11 min de media medida (Bradken, 1.ª generación) y ≈12 min con pasador y resina (Feurst). Ver FUENTES_WEB.
// riesgo: prob. de lesión por diente cambiado (S: no hay estadística pública específica de cambio de GET; sí incidentes
//   documentados de esquirlas al golpear dientes, Queensland 2011). perdida: prob./h·diente de soltarse (S).
// prima: precio frente al diente genérico a martillo (W, v14): original/marca 1,2–4× el genérico de importación;
//   tomamos 1,5–1,6× (antes 1,12–1,15×, que infravaloraba la diferencia).
// afilado: pérdida de penetración del diente romo (0 = conserva 100 %). MTG: autoafilables (D).
export const SISTEMAS={
  comet:  {nombre:'COMET',  rango:[1.5,15], min:1.5,riesgo:.0004,perdida:.00007,afilado:.12,prima:1.5,
    hechos:['Sin martillo, desmontaje con destornillador','Orejetas del adaptador con un 30 % más de área de contacto media que KINGMET','Para excavadoras de 1,5–15 t']},
  starmet:{nombre:'STARMET',rango:[1,250], min:2,  riesgo:.0004,perdida:.00007,afilado:.12,prima:1.5,
    hechos:['Sin martillo, efecto de autoapriete del encaje','Diseños específicos: Coal (C), Impacto (I)','Obra y minería · comprobar la talla con MTG']},
  veemet: {nombre:'VEEMET', rango:[15,250],min:1.5,riesgo:.0003,perdida:.00004,afilado:.10,prima:1.6,
    hechos:['Cambio sin martillo en dos pasos con confirmación acústica','Encaje en V: área de contacto +80 %, nariz 5 % más esbelta','Anclaje un 52 % más resistente al doblado del pasador. Wear caps con indicador de desgaste']},
  twinmet:{nombre:'TWINMET',rango:[250,1000],min:3,riesgo:.0004,perdida:.00004,afilado:.10,prima:1.6,
    hechos:['Sistema sin martillo de 2 o 3 piezas para máquinas de 250–1000 t','Dientes e intermedios reversibles','Cast lip TWINMET: 4 % más delgado, 5 % más ligero, +19 % resistencia a carga']},
  ...RIVALES,
  martillo:{nombre:'Pasador a martillo',rango:[1,1000],min:10,riesgo:.003,perdida:.0004,afilado:.5,prima:1,
    hechos:['Referencia convencional (no MTG)','Golpear el pasador genera proyecciones (MTG GEN.2.2.1)','El diente se redondea al gastarse y pierde penetración']},
}
// TWINMET: cada talla tiene su gama de diseños (D, Catálogo Minería 2024 p.23 · flyer CAST LIPS 2025)
export const DISENOS_TALLA={TM1:['E','EX','PR','V'],TM3:['EX','U','W'],TM5:['EX','I','P','U','W'],TM7:['EX','P','U','W']}
export const tallasTM=p=>Object.entries({TM1:[250,400],TM3:[350,500],TM5:[450,700],TM7:[650,1000]}).filter(([,r])=>p>=r[0]&&p<=r[1]).map(([t])=>t)
export const tallaTwinmet=(p,c={})=>tallasTM(p).includes(c.tallas?.twinmet)?c.tallas.twinmet:p<350?'TM1':p<450?'TM3':p<650?'TM5':'TM7'
export const aplicacion=c=>c.aplicacion||MAQUINAS[c.maquina]?.clase||'mineria'
export function disenosPara(sistema,peso,c){
 if(sistema==='twinmet'){
   const t=tallaTwinmet(peso,c),i=c?.tallas?.inter
   if(t==='TM5'&&i==='MT5U')return ['U']
   if(t==='TM5'&&i==='5MT56')return DISENOS_TALLA.TM7
   if(t==='TM7'&&i==='5MT74')return DISENOS_TALLA.TM5
   return DISENOS_TALLA[t]
 }
 let lista=Object.keys(DISENOS[sistema]||{})
 if(!c)return lista
 const mina=aplicacion(c)==='mineria'
 if(sistema==='veemet'&&mina)return lista.filter(k=>!['F','U'].includes(k))
 if(sistema==='starmet')return lista.filter(k=>mina?k!=='E1':!['E','EXX'].includes(k))
 if(sistema==='comet'&&+c.tallas?.comet===5)return ['L','U','V']
 return lista
}
// El mapa permite abrir también perfiles de otra aplicación.
export function paginaMineria(c,s=c.sistema,k=c.diseno){
 if(s==='twinmet')return 23
 const mina=aplicacion(c)==='mineria'
 if(s==='veemet'&&mina&&!['F','U'].includes(k))return 27
 if(s==='starmet'&&k!=='E1'&&(mina||['E','EXX'].includes(k)))return 29
}
export function origenPAI(c,s=c.sistema,k=c.diseno){
 const pagina=paginaMineria(c,s,k)
 return pagina&&s!=='twinmet'?'Catálogo Minería 2024 p.'+pagina:FUENTE_DISENOS[s]
}
// Un riesgo base nulo representa un frente sin trituración. Se conserva el
// ajuste de detección para que al reactivar la planta no se pierda su valor.
export const riesgoDetectado=c=>(c.riesgoBase??70)===0?0:(c.riesgoSensor??5)
export function estadoSensor(c,s=c.sistema){
 const t=c.tallas?.[s]
 if(!['veemet','twinmet'].includes(s)||s==='veemet'&&t&&(!Number.isInteger(+t)||Number(t)<190))return 'No compatible'
 if(!t||s==='twinmet'&&!tallasTM(c.peso).includes(t))return 'Talla pendiente'
 return c.mfs===s+'.'+t&&c.equipo?.adaptador?'Confirmado por el usuario':'Adaptador y preparación MFS pendientes'
}
export const insightsCompatible=(c,sistema=c.sistema)=>estadoSensor(c,sistema)!=='No compatible'
export const conSensor=c=>!!c.insights&&insightsCompatible(c)
export const avisoInsights=c=>!c.insights?'':!insightsCompatible(c)?'Detección sin aplicar. Verifica la compatibilidad del sistema.':estadoSensor(c).startsWith('Confirmado')?'':'Detección hipotética · '+estadoSensor(c)
export const ritmo=c=>TIEMPOS[c.clima]?.f??factorClima(c.pais)
export const sistemasPara=(peso,c)=>Object.keys(SISTEMAS).filter(k=>{
 if(peso<SISTEMAS[k].rango[0]||peso>SISTEMAS[k].rango[1])return false
 if(!c||k==='martillo')return true
 if(aplicacion(c)==='mineria')return !['comet','ultralok','advansys'].includes(k)
 return !['twinmet','nemiplaca','nemicast','zenith'].includes(k)
})

// Ocho máquinas, tres de construcción y cinco de minería. Peso, potencia, cazo y camión
// según fichas comerciales públicas (redondeados, D*). Nº de dientes del cazo de serie (S); PC4000 y R 9800 según
// las posiciones del labio TWINMET TM3 148" (5) y TM7 201" (6) (D, flyer CAST LIPS 2025).
export const MAQUINAS={
  cat308:{nombre:'CAT 308 CR',clase:'construccion',tipo:'Miniexcavadora',peso:8.5,kw:51,cazo:.33,cazoR:[.15,.45],n:4,alcance:7.4,
    camion:{nombre:'Dumper 6 t',t:6},coste_hora:85,marca:'cat',esc:.62},
  cat320:{nombre:'CAT 320',clase:'construccion',tipo:'Excavadora de cadenas',peso:22.5,kw:108,cazo:1.19,cazoR:[.5,1.6],n:5,alcance:9.9,
    camion:{nombre:'Camión bañera 25 t',t:25},coste_hora:120,marca:'cat',esc:.8},
  pc490:{nombre:'Komatsu PC490LC-11',clase:'construccion',tipo:'Excavadora de cantera',peso:48,kw:270,cazo:2.9,cazoR:[1.9,3.5],n:5,alcance:11.6,
    camion:{nombre:'Dúmper articulado 40 t',t:40},coste_hora:175,marca:'komatsu',esc:.92},
  ec750:{nombre:'Volvo EC750E',clase:'construccion',tipo:'Clase 75 t',peso:75,kw:385,cazo:4.2,cazoR:[3.29,5.12],n:5,alcance:12,camion:{nombre:'Dúmper 60 t',t:60},coste_hora:255,marca:'volvo',esc:1,url:'https://www.volvoce.com/en-us/products/excavators/ec750e/'},
  cat6015:{nombre:'CAT 6015B',clase:'mineria',tipo:'Excavadora minera retro',peso:140,kw:567,cazo:8.1,cazoR:[6.5,9.2],n:6,alcance:15.5,
    camion:{nombre:'CAT 777G · 90 t',t:90},coste_hora:420,marca:'cat',esc:1.05},
  pc2000:{nombre:'Komatsu PC2000-11',clase:'mineria',tipo:'Excavadora minera',peso:201.5,kw:794,cazo:12,cazoR:[12,12],n:5,alcance:16,camion:{nombre:'Dúmper 100 t',t:100},coste_hora:580,marca:'komatsu',esc:1.09,url:'https://www.komatsu.eu/en/excavators/mining-excavators/pc2000-11'},
  pc3000:{nombre:'Komatsu PC3000-11',clase:'mineria',tipo:'Excavadora minera retro',peso:252,kw:940,cazo:15,n:5,alcance:16.2,fuerza:890,
    ficha:'https://www.komatsu.eu/-/media/projects/komatsu/komatsu-germany-mining-folder/brochures-new/pc3000_11_sp01_0421_v1.ashx?rev=8f2842cbd8a1411ab38431d28e5fa6d4',
    camion:{nombre:'Dúmper de 110 t',t:110},coste_hora:740,marca:'komatsu',esc:1.12},
  pc4000:{nombre:'Komatsu PC4000-11',clase:'mineria',tipo:'Excavadora minera retro',peso:400,kw:1400,cazo:22,cazoR:[18,23],n:5,alcance:20.3,
    camion:{nombre:'CAT 793F · 227 t',t:227},coste_hora:980,marca:'komatsu',esc:1.18},
  pc5500:{nombre:'Komatsu PC5500-11',clase:'mineria',tipo:'Excavadora minera retro',peso:539,kw:1880,cazo:29,n:5,alcance:20,fuerza:1516,
    ficha:'https://www.komatsu.eu/-/media/projects/komatsu/komatsu-germany-mining-folder/brochures-new/pc5500_11_sp01_0224_v1.ashx?rev=938d3794499b416fa0a7e62144eb4765',
    camion:{nombre:'Dúmper de 200 t',t:200},coste_hora:1250,marca:'komatsu',esc:1.25},
  pc7000:{nombre:'Komatsu PC7000-11',clase:'mineria',tipo:'Clase 678–699 t',peso:699,kw:2500,cazo:38,cazoR:[38,38],n:6,alcance:22,camion:{nombre:'Dúmper 290 t',t:290},coste_hora:1590,marca:'komatsu',esc:1.28,url:'https://www.komatsu.eu/en/excavators/mining-excavators/pc7000-11'},
  r9800:{nombre:'Liebherr R 9800',clase:'mineria',tipo:'Excavadora minera retro',peso:800,kw:2984,cazo:42,cazoR:[38,47],n:6,alcance:24,
    camion:{nombre:'CAT 797F · 363 t',t:363},coste_hora:1850,marca:'liebherr',esc:1.3},
}
// Coste de un diente perdido que llega a la trituradora, por máquina (W, v14): obra 8–12 k€; minería, parada de
// trituradora de 25 000 $/h (caso de cobre en Chile) o un cambio no planificado de 41 368 $ (pala de cobre, 2008).
export const TRITURADORA={ec750:25000,pc2000:50000,pc7000:110000,cliente:10000,cat308:8000,cat320:10000,pc490:15000,cat6015:40000,pc3000:60000,pc4000:80000,pc5500:95000,r9800:120000}
// Dimensionado por peso (S, contrastado W v14: 8 t ≈ 45 €, 22 t ≈ 70 €, 140 t ≈ 240 €, 400 t ≈ 550 €; mercado: pin-on
// mediano 50–90 $, roca pesado 100–180 $, grande original 320–380 $): coste diente €, coste hora €
export const dimension=peso=>({cazo:+Math.max(.2,.055*peso).toFixed(1),n:peso<12?4:peso<30?5:peso<80?6:peso<200?7:peso<450?5:6,
  coste_diente:Math.round(25+3.2*peso**.85),coste_hora:Math.round(60+2.2*peso)})
// Toneladas por pasada y ciclo nominal en el terreno elegido (para la ficha de la máquina)
export const capacidad=(m,T)=>{const volumen=m.cazo*.9*T.dens,t=Math.min(volumen,m.limiteCarga||Infinity),seg=15+4*Math.sqrt(m.cazo)+T.corte*16/.9;return {t,seg,volumen,th:t*3600/(seg+(m.maniobra||0))*.83}}
export const desdeMaquina=k=>{const m=MAQUINAS[k];return {maquina:k,equipo:{},energia:{},tallas:{},mfs:'',aplicacion:m.clase,limiteCarga:0,maniobra:0,insights:false,peso:m.peso,cazo:m.cazo,n:m.n,coste_hora:m.coste_hora,contenedor:m.camion.t,coste_diente:dimension(m.peso).coste_diente,coste_trituradora:TRITURADORA[k]}}
export const clave=c=>[c.maquina,aplicacion(c),c.terreno,c.sistema,c.diseno,c.mina||c.pais,c.cazo,c.n,c.tallas?.[c.sistema]||'',c.sistema==='twinmet'?c.tallas?.inter||'':'',c.equipo?.id||'',c.equipo?.labio||'',c.equipo?.variante||'',c.equipo?.tipo||'',c.equipo?.adaptador||'',c.equipo?.accion||'',c.equipo?.brazo||'',c.equipo?.frontal||'',c.arranque||'Voladura',c.densidad,c.contenedor,c.maniobra,c.umbral,c.maquina==='cliente'?c.peso:''].map(x=>encodeURIComponent(x)).join('|')
export const medida=c=>c.medidas?.[clave(c)]||{}
export const minutos=c=>medida(c).min??SISTEMAS[c.sistema].min
export const densidad=c=>c.densidad??TERRENOS[c.terreno].dens
export const defecto={mina:'',relevo:35,medidas:{},densidad:TERRENOS.granito.dens,terreno:'granito',pais:'es',acc:5,sistema:'veemet',diseno:'EX',
  objetivo:400000,...desdeMaquina('cat6015'),umbral:85,turno:8,turnos:3,clima:"",riesgoBase:70,riesgoSensor:5,tarifaSensor:0}

// ---- Cómo pasan las puntuaciones del catálogo a la física del modelo (S) ----
export function diente(c){
  const [nombre,pen,abr,imp]=DISENOS[c.sistema][c.diseno]||Object.values(DISENOS[c.sistema])[0],T=TERRENOS[c.terreno],sys=SISTEMAS[c.sistema]
  const vida=medida(c).vida??190*1.7**(abr-T.desgaste)*(1+.004*c.peso**.8)          // horas hasta 100 % de desgaste
  const rotura=.0005*Math.max(0,T.imp-imp)**1.6+.00002*T.imp     // prob./h·diente de partirse
  const penF=.72+.1*pen-.06*Math.max(0,T.pen-pen)                // capacidad de penetración en nuevo
  return {nombre,pen,abr,imp,vida,rotura,penF,min:minutos(c),coste:medida(c).precio??c.coste_diente*sys.prima,afilado:sys.afilado}
}
export function estado(c){
  return {t:0,ton:0,ciclos:0,cambios:0,dientes_cambiados:0,parado:0,desgaste:Array(c.n).fill(0),
    lesiones:0,perdidos:0,roturas:0,trituradora:0,coste_dientes:diente(c).coste*c.n,contenedor:0,contenedores:0,parciales:0,espera:0,maniobras:0,activas:0,historia:[[0,0,0,0,0]]}
}
export const reparto=n=>Array.from({length:n},(_,i)=>{const u=n>1?Math.abs(i/(n-1)*2-1):0;return .85+.4*u*u})
export function ciclo(c,s,d=diente(c)){
  const T=TERRENOS[c.terreno]
  const w=s.desgaste.reduce((a,b)=>a+b,0)/c.n/100
  const pen=d.penF*(1-d.afilado*w)                     // autoafilable: casi no pierde penetración
  const duro=T.corte
  const llenado=Math.max(.35,Math.min(1.05,.6+.42*pen-.3*duro))
  const clima=ritmo(c)
  const base=(15+4*Math.sqrt(c.cazo)+duro*16/pen)/clima
  const ton=Math.min(c.cazo*llenado*densidad(c),c.limiteCarga||Infinity)
  return {pen,llenado:ton/(c.cazo*densidad(c)),seg:base+(c.maniobra||0),base,ton,clima}
}
// Avanza un ciclo. Los incidentes se suman como valor esperado (determinista) y además
// se sortean con rand() para que la animación los muestre.
export function paso(c,s,rand=Math.random,d=diente(c),rep=reparto(c.n)){
  const sys=SISTEMAS[c.sistema],k=ciclo(c,s,d),h=k.base/3600,acc=fAcc(c)
  const ev={...k,cambio:false,perdido:false,roto:false,lesion:0}
  // La última pasada puede ser parcial. Se trabaja un ciclo completo sin sobrecargar la caja.
  ev.ton=Math.min(k.ton,c.contenedor-s.contenedor,c.objetivo-s.ton)
  s.t+=k.seg/3600;s.activas+=h;s.maniobras+=(c.maniobra||0)/3600;s.ciclos++;s.ton+=ev.ton;s.contenedor+=ev.ton
  if(c.objetivo-s.ton<1e-7)s.ton=c.objetivo
  if(c.contenedor-s.contenedor<1e-7){
    s.contenedor=0;s.contenedores++;ev.lleno=true
    if(s.ton<c.objetivo){const espera=(c.relevo??35)/3600;s.t+=espera;s.espera+=espera}
  }
  // Los fragmentos por rotura conservan el riesgo base incluso con detección.
  const aTrit=(c.riesgoBase??70)/100,riesgoPerdida=conSensor(c)?riesgoDetectado(c)/100:aTrit
  let pr=0,pp=0
  for(let i=0;i<c.n;i++){
    s.desgaste[i]+=100*h*rep[i]/d.vida
    pr+=d.rotura*h*rep[i];pp+=(c.tasaPerdida??sys.perdida)*h*rep[i]
  }
  const inc=pr+pp
  if(inc>0){ // cada incidente: cambio no planificado de un diente
    const min=d.min+15
    s.roturas+=pr;s.perdidos+=pp;s.trituradora+=pr*aTrit+pp*riesgoPerdida
    s.parado+=inc*min/60;s.t+=inc*min/60;s.coste_dientes+=inc*d.coste;s.lesiones+=inc*sys.riesgo*acc
    if(rand()<pr){ev.roto=true;ev.tri=rand()<aTrit}
    else if(rand()<pp){ev.perdido=true;ev.tri=rand()<riesgoPerdida}
  }
  const pico=Math.max(...s.desgaste)
  if(pico>=c.umbral && s.ton<c.objetivo){
    ev.antes=s.desgaste.slice()
    muestra(s)
    // Se libera el frente para mantenimiento. Un camión parcial sale sin completar.
    if(s.contenedor>0){ev.parcial=s.contenedor;s.parciales++;s.contenedor=0}
    const min=d.min*c.n+6                 // aproximación, bloqueo y prueba
    s.parado+=min/60;s.t+=min/60;s.cambios++;s.dientes_cambiados+=c.n
    s.coste_dientes+=c.n*d.coste;s.lesiones+=c.n*sys.riesgo*acc
    if(rand()<pAccidente(c))ev.lesion=1
    s.desgaste.fill(0);ev.cambio=true;ev.min=min
  }
  if(ev.cambio||s.ciclos%100===0||s.ton>=c.objetivo)muestra(s)
  return ev
}
function muestra(s){
  const w=s.desgaste
  s.historia.push([s.t,s.ton,Math.max(...w),w.reduce((a,b)=>a+b)/w.length,s.cambios])
  if(s.historia.length>800)s.historia.splice(0,200)
}
// Accidentes en el cambio: parámetro de configuración c.acc = lesiones por cada 10.000 dientes
// cambiados a martillo (S, por defecto 5: muy poco probable). Los sistemas MTG escalan con su riesgo relativo.
export const fAcc=c=>(c.acc??5)/(SISTEMAS.martillo.riesgo*1e4)
export const riesgoDiente=(c,sistema=c.sistema)=>Math.min(1,SISTEMAS[sistema].riesgo*fAcc(c))
export const pAccidente=(c,sistema=c.sistema)=>1-(1-riesgoDiente(c,sistema))**c.n
export function resumen(c,s){
  // Repuestos prorrateados: estado() carga el juego montado entero al empezar; aquí se descuenta la parte aún
  // no gastada del juego que sigue montado, para que un trabajo corto no cargue un juego completo (ni lo regale).
  const uso=Math.min(1,Math.max(0,...s.desgaste)/c.umbral),sinGastar=(1-uso)*c.n*diente(c).coste
  const unidadesConsumidas=c.n*(s.cambios+uso)+s.perdidos+s.roturas
  const deteccion=conSensor(c),coste_sensor=deteccion?s.t*(c.tarifaSensor||0):0
  const energia=consumo(c,s)
  const h=s.t||1e-9,dientes=Math.max(0,s.coste_dientes-sinGastar),coste=energia.extra+dientes+coste_sensor+s.t*c.coste_hora+s.trituradora*c.coste_trituradora
  return {energia,coste_energia:energia.extra,deteccion,coste_sensor,maniobras:s.maniobras,horas:s.t,ton:s.ton,th:s.ton/h,cambios:s.cambios,parado:s.parado,disponibilidad:(h-s.parado)/h,
    lesiones:s.lesiones,perdidos:s.perdidos,coste_dientes:dientes,coste_dientes_pagado:s.coste_dientes,unidadesConsumidas,roturas:s.roturas,trituradora:s.trituradora,coste,
    eur_t:s.ton?coste/s.ton:0,lesiones_millon:s.lesiones/Math.max(1,s.ton)*1e6,min_cambio:minutos(c)*c.n+6,espera:s.espera,activas:s.activas,viajes:s.contenedores+s.parciales+Number(s.contenedor>0),coste_maquina:s.t*c.coste_hora,coste_danos:s.trituradora*c.coste_trituradora}
}
// Mantiene horas, penetración e incidencias idénticas en los dos escenarios.
export function balanceSensor(c,r){
 const evitado=r.perdidos*((c.riesgoBase??70)-riesgoDetectado(c))/100*c.coste_trituradora
 const neto=evitado-r.coste_sensor
 return {neto,equilibrio:r.horas?evitado/r.horas:0,sin:r.coste+neto,con:r.coste}
}
export function simular(c){
  const s=estado(c),fix=()=>1,d=diente(c),rep=reparto(c.n)
  while(s.ton<c.objetivo)paso(c,s,fix,d,rep)
  return {estado:s,r:resumen(c,s)}
}
export function metaCambio(c){
  const cc={...c,objetivo:1e8},s=estado(cc),d=diente(cc),rep=reparto(cc.n),fix=()=>1
  while(!s.cambios&&s.ton<cc.objetivo)paso(cc,s,fix,d,rep)
  return s.cambios?Math.min(1e8,Math.ceil(s.ton*1.1/1000)*1000):null
}
// Previsión con muestras de los últimos juegos. Después de cada cambio el desgaste vuelve a cero:
// se pueden repetir juegos completos con idénticos costes y tiempos esperados.
// Se deja siempre el último ciclo para paso(), igual que en la animación.
export function proyectarEstado(c,limiteHoras=Infinity){
  const s=estado(c),d=diente(c),rep=reparto(c.n),fix=()=>1
  while(s.ton<c.objetivo && s.t<limiteHoras){
    const ev=paso(c,s,fix,d,rep)
    if(ev.cambio && s.cambios===1){
      const juegos=Math.ceil(Math.min(c.objetivo/s.ton,limiteHoras/s.t))-1
      if(juegos>1){
        const dur=s.t,ton=s.ton,ultimo=s.historia.at(-2)
        s.historia=[]
        for(let i=Math.max(0,juegos-6);i<juegos;i++){
          s.historia.push([i*dur,i*ton,0,0,i],[i*dur+ultimo[0],(i+1)*ton,ultimo[2],ultimo[3],i])
        }
        s.historia.push([dur*juegos,ton*juegos,0,0,juegos])
        for(const k of ['t','activas','maniobras','espera','contenedores','parciales','ton','ciclos','cambios','dientes_cambiados','parado','lesiones','perdidos','roturas','trituradora'])s[k]*=juegos
        const inicial=d.coste*c.n
        s.coste_dientes=inicial+(s.coste_dientes-inicial)*juegos
      }
    }
  }
  return s
}
export function proyectar(c,limiteHoras){
  return resumen(c,proyectarEstado(c,limiteHoras))
}
// Optimizador: combinaciones sistema × diseño que existen para la máquina (TWINMET según talla).
// Primero los adecuados al terreno (sin advertencias) por €/t; después el resto, también por €/t.
export function comparar(c){
  const out=[]
  for(const sistema of sistemasPara(c.peso,c))for(const diseno of disenosPara(sistema,c.peso,c)){
    const cc={...c,sistema,diseno},r=proyectar(cc),d=diente(cc),avisos=advertencias(c,sistema,diseno)
    out.push({sistema,diseno,d,...r,adecuado:!avisos.length,avisos})
  }
  return out.sort((a,b)=>(b.adecuado-a.adecuado)||a.eur_t-b.eur_t)
}
// Encaje del diseño con el terreno (para la fase previa): 0–100
export function encaje(c,sistema,diseno){
  const [,p,a,i]=DISENOS[sistema][diseno],T=TERRENOS[c.terreno]
  const def=Math.max(0,T.pen-p)*1.2+Math.max(0,T.abr-a)*1+Math.max(0,T.imp-i)*1.4
  const sobra=Math.max(0,p-T.pen)*.15+Math.max(0,a-T.abr)*.1+Math.max(0,i-T.imp)*.1
  return Math.max(0,Math.round(100-def*16-sobra*8))
}

// Por qué un diseño no es adecuado para el terreno (lista vacía = adecuado)
export function placaIncompatible(c,sistema=c.sistema){
 if(sistema!=='twinmet'||c.equipo?.forma!=='Placa laminada')return false
 const t=tallaTwinmet(c.peso,c),esp=Number(c.equipo.espesor)
 return !['TM1','TM3'].includes(t)||!!esp&&!(t==='TM1'?[140]:[140,160]).includes(esp)
}
export function advertencias(c,sistema=c.sistema,diseno=c.diseno){
  const D=DISENOS[sistema]?.[diseno];if(!D)return ['Diseño no disponible en '+sistema]
  const [,p,a,i]=D,T=TERRENOS[c.terreno],out=[]
  if(T.pen-p>=1)out.push(`Penetración insuficiente (${p} de ${T.pen} que pide ${T.nombre.toLowerCase()}): cuesta clavar y baja el llenado`)
  if(T.abr-a>=1.5)out.push(`Poca resistencia a la abrasión (${a} de ${T.abr}): se gastará muy rápido`)
  if(T.imp-i>=1.5)out.push(`Resistencia al impacto insuficiente (${i} de ${T.imp}): riesgo alto de rotura`)
  const S=SISTEMAS[sistema];if(c.peso<S.rango[0]||c.peso>S.rango[1])out.push(`${S.nombre} es para máquinas de ${S.rango[0]}–${S.rango[1]} t, no de ${c.peso} t`)
  else if(!sistemasPara(c.peso,c).includes(sistema))out.push('Familia fuera del catálogo de aplicación seleccionado.')
  else if(sistema==='twinmet'&&!disenosPara(sistema,c.peso,c).includes(diseno)){const t=tallaTwinmet(c.peso,c)
    out.push(`TWINMET ${D[0]} (${diseno}) no se fabrica en la talla ${t} (máquina de ${c.peso} t): en ${t} hay ${DISENOS_TALLA[t].join(', ')}`)}
  else if(!disenosPara(sistema,c.peso,c).includes(diseno))out.push('Perfil fuera de la aplicación o talla seleccionada')
  if(placaIncompatible(c,sistema))out.push('Montaje laminado fuera de la guía TM1 de 140 mm o TM3/2 de 140 y 160 mm.')
  if(c.equipo?.volvo&&c.densidad>c.equipo.densidadMax)out.push('Revisa el cazo para la nueva densidad en la tabla Volvo.')
  if(c.equipo?.getOEM&&c.densidad>1.8)out.push('Densidad superior a los 1,8 t/m³ de la ficha Komatsu seleccionada.')
  return out
}

// ---- v14 · Fuentes consultadas en la web para contrastar los supuestos (W) ----
export const FUENTES_WEB=[
 ['Competencia','Cat Advansys · excavadoras hidráulicas 311–390',RIVALES.advansys.url],
 ['Competencia','Nemisys fundido · ESCO P3025MIN',RIVALES.nemicast.url],['Competencia','Nemisys placa · ESCO P3053MIN',RIVALES.nemiplaca.url],
 ['Competencia','Bradken Zenith Plate Lip · EP, EPL y EHD, 2 min por punta (abril de 2024)',RIVALES.zenith.url],
 ['Competencia','ESCO Ultralok · perfiles para excavadoras de 6 a 75 t',RIVALES.ultralok.url],
 ['Tiempo de cambio','Bradken Zenith: 1 min por diente frente a 11 min de media con dientes de 1.ª generación','https://www.australianmining.com.au/the-zenith-of-ground-engaging-tools/'],
 ['Tiempo de cambio','FieldFix: pasador a martillo 3–5 min (8–10 si se agarrota); sin martillo ≈2 min','https://www.fieldfix.ai/blog/heavy-equipment-bucket-teeth-maintenance-replacement-guide'],
 ['Tiempo de cambio','WPA Super V: 45 s de media por diente (talla V39)','https://www.reoheavyequip.com.au/wp-content/uploads/2016/06/Wear_Parts_Brochure_V3_EMAIL.pdf'],
 ['Tiempo de cambio','MTG VEEMET: cambio en dos pasos con confirmación acústica (sin cifra de tiempo)','https://mtgcorp.com/en/mtg-launches-veemet-the-new-generation-of-tooth-system'],
 ['Riesgo','Queensland 2011: esquirlas de acero clavadas en ingle y brazo al golpear dientes de cazo','https://www.rshq.qld.gov.au/__data/assets/pdf_file/0020/1511138/serious-accident-reports-2011.pdf'],
 ['Riesgo','Queensland, alerta 259: mazas de acero templado sobre piezas templadas proyectan fragmentos','https://www.rshq.qld.gov.au/safety-notices/mines/injury-from-a-hardened-steel-sledgehammer2'],
 ['Riesgo','Guía Cat (Cutting Edges): golpe fallido y proyecciones al sacar pasadores con maza','https://cuttingedges.com/insights/installing-changing-bucket-teeth-safely/'],
 ['Riesgo','NIOSH: mantenimiento y reparación, 14 % de las lesiones en minería de EE. UU.','https://pmc.ncbi.nlm.nih.gov/articles/PMC6379894/'],
 ['Precio','Guía de compra: original 2–4× el diente de importación; pin-on mediano 50–90 $','https://www.jxiexingqiu.com/article-center/3brqvfbu'],
 ['Precio','Proveedor chino: original 320–380 $ y 800–850 h frente a 140–190 $ y 650–750 h','https://www.huayuparts.com/why-choose-bucket-teeth-made-in-china/'],
 ['Precio','Proveedor chino: sin marca ≈200 h en roca frente a ≈600 h el original','https://cmpartscn.com/excavator-teeth-oem-vs-aftermarket-guide/'],
 ['Diente perdido','Mina de cobre (Chile): 51 h/año de trituradora parada por dientes, 25 000 $/h','https://www.streamax.com/resources-blog-insight/prevent-excavator-bucket-tooth-loss-hard-rock-mining.html'],
 ['Diente perdido','Intervalos óptimos de cambio en pala de cobre: diente ≈300 $, cambio no planificado 41 368 $','https://www.researchgate.net/publication/43526057_Optimal_replacement_intervals_for_shovel_dipper_teeth'],
 ['Desventajas','Patente: los finos y la humedad se compactan en los alojamientos y agarrotan los anclajes','https://patents.google.com/patent/US6430851B1/en'],
]

// Perfiles comerciales de las fichas enlazadas. Las puntuaciones son hipótesis
// de equivalencia geométrica, sin ensayo cruzado ni certificación de montaje.
const nemisys={
 min:2,riesgo:.0004,perdida:.00004,afilado:.1,prima:1.6,
 bloqueo:'Cierre integral sin martillo',herramienta:'Según manual de la referencia',
 pasos:['Retención mecánica sin martillo','Comprobar el manual aplicable'],
 pros:['Protección del adaptador','Retención sin golpes'],
 contras:['El perfil y la talla requieren validación de ESCO','Costes, tiempos y P/A/I estimados por analogía']
}
export const RIVALES={
 nemiplaca:{...nemisys,nombre:'ESCO Nemisys · placa',rango:[160,250],
  url:'https://www.global.weir/globalassets/resources/product-pdfs/nemisys/esco-nemisys-tooth-system-for-plate-lip-excavators.pdf',
  perfiles:{S:['Standard',2,2,2]},lema:'Labio de placa · N65, N70, N80 y N90',
  piezas:['Punta','Adaptador soldable central o de esquina','Protección superior opcional'],
  ideal:'Excavadoras hidráulicas de 160 a 250 t. El folleto ilustra N90S. Confirmar las demás combinaciones con ESCO.'},
 nemicast:{...nemisys,nombre:'ESCO Nemisys · fundido',rango:[350,800],
  url:'https://www.global.weir/globalassets/resources/product-pdfs/nemisys/esco-nemisys-cast-lip-systems-for-mining-excavators-face-shovels-and-dragline-buckets.pdf',
  perfiles:{S:['Standard',2,2,2],SW:['Standard Wear Cap',2,2.5,2],R:['Rock',2,3,3],V:['V-Bit',3,1,1]},
  lema:'Labio fundido · guía de clases 350 / 500 / 600 / 800 t',
  piezas:['Punta','Adaptador','Protectores de labio','Cierre integral'],
  ideal:'Retro o frontal de minería. La clase y el servicio estándar o XHD condicionan la nariz. El intervalo es orientativo.'},
 advansys:{nombre:'Cat Advansys',rango:[11,90],min:1.5,riesgo:.0003,perdida:.00004,afilado:.1,prima:1.6,
  url:'https://s7d2.scene7.com/is/content/Caterpillar/CM20190503-4aafa-f8880',
  perfiles:{HD:['Heavy Duty',1.5,3,3],GP:['General Purpose',2,2,2],EXC:['Excavator',2,2,2],F:['Wide',2,2,2],PP:['Penetration Plus',2.5,1.5,2],P:['Penetration',3,1,1],SP:['Spike',3,1,1],DS:['Double Spike',3,1,2]},
  lema:'Cat 311–390 · PEDJ0339-03',piezas:['Punta con retenedor','Adaptador de nariz asimétrica'],
  bloqueo:'CapSure integrado',herramienta:'Según manual de la referencia',pasos:['Retenedor integrado en la punta'],
  pros:['Conjunto sin martillo','Geometría asimétrica de la nariz'],contras:['Clases 11 a 90 t y códigos cortos orientativos del simulador','Verificar modelo y tamaño en Cat. Los adaptadores para conversión no prueban intercambiabilidad de puntas.'],
  ideal:'Excavadoras hidráulicas Cat 311–390. Otras marcas solo para estudiar una posible conversión.'},
 ultralok:{
  nombre:'ESCO Ultralok',rango:[6,75],min:1.5,riesgo:.0003,perdida:.00004,afilado:.1,prima:1.6,
  url:'https://www.global.weir/globalassets/resources/product-pdfs/ultralok/esco-ultralok-tooth-system.pdf',
  perfiles:{S:['Standard',2,2,2],A:['Abrasion',1.5,3,2],AP:['Abrasion / Penetration',2.5,2.5,2],P:['Pick',3,1,1],T:['Twin Pick',3,1,2],R:['Rock',2,3,3],H:['Heavy',2,2,3]},
  lema:'Retención integrada para excavadoras de construcción',piezas:['Punta con cierre integrado','Adaptador'],
  bloqueo:'Cierre integrado en la punta',herramienta:'Palanca ESCO',
  pasos:['Cierre integrado','Accionamiento con palanca','Verificación según el manual de la talla'],
  pros:['Sin golpes sobre el pasador','Perfil bajo y transición suave hacia el adaptador','Geometría diseñada para conservar el filo'],
  contras:['El folleto cubre excavadoras de 6 a 75 t','Confirmar tamaño de nariz, labio y disponibilidad del perfil','Sin tiempo de sustitución medido para este caso'],
  ideal:'Construcción y canteras. Las variantes A y AP permiten estudiar el compromiso entre material de desgaste y entrada.'
 },
 zenith:{
  nombre:'Bradken Zenith',rango:[140,800],min:2,riesgo:.0004,perdida:.00004,afilado:.10,prima:1.6,
  url:'https://assets.ctfassets.net/ge6w0nvcjafk/7Kg2qWZHMBRdXU7XFKvJk/c930974787c6e40dd4391a502744453f/BK_Flyer_Zenith_Plate_Lip_GET_300424_Latin_Spanish_web_FA.pdf',
  perfiles:{EP:['Excavator Penetration',3,1,1],EPL:['Penetration Long',2.5,2,2],EHD:['Heavy Duty',2,3,3]},
  lema:'Labio de placa para excavadora hidráulica',piezas:['Punta','Adaptador hexagonal','Pasador preinstalado','Protectores superior e inferior'],
  bloqueo:'Pasador horizontal de 180° con confirmación acústica',herramienta:'Útil de extracción sin martillo',
  pasos:['Un único bloqueo','Giro de 180°','Confirmación acústica del cierre'],
  pros:['Nariz hexagonal reversible','Pasador preinstalado y sin martillo','El fabricante cita unos 2 min por punta, sin contar la consignación'],
  contras:['El intervalo de 140 a 800 t agrupa las máquinas de este ejercicio. Bradken no lo especifica en la ficha.','Confirmar labio, clase ES/EM/EC y kit de conversión','Sin ensayo comparativo de duración en este frente'],
  ideal:'Minería con labio de placa. Los perfiles EP, EPL y EHD priorizan penetración, longitud y servicio pesado respectivamente.'
 }
}
export function criterio(k){
 if(['V','P','PEN','EP','C'].includes(k))return 'El filo estrecho concentra la fuerza al inicio del corte. Vigila la pérdida de sección y las cargas laterales en bloques.'
 if(['T','W'].includes(k))return 'La doble punta abre dos surcos en material compacto. Examina el desgaste desigual entre los dos extremos.'
 if(['EX','A','EHD','H','R','ROCA'].includes(k))return 'La sección reforzada ofrece más material de desgaste. Comprueba el llenado del cazo en terreno compacto y la abrasión de las esquinas.'
 if(['PR','I'].includes(k))return 'Prioriza la resistencia a impactos en roca fragmentada. Si hay finos abrasivos, contrasta la duración con una punta de mayor sección.'
 if(['L','EPL','AP'].includes(k))return 'Busca equilibrar entrada y reserva de material. Mide la caída de llenado conforme retrocede el filo.'
 if(k==='F')return 'El borde ancho favorece un fondo uniforme en material suelto. Comprueba el esfuerzo de entrada en terreno compacto.'
 return 'Perfil de uso general. Contrasta los minutos de cambio y las toneladas por juego con una punta especializada en el esfuerzo dominante.'
}

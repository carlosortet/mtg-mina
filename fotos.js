// Cada original conserva su autor y licencia. Las copias WebP solo cambian de tamaño y formato.
const fotos={
 es:['Cantera de mármol de Macael, Almería','ANESTRELLA','by-sa/4.0'],
 cl:['Camión en Chuquicamata, Calama','Diego Delso, delso.photo','by-sa/4.0'],
 pe:['Yanacocha, Cajamarca','Euyasik','by-sa/4.0'],
 za:['Big Hole, Kimberley','Irene2005','by/2.0'],
 bw:['Orapa, imagen satelital ASTER','NASA/METI/AIST/Japan Space Systems y U.S./Japan ASTER Science Team'],
 au:['Mina de Mount Tom Price, Pilbara','Bäras','by-sa/3.0'],
 ca:['Diavik, Territorios del Noroeste','Trevor MacInnis'],
 ru:['Mina Mir, Mirni, Yakutia','Ilya Varlamov','by-sa/4.0'],
 no:['Cantera de larvikita en Larvik','Mahlum'],
 br:['Serra Norte N1, Carajás','IsabeleC','by-sa/4.0'],
 mx:['Mina de Cananea, Sonora, desde la Estación Espacial Internacional','NASA, tripulación Expedición 16'],
 ma:['Antigua escombrera de fosfatos, Khouribga','Bertrand SOUBEYRAND','by-sa/4.0'],
 us:['Lavender Pit, Bisbee, Arizona','Cornellrockey','by-sa/2.5'],
 escondida:['Mina Escondida, Chile','Bachelot Pierre J-P','by-sa/3.0'],
 antamina:['Voladura en Antamina','Heiner Amado Cadillo','by-sa/3.0'],
 jwaneng:['Vista del tajo de Jwaneng','Cretep'],
 sishen:['Panorámica del complejo de Sishen','Media Club','by-sa/2.0'],
 fimiston:['Super Pit, Kalgoorlie, 2023','Chris Olszewski','by-sa/4.0'],
 bingham:['Bingham Canyon, Utah, 2019','Farragutful','by-sa/4.0'],
 morenci:['Morenci, Arizona','Stephanie Salisbury','by/2.0'],
 riotinto:['Corta Cerro Colorado, Riotinto, Huelva','Benjamín Núñez González','by-sa/4.0'],
 whaleback:['Mount Whaleback, Pilbara','Graeme Churchard','by/2.0']
}
const originales={
 "es": "https://commons.wikimedia.org/wiki/File:Canteram%C3%A1rmolMacael.JPG",
 "cl": "https://commons.wikimedia.org/wiki/File:Mina_de_Chuquicamata%2C_Calama%2C_Chile%2C_2016-02-01%2C_DD_115.JPG",
 "pe": "https://commons.wikimedia.org/wiki/File:Yanacocha-Goldmine.jpg",
 "za": "https://commons.wikimedia.org/wiki/File:Open_pit_mine.jpg",
 "bw": "https://commons.wikimedia.org/wiki/File:Orapa_Diamond_Mine%2C_Botswana_%28ASTER%29.jpg",
 "au": "https://commons.wikimedia.org/wiki/File:Mount_Tom_Price_mine%2C_September_2006.jpg",
 "ca": "https://commons.wikimedia.org/wiki/File:Diavik_Diamond_Mine.jpg",
 "ru": "https://commons.wikimedia.org/wiki/File:Mirny_-_190227_DSC_4851.jpg",
 "no": "https://commons.wikimedia.org/wiki/File:Larvikite_quarry_Larvik.jpg",
 "br": "https://commons.wikimedia.org/wiki/File:IsabeleCarajas2.jpg",
 "mx": "https://commons.wikimedia.org/wiki/File:Cananea_mine.jpg",
 "us": "https://commons.wikimedia.org/wiki/File:The_Lavender_Pit%2C_Bisbee%2C_AZ.jpg",
 "escondida": "https://commons.wikimedia.org/wiki/File:Mina_La_Escondida_%28Chile%29.jpg",
 "antamina": "https://commons.wikimedia.org/wiki/File:Voladura_Antamina_-_panoramio.jpg",
 "jwaneng": "https://commons.wikimedia.org/wiki/File:Jwaneng_Open_Mine.jpg",
 "sishen": "https://commons.wikimedia.org/wiki/File:Panorama_Sishen_Mine_ZA_2010.jpg",
 "fimiston": "https://commons.wikimedia.org/wiki/File:Super_Pit_Gold_Mine%2C_Kalgoorlie%2C_WA%2C_2023%2C_11.jpg",
 "bingham": "https://commons.wikimedia.org/wiki/File:2019_Bingham_Canyon_Mine_04.jpg",
 "morenci": "https://commons.wikimedia.org/wiki/File:Morenci_Mine_2012.jpg",
 "riotinto": "https://commons.wikimedia.org/wiki/File:Corta_Cerro_Colorado%2C_Riotinto%2C_Huelva%2C_Espa%C3%B1a%2C_2021_28.jpg",
 "whaleback": "https://commons.wikimedia.org/wiki/File:This_was_once_Mount_Whaleback%2C_iron_mine.jpg",
 "ma": "https://commons.wikimedia.org/wiki/File:Ancien_terril_phosphate_OCP_Khouribga.jpg"
}
export function fotoLugar(id){
 const [pie,autor,lic]=fotos[id]
 const licencia=lic?`<a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/${lic}/">CC ${lic.replace('/',' ').toUpperCase()}</a>`:'Dominio público'
 return {pie,src:'img/lugares/'+id+'.webp',credito:`${autor} · ${licencia} · <a target="_blank" rel="noopener" href="${originales[id]}">Original en Wikimedia Commons ↗</a> · Adaptada a WebP y redimensionada`}
}

// USGS, Mineral Commodity Summaries 2025, estimaciones para 2024. Misma unidad en numerador y denominador.
const produccion={
 es:['gypsum','yeso',11,160,'Mt'],cl:['copper','cobre de mina',5.3,23,'Mt'],
 pe:['copper','cobre de mina',2.6,23,'Mt'],us:['copper','cobre de mina',1.1,23,'Mt'],
 za:['platinum-group','platino',120,170,'t'],bw:['diamond','diamante industrial natural',8,41,'millones de quilates'],
 au:['iron-ore','mineral de hierro utilizable',930,2500,'Mt'],br:['iron-ore','mineral de hierro utilizable',440,2500,'Mt'],
 ca:['potash','potasa en equivalente K₂O',15,48,'Mt'],ru:['gold','oro',310,3300,'t'],
 no:['titanium-minerals','ilmenita en contenido de TiO₂',360,8900,'kt'],
 mx:['silver','plata',6300,25000,'t'],ma:['phosphate','roca fosfórica',30,240,'Mt']
}
const capitulo=slug=>'https://pubs.usgs.gov/periodicals/mcs2025/mcs2025-'+slug+'.pdf#page=2'
export const capitulosUSGS=()=>Array.from(new Map(Object.values(produccion).map(([slug,recurso])=>[capitulo(slug),recurso])))
export function estadistica(id){
 const [slug,recurso,n,m,unidad]=produccion[id],fmt=x=>x.toLocaleString('es-ES')
 return `<div class="cuota"><strong>≈ ${(100*n/m).toFixed(1).replace('.',',')} %</strong><div>de la producción mundial de <b>${recurso}</b><small>País ${fmt(n)} ${unidad} · Mundo ${fmt(m)} ${unidad}</small><a target="_blank" rel="noopener" href="${capitulo(slug)}">USGS · estimación 2024 ↗</a></div></div>`
}

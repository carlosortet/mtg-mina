// Fotos y dibujos técnicos de mtgcorp.com (copias locales en img/web/, © MTG).
// Cada pieza enlaza a la página del producto en la web de MTG.
const W='https://mtgcorp.com/es/'
export const PAGINAS={
  veemet:[['VEEMET · Construcción',W+'construction/veemet'],['VEEMET · Minería',W+'mining/veemet'],['VEEMET · Palas de cables',W+'mining/veemet-rope-shovels']],
  starmet:[['STARMET · Construcción',W+'construction/starmet'],['STARMET · Minería',W+'mining/starmet']],
  comet:[['COMET · Construcción',W+'construction/comet']],
  twinmet:[['TWINMET · Minería',W+'mining/twinmet'],['Labios fundidos TWINMET',W+'mining/castlips-twinmet']],
  martillo:[['Instrucciones de seguridad MTG (manuales)',W+'manuals']],
}
export const GENERAL=[['Configurador MTG','https://configurator.mtgcorp.com/'],['Digging Insights',W+'digging-insights'],['Casos de éxito',W+'case-studies'],['Manuales técnicos',W+'manuals'],['mtgcorp.com',W]]
// [archivo, tipo (foto|dibujo), pie]
export const GALERIA={
  veemet:[
    ['selector-veemet','dibujo','Selector VEEMET · excavadoras de construcción'],
    ['veemet-veemet-pl-tooth-grooves','dibujo','Diente con ranuras: perfil autoafilable y vaciado inferior'],
    ['veemet-veemet-pl-adapter-fitting-contact-areas','dibujo','Encaje en V: áreas de contacto del adaptador'],
    ['veemet-veemet-pl-locking','dibujo','Bloqueo sin martillo en dos pasos'],
    ['veemet-veemet-pl-wear-cap','dibujo','Wear cap con indicador de desgaste'],
    ['veemet-veemet-construction-kit-exploded','dibujo','Kit VEEMET en explosión'],
    ['veemet-1mv190wc100-iso-web-ic','foto','Diente 1MV190WC100 (vista isométrica)'],
    ['veemet-1mv190wl90-iso-web-ic','foto','Diente 1MV190WL90 (vista isométrica)'],
    ['veemet-1mv190ws90-iso-web-ic','foto','Diente 1MV190WS90 (vista isométrica)'],
    ['veemet-1mv20uc-iso-web','foto','Diente 1MV20UC (vista isométrica)'],
    ['veemet-almeria-veemet-1-md','foto','VEEMET trabajando en una cantera de Almería'],
  ],
  starmet:[
    ['selector-starmet','dibujo','Selector STARMET · excavadoras de construcción'],
    ['starmet-starmet-hex-explode-kit-nl','dibujo','Kit STARMET para excavadora en explosión'],
    ['starmet-starmet-corner-adapter-web','foto','Adaptador de esquina STARMET'],
    ['starmet-starmet-weld-on-adapter-with-wear-cap-we','foto','Adaptador soldable con wear cap'],
    ['starmet-2-mtg-systems-starmet-and-promet-in-germ','foto','STARMET y PROMET en una obra de Alemania'],
  ],
  comet:[
    ['selector-comet','dibujo','Selector COMET · cargadoras'],
    ['comet-self-sharpening-tooth-2-2-print','dibujo','Diente autoafilable COMET'],
    ['comet-nose-fitting-4-print','dibujo','Ajuste de la nariz del adaptador'],
    ['comet-protection-area-3-print','dibujo','Área de protección del labio'],
    ['comet-comet-assembly-w','dibujo','Montaje sin martillo con destornillador'],
    ['comet-comet-disassembly-w','dibujo','Desmontaje sin martillo'],
    ['comet-comet-adapter-1mo10wc-iso','foto','Adaptador 1MO10WC (isométrica)'],
    ['comet-media-comet-1','foto','COMET en una miniexcavadora'],
  ],
  twinmet:[
    ['twinmet-twinmet-self-sharpening-tooth-designs','dibujo','Diseños autoafilables TWINMET'],
    ['twinmet-twinmet-solid-tooth-design','dibujo','Diseño de diente macizo'],
    ['selector-twinmet','dibujo','Selector de diseños para excavadora minera'],
    ['twinmet-1mt1wc140-wl140-design-c','dibujo','Diente 1MT1WC140 / WL140'],
    ['twinmet-twinmet-wn-explode-kit-nologo','dibujo','Kit TWINMET en explosión'],
    ['twinmet-twinmet-reversible-kit-nl','foto','Kit reversible TWINMET'],
  ],
}
export const img=f=>'img/web/'+f+(f==='selector-twinmet'?'.jpg':'.webp')

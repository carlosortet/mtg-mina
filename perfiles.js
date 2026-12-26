// Ilustraciones orientativas de las familias de corte, sin cotas de fabricación.
// Proyectamos secciones de la pieza para conservar el grosor de biseles, nervios y filo al escalar.
let secuencia=0
export function perspectiva(sis,k){
 const id='punta'+(++secuencia),ancho=sis==='twinmet'&&!['E','PR','V'].includes(k)
 const [frente,grosor,largo]=({
  E:[39,16,6],E1:[41,15,4],EV:[26,14,2],EX:[51,23,17],C:[22,8,2],V:[10,8,0],W:[69,10,6],
  F:[88,7,18],U:[49,10,10],I:[49,22,32],P:[36,11,0],PR:[28,18,8],L:[41,9,0]
 })[k]||[42,12,10]
 const f=frente+(ancho?13:0),b=ancho?78:60,h=ancho?74:88,x=largo+8
 // x longitudinal, y transversal, z vertical
 const pt=([a,b,c])=>[+(100+a+b*.77).toFixed(1),+(187-a*.335+b*.294-c).toFixed(1)].join(',')
 const path=(...p)=>'M'+p.map(pt).join('L')+'Z'
 const grad=(n,colors,x=0,y=1)=>`<linearGradient id="${id+n}" x2="${x}" y2="${y}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`
 const fill=n=>'url(#'+id+n+')'
 const face=(n,...p)=>`<path d="${path(...p)}" fill="${fill(n)}"/>`
 const rib=(u,v)=>face('rib',[x+19,u*f,grosor+7],[129,u*b,h-11],[158,v*b,h-3],[115,v*b,h-18])
 function filo(a,d,r,t){
  const A=[x,a,grosor],B=[x,d,grosor],C=[125,t,h-13],D=[125,r,h-13]
  return face('side',B,C,[125,t,1],[x,d,0])+face('top',A,B,C,D)+
    face('cut',A,B,[x-3,d,grosor-4],[x-3,a,grosor-4])+face('base',[x-3,a,grosor-4],[x-3,d,grosor-4],[x,d,0],[x,a,0])+
    face('edge',B,[x+7,d-5,grosor+4],[125,t-8,h-12],C)
 }
 const pin=pt([188,b,h*.39]).split(',')
 return `<svg class="perspectiva" viewBox="0 0 400 240" role="img" aria-label="Ilustración orientativa del diente ${sis.toUpperCase()} ${k}">
 <defs>
 ${grad('top',['ff9a86','dc4a43','af1d29','ef6553'],.85,.32)}
 ${grad('side',['b63235','92232b','661b24','7e1d26'],.17,1)}
 ${grad('edge',['ffb19b','d34441','a9222a'],.95,.45)}
 ${grad('rib',['9e2029','eb564e','ff9c81','ba3337'],.65,.23)}
 ${grad('cut',['ffa189','ba3532','ed7964'],1,.1)}
 ${grad('base',['551721','a33035','510c18'],1,.23)}
 ${grad('hole',['250b14','49151b','a03130'],.2,1)}
 <radialGradient id="${id}shadow"><stop stop-color="#251015" stop-opacity=".45"/><stop offset="1" stop-color="#251015" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse transform="rotate(-13 204 173)" cx="204" cy="173" rx="188" ry="38" fill="${fill('shadow')}"/>
 <g stroke-linejoin="round" stroke="#741e24" stroke-opacity=".28" stroke-width=".8">
 ${face('side',[125,b,h-13],[154,b,h-6],[200,b,h-6],[224,b,6],[217,b,0],[125,b,1])}
 ${face('top',[125,-b,h-13],[151,-b+5,h],[200,-b+6,h],[200,b-8,h],[151,b-8,h],[125,b,h-13])}
 ${face('edge',[125,b,h-13],[151,b-8,h],[200,b-8,h],[200,b,h-6],[154,b,h-6])}
 ${face('base',[125,b,6],[215,b,6],[224,b,6],[217,b,0],[125,b,1])}
 ${face('edge',[200,b,h-6],[206,b,h-10],[225,b,8],[224,b,6])}
 ${k==='W'?filo(-f,-.5*f,-b,-2)+face('base',[125,-2,1],[125,-2,h-13],[125,2,h-13],[125,2,1])+filo(.5*f,f,2,b):filo(-f,f,-b,b)}
 ${k==='W'?rib(-.78,-.59)+rib(.61,.8):k==='F'||k==='C'?'':k==='V'||k==='EV'?rib(-.19,.19):rib(-.7,-.53)+rib(.53,.7)}
 ${k==='I'||k==='PR'?face('edge',[x,0,grosor],[114,-b*.33,h-18],[145,0,h],[114,b*.33,h-18]):''}
 <g transform="translate(${pin.join(' ')}) skewY(-18) rotate(-13)">
 <rect x="-18" y="-19" width="36" height="38" rx="14" fill="${fill('edge')}"/>
 <rect x="-15" y="-16" width="30" height="32" rx="12" fill="${fill('hole')}" stroke="#611822" stroke-width="2"/>
 <path d="M-12 9Q-4 4 -8 -12Q-19 -3 -12 9" fill="#efb8ac" opacity=".66"/>
 </g>
 </g></svg>`
}

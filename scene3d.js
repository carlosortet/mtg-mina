// Escena 3D de la mina (Three.js). Lee cada fotograma el mismo estado que la vista isométrica 2D.
// Mundo: X,Y suelo y Z altura (metros) → Three: x=X, y=Z, z=Y.
import * as THREE from './vendor/three/three.module.js'
import { OrbitControls } from './vendor/three/OrbitControls.js'

const V=(x,y,z)=>new THREE.Vector3(x,y,z)
const sm=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2
const MC=new Map()
const mat=(c,o={})=>{const k=c+JSON.stringify(o);if(!MC.has(k))MC.set(k,new THREE.MeshStandardMaterial({color:c,roughness:.82,metalness:.05,...o}));return MC.get(k)}
const sombra=m=>{m.castShadow=m.receiveShadow=true;return m}
const box=(w,h,d,c,o)=>sombra(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),c instanceof THREE.Material?c:mat(c,o)))
const cil=(r1,r2,h,c,o,s=10)=>sombra(new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,s),c instanceof THREE.Material?c:mat(c,o)))
const esf=(r,c,o)=>sombra(new THREE.Mesh(new THREE.SphereGeometry(r,14,10),c instanceof THREE.Material?c:mat(c,o)))
const pon=(o,x,y,z,p)=>{o.position.set(x,y,z);if(p)p.add(o);return o}
const C3=new THREE.Color(),heat=(u,out=C3)=>{const g=[46,190,110],a=[242,174,28],r=[235,64,52],t=u<.5?u/.5:Math.min(1,(u-.5)/.5),A=u<.5?g:a,B=u<.5?a:r;return out.setRGB(...A.map((v,i)=>(v+(B[i]-v)*t)/255),THREE.SRGBColorSpace)}
const tono=(hex,k,out=new THREE.Color())=>out.set(hex).multiplyScalar(k)
function vaciar(gr){gr.traverse(o=>{if(o.geometry)o.geometry.dispose()});gr.clear()}
function barra(m,ax,ay,bx,by){const dx=bx-ax,dy=by-ay;m.position.set((ax+bx)/2,(ay+by)/2,0);m.rotation.z=Math.atan2(dy,dx);m.scale.x=Math.hypot(dx,dy)}
function rotulo(txt,col,bg){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,128);g.fillStyle=col;g.font='900 92px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,68)
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:t,roughness:.7})}

export function crea(cv){
  const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputColorSpace=THREE.SRGBColorSpace;R.setClearColor(0,0)
  const sc=new THREE.Scene()
  const cam=new THREE.OrthographicCamera(-10,10,10,-10,-200,400)
  const T0=V(5,3,9.5),D0=V(1,.82,1).normalize()
  const ctl=new OrbitControls(cam,cv)
  Object.assign(ctl,{enableDamping:true,dampingFactor:.08,minZoom:.32,maxZoom:4.5,minPolarAngle:.12,maxPolarAngle:1.38,zoomToCursor:true,autoRotateSpeed:.8})
  const inicio=()=>{ctl.target.copy(T0);cam.position.copy(T0).addScaledVector(D0,80);cam.zoom=1;cam.updateProjectionMatrix();ctl.update()}
  inicio()
  let W=1,H=1
  const talla=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(W,H,false)
    const a=W/H;let hw=21,hh=hw/a;if(hh<12.5){hh=12.5;hw=hh*a};cam.left=-hw;cam.right=hw;cam.top=hh;cam.bottom=-hh;cam.updateProjectionMatrix()}
  new ResizeObserver(talla).observe(cv);talla()

  // luces
  const hemi=new THREE.HemisphereLight(0xdde8ff,0x6b5a48,1.4);sc.add(hemi)
  const sol=new THREE.DirectionalLight(0xffffff,2.4);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048)
  Object.assign(sol.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:160});sol.shadow.bias=-.0004;sol.shadow.normalBias=.04
  sc.add(sol,sol.target);sol.target.position.copy(T0)

  // ---------- estático: isla, montaña, pistas, vegetación, gemas ----------
  const est=new THREE.Group();sc.add(est);let estKey='',gemas=[]
  function estatico(S){
    const key=[S.P.nombre,S.gemas.length,S.roca0,S.nieve,S.moja,S.XF,S.P.veg,S.P.suelo].join('|');if(key===estKey)return;estKey=key;vaciar(est);gemas=[]
    const X0=S.MOFF-26,X1=S.XF+.6,XE=27,Y0=-15,Y1=33,suelo=S.nieve?'#e9eef2':S.P.suelo,ro=S.moja?.5:.95
    const fade=(X,Y)=>sm((X-X0)/7)*sm((Y-Y0)/6)*sm((Y1-Y)/6)*sm((X1-X)/1.3)
    const alt=(X,Y)=>X>=X1?0:S.Hm(X,Y)*fade(X,Y)
    // losa de la isla con canto de tierra
    const canto=mat(S.nieve?'#7d6a58':'#6a5644'),top=mat(suelo,{roughness:ro})
    const losa=new THREE.Mesh(new THREE.BoxGeometry(XE-X0,3,Y1-Y0),[canto,canto,top,canto,canto,canto]);losa.receiveShadow=true;pon(losa,(X0+XE)/2,-1.5,(Y0+Y1)/2,est)
    const capa=box(XE-X0+.02,.5,Y1-Y0+.02,S.nieve?'#a9b4bc':'#8c745c');pon(capa,(X0+XE)/2,-3.1,(Y0+Y1)/2,est)
    // pista de trabajo y caminos
    const pista=mat(S.nieve?'#dfe5ea':tono(S.P.suelo,.82).getStyle(),{roughness:ro}),cam1=mat(S.nieve?'#cfd6dc':'#7d6c5c',{roughness:ro}),cam2=mat(S.nieve?'#d9dfe4':'#8a7a68',{roughness:ro})
    pon(box(S.EX+3-S.XF,.04,10.8,pista),(S.XF+S.EX+3)/2,.02,S.EY,est)
    pon(box(2.7,.05,Y1-13,cam1),S.EX+1.55,.025,(13+Y1)/2,est);pon(box(2,.05,Y1-10,cam2),15.2,.03,(10+Y1)/2,est)
    pon(box(7.7,.07,21,cam1),12.65,.035,22.5,est)
    pon(box(2.8,.07,19,cam2),4.7,.035,23.5,est)
    pon(box(2.9,.05,47,cam2),18.5,.025,9,est)
    for(let i=0;i<8;i++){
      pon(box(.12,.03,1.3,'#c6af8a'),12.6,.083,14+2.5*i,est)
      for(const x of [8.6,16.76]){
        pon(cil(.055,.078,.82,'#f8e2a8'),x,.42,14+i*2.6,est)
        pon(cil(.064,.064,.24,'#ed5a13'),x,.65,14+i*2.6,est)
      }
    }
    // montaña (malla de alturas, facetada)
    const cel=.55,nx=Math.round((X1-X0)/cel),ny=Math.round((Y1-Y0)/cel),pos=new Float32Array((nx+1)*(ny+1)*3),col=new Float32Array(pos.length),idx=[]
    const frio=S.nieve||S.P.veg==='abeto',cota=frio?8.6:10.5,verde=['abeto','palmera','olivo'].includes(S.P.veg),cc=new THREE.Color()
    for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const X=X0+i*cel,Y=Y0+j*cel,h=alt(X,Y),q=(i*(ny+1)+j)*3;pos[q]=X;pos[q+1]=h;pos[q+2]=Y
      const gx=(alt(X+.3,Y)-alt(X-.3,Y))/.6,gy=(alt(X,Y+.3)-alt(X,Y-.3))/.6,sl=Math.hypot(gx,gy),ns=Math.abs(Math.sin(X*12.9+Y*7.3)*43758.5)%1
      let c=S.roca0;if(h<.25)c=suelo;else if(verde&&h<4.6)c='#4f6a3a';else if(h<2.2)c=S.P.suelo;if(h>cota+ns*1.4&&sl<1.5)c='#eef3f7'
      tono(c,(c===S.roca0?.62:.8)+ns*.14,cc)&&tono(c,((c===S.roca0?.62:.8)+ns*.14)*(S.moja?.85:1),cc);col[q]=cc.r;col[q+1]=cc.g;col[q+2]=cc.b}
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=i*(ny+1)+j,b=a+ny+1;idx.push(a,a+1,b,b,a+1,b+1)}
    const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.BufferAttribute(pos,3));gm.setAttribute('color',new THREE.BufferAttribute(col,3));gm.setIndex(idx);gm.computeVertexNormals()
    const monte=new THREE.Mesh(gm,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}));monte.castShadow=monte.receiveShadow=true;est.add(monte)
    // vegetación según país
    for(const v of S.veg){if((v.X>3&&v.X<20&&v.Y>11)||Math.abs(v.X-18.5)<2)continue;const y=alt(v.X,v.Y),z=v.s,gr=new THREE.Group();pon(gr,v.X,y,v.Y,est)
      if(S.P.veg==='abeto'){for(let j=0;j<3;j++){const c=sombra(new THREE.Mesh(new THREE.ConeGeometry(z*(.75-j*.15),z*1.1,8),mat(j%2?'#24513a':'#2e6146')));pon(c,0,z*(.9+j*.6),0,gr)}
        if(S.nieve){pon(sombra(new THREE.Mesh(new THREE.ConeGeometry(z*.3,z*.45,8),mat('#f4f8fb'))),0,z*2.45,0,gr)};pon(cil(z*.08,z*.1,z*.5,'#5a4030'),0,z*.25,0,gr)}
      else if(S.P.veg==='cactus'){pon(cil(z*.13,z*.13,z*1.5,'#4f7a3a'),0,z*.75,0,gr);const b=cil(z*.08,z*.08,z*.5,'#4f7a3a');pon(b,z*.3,z*1.1,0,gr)}
      else if(S.P.veg==='palmera'){const tr=cil(z*.07,z*.1,z*2,'#7a5a3a');tr.rotation.z=-.12;pon(tr,z*.1,z,0,gr);for(let j=0;j<6;j++){const h=box(z*1.1,z*.04,z*.25,'#2f7d3a');h.rotation.y=j*1.05;h.rotation.z=-.35;pon(h,z*.2+Math.cos(j*1.05)*z*.45,z*1.95,-Math.sin(j*1.05)*z*.45,gr);h.rotation.order='YZX'}}
      else if(S.P.veg==='acacia'){pon(cil(z*.06,z*.08,z*1.3,'#6b4c32'),0,z*.65,0,gr);pon(cil(z*.95,z*.7,z*.25,'#5d7d3a',{},12),0,z*1.4,0,gr)}
      else if(S.P.veg==='olivo'){pon(cil(z*.07,z*.09,z*.8,'#6b5a42'),0,z*.4,0,gr);pon(esf(z*.55,'#7d8f55'),0,z*1.05,0,gr)}
      else{for(let j=-2;j<=2;j++){const c=new THREE.Mesh(new THREE.ConeGeometry(z*.05,z*.6,4),mat(S.P.veg==='ichu'?'#c2a64e':'#b59a4a'));c.rotation.z=j*.25;pon(c,j*z*.06,z*.3,0,gr)}}}
    // diamantes en la cara de la montaña
    const gmat=()=>new THREE.MeshStandardMaterial({color:'#bff6ff',emissive:'#7fe9ff',emissiveIntensity:1,metalness:.3,roughness:.15})
    for(const d of S.gemas){const X=S.XF-.35-d.x*1.6,Y=S.EY-6+d.y*12,m=new THREE.Mesh(new THREE.OctahedronGeometry(.13+d.r*.02),gmat());pon(m,X,alt(X,Y)*(.3+.6*((d.p*7)%1))+.1,Y,est);m.userData.p=d.p;gemas.push(m)}
  }

  // ---------- montón volado (mapa de alturas vivo) ----------
  let pila=null,pilaM=null,pilaK=-1
  function montón(S){const m=S.m,gr=S.gr
    if(m!==pilaM){if(pila){sc.remove(pila);pila.geometry.dispose()}pilaM=m;pilaK=-1
      const n=(m.nx+1)*(m.ny+1),g=new THREE.BufferGeometry(),idx=[]
      g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3))
      for(let i=0;i<m.nx;i++)for(let j=0;j<m.ny;j++){const a=i*(m.ny+1)+j,b=a+m.ny+1;idx.push(a,a+1,b,b,a+1,b+1)};g.setIndex(idx)
      pila=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}));pila.castShadow=pila.receiveShadow=true;sc.add(pila)}
    const k=m.vol*gr+(S.nieve?.5:0);if(k===pilaK)return;pilaK=k
    const P=pila.geometry.attributes.position.array,C=pila.geometry.attributes.color.array,cc=new THREE.Color(),cell=(i,j)=>i>=0&&j>=0&&i<m.nx&&j<m.ny?i*m.ny+j:-1
    for(let i=0;i<=m.nx;i++)for(let j=0;j<=m.ny;j++){let h=0,nn=0,rr=0,fr=0
      for(const [a,b] of [[i-1,j-1],[i,j-1],[i-1,j],[i,j]]){const c=cell(a,b);if(c<0)continue;h+=m.h[a][b]*gr;rr+=m.ruido[c];fr+=m.fresco[c];nn++}
      const q=(i*(m.ny+1)+j)*3,edge=i===m.nx||j===0||j===m.ny;P[q]=m.x0+i*m.cel;P[q+1]=edge?0:h/nn+(i===0?.15:0);P[q+2]=m.y0+j*m.cel
      const n0=rr/nn;if(S.nieve&&fr<1&&h/nn>.1)cc.set('#eef3f6');else tono(S.roca,(fr?1.0:.8)*(.75+n0*.4),cc);C[q]=cc.r;C[q+1]=cc.g;C[q+2]=cc.b}
    pila.geometry.attributes.position.needsUpdate=pila.geometry.attributes.color.needsUpdate=true;pila.geometry.computeVertexNormals()}

  // ---------- excavadora ----------
  let ex=null,exKey='',X={}
  function excavadora(S){const key=S.maq+S.C1+S.n+S.perfil;if(key===exKey)return;exKey=key;if(ex){vaciar(ex);sc.remove(ex)}
    const e=S.esc,acero=mat('#3d4652',{metalness:.45,roughness:.55});ex=new THREE.Group();sc.add(ex)
    for(const sd of [-1,1]){pon(box(1*e,.9*e,4.4*e,'#2f3339'),sd*1.35*e,.45*e,0,ex);for(const u of [-1.8,1.8]){const r=cil(.42*e,.42*e,1.02*e,'#1f2226');r.rotation.z=Math.PI/2;pon(r,sd*1.35*e,.45*e,u*e,ex)}}
    pon(box(1.4*e,.4*e,1.4*e,'#3d4652'),0,1.1*e,0,ex)
    const up=new THREE.Group();ex.add(up)
    pon(box(3.6*e,1.1*e,2.7*e,S.C1),-.5*e,1.85*e,0,up);pon(box(1.3*e,1.2*e,1.1*e,S.C1),.5*e,3*e,-.75*e,up)
    const vid=new THREE.MeshStandardMaterial({color:'#244b5c',emissive:'#ffd98a',emissiveIntensity:0,metalness:.6,roughness:.2})
    pon(box(.05,.8*e,.9*e,vid),1.16*e,3.05*e,-.75*e,up);pon(box(1.1*e,.6*e,.05,vid),.5*e,3.1*e,-1.31*e,up)
    pon(box(.6*e,1*e,2.6*e,'#2b2b2b'),-2.1*e,1.8*e,0,up);pon(cil(.07*e,.07*e,.7*e,'#222'),-1.7*e,2.75*e,.7*e,up)
    const marca=rotulo(S.marca.toUpperCase(),S.C2,S.C1);for(const sd of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(2.2*e,.55*e),marca);p.rotation.y=sd>0?0:Math.PI;pon(p,-.6*e,1.85*e,sd*1.36*e,up)}
    const brazo=box(1,.55*e,.55*e,S.C1),balancin=box(1,.42*e,.42*e,tono(S.C1,.88).getStyle()),cilin=box(1,.13*e,.13*e,'#b8bcc8',{metalness:.7,roughness:.3});up.add(brazo,balancin,cilin)
    const bk=new THREE.Group();up.add(bk)
    const sh=new THREE.Shape([[0,0],[.25,-1.5],[1.25,-1.55],[1.6,-.8],[1.05,.15]].map(([a,b])=>new THREE.Vector2(a*e,b*e)))
    const cz=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:2.1*e,bevelEnabled:false}).translate(0,0,-1.05*e),acero);sombra(cz);bk.add(cz)
    const carga=esf(1,'#8f8a86');carga.scale.set(.6*e,.38*e,.85*e);pon(carga,.75*e,-.25*e,0,bk)
    const dientes=[],doble=['W','T','DS'].includes(S.perfil),grueso=['A','EX','EXX','EHD','HD','R','SW'].includes(S.perfil)
    const ancho=.82*e/S.n,filo=grueso?.78:S.perfil==='F'?1.1:doble?.21:.27
    // Secciones rectangulares de raíz y filo. El perfil doble divide la sección en dos puntas.
    const tg=new THREE.BoxGeometry(2,1,2).translate(0,.5,0),p=tg.attributes.position
    for(let i=0;i<p.count;i++){
      const y=p.getY(i)
      p.setX(i,p.getX(i)*e*(y?(grueso?.065:.023):.125))
      p.setZ(i,p.getZ(i)*ancho*(y?filo:doble?.47:1))
    }
    tg.computeVertexNormals()
    for(let i=0;i<S.n;i++){const pv=new THREE.Group();pon(pv,1.6*e,-.8*e,(-1+(2*i+1)/S.n)*.95*e,bk);pv.rotation.z=-3*Math.PI/4
      const d=new THREE.Group();pv.add(d)
      d.material=new THREE.MeshStandardMaterial({color:'#d9d2c4',metalness:.5,roughness:.4})
      for(const z of doble?[-.52,.52]:[0])pon(sombra(new THREE.Mesh(tg,d.material)),0,0,z*ancho,d)
      const punta=esf(.09*e,d.material);pv.add(punta);dientes.push({pv,d,punta})}
    const foco=new THREE.SpotLight(0xfff2d6,0,26,.55,.6,0);pon(foco,.9*e,3.5*e,0,up);const fT=new THREE.Object3D();pon(fT,1.2*e,-1*e,0,bk);foco.target=fT;up.add(foco)
    X={up,brazo,balancin,cilin,bk,carga,dientes,foco,vid}}

  // ---------- camión, torres, ambulancia, partículas ----------
  const camion=new THREE.Group();sc.add(camion)
  for(const u of [-2.2,-.6,1.6])for(const sd of [-1.2,1.2]){const r=cil(.5,.5,.45,'#161616');r.rotation.z=Math.PI/2;pon(r,sd,.5,u,camion)}
  pon(box(2.6,.5,6.2,'#2b2b2b'),0,.75,0,camion);pon(box(2.6,1.9,1.6,'#e0912a'),0,1.95,2.4,camion)
  const vidC=new THREE.MeshStandardMaterial({color:'#9ad0e0',emissive:'#ffd98a',emissiveIntensity:0,metalness:.5,roughness:.2});pon(box(2.3,.5,.05,vidC),0,2.5,3.21,camion)
  const caja=mat('#d84b2a');pon(box(2.6,.2,4.4,caja),0,1.1,-.7,camion);for(const sd of [-1,1])pon(box(.15,1.5,4.4,caja),sd*1.22,1.85,-.7,camion);pon(box(2.6,1.6,.15,caja),0,1.9,1.45,camion);pon(box(2.6,.9,.15,caja),0,1.55,-2.85,camion)
  const cargaC=esf(1,'#8f8a86');cargaC.material=cargaC.material.clone();pon(cargaC,0,1.2,-.7,camion)
  const faro=new THREE.MeshStandardMaterial({color:'#ccc',emissive:'#fffbe6',emissiveIntensity:0});for(const sd of [-.8,.8])pon(box(.35,.22,.06,faro),sd,1.3,3.23,camion)
  const focoC=new THREE.SpotLight(0xfff6dd,0,18,.6,.7,0);pon(focoC,0,1.4,3.3,camion);const fcT=new THREE.Object3D();pon(fcT,0,0,10,camion);focoC.target=fcT;camion.add(focoC)
  // Un segundo camión entra marcha atrás por el carril de aproximación.
  const vacio=new THREE.Group();sc.add(vacio)
  for(const parte of camion.children){
    if(parte===cargaC||!parte.isMesh)continue
    vacio.add(parte.clone())
  }
  for(const truck of [camion,vacio]){
    for(const z of [-2.2,-.6,1.6])for(const x of [-1.44,1.44]){
      const eje=pon(cil(.25,.25,.04,'#bf8730'),x,.5,z,truck);eje.rotation.z=Math.PI/2
    }
    for(const x of [-1.31,1.31]){
      pon(box(.04,.69,1.05,vidC),x,2.38,2.45,truck)
      for(let j=0;j<5;j++)pon(box(.11,1.38,.1,'#a73522'),x,1.86,-2.62+j*.96,truck)
    }
  }
  const camioneta=new THREE.Group();sc.add(camioneta)
  const ambar=mat('#ffab19',{emissive:'#ff7900',emissiveIntensity:2})
  const blanco='#efeeea'
  for(const x of [-.86,.86])for(const z of [-1.45,1.45]){
    const rueda=pon(cil(.43,.43,.33,'#171a1e'),x,.43,z,camioneta);rueda.rotation.z=Math.PI/2
    const llanta=pon(cil(.23,.23,.35,'#9b9e9d'),x,.43,z,camioneta);llanta.rotation.z=Math.PI/2
  }
  pon(box(1.87,.68,4.65,blanco),0,.87,0,camioneta)
  pon(box(1.89,.16,4.67,'#ef4e21'),0,.92,0,camioneta)
  pon(box(1.77,.76,1.94,'#244553'),0,1.55,-.33,camioneta)
  pon(box(1.9,.13,2.02,blanco),0,1.94,-.33,camioneta)
  pon(box(.98,.17,.35,ambar),0,2.1,-.28,camioneta)
  for(const x of [-.86,.86]){
    for(const u of [-1.22,-.27,.55])pon(box(.11,.82,.1,blanco),x,1.55,u,camioneta)
    pon(box(.14,.41,1.68,blanco),x,1.32,1.5,camioneta)
    pon(box(.18,.28,.05,'#e92a1b'),x,1,2.34,camioneta)
    pon(box(.34,.2,.04,faro),x*.8,1.1,-2.35,camioneta)
  }
  pon(box(1.65,.4,.14,blanco),0,1.32,2.24,camioneta)
  pon(box(1.51,.46,.62,'#444c56'),0,1.44,1.02,camioneta)
  for(let i=-1;i<=1;i++)pon(box(.35,.25,.65,'#858a96'),i*.47,1.34,1.72,camioneta)
  const dron=new THREE.Group();sc.add(dron)
  pon(box(.67,.31,.73,blanco),0,0,0,dron);pon(esf(.17,'#12161a'),0,-.18,0,dron)
  for(const i of [-1,1]){
    pon(box(2,.08,.09,'#232c31'),0,0,0,dron).rotation.y=i*Math.PI/4
    for(const j of [-1,1]){
      pon(cil(.43,.43,.04,'#26343a',{transparent:true,opacity:.5}),i*.7,.13,j*.7,dron)
      pon(esf(.08,ambar),i*.7,0,j*.7,dron)
    }
  }
  const equipo=[0,1].map(i=>{
    const op=new THREE.Group();sc.add(op)
    const pies=[],brazos=[]
    for(const sd of [-1,1]){
      const pie=cil(.095,.1,.7,'#253044');pie.geometry.translate(0,-.35,0)
      pies.push(pon(pie,sd*.12,.72,0,op))
      const brazo=cil(.078,.08,.58,'#ff7623');brazo.geometry.translate(0,-.26,0)
      brazos.push(pon(brazo,sd*.26,1.25,0,op))
    }
    pon(cil(.24,.22,.69,'#ff721d'),0,1.05,0,op)
    pon(cil(.244,.24,.13,'#ecff94'),0,1.03,0,op)
    pon(esf(.18,'#d9aa82'),0,1.54,0,op)
    pon(cil(.19,.235,.14,i?'#ffe234':blanco),0,1.69,0,op)
    const llave=pon(box(.08,.52,.085,'#969fa9'),.24,1.28,-.55,op)
    return {op,pies,brazos,llave}
  })
  function personal(S){
    const p=S.pickup
    camioneta.visible=!!p||!!(S.evento&&!S.evento.dron)
    const u=p||S.evento
    if(u)camioneta.position.set(u.x,0,u.y)
    dron.visible=!!S.evento?.dron
    if(dron.visible)dron.position.set(u.x,u.z,u.y)
    ambar.emissiveIntensity=Math.sin(S.t*14)>0?3:.1
    equipo.forEach(({op,pies,brazos,llave},i)=>{
      const w=S.operarios[i];op.visible=!!w
      if(!w)return
      op.position.set(w.x,.06,w.y)
      op.rotation.y=i?.65:-.5
      const marcha=p.paso<1,ang=.51*Math.sin(S.t*13+i)
      pies[0].rotation.x=marcha?ang:0;pies[1].rotation.x=-pies[0].rotation.x
      brazos[0].rotation.x=marcha?-ang:1.28-ang*.37
      brazos[1].rotation.x=marcha?ang:1.4+ang*.35
      llave.visible=!marcha;llave.rotation.z=ang
    })
  }
  const torres=[],lampM=new THREE.MeshStandardMaterial({color:'#9aa0a8',emissive:'#fffbe6',emissiveIntensity:0})
  function torre(T){const gr=new THREE.Group();sc.add(gr);pon(gr,T.X,0,T.Y)
    pon(box(1.2,.8,2,'#e8c22a'),0,.75,0,gr);for(const sd of [-1,1]){const r=cil(.26,.26,.2,'#161616');r.rotation.z=Math.PI/2;pon(r,.7,.35,sd*.6,gr)}
    pon(cil(.08,.1,6.4,'#4b525c'),0,4.2,0,gr);const pan=new THREE.Group();pon(pan,0,7.4,0,gr);pon(box(1.7,.62,.22,'#2d333b'),0,0,0,pan);for(let i=0;i<4;i++)pon(box(.32,.42,.05,lampM),-.57+i*.38,0,.12,pan)
    const L=new THREE.SpotLight(0xfff0d0,0,30,.42,.7,0);pon(L,0,7.3,0,gr);const t=new THREE.Object3D();sc.add(t);L.target=t;gr.add(L);torres.push({gr,pan,L,t})}
  const amb=new THREE.Group();sc.add(amb);amb.visible=false
  {const bl=mat('#f6f6f2'),rj=mat('#e23a2a');for(const u of [-1.1,1.1])for(const sd of [-.8,.8]){const r=cil(.35,.35,.25,'#161616');r.rotation.z=Math.PI/2;pon(r,sd,.35,u,amb)}
    pon(box(1.8,1.8,3,bl),0,1.25,-.3,amb);pon(box(1.8,1.2,1,bl),0,.95,1.6,amb);pon(box(1.84,.3,3.04,rj),0,1.25,-.3,amb)
    for(const sd of [-1,1]){pon(box(.04,.7,.22,rj),sd*.92,1.7,-.4,amb);pon(box(.04,.22,.7,rj),sd*.92,1.7,-.4,amb)}}
  const baliza=new THREE.MeshStandardMaterial({color:'#3b7bff',emissive:'#3b7bff',emissiveIntensity:2});pon(box(.8,.18,.3,baliza),0,2.25,.4,amb)
  const balL=new THREE.PointLight(0x3b7bff,0,14,0);pon(balL,0,2.8,.4,amb)
  const persona=(tumbado)=>{const p=new THREE.Group();pon(cil(.16,.2,.75,'#f97c3c'),0,.38,0,p);pon(esf(.15,'#ffe0a8'),0,.9,0,p);if(tumbado)p.rotation.z=Math.PI/2;sc.add(p);return p}
  const herido=persona(true),camilla=new THREE.Group();pon(box(1.9,.08,.6,'#dddddd'),0,.55,0,camilla);const enCamilla=persona(true);enCamilla.position.y=.6;camilla.add(enCamilla);pon(persona(false),1.2,0,0,camilla);sc.add(camilla)
  const polvo=[],polvoM=new THREE.MeshStandardMaterial({color:'#b09676',transparent:true,opacity:.5,roughness:1,depthWrite:false})
  for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),polvoM);m.userData={a:Math.random()*7,r:Math.random(),y:Math.random()};m.visible=false;sc.add(m);polvo.push(m)}
  const caida=[],caidaM=mat('#8f8a86');for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.13),caidaM);m.userData={x:Math.random()-.5,z:Math.random()-.5,v:.7+Math.random()*.6};m.visible=false;sc.add(m);caida.push(m)}
  const vtmp=new THREE.Vector3(),cielo={k:''}

  const detalle=cam.clone()
  let enfoque=0,activa=cam
  function render(S){
    estatico(S);montón(S);excavadora(S);if(!torres.length)S.torres.forEach(torre)
    const e=S.esc,t=S.t,n=S.noche
    // cielo, niebla y luz
    const ck=`linear-gradient(rgb(${S.arriba}),rgb(${S.abajo}) 62%,rgb(${S.abajo}))`;if(ck!==cielo.k){cielo.k=ck;cv.style.background=ck}
    const fog={niebla:['#dfe2e6',40,120],polvo:['#c8a070',50,140],tormenta:['#5a5e66',70,180]}[S.tiempo];if(fog){if(!sc.fog)sc.fog=new THREE.Fog();sc.fog.color.set(fog[0]);sc.fog.near=fog[1];sc.fog.far=fog[2]}else sc.fog=null
    const a=(S.hh-6)/12*Math.PI,elev=Math.max(.18,Math.sin(a))
    sol.position.copy(T0).add(V(-.55*25,elev*45,Math.cos(a)*35));sol.intensity=2.8*S.luz*(S.hh>5.5&&S.hh<18.5?1:0)
    sol.color.setRGB(1,lerp(1,.72,S.ocaso),lerp(1,.5,S.ocaso));hemi.intensity=.9+1.1*S.luz;hemi.color.set(n>.5?'#6f82b8':'#dde8ff')
    // gemas
    for(const g of gemas)g.material.emissiveIntensity=.4+(1+Math.sin(t*2+g.userData.p))*(.6+n*1.2)
    // excavadora: giro e IK del brazo, como en 2D
    ex.position.set(S.EX,0,S.EY);X.up.rotation.y=-S.yaw
    const p=S.p,L1=4.3*e,L2=3.3*e,h0=2.2*e,b0=.9*e,dist=2.4*e+p.r*4.6*e,zt=Math.max(-.2,p.y*6*e-.3)
    const dx=dist-b0,dz=zt-h0,dd=Math.hypot(dx,dz),d=Math.min(dd,L1+L2-.01),a0=Math.atan2(dz,dx),cA=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))))
    const ang=a0+cA,er=b0+L1*Math.cos(ang),ez=h0+L1*Math.sin(ang),a2=Math.atan2(zt-ez,dist*(d/dd)+b0*(1-d/dd)-er),wr=er+L2*Math.cos(a2),wz=ez+L2*Math.sin(a2)
    barra(X.brazo,b0,h0,er,ez);barra(X.balancin,er,ez,wr,wz);barra(X.cilin,b0+.6*e,h0-.5*e,lerp(b0,er,.6),lerp(h0,ez,.6)-.3*e)
    X.bk.position.set(wr,wz,0);X.bk.rotation.z=S.p.cazo
    X.carga.visible=S.fase>.3&&S.fase<.8&&!S.parada;X.carga.material.color.set(S.roca)
    const len=.65*e
    X.dientes.forEach((q,i)=>{const u=Math.min(1,(S.desg[i]||0)/100),L=len*(1-.7*u);q.d.scale.set(1,L,1);heat(u,q.d.material.color);q.d.material.color.lerp(new THREE.Color('#d9d2c4'),1-Math.min(1,u*1.6))
      q.punta.position.y=L;q.punta.visible=S.mart&&u>.2;q.punta.scale.setScalar(.4+u)})
    X.foco.intensity=1.6*n;X.vid.emissiveIntensity=n*.9
    personal(S)
    // material cayendo al camión
    X.bk.getWorldPosition(vtmp);const caer=S.fase>.74&&S.fase<.95&&!S.parada,fc=(S.fase-.74)/.21
    for(const m of caida){m.visible=caer;if(caer){const u=m.userData,f=(fc*u.v)%1;m.position.set(lerp(vtmp.x,S.camX,.5)+u.x*1.4,lerp(vtmp.y-.6*e,1.6,f),lerp(vtmp.z,S.camY-.7,.5)+u.z*1.4)}}
    // camión
    camion.visible=!S.pickup;focoC.visible=camion.visible
    vacio.visible=!!S.entrante
    if(S.entrante)vacio.position.set(S.entrante.x,0,S.entrante.y)
    camion.position.set(S.camX,0,S.camY);cargaC.visible=S.lleno>0;cargaC.material.color.set(S.roca);cargaC.scale.set(1.1*Math.max(.4,S.lleno),.25+.95*S.lleno,1.95*Math.max(.4,S.lleno));cargaC.position.y=1.25+S.lleno*.7
    faro.emissiveIntensity=n>.2?2:0;vidC.emissiveIntensity=n*.6;focoC.intensity=1.2*n
    // torres de luz
    torres.forEach((T,i)=>{const M=S.torres[i];T.t.position.set(M.mira[0],0,M.mira[1]);T.pan.lookAt(M.mira[0],2,M.mira[1]);T.L.intensity=(i?2.2:3)*n});lampM.emissiveIntensity=n>.2?2.5:0
    // ambulancia
    amb.visible=!!S.amb;herido.visible=false;camilla.visible=false
    if(S.amb){const q=S.amb.t/S.amb.dur,AY=q<.35?lerp(26,11.5,ease(q/.35)):q<.65?11.5:lerp(11.5,26,ease((q-.65)/.35));amb.position.set(15.2,0,AY)
      const b=Math.sin(t*16)>0;baliza.color.set(b?'#3b7bff':'#ff3b3b');baliza.emissive.copy(baliza.color);balL.color.copy(baliza.color);balL.intensity=6
      if(S.herido&&q<.2){herido.visible=true;herido.position.set(11.6,.15,9.6)}
      if(q>=.2&&q<.62){camilla.visible=true;const f=Math.min(1,(q-.2)/.38);camilla.position.set(lerp(11.5,14,f),0,lerp(9.5,AY-2.4,f))}}
    // polvo de voladura
    const vo=S.voladura;for(const m of polvo){m.visible=!!vo&&vo.t<2.5;if(m.visible){const u=m.userData,k=vo.t/2.5,r=.6+k*3.2*(.6+u.r);m.position.set(S.XF+1.5+Math.cos(u.a)*k*3,.6+k*2.5*u.y+r*.4,S.EY+Math.sin(u.a)*k*4.5);m.scale.setScalar(r)}};polvoM.opacity=vo?.55*(1-vo.t/2.5):0
    ctl.update()
    const acercar=S.pickup&&!matchMedia('(prefers-reduced-motion: reduce)').matches?S.pickup.paso:0
    enfoque=lerp(enfoque,acercar,.12)
    activa=cam
    if(enfoque>.001){
      detalle.copy(cam)
      const objetivo=X.bk.localToWorld(V(1.3*e,-.8*e,0))
      detalle.position.addScaledVector(objetivo.sub(ctl.target),enfoque)
      detalle.zoom=lerp(cam.zoom,Math.max(cam.zoom,3.8),enfoque)
      detalle.updateProjectionMatrix();activa=detalle
    }
    R.render(sc,activa)}
  const proj=(Xw,Yw,Zw)=>{vtmp.set(Xw,Zw,Yw).project(activa);return [(vtmp.x+1)/2*W,(1-vtmp.y)/2*H,vtmp.z<1]}
  function gira(da){const o=vtmp.copy(cam.position).sub(ctl.target);o.applyAxisAngle(V(0,1,0),da);cam.position.copy(ctl.target).add(o);ctl.update()}
  function zoom(f){cam.zoom=Math.max(ctl.minZoom,Math.min(ctl.maxZoom,cam.zoom*f));cam.updateProjectionMatrix()}
  // Ascenso, cruce alto sobre los bancos y regreso al encuadre del operador.
  let origen
  function recorrido(u){
    if(!origen||u===0)origen={target:ctl.target.clone(),offset:new THREE.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)),zoom:cam.zoom}
    const {target,offset,zoom}=origen
    const subida=sm(u/.36),bajada=sm((1-u)/.32),alto=subida*bajada
    const giro=u*u*(3-2*u),central=Math.sin(Math.PI*u)**2
    ctl.target.copy(target).lerp(V(3,2,9),alto)
    const phi=lerp(offset.phi,.48-.23*central,alto)
    cam.position.setFromSphericalCoords(offset.radius,phi,offset.theta+Math.PI*2*giro).add(ctl.target)
    cam.zoom=lerp(zoom,.64-.18*central,alto)
    cam.updateProjectionMatrix();ctl.update()
    if(u>=1)origen=null
  }
  return {render,proj,recorrido,inicio,gira,zoom,ctl}
}

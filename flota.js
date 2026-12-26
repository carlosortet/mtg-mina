// Recreación de motores diésel en varios puntos del frente. El orden de encendido
// liga las pulsaciones de escape a las rpm, con una segunda aceleración colectiva.
export function motores(ctx){
 const sr=ctx.sampleRate,b=ctx.createBuffer(2,Math.floor(sr*7.6),sr)
 const l=b.getChannelData(0),r=b.getChannelData(1)
 for(const [pan,delay,cil,rpm] of [[-.73,.08,6,685],[.55,.89,8,601],[-.17,1.56,12,572],[.88,2.38,6,775],[-.92,2.78,8,631]]){
  let fase=0,ruido=0,turbo=0,ult=0
  const gl=Math.sqrt((1-pan)*.5),gr=Math.sqrt((1+pan)*.5)
  for(let i=Math.floor(sr*delay);i<l.length;i++){
   const t=i/sr,u=t-delay
   const impulso=(x,d)=>x>0&&x<d?Math.sin(Math.PI*x/d)**1.4:0
   const carga=impulso(u,1.94)+.82*impulso(t-4.1-pan*.24,2.45)
   const motor=(rpm+1050*carga+13*Math.sin(13*u)+9*Math.sin(19*u))/60
   fase+=motor*cil/2/sr;turbo+=(360+motor*30)/sr
   ruido=.81*ruido+.19*(Math.random()*2-1)
   const a=fase*2*Math.PI+ruido*.13
   const pulso=Math.sin(a)+.58*Math.sin(2*a+.42)+.45*Math.sin(3*a)+.24*Math.sin(5*a)
   const v=pulso*(.9+.11*Math.cos(2*a/cil))+.9*ruido+(.13*Math.sin(turbo*2*Math.PI)+ruido)*carga
   const env=Math.min(1,u*3,Math.max(0,7.36-t))*(.017+.054*carga)
   const y=v*env
   l[i]+=y*gl;r[i]+=y*gr
   const j=i+Math.floor(sr*(.22+pan*.067))
   if(j<l.length){l[j]+=ult*gr*.22;r[j]+=ult*gl*.22}ult=y
  }
 }
 const src=ctx.createBufferSource();src.buffer=b;src.connect(ctx.destination);src.start()
 return src
}

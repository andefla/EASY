const narrative = [
  'Un espacio que necesita renovarse, una habitación que queremos transformar o <b>ese proyecto que llevamos tiempo aplazando.</b>',
  'Porque nuestras necesidades cambian, nuestros sueños evolucionan y siempre encontramos nuevas razones para <b>hacer de nuestros espacios un lugar mejor.</b>',
  'Detrás de cada proyecto hay <b>un sueño por cumplir.</b>'
]
document.querySelector('#concept p').textContent='Una plataforma que une a EASY y PRISA Media para estar más cerca de los colombianos, escuchar sus sueños, acompañar sus proyectos y ayudarlos a transformar sus espacios.'
const paint=document.querySelector('#paint')
const copies=narrative.map(text=>{
  const el=document.createElement('section')
  el.className='copy'
  el.innerHTML='<p>'+text+'</p>'
  paint.before(el)
  return el
})
// Centro x, centro y, ancho, ángulo en escritorio y vertical. Último valor indica profundidad.
const products=[
 ['taladro',[11,34,22,-17],[19,24,36,-16],3],
 ['lampara',[78,7,17,0],[70,12,32,0],1],
 ['pintura',[15,83,16,-14],[17,78,28,-13],2],
 ['rodillo-frontal',[90,53,17,12],[85,75,29,15],3],
 ['flexometro',[73,88,15,12],null,1],
 ['sillon',[89,64,21,8],[79,83,30,9],2],
 ['planta',[10,54,19,-9],[18,20,27,-8],1],
 ['muestrario',[83,21,16,16],null,2],
 ['brocha',[15,77,14,-16],[23,83,22,-13],3]
]
const objects=products.map(([name],i)=>{
 const el=document.createElement('div')
 el.className='object'
 el.innerHTML='<img alt="" '+(i>4?'loading="lazy"':'')+' src="assets/web/'+name+'.webp">'
 el.firstChild.style.animationDelay=-i*.78+'s'
 document.querySelector('#layers').append(el)
 return el
})
const button=document.querySelector('button')
button.hidden=!document.fullscreenEnabled
button.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>button.title=button.ariaLabel=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa'

gsap.registerPlugin(ScrollTrigger)
gsap.matchMedia().add({mobile:'(max-aspect-ratio:1/1)',reduce:'(prefers-reduced-motion:reduce)',all:'all'},({conditions:{mobile,reduce}})=>{
 const motion=reduce?0:1
 const timeline=gsap.timeline({defaults:{ease:'power1.inOut'},scrollTrigger:{
   trigger:'main',start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true
 }})
 const intro=gsap.timeline()
 if(motion)intro.from('h1 > *',{opacity:0,y:25,duration:.6,stagger:.09,ease:'power3.out'})
 objects.forEach((el,i)=>{
   const [,desktop,portrait,depth]=products[i]
   const layout=mobile?portrait:desktop
   if(!layout){gsap.set(el,{display:'none'});return}
   const [x,y,w,r]=layout
   const side=x<50?-1:1
   gsap.set(el,{left:x+'%',top:y+'%',width:mobile?w+'vw':'calc('+w+' * var(--unit))',xPercent:-50,yPercent:-50,rotation:r})
   const displacement=motion*(mobile?26:46)*depth
   if(i<5){
     if(motion)intro.from(el.firstChild,{opacity:0,x:side*depth*15,y:i===1?-35:24,scale:.9,duration:.85,ease:'power2.out'},i*.07)
     timeline.to(el,{yPercent:-50-displacement,xPercent:-50+side*displacement*.45,rotation:i===1?0:r+motion*side*21,scale:1+motion*.08*depth,duration:2.1-depth*.3},0)
       .to(el,{autoAlpha:0,duration:.45},1.62-depth*.3)
   }else{
     const start=.8+(i-5)*.53
     timeline.fromTo(el,{autoAlpha:0,yPercent:-50+displacement,rotation:r-15*motion},{autoAlpha:1,yPercent:-50,rotation:r,duration:.85},start)
       .to(el,{yPercent:-50-displacement*.46,rotation:r+10*motion,duration:3.7-start},start+.85)
       .to(el,{autoAlpha:0,duration:.5},4.1)
   }
 })
 timeline.to('#cue',{opacity:0,duration:.32},0)
 .to('#opening',{autoAlpha:0,yPercent:-14*motion,duration:.72},.15)
 copies.forEach((el,i)=>{
   const start=.74+i*1.17
   timeline.fromTo(el,{autoAlpha:0,yPercent:12*motion},{autoAlpha:1,yPercent:0,duration:.4},start)
    .to(el,{autoAlpha:0,yPercent:-9*motion,duration:.36},start+.84)
 })
 timeline.to('header',{autoAlpha:0,duration:.45},3.86)
 if(reduce){
   gsap.set(paint,{backgroundColor:'var(--red)',opacity:0})
   gsap.set('.stroke',{display:'none'})
   timeline.to(paint,{opacity:1,duration:.55},4.38)
 }else{
   // La huella nace en el eje. El acercamiento final saca el mango del plano.
   const stroke=paint.querySelector('.stroke')
   const roller=paint.querySelector('.roller')
   const cover=()=>Math.max(1.01*paint.clientWidth/stroke.offsetWidth,
     1.1+roller.offsetHeight/paint.clientHeight)
   timeline.fromTo('.stroke',{yPercent:()=>18*roller.offsetHeight/stroke.offsetHeight},
     {yPercent:()=>-100*Math.max((mobile && paint.clientWidth/paint.clientHeight<.465?1.1:1.23)*paint.clientHeight,roller.offsetHeight+.4*paint.clientHeight)/stroke.offsetHeight,duration:1.63,ease:'power1.inOut'},4.14)
     .fromTo(paint,{scale:1},{scale:cover,duration:.77,ease:'power2.inOut'},4.99)
 }
 timeline.set('#concept',{autoAlpha:1},5.65)
 .from('#concept h2',{opacity:0,yPercent:15*motion,scale:1-.15*motion,duration:.65},5.71)
 .from('#concept strong',{opacity:0,yPercent:14*motion,duration:.5},5.95)
 .from('#concept p',{opacity:0,y:30*motion,duration:.52},6.29)
 .to({},{duration:.24},6.81)
})

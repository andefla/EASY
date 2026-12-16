;(()=>{
 const root=document.querySelector('#journey')
 const screen=root.firstElementChild
 function add(parent,tag,cls,html=''){
   const el=document.createElement(tag)
   el.className=cls
   el.innerHTML=html
   parent.append(el)
   return el
 }
 function photo(parent,item){
   return add(parent,'div','prop '+item,'<img loading="lazy" alt="" src="assets/web/'+item+'.webp">')
 }
 const bridge=add(screen,'div','bridge')
 const invitation=add(bridge,'p','invitation','Compartir lo que sabemos, aprender de los demás y hacer realidad nuestros proyectos <em>con la ayuda adecuada.</em>')
 const question=add(bridge,'p','question','Cuatro maneras de acompañar a los colombianos en sus proyectos.')
 const word=add(bridge,'div','word')
 const letters=pillars.map(({name})=>add(word,'div','letter','<span>'+name[0]+'</span>'+name))
 const edges=['brocha','planta','flexometro'].map(item=>photo(bridge,item))
 const chapters=pillars.map(({name,campaign,props,scenes},i)=>{
   const panel=add(screen,'article','chapter '+(i%2?'sun':''))
   const glyph=add(panel,'div','glyph',name[0])
   glyph.setAttribute('aria-hidden','true')
   const mark=add(panel,'h2','mark',name+(campaign?' <small>· '+campaign+'</small>':''))
   const floats=props.map(item=>photo(panel,item))
   const steps=scenes.map(({item,title,text,lead,art},j)=>{
     const id=name[0]+String(j).padStart(2,'0')
     const step=add(panel,'div','step')
     step.id=id
     const copy=add(step,'div','message')
     if(j)add(copy,'div','number','0'+j+' <span>/ 0'+(scenes.length-1)+'</span>')
     add(copy,'h3',title.length>47?'long':'',title)
     if(lead)add(copy,'p','lead',lead)
     add(copy,'p','body',text)
     const focus=add(panel,'div','focus')
     const product=photo(focus,item)
     if(art?.src){
       const img=add(focus,'img','montage')
       img.alt=art.alt||''
       img.loading='lazy'
       img.onload=()=>product.hidden=true
       img.onerror=()=>{img.hidden=true; product.hidden=false}
       img.src=art.src
     }
     return {step,copy,focus,art,item}
   })
   return {panel,glyph,mark,floats,steps}
 })
 const end=add(screen,'div','finale')
 const close=add(end,'div','closing','<h2>Hagámoslo<strong>EASY.</strong></h2><p>Los grandes cambios empiezan con una idea.<br>Hagámosla realidad juntos.</p><div class="brand">EASY × PRISA MEDIA</div>')
 const last=['easydoro','rodillo-frontal','pintura','taladro'].map(item=>photo(end,item))

 gsap.matchMedia().add({portrait:'(max-aspect-ratio:1/1)',reduce:'(prefers-reduced-motion:reduce)',all:'all'},({conditions:{portrait,reduce}})=>{
   const m=reduce?0:1
   const t=gsap.timeline({paused:true,defaults:{ease:'power2.inOut'}})
   const enter=(target,at,distance=30,duration=.52)=>t.from(target,{autoAlpha:0,yPercent:distance*m,duration},at)
   const leave=(target,at,distance=-30)=>t.to(target,{autoAlpha:0,yPercent:distance*m,duration:.48},at)
   function reveal(panel,at){
     if(reduce)t.from(panel,{opacity:0,duration:.45},at)
     else t.fromTo(panel,{clipPath:'circle(0% at 50% 103%)'},{clipPath:'circle(160% at 50% 103%)',duration:1,ease:'power2.inOut'},at)
   }
   leave(invitation,.55)
   enter(question,.87)
   letters.forEach((el,i)=>{
     enter(el,1+i*.18,65,.68)
     enter(el.firstChild,1.12+i*.18,12)
   })
   edges.forEach((el,i)=>{
     t.fromTo(el,{rotation:-12,yPercent:m*(i+1)*24},{rotation:-12+18*m,yPercent:-45*m,duration:3.1,ease:'none'},0)
     leave(el,2.72,-120)
   })
   leave(word,2.93,-38)
   leave(question,2.85)
   let cursor=2.95
   chapters.forEach(({panel,glyph,mark,floats,steps},i)=>{
     const direction=i%2?-1:1
     const start=cursor
     const stride=1.64
     const duration=steps.length*stride
     reveal(panel,start)
     enter(mark,start+.43)
     t.fromTo(glyph,{xPercent:direction*18*m,yPercent:14*m,scale:1-.18*m},
       {xPercent:-direction*5*m,yPercent:-15*m,scale:1+.23*m,duration,ease:'none'},start)
     floats.forEach((el,k)=>{
       const speed=k?1.12:.75
       t.fromTo(el,{rotation:-14,yPercent:50*m*speed,xPercent:-direction*20*m},
         {rotation:-14+34*m,yPercent:-55*m*speed,xPercent:direction*30*m*speed,duration,ease:'none'},start)
       enter(el.firstChild,start+.35+k*.14,36)
       leave(el.firstChild,start+duration-.16,-80)
     })
     steps.forEach(({step,copy,focus,art,item},j)=>{
       const at=start+j*stride+(j?0:.24)
       const until=start+(j+1)*stride
       // Mantener el mismo protagonista entre escenas consecutivas.
       const repeated=other=>other && !other.art && !art && other.item===item
       const carry=repeated(steps[j+1])
       const exit=until+(carry?stride:0)
       const img=focus.querySelector('.montage')
       const cfg={x:50,y:50,width:100,depth:3,angle:0,travel:52,...art,...(portrait?art?.mobile:{})}
       if(img)gsap.set(img,{left:cfg.x+'%',top:cfg.y+'%',width:cfg.width+'%',xPercent:-50,yPercent:-50,rotation:cfg.angle})
       gsap.set(focus,{zIndex:cfg.depth})
       const tilt=item==='easydoro'||img?0:direction*(j%2?7:-6)
       t.fromTo(step,{autoAlpha:0},{autoAlpha:1,duration:.36},at)
       t.from(copy,{autoAlpha:0,y:()=>m*copy.offsetHeight*.23,duration:.49},at)
       t.to(copy,{autoAlpha:0,y:()=>-m*copy.offsetHeight*.19,duration:.43},until-.21)
       t.to(step,{autoAlpha:0,duration:.41},until-.11)
       if(repeated(steps[j-1])){focus.hidden=true;return}
       t.fromTo(focus,{autoAlpha:0,xPercent:direction*cfg.travel*m,yPercent:26*m,scale:1-.32*m,rotation:tilt-14*m},
         {autoAlpha:1,xPercent:0,yPercent:0,scale:1,rotation:tilt,duration:.63},at)
       t.to(focus,{yPercent:-7*m,rotation:tilt+4*m,scale:1+.045*m,duration:exit-at-.82,ease:'none'},at+.63)
       t.to(focus,{autoAlpha:0,xPercent:direction*30*m,yPercent:-65*m,rotation:tilt+20*m,duration:.55},exit-.19)
     })
     cursor+=duration
   })
   reveal(end,cursor)
   enter(close,cursor+.32,20,.74)
   last.forEach((el,i)=>{
     t.fromTo(el,{autoAlpha:0,xPercent:(i%2?1:-1)*90*m,yPercent:55*m,rotation:0,scale:1-.4*m},
     {autoAlpha:1,xPercent:0,yPercent:0,rotation:[-6,16,9,-15][i],scale:1,duration:1.04},cursor+.17+i*.09)
   })
   t.to({},{duration:.38},cursor+1.5)
   root.style.height=(100+Math.round(t.duration()*(portrait?65:73)))+'svh'
   ScrollTrigger.create({trigger:root,start:'top top',end:'bottom bottom',animation:t,scrub:true,invalidateOnRefresh:true})
 })
})()

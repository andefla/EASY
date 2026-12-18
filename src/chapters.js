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
 const runway=add(screen,'div','runway')
 const bridge=add(runway,'div','bridge')
 const invitation=add(bridge,'p','invitation','Compartir lo que sabemos, aprender de los demás y hacer realidad nuestros proyectos <em>con la ayuda adecuada.</em>')
 const question=add(bridge,'p','question','Cuatro maneras de acompañar a los colombianos en sus proyectos.')
 const word=add(bridge,'div','word')
 const letters=pillars.map(({name,label=name})=>add(word,'div','letter','<span><img src="assets/web/easy-'+name[0]+'.webp" alt="'+name[0]+'"></span>'+label))
 const edges=['brocha','planta','flexometro'].map(item=>photo(bridge,item))
 const chapters=pillars.map(({name,title,text,actions,props,method,hero,fan,casa},i)=>{
   const panel=add(screen,'article','chapter '+(i%2?'sun':''))
   panel.id=name[0]
   const glyph=add(add(panel,'div','glyph'),'div','letter-plane',name[0])
   glyph.setAttribute('aria-hidden','true')
   const floats=props.map(item=>photo(panel,item))
   const planes=[fan||hero,casa].filter(Boolean).map((data,k)=>{
     const el=add(panel,'div',k?'scene-art secondary':'scene-art')
     const img=add(add(el,'div','motion'),'img','')
     img.alt=data.alt||''
     img.loading='lazy'
     img.src='assets/web/'+data.item+'.webp'
     return {el,data,motion:img.parentElement}
   })
   const copy=add(panel,'div','chapter-copy')
   const mark=add(copy,'h2','mark',name)
   const lead=add(copy,'div','strategy')
   add(lead,'h3','',title)
   add(lead,'p','',text)
   const rows=actions.map(([heading,description])=>{
     const row=add(copy,'div','action')
     add(row,'h4','',heading)
     add(row,'p','',description)
     return row
   })
   if(method){
     const line=add(panel,'p','method',method.join(' · '))
     add(line,'small','','Datos de movilidad y afinidades tratados de forma autorizada y agregada.')
   }
   return {panel,glyph,mark,lead,rows,floats,planes}
 })
 const end=add(screen,'div','finale')
 const close=add(end,'div','closing','<h2>HAGÁMOSLO<strong class="wordmark"><img src="assets/web/easy-word.webp" width="1356" height="454" alt="EASY"></strong></h2><p>Los grandes cambios empiezan con una idea.<br>Hagámosla realidad juntos.</p>')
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
   // En vertical la altura del texto determina el recorrido de cada capítulo.
   function configure({el,data}){
     const cfg={tilt:0,depth:3,travel:12,...data,...(portrait?data.mobile:{})}
     gsap.set(el,{zIndex:cfg.depth})
     gsap.set(el.firstChild,{rotation:cfg.tilt})
     for(const key of ['width','x','y']){
       if(cfg[key]!=null)gsap.set(el,{['--'+key]:cfg[key]+'%'})
     }
     return cfg.travel*m
   }
   if(portrait){
     root.style.height='auto'
     ScrollTrigger.create({trigger:runway,start:'top top',end:'bottom bottom',animation:t,scrub:true})
     chapters.forEach(({panel,glyph,floats,planes,rows})=>{
       const scroll={trigger:panel,start:'top bottom',end:'bottom top',scrub:true}
       if(m){
         gsap.fromTo(glyph,{yPercent:12},{yPercent:-26,scale:1.2,scrollTrigger:scroll})
         if(floats.length)gsap.fromTo(floats,{rotation:-16,yPercent:44},{rotation:18,yPercent:-90,scrollTrigger:scroll})
         rows.forEach(row=>gsap.from(row,{opacity:0,y:18,scrollTrigger:{trigger:row,start:'top 99%',end:'top 80%',scrub:true}}))
       }
       planes.forEach(plane=>{
         const travel=configure(plane)
         if(m)gsap.fromTo(plane.motion,{yPercent:travel},{yPercent:0,scrollTrigger:{trigger:panel,start:'top bottom',end:'top top',scrub:true}})
       })
     })
     if(m){
       for(const el of [...chapters.map(c=>c.panel),end]){
         gsap.fromTo(el,{clipPath:'circle(0% at 50% 0%)'},{clipPath:'circle(160% at 50% 0%)',scrollTrigger:{trigger:el,start:'top bottom',end:'top 66%',scrub:true}})
       }
       gsap.from(close,{opacity:0,y:42,scrollTrigger:{trigger:end,start:'top 78%',end:'top 20%',scrub:true}})
       gsap.from(last,{scale:.6,y:65,rotation:14,scrollTrigger:{trigger:end,start:'top bottom',end:'top top',scrub:true}})
     }
     return
   }
   leave(word,2.93,-38)
   leave(question,2.85)
   let cursor=2.95
   chapters.forEach(({panel,glyph,mark,lead,rows,planes,floats},i)=>{
     const direction=i%2?-1:1
     const start=cursor
     const duration=i===2?2.6:2.4
     reveal(panel,start)
     enter(mark,start+.30,24,.42)
     enter(lead,start+.36,14,.46)
     rows.forEach((row,j)=>enter(row,start+.48+j*.08,20,.42))
     t.fromTo(glyph,{xPercent:direction*18*m,yPercent:14*m,scale:1-.18*m},
       {xPercent:-direction*5*m,yPercent:-15*m,scale:1+.23*m,duration,ease:'none'},start)
     floats.forEach((el,k)=>{
       const speed=k?.6:.75
       t.fromTo(el,{rotation:-14,yPercent:50*m*speed,xPercent:-direction*20*m},
         {rotation:-14+34*m,yPercent:-55*m*speed,xPercent:direction*24*m*speed,duration,ease:'none'},start)
       enter(el.firstChild,start+.35+k*.14,36)
       leave(el.firstChild,start+duration-.16,-80)
     })
     planes.forEach(plane=>{
       const travel=configure(plane)
       t.fromTo(plane.motion,{autoAlpha:0,xPercent:direction*travel*1.7,yPercent:travel},
         {autoAlpha:1,xPercent:0,yPercent:0,duration:.65},start+.23)
       t.to(plane.motion,{yPercent:-travel*.45,scale:1+travel*.004,duration:duration-.88,ease:'none'},start+.88)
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
   root.style.height=(100+Math.round(t.duration()*73))+'svh'
   ScrollTrigger.create({trigger:root,start:'top top',end:'bottom bottom',animation:t,scrub:true,invalidateOnRefresh:true})
 })
})()

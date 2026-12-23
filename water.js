// Water coordinates follow the original 900 × 507 landscape, including the mobile crop.
const seaSurface=(()=>{
const out=document.querySelector('#surf'),g=out.getContext('2d'),base=new Image(),boat=document.querySelector('#boat')
const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
const coast=new Path2D('M0 322L0 301L26 298L46 280L52 254L83 228L130 241L147 264L178 250L198 270L175 304L216 309L216 327L156 325L111 337L58 336Z M146 405L187 389L210 373L223 374L216 342L267 330L289 295L315 311L351 286L404 330L398 370L451 391L451 409L388 404L330 430L303 437L190 423L195 407Z M394 302L431 284L473 232L505 245L539 231L577 267L568 289L609 300L609 313L544 306L498 313Z M608 387L658 360L677 369L712 313L753 333L795 296L862 333L850 378L889 405L847 410L864 423L798 440L731 432L764 422L712 406L637 423L637 401L683 398Z M660 262L709 221L900 202L900 286L814 284L749 277Z')
let data,buf,points,near,shine,depth,sw,sh,ox,oy,w,h,top,previous,trail=[],ripples=[]
const wave=new Float32Array(4096);for(let i=0;i<4096;i++)wave[i]=Math.sin(i*Math.PI/2048)
const sin=a=>wave[a&4095]
function setup(){
 if(!base.naturalWidth)return
 const width=out.clientWidth,height=out.clientHeight,mobile=matchMedia('(max-aspect-ratio:11/10),(max-width:820px)').matches
 const scale=Math.max(width/900,height/507)
 sw=mobile?900*scale:width;sh=mobile?507*scale:height;ox=(width-sw)*(document.body.classList.contains("scenic")?.68:.86);oy=(height-sh)/2
 const r=Math.min(1.35,1160/sw);w=out.width=Math.round(width*r);h=out.height=Math.round(height*r)
 top=Math.max(0,Math.floor((oy+sh*.43)*r));const H=h-top,src=make(w,H),mask=make(w,H)
 src.drawImage(base,ox*r,oy*r-top,sw*r,sh*r);data=src.getImageData(0,0,w,H).data
 mask.setTransform(sw*r/900,0,0,sh*r/507,ox*r,oy*r-top);mask.fill(coast)
 const soft=make(w,H);soft.filter='blur(7px)';soft.drawImage(mask.canvas,0,0)
 const blur=soft.getImageData(0,0,w,H).data,solid=mask.getImageData(0,0,w,H).data
 buf=g.createImageData(w,H);points=new Float32Array(w*H);near=new Float32Array(w*H);shine=new Float32Array(w*H);depth=new Float32Array(H)
 for(let j=0;j<H;j++){
 const z=depth[j]=Math.max(0,((j+top-oy*r)/(sh*r)-.43)/.57)
 for(let i=0;i<w;i++){
 const k=j*w+i,x=(i-ox*r)/(sw*r)
 points[k]=x*900;near[k]=blur[4*k+3]/255
 shine[k]=Math.exp(-Math.pow((x-.653)/(.038+.085*z),2))
 buf.data[4*k+3]=solid[4*k+3]?0:Math.min(215,2400*z)*(1-near[k]*1.3)
 }}
 previous=null;trail=[];const glow=document.querySelector("#glow");glow.style.left=ox+sw*.653+"px";glow.style.top=oy+sh*.376+"px";const lamp=document.querySelector("#beam");lamp.style.left=ox+sw*.859+"px";lamp.style.top=oy+sh*.212+"px"
}
base.onload=setup;base.src='ocean.webp';window.addEventListener('resize',setup)
document.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,dialog')||document.body.classList.contains('still'))return
 const x=e.clientX,y=e.clientY-out.getBoundingClientRect().top;if(y>oy+.45*sh&&y<out.clientHeight&&!g.isPointInPath(coast,(x-ox)*900/sw,(y-oy)*507/sh))ripples.push({x,y,t:performance.now()/1000})})
function draw(t,ctx){
 if(!buf)return
 const dst=buf.data,sz=buf.height,px=sw/900*w/out.clientWidth
 for(let j=0;j<sz;j++){
 const z=depth[j],d=1/(.18+.82*z),v=19400*d,amp=.17+z*z,spread=(.7+z)*px
 for(let k=j*w,end=k+w;k<end;k++){
 const n=k*4;if(!dst[n+3])continue
 const x=(points[k]-450)*d
 // Directional swell and shorter, faster-moving wind waves in perspective.
 const a=sin(v+x*8+t*1120),b=sin(v*1.71-x*15+t*1480+440*a)
 const c=sin(v*3.27+x*32+t*2100+660*b),s=sin(v*6.6-x*61+t*2920+720*c)
 const slope=.44*a+.32*b+.23*c+.15*s
 const dy=Math.round(spread*(slope*4.8+c*1.4)),dx=Math.round(spread*(b*1.9+s))
 const p=k+dy*w+dx,m=p>=0&&p<sz*w&&dst[p*4+3]?p*4:n
 const bright=Math.max(0,(slope-.31)*1.75),flash=bright*bright*bright
 const f=near[k],breakers=Math.max(0,sin(f*6100-t*1450+530*b+250*s)-.38)*Math.min(1,9*f)
 const foam=breakers*225*(((points[k]<219&&z>.36)||(points[k]>610&&z>.76)||(points[k]>220&&points[k]<450&&z>.67)||(points[k]>450&&points[k]<610&&z>.29)||(points[k]>660&&z>.2&&z<.32))?1:0)+flash*amp*24
 const sun=shine[k]*(flash*183+Math.max(0,c*s)*56),light=.94+.18*slope+.08*c
 dst[n]=data[m]*light+sun+foam;dst[n+1]=data[m+1]*light+.82*sun+foam+amp*bright*18;dst[n+2]=data[m+2]*light+.46*sun+foam+amp*bright*22
 }}
 g.putImageData(buf,0,top)
 const box=boat.getBoundingClientRect(),x=box.left+box.width*.5,y=box.top+box.height*.87-out.getBoundingClientRect().top
 if(previous&&Math.hypot(x-previous.x,y-previous.y)>1)trail.push({x,y,t})
 previous={x,y};trail=trail.filter(p=>t-p.t<1.1);ripples=ripples.filter(p=>t-p.t<1.8)
 ctx.save();ctx.lineWidth=1.3
 for(const p of [...trail,...ripples,{x,y,t:t-(t%2)/2}]){
 let age=Math.max(0,t-p.t),tap=ripples.includes(p),radius=tap?age*70:box.width*(.28+age*.43)
 ctx.strokeStyle='rgba(208,255,255,'+Math.max(0,.64*(1-age/(tap?1.8:1.1)))+')'
 for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(p.x,p.y,radius*(1+i*.27),radius*(tap?.34:.16)*(1+i*.27),0,0,Math.PI*2);ctx.stroke()}
 }
 ctx.restore()
}
return draw
})()

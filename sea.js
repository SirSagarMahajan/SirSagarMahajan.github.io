const items=[
['Data Visualization','dv',14,70,'M3 3v18h18M8 16V9m5 7V4m5 12v-5'],
['Software Testing & Quality Assurance','stqa',34,84,'M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6','STQA'],
['Data Structures & Algorithms','dsa',56,65,'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4','Data Structures'],
['Software Engineering','se',81,84,'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18'],
['Full Stack Development','fs',0,0,'M2 4h20v16H2zM2 9h20M6 6h1']];
const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+d+'"/></svg>';
const islands=['Coral Island','Pearl Island','Sapphire Island','Emerald Island','Ruby Island'];
const option=([title,k,x,y,d,short],i,map)=>'<button class="'+(map?'pin':'row')+'" style="--x:'+x+'%;--y:'+y+'%" aria-label="'+islands[i]+' · '+title+'" onclick="visit('+i+','+map+')">'+(map?"<i></i>":"")+icon(d)+'<strong>'+islands[i]+'<small>'+(map&&short||title)+'</small></strong>'+'<span>›</span></button>';
$('#map').innerHTML=items.slice(0,4).map((a,i)=>option(a,i,true)).join('');
function show(tag,title,html){saveView(tag);panel.classList.remove("faculty","ytPanel");$('#tag').textContent=tag;$('#title').textContent=title;content.innerHTML=html;if(!panel.open)panel.showModal();panel.scrollTop=0;$('#close').focus({preventScroll:true})}
function library(){show('Sagarverse','Student library',items.map((a,i)=>option(a,i,false)).join('')+'<p>'+link('Practice Lab ↗',site+'learn.html')+' '+link('Campus tools ↗',site+'campus.html')+'</p>')}
let timer;
function visit(i,map){
 clearTimeout(timer);const [name,k,x,y]=items[i];
 if(map&&!paused){$('#boat').style.left=x+(x<50?11:-12)+'%';$('#boat').style.top=y-2+'%'}
 const enter=()=>{if(k!=='fs')window.smAnalytics?.('subject-'+k,name);if(k==='fs'){
 show(islands[i],name,'<p>Edit the HTML and run your page.</p><textarea aria-label="HTML editor">&lt;h1 style="color:teal"&gt;Hello, ocean!&lt;/h1&gt;</textarea><button id=run>Run page</button><iframe title="HTML result" sandbox=""></iframe>');$('#run').onclick=()=>$('iframe').srcdoc=$('textarea').value;$('#run').click()
 }else show(islands[i]+[' · 23UAIOEL2401A',' · 23UAIOEL3602X','',''][i],name,course(k)+courseVideos(k))
 };if(map&&!paused)timer=setTimeout(enter,800);else enter()
}
panel.addEventListener('click',e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}});
panel.addEventListener('close',()=>{$('#boat').removeAttribute('style')});
document.addEventListener('click',e=>{if(!e.target.closest('.pin'))clearTimeout(timer)},true);
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches,frame,last=0;
const cv=$('#wildlife'),ctx=cv.getContext('2d');
function resize(){cv.width=cv.clientWidth;cv.height=cv.clientHeight}resize();window.onresize=resize;
function animate(ms){
 if(paused)return;frame=requestAnimationFrame(animate);if(ms-last<34||panel.open)return;last=ms;
 const t=ms/1000,w=cv.width,h=cv.height;ctx.clearRect(0,0,w,h);
 seaSurface(t,ctx);
 const a=t%16;if(a>4&&a<5.4){
 const u=(a-4)/1.4;ctx.save();ctx.translate(w*(w>700?.43+.15*u:.09+.23*u),h*(.85-.115*Math.sin(Math.PI*u)));ctx.rotate((u-.5)*2.6);ctx.scale(Math.max(.63,w/1350),Math.max(.63,w/1350));ctx.fillStyle='#10405a';ctx.strokeStyle='#86babb';ctx.beginPath();ctx.moveTo(-30,8);ctx.bezierCurveTo(-20,0,-14,-7,-5,-9);ctx.lineTo(-8,-16);ctx.quadraticCurveTo(0,-15,4,-10);ctx.quadraticCurveTo(19,-10,23,-4);ctx.lineTo(31,-2);ctx.quadraticCurveTo(29,2,13,1);ctx.lineTo(3,8);ctx.lineTo(4,1);ctx.quadraticCurveTo(-15,0,-28,10);ctx.lineTo(-24,16);ctx.lineTo(-40,10);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
}
function motion(){cancelAnimationFrame(frame);document.body.classList.toggle('still',paused);$('#motion').textContent=paused?'▶':'Ⅱ';$('#motion').setAttribute('aria-label',paused?'Resume motion':'Pause motion');if(!paused)frame=requestAnimationFrame(animate)}
motion();$('#motion').onclick=()=>{paused=!paused;motion()};
let audio;
$('#sound').onclick=async()=>{
 if(!audio){audio=new AudioContext();let buf=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate),data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 for(let i=0;i<2;i++){let s=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain(),l=audio.createOscillator(),depth=audio.createGain();s.buffer=buf;s.loop=true;s.playbackRate.value=1+i*.27;f.type='lowpass';f.frequency.value=i?1200:420;g.gain.value=i?.04:.15;depth.gain.value=g.gain.value*.82;l.frequency.value=i?.16:.092;l.connect(depth).connect(g.gain);s.connect(f).connect(g).connect(audio.destination);s.start();l.start()}}
 const on=$('#sound').getAttribute('aria-pressed')==='false';if(on)await audio.resume();else await audio.suspend();$('#sound').setAttribute('aria-pressed',on);$('#sound b').textContent=on?'On':'Off'
}
const scenic=$('#view')
function viewMode(){
 const on=document.body.classList.toggle('scenic');for(const el of document.querySelectorAll('header,#map,.intro,#all,.discover'))el.inert=on
 scenic.setAttribute('aria-pressed',on);scenic.setAttribute('aria-label',on?'Exit scenic view':'Scenic view')
 scenic.querySelector('span').textContent=on?'Back to library':'Scenic view'
 scenic.querySelector('path').setAttribute('d',on?'M4 4L20 20M4 20L20 4':'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15')
 window.dispatchEvent(new Event('resize'))
}
scenic.onclick=viewMode;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('scenic'))viewMode()})
for(let i=0;i<5;i++){
 const bird=document.createElement('div');bird.className='gull';bird.style.cssText='--s:'+(11+i*2)+'px;--delay:'+(-6-i*.81)+'s;top:'+[12,16,14,11,16][i]+'%;'
 $('.scene').append(bird)
}

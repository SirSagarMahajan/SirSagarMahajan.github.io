const views=[],previousButton=$('#previous')
function saveView(tag){
 if(panel.open&&!(tag==='Faculty'&&panel.classList.contains('faculty'))){
  const state={title:$('#title').textContent,tag:$('#tag').textContent,style:panel.className,scroll:panel.scrollTop,focus:document.activeElement,nodes:[...content.childNodes]}
  views.push(state)
 }
 previousButton.hidden=!views.length
 panel.classList.remove('inside')
}
function goBack(){
 const state=views.pop()
 if(!state){panel.close();return}
 content.replaceChildren(...state.nodes)
 $('#title').textContent=state.title;$('#tag').textContent=state.tag
 panel.className=state.style;previousButton.hidden=!views.length
 if(state.focus?.isConnected)state.focus.focus({preventScroll:true})
 panel.scrollTop=state.scroll
}
panel.addEventListener('cancel',e=>{if(views.length){e.preventDefault();goBack()}})
panel.addEventListener('close',()=>{views.length=0;content.replaceChildren();previousButton.hidden=true})
async function copyValue(button,value){
 const old=button.textContent
 try{await navigator.clipboard.writeText(value);button.textContent='Copied';setTimeout(()=>button.textContent=old,1600)}
 catch{const field=document.createElement('textarea');field.readOnly=true;field.value=value;field.setAttribute('aria-label','Select and copy');button.after(field);field.select()}
}
const choice=(name,action)=>'<button class="row" onclick="'+action+'">'+name+'<span>›</span></button>'
function inner(title,html,tag='Sagarverse'){
 show(tag,title,html);panel.classList.add('inside')
}
function inside(i){
 const [name,url]=socials[i]
 const copy='<button class="action" onclick="copyValue(this,socials['+i+'][1])">Copy '+(i===4?'search':'profile')+' link</button>'
 if(i===0)return channelView()
 if(i===1)return inner('GitHub','<p>SirSagarMahajan · Teaching repositories</p>'+items.slice(0,4).map(([title,key],j)=>choice(title,'visit('+j+',false)')+'<button class="copyRepo" onclick="copyValue(this,this.dataset.url)" data-url="https://github.com/SirSagarMahajan/'+publicCourseRepos[key]+'">Copy repository link</button>').join('')+'<p>'+copy+'</p>')
 if(i>=2&&i<=5){
  const info=['ResearchGate · Sagar Mahajan','Google Scholar · Sagar Mahajan','Search by last name Mahajan and first name Sagar. A personal Scopus ID has not been confirmed.','ORCID · 0000-0003-1757-1187'][i-2]
  inner(name,'<p>'+info+'</p>'+copy+'<h3>Selected publications from the faculty CV</h3><div id="bio"></div>','Research')
  const papers=$('#faculty1').content.querySelector('#works').cloneNode(true)
  papers.querySelectorAll('a').forEach(a=>a.replaceWith(a.textContent))
  $('#bio').append(papers);return
 }
 if(i===6){
  inner('LinkedIn','<p>Sagar Mahajan · Assistant Professor<br>Pune, India</p>'+copy+'<div id="bio"></div>','Professional profile')
  $('#bio').append($('#faculty0').content.cloneNode(true));return
 }
 if(i===7)return inner('Email','<p>Contact Sagar Mahajan</p><p class="address">sirsagarmahajan@gmail.com</p><button class="action" onclick="copyValue(this,socials[7][1].slice(7))">Copy email address</button><label for="draft">Draft a message</label><textarea id="draft" placeholder="Write your message here…"></textarea><button class="action" onclick="copyValue(this,document.getElementById(\'draft\').value)">Copy message</button><p>This draft stays on this page. Send it using your email app.</p>')
 if(i===8)return inner('Academic CV','<div class="cvTools"><a class="action" href="Sagar-Mahajan-CV.pdf" download>Download PDF</a><button class="action" onclick="zoomCV(this)">Zoom in</button></div><div class="pages"><img src="cv-1.webp" alt="Academic CV page 1 of 2"><img src="cv-2.webp" alt="Academic CV page 2 of 2"></div>','Sagar Mahajan')
 if(i===9)return inner('Faculty website','<p>Sagar Mahajan · Teaching and research</p>'+choice('Career and education','profile(0)')+choice('Research and publications','profile(1)')+choice('Achievements and training','profile(2)')+choice('Student library','library()')+choice('Video lessons','channelView()')+choice('Academic CV','inside(8)')+choice('Contact','inside(7)')+copy)
}
function zoomCV(b){b.textContent=$('.pages').classList.toggle('zoomed')?'Fit width':'Zoom in'}
function playLesson(id){
 const v=videos.find(x=>x[2]===id);if(!v)return
 inner(v[1],'<iframe sandbox="allow-scripts allow-same-origin allow-presentation" class="lesson" title="YouTube lesson" src="https://www.youtube.com/embed/'+id+'?playsinline=1" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe><p>Sir Sagar Mahajan · '+v[0]+'</p><button class="action" onclick="copyValue(this,this.dataset.url)" data-url="https://www.youtube.com/watch?v='+id+'">Copy video link</button> <button class="action" onclick="retryPlayer()">Retry player</button>','YouTube')
}

function retryPlayer(){
 const player=$('.lesson'),u=new URL(player.src)
 u.hostname=u.hostname==='www.youtube.com'?'www.youtube-nocookie.com':'www.youtube.com'
 player.src=u.href
}
document.addEventListener('click',e=>{if(e.target.closest('a[download][href*=CV]'))window.smAnalytics?.('cv-download','Academic CV')})

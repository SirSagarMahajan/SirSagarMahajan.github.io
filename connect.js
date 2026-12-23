const channel='https://www.youtube.com/@SirSagarMahajan'
const socials=[
['YouTube',channel,'▶','#ff4343'],
['GitHub','https://github.com/SirSagarMahajan','GH','#e4edff'],
['ResearchGate','https://www.researchgate.net/profile/Sagar-Mahajan-9','Rᴳ','#5af3cf'],
['Google Scholar','https://scholar.google.com/citations?hl=hi&user=Arzo7kkAAAAJ','G','#9bc9ff'],
['Scopus Author Search','https://www.scopus.com/freelookup/form/author.uri','Sc','#ffc078'],
['ORCID','https://orcid.org/0000-0003-1757-1187','iD','#b5e969'],
['LinkedIn','https://www.linkedin.com/in/profsagarmahajan/','in','#70ceff'],
['Email','mailto:sirsagarmahajan@gmail.com','@','#ffdf9b'],
['Academic CV · PDF','https://sirsagarmahajan.github.io/sagar-cv-v2.pdf','CV','#ffdc94'],
['Faculty website','https://sirsagarmahajan.github.io/faculty.html','↗','#8bf0db']]
const videos=[
['Data Structures','Linked List in Marathi','oT34XziQ9Ek','dsa'],
['Software Testing','Testing Principles','bD7_ESt0dR0','stqa'],
['Software Engineering','Unit 1 · Introduction to Software Engineering','JNM-VcS89eA','se'],
['Software Engineering','Unit 2 · Requirement Analysis in Marathi','x76l_XQgmmU','se'],
['Software Engineering','Unit 3 · Software Design in Marathi','RQCy5fT2uv0','se'],
['Software Engineering','Unit 4 · Software Testing & Quality Assurance','XTGlQ4EGqNo','stqa'],
['Software Engineering','Unit 5 · Project Management and Estimation','bXwMmy0r1jg','se'],
['Software Engineering','एका दिवसात अभ्यास · Revision','8hbBVnZvP0w','se'],
['Python','Experiment 1 · Python Basics','omP_iiXUJ9M','lab'],
['Python','Experiment 2 · Operators in Python','Nb6vTxJ7DzM','lab'],
['Quantum Computing','Experiment 3 · Python and Qiskit','lhlwWHkckhc','lab'],
['Quantum Computing','Experiment 4 · Linear Algebra Operations','zZWO1tqtQEs','lab']]
const playMark='<svg aria-hidden="true" viewBox="0 0 32 23" width="25"><rect width="32" height="23" rx="6" fill="#f21b31"/><path d="M13 6l9 5.5-9 5.5Z" fill="white"/></svg>'
function socialGrid(research=false){
 return '<div class="socialGrid">'+socials.map(([n,url,mark,c],i)=>research===(i>=2&&i<=5)?'<button type="button" onclick="inside('+i+')" aria-label="'+n+'"><b aria-hidden="true" style="--tone:'+c+'">'+mark+'</b>'+n+'<span aria-hidden="true">›</span></button>':'').join('')+'</div>'
}
function watchList(entries){
 return entries.map(([subject,name,id])=>'<button class="watch" data-video="'+id+'" onclick="playLesson(this.dataset.video)">'+playMark+'<span><small>'+subject+'</small>'+name+'</span>›</button>').join('')
}
function courseVideos(key){
 const list=videos.filter(v=>v[3]===key)
 return (list.length?'<h3>Watch with Sagar Sir</h3>'+watchList(list):'')+'<button class="ytLink" onclick="channelView()">'+playMark+' Explore all videos</button>'
}
function promo(){
 return '<div class="bannerYT"><img src="channel.webp" alt="Sir Sagar Mahajan on YouTube"></div><div class="channelBar"><span>@SirSagarMahajan</span><button class="sub" onclick="copyValue(this,channel)">Copy channel link</button></div>'
}
function channelView(){
 show('YouTube · Video library','Learn with Sagar Sir',promo()+'<div id="videoFilters">'+['All','Data Structures','Testing','Software Engineering','Python & Quantum'].map((name,i)=>'<button onclick="filterVideos('+i+')">'+name+'</button>').join('')+'</div><div id="videoList"></div>')
 panel.classList.add('ytPanel');filterVideos(0)
}
function filterVideos(i){
 const keys=['','dsa','stqa','se','lab']
 document.querySelectorAll('#videoFilters button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('#videoList').innerHTML=watchList(videos.filter(v=>!i||v[3]===keys[i]||i===3&&v[0]==='Software Engineering'))
}
document.querySelector('.discover').innerHTML='<button class="ytCTA" onclick="channelView()">'+playMark+' YouTube lessons</button><button onclick="profile(0)">Profiles & CV <span>›</span></button>'

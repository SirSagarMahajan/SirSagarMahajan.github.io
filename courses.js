const publicCourseRepos={dv:'23UAIOEL2401X-Data-Visualization',stqa:'23UAIOEL3602X-STQA',dsa:'DSA-for-Mechanical',se:'Software-Engineering-'};
const directFile=path=>/\.(pptx?|pdf|c)$/i.test(path);
function courseLink(key,path,handler){

 return 'https://raw.githubusercontent.com/SirSagarMahajan/'+publicCourseRepos[key]+'/main/'+path.split('/').map(encodeURIComponent).join('/')
}
document.addEventListener('click',async event=>{
 const a=event.target.closest('a');if(!a||!a.href.startsWith('https://raw.githubusercontent.com/SirSagarMahajan/')||!directFile(a.href)||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();if(a.dataset.loading)return;
 const name=decodeURIComponent(a.href.split('/').pop()),old=a.textContent;
 a.dataset.loading='yes';a.textContent='Loading…';a.setAttribute('aria-busy','true');
 const line=a.closest('.line,.unit')||a.parentElement;
 line.querySelector('.retryFile')?.remove();
 try{
 const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),90000);
 let file;
 try{const res=await fetch(a.href,{credentials:'omit',signal:abort.signal});if(!res.ok)throw Error();file=await res.blob()}finally{clearTimeout(timeout)}
 const bytes=new Uint8Array(await file.slice(0,5).arrayBuffer());
 if(!file.size||!(/\.c$/i.test(name)||bytes[0]===37&&bytes[1]===80||bytes[0]===80&&bytes[1]===75||bytes[0]===208&&bytes[1]===207))throw Error();
 const temp=document.createElement('a');temp.href=URL.createObjectURL(file);temp.download=name;a.parentElement.append(temp);temp.click();temp.remove();setTimeout(()=>URL.revokeObjectURL(temp.href),60000)
 }catch{
 const help=document.createElement('a');help.className='retryFile';help.href=a.href.replace('raw.githubusercontent.com/','github.com/').replace('/main/','/blob/main/');help.rel='noopener noreferrer';help.textContent='Open '+old+' on GitHub';help.style.cssText='white-space:normal;font-size:13px;max-width:155px';a.after(help)
 }finally{a.textContent=old;delete a.dataset.loading;a.removeAttribute('aria-busy')}
});

const roman=['I','II','III','IV','V'];
const units={
 dv:['Introduction to Data Visualization','Exploratory Data Analysis','Data Visualization Techniques','Data Visualization Tools','Working with Tableau'],
 stqa:['Basics of Software Testing','Testing Methods','Quality Assurance','Acceptance Testing & Software Quality','Software Quality Tools']
};
function known(key){const archive={"dsa": ["BINSEARCH.C", "BUBBLESORT.C", "INSESORT.C", "Insert_array.c", "LINSEARCH.c", "Practical Statements.pdf", "SELSORT.C", "Turbo.C.3.2 - Copy.zip", "UNIT 1_Introduction to Data Structure.pdf", "UNIT 2_Stack & Queues.pdf", "UNIT 3_Searching & Sorting.pdf", "UNIT 4_Linked List.pdf", "UNIT 5_Trees , Graphs and Hashing.pdf", "stackarr.c", "strcat.c", "strcmp.c"], "se": ["UNIT 1.pdf", "UNIT 2.pdf", "UNIT 3 .pdf", "UNIT 4 .pdf", "UNIT 5.pdf"]};if(archive[key])return archive[key];
 return (units[key]||[]).flatMap((title,i)=>{
 let base='01-PPTs/';
 if(key==='dv')return [base+'Unit '+roman[i]+' '+title+'.pptx',base+'DV_Unit_'+roman[i]+'_Sem_IV.pdf'];
 const name=base+([1,4].includes(i)?'Unit ':'UNIT ')+(i+1)+'_'+title;
 return [name+'.ppt',name+'.pdf']
 })
}
const $=s=>document.querySelector(s);
const site='https://sirsagarmahajan.github.io/',endpoint='',panel=$('#panel'),content=$('#content');
const link=(text,url,cls='action')=>'<a class="'+cls+'" href="'+url+'" rel="noopener noreferrer">'+text+'</a>';
function course(key){
 const files=known(key),rows=[];
 const fileButton=f=>link(f.split('.').pop().toUpperCase(),courseLink(key,f,endpoint),'');
 if(units[key])units[key].forEach((name,j)=>rows.push('<div class=line><span>'+roman[j]+' · '+name+'</span>'+files.slice(j*2,j*2+2).map(fileButton).join('')+'</div>'));
 else files.filter(f=>!f.endsWith('.zip')).forEach(f=>rows.push('<div class=line><span>'+f.split('/').pop().replace(/_/g,' ')+'</span>'+fileButton(f)+'</div>'));
 return '<button class="action" data-study="'+key+'">Learning Hub · Notes, labs & practice</button><p>Choose a file for direct download. No form required.</p>'+rows.join('')+'<p>'+link('Live student library',site+'faculty.html#library')+'</p>'
}
;(function hub(extra,data,algo,examples,css,trace,lab,archive){let host=document.createElement('div');document.body.append(host);let root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+css+'</style><dialog aria-label="Student learning hub"><header><b>Sir Sagar Mahajan · Learning Hub</b><div><button id="mode">Theme</button><button id="exit" aria-label="Close learning hub">✕</button></div></header><main></main></dialog>';let dialog=root.querySelector('dialog'),main=root.querySelector('main'),get=id=>root.getElementById(id),names={dv:'DV',stqa:'STQA',dsa:'DSA',se:'SE',fs:'FSD'},topics=Object.fromEntries(Object.entries(data).map(([k,v])=>[k,v.split('\n').map(row=>row.split('|'))])),all=Object.keys(names).flatMap(k=>topics[k].map((r,i)=>[k,i,r])),key='sagar-study-2',state={done:[],stars:[],scores:[]},local=true,courseId='dsa',u=2,stop=()=>{},handle;try{let saved=JSON.parse(localStorage.getItem(key));if(saved)state=saved}catch{local=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{local=false}}function download(name,blob){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}function theme(){dialog.classList.toggle('dark',!!state.dark);get('mode').textContent=state.dark?'Light':'Dark'}get('mode').onclick=()=>{state.dark=!state.dark;save();theme()};get('exit').onclick=()=>dialog.close();dialog.onclose=()=>stop();let button=(id,t,on=false)=>`<button id="${id}" class="${on?'on':''}">${t}</button>`,jump=(k,i,t)=>`<button data-go="${k}${i}">${t}</button>`;root.addEventListener('click',e=>{let v=e.target.dataset.go;if(v)render(v.slice(0,-1),+v.slice(-1))});
function render(k=courseId,i=u){stop();theme();courseId=k;u=i;let id=k+i,[title,en,mr,flow,q,right,b,c,ai,ask]=topics[k][i],dsa=k==='dsa',idx=algo.findIndex(a=>a[1]===i),raw=known(k).filter(f=>units[k]?(known(k).indexOf(f)>>1)===i:new RegExp('^UNIT '+(i+1)+'(?:[ _\\.]|$)','i').test(f)),note=[names[k]+' · '+(i+1)+' · '+title,en,mr,flow,'AI · '+ai,'Interview · '+ask,'Test · '+q,'Answer · '+right].join('\n\n'),choices=[right,b,c],rot=(i+Object.keys(names).indexOf(k))%3,options=choices.slice(rot).concat(choices.slice(0,rot));main.innerHTML=`<nav>${Object.entries(names).map(([v,t])=>jump(v,v===k?i:0,t)).join('')} ${button('dash','My progress')}</nav><input id="search" type="search" aria-label="Search all subjects" placeholder="Search all subjects, examples and algorithms…"><div id="hits"></div><div id="lesson"><small>${names[k]} · ${k==='fs'||k==='se'?'STUDY PATH':'UNIT'} ${i+1} / 5</small><h2>${title}</h2><div>${topics[k].map((r,n)=>`<button data-go="${k+n}" class="${n===i?'on':''}" title="${r[0]}">${n+1}</button>`).join('')} ${button('star',state.stars.includes(id)?'★ Saved':'☆ Save')} ${button('done',state.done.includes(id)?'✓ Completed':'Mark complete')}</div><p>${en}</p><p lang="mr">${mr}</p><div class="flow">${flow}</div><details><summary>Mind map · last-minute revision</summary><div class="mind"><b>${title}</b><div><strong>Steps</strong>${flow}</div><div><strong>Remember</strong>${right} · ${q}</div><div><strong>Application</strong>${ai}</div><div><strong>Interview</strong>${ask}</div><div lang="mr"><strong>उजळणी</strong>${mr}</div></div></details>${dsa?`<section><h3>Algorithm lab</h3><select aria-label="Algorithm" id="algo">${algo.map(([t],n)=>`<option value="${n}" ${n===idx?'selected':''}>${t}</option>`).join('')}</select><p class="muted">Enter up to 12 integers. Small numbers below the values are indices. Binary search uses sorted order.</p><input aria-label="Array values" id="nums" value="8, 3, 12, 5, 19, 7"><input aria-label="Search key" id="key" size="5" value="12" title="Search key"><p id="cells" style="text-align:center"></p><p id="step" aria-live="polite"></p>${['Play','Pause','Prev','Next','Reset'].map(t=>button(t.toLowerCase(),t,t==='Play')).join('')}<details><summary>Full dry run</summary><pre id="log"></pre></details><div id="reason"></div><p id="cost"></p><select id="lang" aria-label="Code language">${['C','C++','Java','Python'].map((l,x)=>`<option value="${x}">${l}</option>`).join('')}</select><pre id="src"></pre><p class="muted">Call run with the array and key. C also takes the length. Sort first for binary search. Sorting routines update the input. Avoid reading beyond the last index.</p></section>`:''}<section><small>PLACEMENT PRACTICE</small><h3>${ask}</h3><p>AI application · ${ai}</p><b>Try it</b> · ${q}<div id="choices">${options.map((v,j)=>button('ans'+j,v)).join('')}</div><div role="status" id="result"></div></section><details><summary>Revision · ${names[k]} cheat sheet</summary>${topics[k].map(([t,e,m,f],n)=>jump(k,n,t)+'<p>'+f+'</p>').join('')}</details><details><summary>Question bank · 10 practice questions</summary>${topics[k].map(([t,e,m,f,q,r,b,c,a,w],n)=>'<h3>'+(n+1)+' · '+t+'</h3><p>'+w+'</p><p>Explain the steps in “'+f+'” with your own example.</p>').join('')}</details><h3>Study materials</h3>${button('pack','Download unit ZIP',true)}${button('sheet','Cheat sheet ↓')}${button('slides','Revision slides ↓')}${button('print','Print / Save PDF')}${raw.map(f=>`<a href="${courseLink(k,f)}" data-file="${f}">${f.split('.').pop().toUpperCase()} ↓</a>`).join('')}<div id="msg" role="status"></div><p>${i<4?jump(k,i+1,'Next · '+topics[k][i+1][0]):jump(k,0,'Review from start')}</p></div><footer><a href="learn.html">Practice tests</a><a href="campus.html">Campus tools</a><a href="https://www.youtube.com/@SirSagarMahajan/search?query=${encodeURIComponent(title)}">Search channel</a>${typeof videos!=='undefined'?videos.filter(a=>a[3]===k).map(a=>'<a href="https://www.youtube.com/watch?v='+a[2]+'">▶ '+a[1]+'</a>').join(''):''}<a href="mailto:sirsagarmahajan@gmail.com?subject=${encodeURIComponent('Feedback · '+title)}">Give feedback</a></footer>`;
main.querySelectorAll('nav [data-go]').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.go.slice(0,-1)===k)));if(dsa)stop=lab(root,algo,examples,trace,extra);dialog.scrollTop=0;get('search').oninput=e=>{let v=e.target.value.trim().toLowerCase(),hits=all.filter(([s,j,r])=>[names[s],items.find(t=>t[1]===s)?.[0],...r,...(s==='dsa'?algo.filter(a=>a[1]===j).map(a=>a[0]):[])].join(' ').toLowerCase().includes(v));get('hits').innerHTML=v?hits.map(([s,j,r])=>jump(s,j,names[s]+' · '+r[0])).join('')||'No match. Try a subject or a shorter word.':'';get('lesson').hidden=!!v};for(let [control,prop] of [['star','stars'],['done','done']])get(control).onclick=()=>{state[prop]=state[prop].includes(id)?state[prop].filter(x=>x!==id):state[prop].concat(id);save();render()};options.forEach((v,j)=>get('ans'+j).onclick=()=>{let ok=v===right;get('result').textContent=(ok?'Correct. ':'Answer: '+right+'. ')+en;get('choices').querySelectorAll('button').forEach(el=>el.disabled=true);state.scores.unshift([id,ok,Date.now()]);state.scores.length=Math.min(100,state.scores.length);save()});get('dash').onclick=dashboard;
get('sheet').onclick=()=>download(names[k]+'-revision.txt',new Blob([topics[k].map(r=>[r[0],r[3],r[1],r[2]].join('\n')).join('\n\n')]));function pages(){return [[title,en],['मराठीत समजून घ्या',mr],['How it works',flow],...(dsa?extra.filter((row,n)=>algo[n][1]===i).map(([name,desc,tryIt])=>[name,desc+' '+tryIt]):[]),['AI in practice',ai],['Interview',ask],['Check yourself',q+'   •   '+options.join('   /   ')],['Answer',right+' — '+en]]}function escapeText(t){return t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}function lessonHTML(){return '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>'+escapeText(title)+'</title><style>body{margin:0;font:clamp(18px,3vw,35px)/1.55 system-ui;color:#11304c}section{box-sizing:border-box;min-height:100vh;padding:8vw;background:#eff8fa;border-top:8px solid #00746e;scroll-snap-align:start}h1{color:#006c65}html{scroll-snap-type:y proximity}@media print{section{min-height:0;break-inside:avoid;padding:12px}body{font-size:13pt}h1{font-size:16pt}}</style>'+pages().map(([h,t],x)=>'<section><small>Sir Sagar Mahajan · '+names[k]+' / '+(i+1)+' · '+(x+1)+'</small><h1>'+escapeText(h)+'</h1>'+escapeText(t)+'</section>').join('')}
function ppt(){let p=pages(),files=[],ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',schema='xmlns:p="'+ns+'presentationml/2006/main" xmlns:r="'+rel+'" xmlns:a="'+ns+'drawingml/2006/main"',types='',tree='<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>',rels=(name,list)=>files.push([name,'<Relationships xmlns="'+ns+'package/2006/relationships">'+list.map(([type,path],j)=>`<Relationship Id="rId${j+1}" Type="${rel}/${type}" Target="${path}"/>`).join('')+'</Relationships>']);function add(path,type,xml){files.push([path,xml]);types+='<Override PartName="/'+path+'" ContentType="application/vnd.openxmlformats-officedocument.presentationml.'+type+'+xml"/>'}rels('_rels/.rels',[['officeDocument','ppt/presentation.xml']]);rels('ppt/_rels/presentation.xml.rels',[['slideMaster','slideMasters/slideMaster1.xml'],...p.map((_,j)=>['slide','slides/slide'+(j+1)+'.xml'])]);add('ppt/presentation.xml','presentation.main',`<p:presentation ${schema}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${p.map((_,j)=>`<p:sldId id="${256+j}" r:id="rId${2+j}"/>`).join('')}</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`);let blank='<p:cSld><p:spTree>'+tree+'</p:spTree></p:cSld>';add('ppt/slideMasters/slideMaster1.xml','slideMaster',`<p:sldMaster ${schema}>${blank}<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>`);rels('ppt/slideMasters/_rels/slideMaster1.xml.rels',[['slideLayout','../slideLayouts/slideLayout1.xml']]);add('ppt/slideLayouts/slideLayout1.xml','slideLayout',`<p:sldLayout ${schema} type="blank">${blank}</p:sldLayout>`);rels('ppt/slideLayouts/_rels/slideLayout1.xml.rels',[['slideMaster','../slideMasters/slideMaster1.xml']]);p.forEach(([h,t],j)=>{let shape=(num,text,y,sz,color,ht)=>`<p:sp><p:nvSpPr><p:cNvPr id="${num}" name="Text ${num}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="760000" y="${y}"/><a:ext cx="10600000" cy="${ht}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr><p:txBody><a:bodyPr><a:normAutofit/></a:bodyPr><a:lstStyle/><a:p><a:r><a:rPr sz="${sz}" b="${num===3?1:0}"><a:solidFill><a:srgbClr val="${color}"/></a:solidFill><a:latin typeface="Arial"/><a:cs typeface="Nirmala UI"/></a:rPr><a:t>${escapeText(text)}</a:t></a:r></a:p></p:txBody></p:sp>`;add('ppt/slides/slide'+(j+1)+'.xml','slide',`<p:sld ${schema}><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="F1F9FB"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>${tree}${shape(2,'SIR SAGAR MAHAJAN     /     '+names[k]+'     /     '+(i+1)+'                                      '+(j+1)+' of '+p.length,540000,1500,'00736C',500000)}${shape(3,h,1330000,3400,'07304C',1100000)}${shape(4,t,2720000,2300,'163E54',3500000)}</p:spTree></p:cSld></p:sld>`);rels('ppt/slides/_rels/slide'+(j+1)+'.xml.rels',[['slideLayout','../slideLayouts/slideLayout1.xml']])});files.push(['[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types+'</Types>']);return archive(files)}get('slides').onclick=()=>download(names[k]+'-'+(i+1)+'-revision.pptx',ppt());get('print').onclick=()=>{let f=document.createElement('iframe');f.style.cssText='position:fixed;left:-9999px;width:800px;height:900px';f.onload=()=>{f.contentWindow.print();setTimeout(()=>f.remove(),60000)};f.srcdoc=lessonHTML();root.append(f)}
let msg=get('msg');async function pull(f){let res=await fetch(courseLink(k,f),{credentials:'omit',signal:AbortSignal.timeout(90000)});if(!res.ok)throw Error();let b=new Uint8Array(await res.arrayBuffer());if(![37,80,208].includes(b[0]))throw Error();return b}main.querySelectorAll('[data-file]').forEach(a=>a.onclick=async e=>{e.preventDefault();let f=a.dataset.file;msg.textContent='Loading…';try{download(f.split('/').pop(),new Blob([await pull(f)]));msg.textContent='Download ready.'}catch{msg.textContent='Unable to fetch. Try the original course page.'}});get('pack').onclick=async e=>{let el=e.target;el.disabled=true;msg.textContent='Preparing your unit…';let bundle=[['Revision.txt',note],['Lesson.html',lessonHTML()],['Revision.pptx',new Uint8Array(await ppt().arrayBuffer())],['Practice.txt',topics[k].map(r=>r[9]+'\n'+r[4]+' '+r[5]).join('\n\n')]];if(dsa)algo.forEach(([t,n],j)=>{if(i===n){bundle.push([t+'/Walkthrough.txt',extra[j].join('\n')+'\n'+trace(j,[8,3,12,5,19,7],12).map(([a,b,t])=>t+' ['+a.join(', ')+']').join('\n')]);examples[j].forEach((code,l)=>bundle.push([t+'/'+['run.c','run.cpp','Demo.java','run.py'][l],code]))}});let missed=[];for(let f of raw){try{bundle.push([f.split('/').pop(),await pull(f)])}catch{missed.push(f);bundle.push([f.split('/').pop()+'.url','[InternetShortcut]\r\nURL='+courseLink(k,f)])}}download(names[k]+'-'+(i+1)+'.zip',archive(bundle));msg.textContent=missed.length?'Included links for files that could not be fetched: '+missed.join(', '):'Unit ready.';el.disabled=false}}
function dashboard(){stop();main.innerHTML=`${button('back','← Lesson')}<h2>My progress</h2><progress max="25" value="${state.done.length}"></progress> ${state.done.length} / 25 completed<p>${local?'Saved in this browser. Use a private synced folder to move your record between devices.':'Session only. Export to keep your progress.'}</p>${button('export','Export progress')}${button('import','Import progress')}<input hidden type="file" accept=".json" id="pick"><div id="status"></div><h3>Saved topics</h3>${all.filter(([k,i])=>state.stars.includes(k+i)).map(([k,i,r])=>jump(k,i,r[0])).join('')||'Select ☆ Save on a lesson.'}<h3>Test history</h3>${state.scores.map(([v,ok,date])=>jump(v.slice(0,-1),+v.slice(-1),(ok?'✓ ':'Review · ')+names[v.slice(0,-1)]+' '+(+v.slice(-1)+1)+' · '+new Date(date).toLocaleDateString())).join('')||'Try a practice question.'}`;dialog.scrollTop=0;get('back').onclick=()=>render();get('export').onclick=()=>download('Sagar-progress.json',new Blob([JSON.stringify(state)]));get('import').onclick=()=>get('pick').click();get('pick').onchange=async e=>{try{let f=e.target.files[0];if(f.size>65536)throw Error();let x=JSON.parse(await f.text()),valid=v=>all.some(([s,j])=>s+j===v);if(![x.stars,x.done].every(a=>Array.isArray(a)&&a.every(valid))||!Array.isArray(x.scores)||!x.scores.every(a=>Array.isArray(a)&&valid(a[0])&&typeof a[1]==='boolean'&&Number.isFinite(a[2])))throw Error();for(let p of ['done','stars'])state[p]=[...new Set([...state[p],...x[p]])];state.scores=[...new Map([...state.scores,...x.scores].map(a=>[a[2],a])).values()].sort((a,b)=>b[2]-a[2]).slice(0,100);save();dashboard()}catch{get('status').textContent='Choose a valid learning progress JSON file.'}}}
function open(k){render(k,k==='dsa'?2:0);if(!dialog.open)dialog.showModal()}document.addEventListener('click',e=>{let a=e.target.closest('[data-study]');if(a)open(a.dataset.study)});new MutationObserver(()=>{if(content.querySelector('[data-study]'))return;let fs=content.querySelector('#run'),library=content.querySelector('button.row[onclick^="visit"]');if(fs||library)content.insertAdjacentHTML('afterbegin','<button class="action" data-study="'+(fs?'fs':'dsa')+'">Learning Hub · Search & practice</button>')}).observe(content,{childList:true});if(location.hash==='#study')window.addEventListener('DOMContentLoaded',()=>open('dsa'),{once:true})})([
 [
  "Array sum",
  "Check the index before reading. Add 4, 7 and 1 to a running total of zero. After the third value the total is 12.",
  "Trace [6, 0, -2]. What happens if the loop starts at index 1?"
 ],
 [
  "Stack",
  "Push A then B. Pop removes B first and leaves A on top. Check that the stack has an item before popping.",
  "Predict the result of push 3, push 7, pop, push 9, pop."
 ],
 [
  "Queue",
  "Enqueue A then B. Dequeue removes A first. A circular queue reuses empty positions by wrapping the rear index.",
  "Three print jobs arrive at 9, 10 and 11. Which finishes first if durations are equal?"
 ],
 [
  "Binary search",
  "In [2, 4, 8, 9, 12], key 9 is above 8. Keep indices 3 to 4 and check index 3. Return 3. Never use this on unsorted input.",
  "Find 7 in [1, 4, 8, 9]. When do low and high cross?"
 ],
 [
  "Linear search",
  "Read left to right and stop at the first match. In [8, 3, 8] the first 8 is at index 0. Return -1 only after checking the last item.",
  "Find the first 4 in [9, 4, 6, 4]. How many comparisons are needed?"
 ],
 [
  "Bubble sort",
  "Compare neighbours. Swap only if the left value is larger. Each pass fixes one largest remaining item at the right end.",
  "Trace the first pass on [5, 2, 4, 1]. Which value can you ignore next time?"
 ],
 [
  "Insertion sort",
  "Treat the left part as sorted. Move each new item left until it fits. Save its value before shifting larger elements.",
  "Place 3 into the sorted prefix [1, 4, 7]. How many elements move?"
 ],
 [
  "Selection sort",
  "Find the minimum in the unsorted suffix. Swap it into the next available position once per pass. Track its index, not just its value.",
  "Sort [4, 3, 1, 2]. When does the first swap happen?"
 ],
 [
  "Linked nodes",
  "This example uses indices as links. A final link of -1 ends the chain. With arbitrary links, a cycle could prevent termination.",
  "Draw links from index 0 to 2 to 1 to -1. What is the visit order?"
 ],
 [
  "Tree traversal",
  "The array already represents a complete tree in breadth-first order. A general tree needs a queue. Visit the root and enqueue its children from left to right.",
  "Draw the complete tree for [7, 2, 9, 1, 4]. Which nodes share a parent?"
 ]
],
{
 "dv": "Counts and rates|Compare 8 absences in 40 with 9 in 60. Divide by class size before comparing risk. Use counts to plan seats and rates to compare groups.|४० पैकी ८ म्हणजे २०%, तर ६० पैकी ९ म्हणजे १५%. संख्या आणि प्रमाण वेगवेगळे निष्कर्ष देतात.|Count → denominator → rate|Which class has the higher rate?|First class|Second class|Equal|Compare model errors per 100 predictions.|Why label both axes and show group size?\nExploratory analysis|Check IDs, units and blanks before plotting. Compare the median with the mean for 2, 3, 4, 91 minutes. Investigate 91 before deleting it.|आधी रिकाम्या नोंदी आणि एकके तपासा. ९१ ही खरी नोंद असू शकते. मधल्या दोन संख्यांची सरासरी ३.५ आहे.|Clean → summarize → explore|Which statistic is less affected by 91?|Median|Mean|Range|Check outliers before model training.|How would you distinguish a missing mark from zero?\nChart selection|Use bars for categories, lines for time and a histogram for intervals. In a scatter plot each dot represents one pair of measurements.|गटांसाठी बार, कालानुसार बदलासाठी रेषा आणि दोन मोजमापांच्या संबंधासाठी बिंदू वापरा.|Question → variables → chart|Show height versus weight for each person.|Scatter plot|Pie chart|Single total|A heatmap shows which classes a model confuses.|Why can correlation be misleading?\nTableau and Power BI|Import an Excel table. Keep IDs as text to preserve leading zeros. Use dates for time and measures for totals. Check the sum against Excel.|००४२ हा ओळख क्रमांक आहे. बेरीज टाळण्यासाठी तो मजकूर ठेवा. एकूण रक्कम मूळ तक्त्याशी जुळवा.|Connect → type → verify|What should store 0042 as an identifier?|Text|Average|Date|Check how a prediction dashboard groups IDs.|When would you package a Tableau workbook?\nTableau dashboards|Drag Month to Columns and SUM(Sales) to Rows. Add a city filter to both the line and bar views. Test one city against its original rows.|महिना Columns वर व विक्री Rows वर ठेवा. एका शहराचा फिल्टर दोन्ही आलेखांवर लागू होतो का पाहा.|Source → sheet → dashboard|Which counts unique orders?|COUNTD([ID])|SUM([ID])|MAX([ID])|Show forecasts alongside actual sales.|How would you reveal a stale extract?",
 "stqa": "Errors and failures|A pass requires 40 or more. A developer misunderstands the rule, writes > 40, and a student with 40 fails. Separate the mistake, faulty condition and observed result.|४० गुणांना पास हवे. कोडमध्ये > ४० लिहिल्यामुळे विद्यार्थी नापास दिसतो. चुकीची अट हा दोष आहे.|Error → defect → failure|What is the observed failure?|40 is rejected|The operator >|The written rule|Compare an AI-generated test with the requirement.|How would you report the defect?\nTesting methods|Review code without running it for static checks. Run 39, 40 and 41 against the pass rule for a boundary test. Follow both outcomes to check branches.|कोड न चालवता केलेली तपासणी static आहे. ३९, ४० आणि ४१ या चाचण्या सीमेजवळील चूक दाखवतात.|Rule → input → expected result|Which detects > in place of ≥ at 40?|40|39|41|Verify generated edge cases manually.|When would a decision table help?\nQuality assurance|Run JUnit for Java units, Selenium for browser actions and JMeter for load. Repeat earlier passing checks after a fix to catch regressions.|दुरुस्तीनंतर आधी चालणाऱ्या सुविधा पुन्हा तपासा. यालाच regression testing म्हणतात.|Risk → tool → evidence|Which simulates a load of many requests?|JMeter|JUnit assertion|Code review|Review unstable tests before trusting AI triage.|What makes a test worth automating?\nAcceptance and quality|Verify the report against its design. Then ask a clerk to find an overdue fee. Passing the design check does not guarantee success in that task.|अहवाल आराखड्याशी जुळतो का पाहा. मग कर्मचाऱ्याला थकबाकी शोधता येते का तपासा.|Specification → verification → user validation|Who best confirms the report fits the task?|Actual user|Compiler|Build server|Ask users to review AI summaries for missing tasks.|How does an inspection differ from a walkthrough?\nQuality tools|If 45 defects are removed before release and 5 found later, effectiveness is 45/50 = 90%. Sort categories by count for a Pareto chart. Investigate causes with a fishbone diagram.|प्रकाशनाआधी ४५ आणि नंतर ५ दोष सापडले. परिणामकारकता ४५ भागिले ५० म्हणजे ९०%.|Count → prioritize → investigate|Which chart ranks defect categories by frequency?|Pareto|Scatter|Run chart|Check automated defect labels against a sample.|Does a smaller defect count prove quality improved?",
 "fs": "Semantic HTML|Give each input a visible label. Match label for to input id. Click the label and confirm the input receives focus.|लेबलचा for व इनपुटचा id जुळवा. लेबलवर क्लिक करून तपासा.|Label → input → submit|Which attribute links a label to an ID?|for|class|style|Review generated forms for missing labels.|Why is a placeholder insufficient?\nResponsive CSS|Use a flexible grid. Start with one column and add columns when cards fit. Check at 320 pixels without horizontal scrolling.|लहान स्क्रीनवर एक स्तंभ ठेवा. जागा वाढली की स्तंभ वाढवा.|Viewport → grid → card|Which layout supports rows and columns?|Grid|Color|Opacity|Test generated layouts on phones.|How do you detect overflow?\nJavaScript events|Listen for submit, read the value and trim spaces. Explain errors near the field. Validate again on the server.|रिकाम्या जागा काढा. चूक त्याच फील्डजवळ दाखवा. सर्व्हरवरही तपासा.|Event → validate → render|Where must validation also run?|Server|CSS|Placeholder|Check AI-suggested validation on empty input.|Why can browser checks alone fail?\nHTTP and APIs|Send GET to read a list and POST to create an entry. Check response.ok before reading JSON. Show a retry option on failure.|यादी वाचण्यासाठी GET वापरा. उत्तर यशस्वी आहे का ते तपासा.|Request → status → response|Which status means created?|201|404|500|Display a retry if an AI service is unavailable.|What should the UI do on a slow network?\nDatabase and testing|Give each record a unique primary key. Insert one task, reload the page and check that it appears exactly once.|प्रत्येक नोंदीला वेगळी कळ द्या. पान पुन्हा उघडल्यावर नोंद एकदाच दिसते का बघा.|Create → persist → verify|What uniquely identifies a record?|Primary key|Page title|CSS selector|Store reviewed predictions separately from labels.|How do you test duplicate submissions?",
 "se": "Requirements|Replace “fast” with “95 of 100 requests finish in two seconds under 20 users”. Include the measurement and workload.|वेगवान या शब्दाऐवजी वेळ, वापरकर्ते आणि विनंत्यांची संख्या लिहा.|Need → metric → target|Which is measurable?|Under 2 seconds|Fast|Smooth|Check AI drafts for vague terms.|How do you confirm scope?\nPlanning|Break a feature into tasks. Estimate each one and mark dependencies before assigning dates.|कामाचे भाग करा. कोणते काम आधी करावे लागेल ते ठरवा.|Scope → effort → schedule|Which task can block another?|Prerequisite|Color choice alone|Completed unrelated task|Review AI estimates against past work.|How do you handle an uncertain estimate?\nDesign|Separate the screen, business rules and storage. A new fee rule should change one module without rewriting the view.|स्क्रीन, नियम आणि डेटा वेगळा ठेवा. नियम बदलताना स्क्रीन बदलावी लागू नये.|UI → logic → data|What limits change across modules?|Low coupling|Shared globals|Duplicated rules|Keep model calls behind a service interface.|Why use an interface?\nTesting|For each requirement write an input and expected result. Separate unit checks from tests of how modules work together.|प्रत्येक गरजेसाठी इनपुट आणि अपेक्षित उत्तर लिहा. दोन भाग एकत्र तपासा.|Requirement → case → result|Which tests interaction?|Integration|Formatting|Estimation|Review suggested tests for missing assertions.|How do you trace a test to a requirement?\nMaintenance|Reproduce a bug, write a failing test, fix the smallest cause and rerun related tests. Record what changed.|दोष पुन्हा दाखवा. दुरुस्ती करा आणि संबंधित चाचण्या परत चालवा.|Reproduce → fix → regress|Which prevents an old bug returning unnoticed?|Regression test|New logo|Larger font|Check proposed patches with known tests.|What belongs in a change log?",
 "dsa": "Array traversal|An array is like numbered lockers. Start at index 0 and visit each slot once to calculate a sum. Empty input gives zero.|कप्प्यांना शून्यापासून क्रमांक द्या. प्रत्येक किंमत एकदा बेरजेत घ्या.|Index → read → add|Last index of 5 items?|4|5|6|Sum a vector of predicted counts.|Why is index n invalid? • O(n) time, O(1) extra space\nStack and queue|Undo uses a stack. New entries go on top and leave first. A printer queue serves the oldest entry first. Compare the two orders in the lab.|प्लेटच्या ढिगात शेवटची प्लेट आधी निघते. रांगेत पहिला माणूस आधी जातो.|Push → top → pop|Push 2 then 5. First pop?|5|2|Both|Queue incoming inference requests.|How would you guard against underflow? • O(1) per pop\nSearching and sorting|For binary search, sort first. Compare the middle item with the key. Discard the half that cannot contain it. Linear search also works on unsorted data.|क्रम लावा. मधली संख्या लहान असेल तर उजवा भाग तपासा. प्रत्येक वेळी शोधाचा भाग कमी होतो.|Low → middle → high|Worst case for binary search on a sorted array?|O(log n)|O(n²)|O(1)|Search sorted model thresholds.|How do you find the first of several equal keys?\nLinked list|Each node holds data and the index or address of its successor. Start at the head and follow next until the end. Save next before removing a node.|प्रत्येक नोडमध्ये पुढच्या नोडचा पत्ता असतो. सुरुवातीपासून पुढे जा आणि शेवटी थांबा.|Head → next → end|What marks the end in a null-terminated list?|Null link|Head always|Length squared|Traverse a chain of recorded decisions.|Why does random access take O(n) time?\nTrees, graphs and hashing|In a complete binary tree stored from index zero, children of i are 2i+1 and 2i+2. Breadth-first traversal visits each level in order. For a graph track visited nodes. A hash table maps keys to buckets and must handle collisions.|झाडात आधी मुळाला भेट द्या. मग एकेक पातळी तपासा. ग्राफमध्ये भेट दिलेल्या नोडची नोंद ठेवा.|Root → children → next level|Which structure supports breadth-first search?|Queue|Stack alone|One counter|Explore connections in a recommendation graph.|How do you handle two keys in the same bucket?"
},
[
 [
  "Array sum",
  0,
  "O(n)"
 ],
 [
  "Stack pop order",
  1,
  "O(n)"
 ],
 [
  "Queue service order",
  1,
  "O(n)"
 ],
 [
  "Binary search",
  2,
  "O(log n) after sorting"
 ],
 [
  "Linear search",
  2,
  "O(n)"
 ],
 [
  "Bubble sort",
  2,
  "O(n²)"
 ],
 [
  "Insertion sort",
  2,
  "O(n²)"
 ],
 [
  "Selection sort",
  2,
  "O(n²)"
 ],
 [
  "Follow next links",
  3,
  "O(n)"
 ],
 [
  "Tree level order",
  4,
  "O(n)"
 ]
],
[
 [
  "#include <stdio.h>\nint run(int a[], int key, int n) {\n  int s=0; for(int i=0;i<n;i++) s+=a[i]; return s;\n}",
  "#include <iostream>\n#include <vector>\nint run(std::vector<int>& a, int key) {\n  int n=a.size();\n  int s=0; for(int i=0;i<n;i++) s+=a[i]; return s;\n}",
  "class Demo {\n  static int run(int[] a, int key) {\n  int n=a.length;\n  int s=0; for(int i=0;i<n;i++) s+=a[i]; return s;\n}\n}",
  "def run(a, key):\n    return sum(a)"
 ],
 [
  "#include <stdio.h>\nvoid run(int a[], int key, int n) {\n  for(int i=n-1;i>=0;i--) printf(\"%d \",a[i]);\n}",
  "#include <iostream>\n#include <vector>\nvoid run(std::vector<int>& a, int key) {\n  int n=a.size();\n  for(int i=n-1;i>=0;i--) std::cout << a[i] << \" \";\n}",
  "class Demo {\n  static void run(int[] a, int key) {\n  int n=a.length;\n  for(int i=n-1;i>=0;i--) System.out.println(a[i]);\n}\n}",
  "def run(a, key):\n    return a[::-1]"
 ],
 [
  "#include <stdio.h>\nvoid run(int a[], int key, int n) {\n  for(int i=0;i<n;i++) printf(\"%d \",a[i]);\n}",
  "#include <iostream>\n#include <vector>\nvoid run(std::vector<int>& a, int key) {\n  int n=a.size();\n  for(int i=0;i<n;i++) std::cout << a[i] << \" \";\n}",
  "class Demo {\n  static void run(int[] a, int key) {\n  int n=a.length;\n  for(int i=0;i<n;i++) System.out.println(a[i]);\n}\n}",
  "def run(a, key):\n    return a[:]"
 ],
 [
  "#include <stdio.h>\nint run(int a[], int key, int n) {\n  int l=0, r=n-1;\n  while(l<=r){\n    int m=l+(r-l)/2;\n    if(a[m]==key) return m;\n    if(a[m]<key) l=m+1;\n    else r=m-1;\n  }\n  return -1;\n}",
  "#include <iostream>\n#include <vector>\nint run(std::vector<int>& a, int key) {\n  int n=a.size();\n  int l=0, r=n-1;\n  while(l<=r){\n    int m=l+(r-l)/2;\n    if(a[m]==key) return m;\n    if(a[m]<key) l=m+1;\n    else r=m-1;\n  }\n  return -1;\n}",
  "class Demo {\n  static int run(int[] a, int key) {\n  int n=a.length;\n  int l=0, r=n-1;\n  while(l<=r){\n    int m=l+(r-l)/2;\n    if(a[m]==key) return m;\n    if(a[m]<key) l=m+1;\n    else r=m-1;\n  }\n  return -1;\n}\n}",
  "def run(a, key):\n    l,r=0,len(a)-1\n    while l<=r:\n        m=(l+r)//2\n        if a[m]==key: return m\n        if a[m]<key: l=m+1\n        else: r=m-1\n    return -1"
 ],
 [
  "#include <stdio.h>\nint run(int a[], int key, int n) {\n  for(int i=0;i<n;i++) if(a[i]==key) return i;\n  return -1;\n}",
  "#include <iostream>\n#include <vector>\nint run(std::vector<int>& a, int key) {\n  int n=a.size();\n  for(int i=0;i<n;i++) if(a[i]==key) return i;\n  return -1;\n}",
  "class Demo {\n  static int run(int[] a, int key) {\n  int n=a.length;\n  for(int i=0;i<n;i++) if(a[i]==key) return i;\n  return -1;\n}\n}",
  "def run(a, key):\n    for i,x in enumerate(a):\n        if x==key: return i\n    return -1"
 ],
 [
  "#include <stdio.h>\nvoid run(int a[], int key, int n) {\n  for(int i=n-1;i>0;i--)\n    for(int j=0;j<i;j++) if(a[j]>a[j+1]){\n      int t=a[j]; a[j]=a[j+1]; a[j+1]=t;\n    }\n}",
  "#include <iostream>\n#include <vector>\nvoid run(std::vector<int>& a, int key) {\n  int n=a.size();\n  for(int i=n-1;i>0;i--)\n    for(int j=0;j<i;j++) if(a[j]>a[j+1]){\n      int t=a[j]; a[j]=a[j+1]; a[j+1]=t;\n    }\n}",
  "class Demo {\n  static void run(int[] a, int key) {\n  int n=a.length;\n  for(int i=n-1;i>0;i--)\n    for(int j=0;j<i;j++) if(a[j]>a[j+1]){\n      int t=a[j]; a[j]=a[j+1]; a[j+1]=t;\n    }\n}\n}",
  "def run(a, key):\n    for i in range(len(a)-1,0,-1):\n        for j in range(i):\n            if a[j]>a[j+1]: a[j],a[j+1]=a[j+1],a[j]\n    return a"
 ],
 [
  "#include <stdio.h>\nvoid run(int a[], int key, int n) {\n  for(int i=1;i<n;i++){\n    int v=a[i],j=i;\n    while(j>0 && a[j-1]>v){a[j]=a[j-1]; j--;}\n    a[j]=v;\n  }\n}",
  "#include <iostream>\n#include <vector>\nvoid run(std::vector<int>& a, int key) {\n  int n=a.size();\n  for(int i=1;i<n;i++){\n    int v=a[i],j=i;\n    while(j>0 && a[j-1]>v){a[j]=a[j-1]; j--;}\n    a[j]=v;\n  }\n}",
  "class Demo {\n  static void run(int[] a, int key) {\n  int n=a.length;\n  for(int i=1;i<n;i++){\n    int v=a[i],j=i;\n    while(j>0 && a[j-1]>v){a[j]=a[j-1]; j--;}\n    a[j]=v;\n  }\n}\n}",
  "def run(a, key):\n    for i in range(1,len(a)):\n        j=i\n        while j and a[j-1]>a[j]:\n            a[j-1],a[j]=a[j],a[j-1]\n            j-=1\n    return a"
 ],
 [
  "#include <stdio.h>\nvoid run(int a[], int key, int n) {\n  for(int i=0;i<n;i++){\n    int k=i;\n    for(int j=i+1;j<n;j++) if(a[j]<a[k]) k=j;\n    int t=a[i]; a[i]=a[k]; a[k]=t;\n  }\n}",
  "#include <iostream>\n#include <vector>\nvoid run(std::vector<int>& a, int key) {\n  int n=a.size();\n  for(int i=0;i<n;i++){\n    int k=i;\n    for(int j=i+1;j<n;j++) if(a[j]<a[k]) k=j;\n    int t=a[i]; a[i]=a[k]; a[k]=t;\n  }\n}",
  "class Demo {\n  static void run(int[] a, int key) {\n  int n=a.length;\n  for(int i=0;i<n;i++){\n    int k=i;\n    for(int j=i+1;j<n;j++) if(a[j]<a[k]) k=j;\n    int t=a[i]; a[i]=a[k]; a[k]=t;\n  }\n}\n}",
  "def run(a, key):\n    for i in range(len(a)):\n        k=min(range(i,len(a)), key=a.__getitem__)\n        a[i],a[k]=a[k],a[i]\n    return a"
 ],
 [
  "#include <stdio.h>\nvoid run(int a[], int key, int n) {\n  int next[n>0?n:1];\n  for(int i=0;i<n;i++) next[i]=(i+1<n)?i+1:-1;\n  for(int i=n>0?0:-1;i!=-1;i=next[i]) printf(\"%d \",a[i]);\n}",
  "#include <iostream>\n#include <vector>\nvoid run(std::vector<int>& a, int key) {\n  int n=a.size();\n  std::vector<int> next(n);\n  for(int i=0;i<n;i++) next[i]=(i+1<n)?i+1:-1;\n  for(int i=n>0?0:-1;i!=-1;i=next[i]) std::cout << a[i] << \" \";\n}",
  "class Demo {\n  static void run(int[] a, int key) {\n  int n=a.length;\n  int[] next=new int[n];\n  for(int i=0;i<n;i++) next[i]=(i+1<n)?i+1:-1;\n  for(int i=n>0?0:-1;i!=-1;i=next[i]) System.out.println(a[i]);\n}\n}",
  "def run(a, key):\n    n=len(a)\n    next_index=list(range(1,n))+[-1]\n    i=0 if n else -1\n    out=[]\n    while i!=-1:\n        out.append(a[i])\n        i=next_index[i]\n    return out"
 ],
 [
  "#include <stdio.h>\nvoid run(int a[], int key, int n) {\n  // Complete tree in level order\n  for(int i=0;i<n;i++) printf(\"%d \",a[i]);\n}",
  "#include <iostream>\n#include <vector>\nvoid run(std::vector<int>& a, int key) {\n  int n=a.size();\n  // Complete tree in level order\n  for(int i=0;i<n;i++) std::cout << a[i] << \" \";\n}",
  "class Demo {\n  static void run(int[] a, int key) {\n  int n=a.length;\n  // Complete tree in level order\n  for(int i=0;i<n;i++) System.out.println(a[i]);\n}\n}",
  "def run(a, key):\n    # Complete tree in level order\n    return list(a)"
 ]
],
":host{all:initial}dialog{--ink:#133450;--muted:#466276;--paper:#fff;--soft:#edf6f8;--a:#006e69;background:var(--paper);color:var(--ink);font:16px/1.55 system-ui;width:min(880px,96vw);max-width:96vw;max-height:92dvh;box-sizing:border-box;border:0;border-radius:22px;padding:0;overflow:auto;box-shadow:0 20px 90px #00142b77}dialog.dark{--ink:#edfbff;--paper:#0b2136;--soft:#15364a;--muted:#bbd4db;--a:#72ebcf;color-scheme:dark}dialog::backdrop{background:#001b32a8}header{background:#092e48;color:white;padding:15px 5%;display:flex;align-items:center;justify-content:space-between;gap:8px}main{padding:18px 5% 28px}button,a,select,input{box-sizing:border-box;max-width:100%;border:1px solid #84a5b55e;border-radius:10px;font:inherit;font-size:14px;color:var(--ink);background:var(--soft);padding:10px 13px;cursor:pointer;text-decoration:none;display:inline-block;margin:2px;vertical-align:middle}button:hover,a:hover{border-color:var(--a)}button.on,.on{background:#00746e;color:white}input{cursor:text}#search{width:100%;margin:10px 0}h2{font-size:clamp(22px,4vw,32px);line-height:1.2;margin:12px 0}h3{font-size:18px;margin:14px 0 6px}small,summary{color:var(--a);font-weight:650;cursor:pointer}p{margin:8px 0 14px}section,details{border-radius:14px;background:var(--soft);padding:16px;margin:14px 0;overflow-wrap:anywhere}section button,section a,section input,section select,details button{background:var(--paper)}pre{background:#082639;color:#c6f9ea;padding:16px;border-radius:12px;overflow:auto;font:14px/1.65 monospace}i{display:inline-block;text-align:center;padding:8px;margin:2px;border:1px solid #6999aa;border-radius:8px;min-width:24px;font-style:normal}i.on{outline:2px solid var(--a)}.flow{color:var(--a);font-weight:bold;text-align:center;padding:14px;border-block:1px solid #87b0bd66}.muted{color:var(--muted);font-size:14px}progress{accent-color:#00a482;vertical-align:middle}#hits button{display:block;width:100%;text-align:left}button:disabled{opacity:.65;cursor:default}@media(max-width:550px){dialog{font-size:15px}button,a,select{padding:9px}section{padding:11px}header{font-size:14px}}.mind{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center}.mind b{grid-column:1/-1;background:var(--a);color:var(--paper);padding:10px;border-radius:14px}.mind div{padding:9px;background:var(--paper);border-top:3px solid var(--a);border-radius:7px;font-size:14px}.mind strong{display:block;color:var(--a)}.mind div:last-child{grid-column:1/-1}nav button[aria-pressed=true]{background:#00746e;color:white}",
function trace(id,input,k){let a=input.slice(),frames=[],s=[],step=(i,t,j=-1)=>frames.push([a.slice(),i,t,j]),swap=(i,j)=>[a[i],a[j]]=[a[j],a[i]];if(id===3)a.sort((x,y)=>x-y);step(-1,id===3?'Sorted first. Indices start at 0.':'Start with '+a.length+' items.');let n=a.length;if(id===3||id===4){let l=0,r=n-1;while(l<=r){let m=id===3?Math.floor((l+r)/2):l;step(m,'Check index '+m+' in ['+l+', '+r+'] • '+a[m]+' vs '+k);if(a[m]===k){step(m,'Found at index '+m);return frames}if(id===4||a[m]<k)l=m+1;else r=m-1}step(-1,'Absent • return −1')}else if(id===5){for(let i=n-1;i>0;i--)for(let j=0;j<i;j++){step(j,'Compare neighbours',j+1);if(a[j]>a[j+1]){swap(j,j+1);step(j,'Swap out-of-order values',j+1)}}}else if(id===6){for(let i=1;i<n;i++){let j=i;step(i,'Insert '+a[i]+' into the sorted prefix');while(j&&a[j-1]>a[j]){swap(j,j-1);j--;step(j,'Move left to index '+j)}}}else if(id===7){for(let i=0;i<n;i++){let m=i;for(let j=i+1;j<n;j++){if(a[j]<a[m])m=j;step(m,'Smallest so far = '+a[m],j)}swap(i,m);step(i,'Fix position '+i)}}else{let sum=0;for(let i=0;i<n;i++){let j=id===1?n-1-i:i;sum+=a[j];s.push(a[j]);step(j,!id?'Running sum = '+sum:(id===1?'Pop':id===2?'Serve':id===9?'Level '+Math.floor(Math.log2(i+1)):'Follow next')+' → '+s.join(', '))}}if(id>=5&&id<=7)step(-1,'Sorted • '+a.join(', '));return frames},
function lab(root,algo,examples,trace,extra){let $=id=>root.getElementById(id),frames=[],pos=0,clock,stop=()=>clearInterval(clock),id=+$('algo').value;function draw(){let [a,i,text,j]=frames[pos];$('cells').innerHTML=a.map((x,y)=>(id===9&&[1,3,7].includes(y)?'<br>':id===8&&y?' → ':'')+'<i class="'+([i,j].includes(y)?'on':'')+'">'+x+'<br><sub>'+y+'</sub></i>').join('');$('step').textContent=(pos+1)+' / '+frames.length+' · '+text;if(pos===frames.length-1)stop()}
function reset(){stop();id=+$('algo').value;let a=$('nums').value.trim().split(/[ ,]+/),k=$('key').value;$('key').hidden=![3,4].includes(id);$('cost').textContent=algo[id][2]+' time · '+(id===8?'O(n) link array':'O(1) auxiliary space in iterative C code');$('src').textContent=examples[id][+$('lang').value];$('reason').textContent=extra[id][1]+' Practice: '+extra[id][2];$('log').textContent='';frames=[];pos=0;if(a.length>12||[...a,k].some(v=>!/^[-+]?\d{1,5}$/.test(v))){$('cells').textContent='Enter 1–12 integers (up to 5 digits) and an integer key.';$('step').textContent='';return}frames=trace(id,a.map(Number),+k);draw();$('log').textContent=frames.map(([a,i,t],n)=>(n+1)+'. '+t+'  ['+a.join(', ')+']').join('\n')}
$('algo').onchange=reset;$('key').oninput=$('nums').oninput=reset;$('lang').onchange=()=>$('src').textContent=examples[id][+$('lang').value];$('pause').onclick=stop;$('reset').onclick=reset;$('play').onclick=()=>{stop();if(!frames.length)return;if(pos===frames.length-1){pos=0;draw()}if(frames.length>1)clock=setInterval(()=>{pos++;draw()},850)};for(let x of ['next','prev'])$(x).onclick=()=>{stop();if(frames.length){pos=Math.min(frames.length-1,Math.max(0,pos+(x==='next'?1:-1)));draw()}};reset();return stop},
function archive(entries){let body=[],central=[],offset=0,enc=new TextEncoder(),u=n=>[n&255,(n>>>8)&255],d=n=>[...u(n),...u(n>>>16)];for(let [name,data] of entries){let f=enc.encode(name),b=typeof data==='string'?enc.encode(data):data,c=-1;for(let x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}let meta=[20,0,0,8,0,0,0,0,33,0,...d(~c),...d(b.length),...d(b.length),...u(f.length),0,0];let h=new Uint8Array([80,75,3,4,...meta,...f]);body.push(h,b);central.push(80,75,1,2,20,0,...meta,...Array(10).fill(0),...d(offset),...f);offset+=h.length+b.length}let count=u(entries.length);return new Blob([...body,new Uint8Array([...central,80,75,5,6,0,0,0,0,...count,...count,...d(central.length),...d(offset),0,0])],{type:'application/zip'})});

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
;(function hub(chapters,more,extra,data,algo,examples,css,trace,lab,archive){
function walk(id,raw,param=''){
 const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};
 check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];
 if(id>=12&&id<=14){check(/^[A-Za-z0-9]{1,18}$/.test(raw)&&(id===14||/^[A-Za-z0-9]{1,18}$/.test(param)),'Use 1–18 English letters or digits per word.');a=[...raw];push(a,'First word');if(id===12){for(const c of param){a.push(c);push(a,'Append '+c,a.length-1)}push(a,'Result '+a.join('')+' • C buffer needs '+(a.length+1)+' bytes')}
 if(id===13){let i=0;while(i<a.length&&a[i]===param[i]){push(a,'Equal at '+i,i);i++}push(a,raw===param?'Equal':(a[i]||'end')+' versus '+(param[i]||'end')+' • first word comes '+(raw<param?'before':'after')+' second',i)}
 if(id===14){let [i,n,...r]=ints(param);check(!r.length&&i>=0&&n>=0&&i+n<=a.length,'Use a start and a length inside the word.');for(let j=i;j<i+n;j++){out.push(a[j]);push(a,'Copy → '+out.join(''),j)}push(out,'Length '+n)}return frames}
 if(id===19){let tokens=parts(raw);check(tokens.length<=25,'Use at most 25 tokens.');for(let x of tokens){if(/^-?\d{1,4}$/.test(x))s.push(+x);else{check(s.length>=2&&/^[+*/-]$/.test(x),'Supply two operands before each operator.');let r=s.pop(),l=s.pop();check(x!=='/'||r!==0,'Cannot divide by zero.');let v=x==='+'?l+r:x==='-'?l-r:x==='*'?l*r:Math.trunc(l/r);check(Number.isSafeInteger(v),'Use smaller numbers.');s.push(v);x=l+' '+x+' '+r+' = '+v}push(s,'Read '+x,s.length-1)}check(s.length===1,'One result must remain. Add the missing operator.');return frames}
 if(id===20){let rank={'+':1,'-':1,'*':2,'/':2},need=true;check(raw.length<=35,'Use 35 characters or fewer.');for(let x of raw.replace(/\s/g,'')){if(need&&/[A-Za-z0-9]/.test(x)){out.push(x);need=false}else if(need&&x==='(')s.push(x);else if(!need&&x===')'){while(s.length&&s.at(-1)!=='(')out.push(s.pop());check(s.pop()==='(','Unmatched closing bracket.')}else{check(!need&&rank[x],'Use single operands and binary + − * / operators.');while(rank[s.at(-1)]>=rank[x])out.push(s.pop());s.push(x);need=true}push(s,'Read '+x+' • output '+out.join(' '))}check(!need&&!s.includes('('),'Complete the expression and close brackets.');while(s.length){out.push(s.pop());push(s,'Output '+out.join(' '))}push(out,'Postfix '+out.join(' '));return frames}
 if([31,32,33,36,37,38].includes(id)){
 let words=parts(raw);check(words.length<=18,'Use at most 18 edges.');let edges=words.map(w=>{check((id>=36?/^\d-\d:\d{1,3}$/:/^\d-\d$/).test(w),id>=36?'Use edges like 0-1:4 with vertices 0…9 and weights 0…999.':'Use edges like 0-1 1-2 with vertices 0…9.');return w.split(/[-:]/).map(Number)}),V=[...new Set(edges.flatMap(e=>e.slice(0,2)))],adj=new Map(V.map(v=>[v,[]])),seen=new Set(),start=+param;
 if(id!==33&&id!==38)check(/^\d$/.test(param)&&V.includes(start),'Choose a start vertex in the graph.');for(let [x,y,w] of edges){adj.get(x).push([y,w]);adj.get(y).push([x,w])}
 if(id===33){for(let v of V)push(V.map(u=>+adj.get(v).some(([x])=>x===u)),'Row '+v+' • columns '+V.join(', '));return frames}
 for(let v of V)push(adj.get(v).map(([x,w])=>w===undefined?x:x+' ('+w+')'),'Neighbours of '+v);
 if(id===31){let q=[start];seen.add(start);for(let i=0;i<q.length;i++){let v=q[i];out.push(v);for(let [x] of adj.get(v))if(!seen.has(x)){q.push(x);seen.add(x)}push(out,'Visit '+v+' • queue '+(q.slice(i+1).join(', ')||'empty'),i)}}
 if(id===32){function dfs(v){seen.add(v);out.push(v);push(out,'Enter '+v,out.length-1);for(let [x] of adj.get(v))if(!seen.has(x))dfs(x);push(out,'Return from '+v)}dfs(start)}
 if(id===36){let d=new Map(V.map(v=>[v,Infinity]));d.set(start,0);let show=t=>push(V.map(x=>x+' → '+(isFinite(d.get(x))?d.get(x):'∞')),t);show('Initial distances');while(true){let v;for(let x of V)if(!seen.has(x)&&d.get(x)<(d.get(v)??Infinity))v=x;if(v===undefined)break;seen.add(v);show('Settle '+v);for(let [x,w] of adj.get(v))if(d.get(x)>d.get(v)+w){d.set(x,d.get(v)+w);show('Improve '+x+' via '+v)}}show('Final distances from '+start)}
 if(id>=37){let cost=0;function take([x,y,w]){out.push(x+'–'+y);cost+=w;push(out,'Add weight '+w+' • total '+cost,out.length-1)}if(id===37){seen.add(start);while(seen.size<V.length){let best;for(let e of edges)if(seen.has(e[0])!==seen.has(e[1])&&(!best||e[2]<best[2]))best=e;if(!best)break;seen.add(best[0]);seen.add(best[1]);take(best)}}else{let par=V.slice().map((_,i)=>i),size=V.map(()=>1),find=i=>par[i]===i?i:par[i]=find(par[i]);for(let e of edges.sort((a,b)=>a[2]-b[2])){let x=find(V.indexOf(e[0])),y=find(V.indexOf(e[1]));if(x===y){push(out,'Skip cycle '+e[0]+'–'+e[1]);continue}if(size[x]<size[y])[x,y]=[y,x];par[y]=x;size[x]+=size[y];take(e)}}push(out,out.length===V.length-1?'Minimum weight '+cost:'Disconnected graph • no spanning tree')}
 return frames}
 a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');
 if(id===10||id===11){check(k>=0&&k<n+(id===10?1:0),'Choose a valid zero-based index.');if(id===10){for(let j=n;j>k;j--){a[j]=a[j-1];push(a,'Shift right',j)}a[k]=v}else{for(let j=k;j<n-1;j++){a[j]=a[j+1];push(a,'Shift left',j)}a.pop()}push(a,'New length '+a.length);return frames}
 if([15,16,18].includes(id)){check(k>=0&&k<=n+1,'Use a removal count between 0 and length + 1.');let head=null,tail=null;function list(){let r=[];for(let x=head;x;x=x.next)r.push(x.value);return r}for(let value of a){let node={value,next:null};if(id===15)s.push(value);else if(id===16){node.next=head;head=node}else{if(tail)tail.next=node;else head=node;tail=node}push(id===15?s:list(),(id===18?'Enqueue ':'Push ')+value+(id===15?' • top at right':' • head at left'))}while(k-->0){if(!s.length&&!head){push([],'Underflow • stop');break}let x;if(id===15)x=s.pop();else{x=head.value;head=head.next;if(!head)tail=null}push(id===15?s:list(),'Removed '+x)}return frames}
 if(id===17){check(k>0&&k<=12,'Capacity must be 1–12.');let q=Array(k).fill('·'),f=0,r=0,count=0;for(let x of a){if(count===k){let old=q[f];q[f]='·';f=(f+1)%k;count--;push(q,'Serve '+old+' • front '+f)}q[r]=x;r=(r+1)%k;count++;push(q,'Add '+x+' • front '+f+' • next write '+r)}return frames}
 function swap(i,j){[a[i],a[j]]=[a[j],a[i]];push(a,'Swap '+i+' and '+j,i,j)}
 if(id===21){function merge(l,r){if(r-l<2)return;let m=(l+r)>>1;push(a,'Divide ['+l+', '+(r-1)+'] at '+m,l,r-1);merge(l,m);merge(m,r);let x=a.slice(l,m),y=a.slice(m,r),i=0,j=0;for(let h=l;h<r;h++)a[h]=j===y.length||i<x.length&&x[i]<=y[j]?x[i++]:y[j++];push(a,'Merge sorted halves',l,r-1)}merge(0,n)}
 if(id===22){function quick(l,r){if(l>=r)return;let m=l;push(a,'Pivot '+a[r],r);for(let i=l;i<r;i++)if(a[i]<a[r])swap(i,m++);swap(m,r);quick(l,m-1);quick(m+1,r)}quick(0,n-1)}
 if(id===23){function down(i,len){while(2*i+1<len){let j=2*i+1;if(j+1<len&&a[j+1]>a[j])j++;if(a[i]>=a[j])break;swap(i,j);i=j}}for(let i=(n>>1)-1;i>=0;i--)down(i,n);for(let j=n-1;j>0;j--){swap(0,j);down(0,j)}}
 if(id>=21&&id<=23)push(a,'Sorted');
 if(id>=24&&id<=27){let nodes=a.map(value=>({value,next:null,prev:null}));let head=nodes[0],ring=id===26,dbl=id===25;nodes.forEach((x,i)=>{x.next=nodes[i+1]||(ring?head:null);if(dbl)x.prev=nodes[i-1]||null});let show=t=>{let r=[],x=head;while(x&&r.length<=n){r.push(x.value);x=x.next;if(x===head)break}push(r,t+(ring?' • last → head':''))};if(id===27){let prev=null;while(head){let next=head.next;head.next=prev;prev=head;head=next;out.unshift(prev.value);push(out,'Reversed prefix • next '+(head?.value??'end'))}head=prev;show('New head')}else{check(k>=0&&k<=n,'Index must lie between zero and length.');let prev=nodes[k-1]||(ring?nodes.at(-1):null),next=nodes[k]||(ring?head:null),node={value:v,next};if(prev)prev.next=node;if(k===0)head=node;if(dbl){node.prev=prev;if(next)next.prev=node}show('Inserted '+v);if(dbl){let r=[];for(let p=k===n?node:nodes.at(-1);p;p=p.prev)r.push(p.value);push(r,'Follow prev from tail')}if(prev)prev.next=next;if(k===0)head=next;if(dbl&&next)next.prev=prev;show('Deleted '+v)}}
 if(id>=28&&id<=30){let root=null;function insert(x,v){if(!x)return {v,l:null,r:null};if(v!==x.v){let d=v<x.v?'l':'r';push([x.v,v],v+' goes '+(d==='l'?'left':'right')+' of '+x.v);x[d]=insert(x[d],v)}else push([v],'Duplicate skipped');return x}for(let v of a)root=insert(root,v);function visit(x){if(!x)return;function emit(){out.push(x.v);push(out,'Visit '+x.v,out.length-1)}if(id===28)emit();visit(x.l);if(id===29)emit();visit(x.r);if(id===30)emit()}visit(root)}
 if(id===34||id===35){check(k>=1&&k<=12,'Use 1–12 buckets.');let table=Array.from({length:k},()=>[]),show=(t,h)=>push(table.map(x=>x.join(' → ')||'·'),t,h);for(let x of a){let h=((x%k)+k)%k,j=0;if(id===35)while(j<k&&table[h].length){show('Collision at '+h,h);h=(h+1)%k;j++}if(j===k){show('Full • cannot insert '+x,-1);break}table[h].push(x);show('Store '+x+' in bucket '+h,h)}}return frames
}
let host=document.createElement('div');document.body.append(host);let root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+css+'</style><dialog aria-label="Student learning hub"><header><b>Sir Sagar Mahajan · Learning Hub</b><div><button id="mode">Theme</button><button id="exit" aria-label="Close learning hub">✕</button></div></header><main></main></dialog>';let dialog=root.querySelector('dialog'),main=root.querySelector('main'),get=id=>root.getElementById(id),names={dv:'DV',stqa:'STQA',dsa:'DSA',se:'SE',fs:'FSD'},topics=Object.fromEntries(Object.entries(data).map(([k,v])=>[k,v.split('\n').map(row=>row.split('|'))])),all=Object.keys(names).flatMap(k=>topics[k].map((r,i)=>[k,i,r])),key='sagar-study-2',state={done:[],stars:[],scores:[]},local=true,courseId='dsa',u=2,stop=()=>{},handle;try{let saved=JSON.parse(localStorage.getItem(key));if(saved)state=saved}catch{local=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{local=false}}function download(name,blob){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}function theme(){dialog.classList.toggle('dark',!!state.dark);get('mode').textContent=state.dark?'Light':'Dark'}get('mode').onclick=()=>{state.dark=!state.dark;save();theme()};get('exit').onclick=()=>dialog.close();dialog.onclose=()=>{if(dialog.open)return;stop();if(location.hash.startsWith('#study'))history.replaceState(history.state,'',location.pathname+location.search)};let button=(id,t,on=false)=>`<button id="${id}" class="${on?'on':''}">${t}</button>`,jump=(k,i,t)=>`<button data-go="${k}${i}">${t}</button>`;root.addEventListener('click',e=>{let v=e.target.dataset.go;if(v){let query=get('search')?.value.trim().toLowerCase();render(v.slice(0,-1),+v.slice(-1));if(v.startsWith('dsa')&&query){let n=algo.findIndex(([t,unit])=>unit===+v.slice(-1)&&t.toLowerCase().includes(query));if(n>=0){get('algo').value=n;get('algo').onchange();get('algo').scrollIntoView({block:'center'})}}}});
function render(k=courseId,i=u){stop();theme();courseId=k;u=i;studyAddress(k,i);let id=k+i,notes=chapters[id],[title,en,mr,flow,q,right,b,c,ai,ask]=topics[k][i],dsa=k==='dsa',idx=[0,1,3,8,9][i],raw=known(k).filter(f=>units[k]?(known(k).indexOf(f)>>1)===i:new RegExp('^UNIT '+(i+1)+'(?:[ _\\.]|$)','i').test(f)),note=[names[k]+' · '+(i+1)+' · '+title,en,mr,flow,'AI · '+ai,'Interview · '+ask,'Test · '+q,'Answer · '+right].join('\n\n'),choices=[right,b,c],rot=(i+Object.keys(names).indexOf(k))%3,options=choices.slice(rot).concat(choices.slice(0,rot));main.innerHTML=`<nav>${Object.entries(names).map(([v,t])=>jump(v,v===k?i:0,t)).join('')} ${button('dash','My progress')}</nav><input id="search" type="search" aria-label="Search all subjects" placeholder="Search all subjects, examples and algorithms…"><div id="hits"></div><div id="lesson"><small>${names[k]} · ${k==='fs'||k==='se'?'STUDY PATH':'UNIT'} ${i+1} / 5</small><h2>${title}</h2><div><button id="shareUnit">${dsa?'Copy algorithm link':'Copy lesson link'}</button> <small role="status" id="shareState"></small><input id="linkBox" readonly aria-label="Share link" style="width:100%;display:none"></div><div>${topics[k].map((r,n)=>`<button data-go="${k+n}" class="${n===i?'on':''}" title="${r[0]}">${n+1}</button>`).join('')} ${button('star',state.stars.includes(id)?'★ Saved':'☆ Save')} ${button('done',state.done.includes(id)?'✓ Completed':'Mark complete')}</div><p>${en}</p><p lang="mr">${mr}</p><div class="flow">${flow}</div><h3>Study notes · सविस्तर अभ्यास</h3><div class="muted">${k==='fs'?'Semester VI · Experiments 1–13 across five units':k==='dsa'?'Mechanical Engineering · Lab 01–10 and extension exercises':k==='se'?'Companion notes · Software Engineering lecture series':'CSE (AI) · NEP 2023'} · ${notes.length} sections</div>${button('allNotes','Expand all notes')}${notes.map(([label,body,mar],n)=>'<details class="chapter" '+(n===0?'open':'')+'><summary>'+String(n+1).padStart(2,'0')+' · '+escapeText(label)+'</summary><p>'+escapeText(body)+'</p>'+(label==='Self-check'?'<details><summary>Check answer · उत्तर</summary>':'')+'<p lang="mr">'+escapeText(mar)+'</p>'+(label==='Self-check'?'</details>':'')+'</details>').join('')}<details><summary>Mind map · last-minute revision</summary><div class="mind"><b>${title}</b><div><strong>Steps</strong>${flow}</div><div><strong>Remember</strong>${right} · ${q}</div><div><strong>Application</strong>${ai}</div><div><strong>Interview</strong>${ask}</div><div lang="mr"><strong>उजळणी</strong>${mr}</div></div></details>${dsa?`<section><h3>Algorithm lab</h3><select aria-label="Algorithm" id="algo">${algo.map(([t],n)=>`<option value="${n}" ${n===idx?'selected':''}>U${algo[n][1]+1} · ${t}</option>`).join('')}</select><p class="muted" id="help"></p><input aria-label="Array values" id="nums" value="8, 3, 12, 5, 19, 7"><label id="paramLabel" for="key"></label><input aria-label="Search key" id="key" size="5" value="12" title="Search key"><button id="example">Example</button><div id="chart"></div><p id="cells" style="text-align:center"></p><p id="step" aria-live="polite"></p>${['Play','Pause','Prev','Next','Reset'].map(t=>button(t.toLowerCase(),t,t==='Play')).join('')}<details><summary>Full dry run</summary><pre id="log"></pre></details><div id="reason"></div><p id="cost"></p><select id="lang" aria-label="Code language">${['C','C++','Java','Python'].map((l,x)=>`<option value="${x}">${l}</option>`).join('')}</select><pre id="src"></pre><p id="hint" class="muted">Call run with the array and key. C also takes the length. Sort first for binary search. Sorting routines update the input. Avoid reading beyond the last index.</p></section>`:''}<section><small>PLACEMENT PRACTICE</small><h3>${ask}</h3><p>AI application · ${ai}</p><b>Try it</b> · ${q}<div id="choices">${options.map((v,j)=>button('ans'+j,v)).join('')}</div><div role="status" id="result"></div></section><details><summary>Revision · ${names[k]} cheat sheet</summary>${topics[k].map(([t,e,m,f],n)=>jump(k,n,t)+'<p>'+f+'</p>').join('')}</details><details><summary>Question bank · 10 practice questions</summary>${topics[k].map(([t,e,m,f,q,r,b,c,a,w],n)=>'<h3>'+(n+1)+' · '+t+'</h3><p>'+w+'</p><p>Explain the steps in “'+f+'” with your own example.</p>').join('')}</details><h3>Study materials</h3>${button('pack','Download unit ZIP',true)}${button('sheet','Cheat sheet ↓')}${button('slides','Revision slides ↓')}${button('print','Print / Save PDF')}${raw.map(f=>`<a href="${courseLink(k,f)}" data-file="${f}">${f.split('.').pop().toUpperCase()} ↓</a>`).join('')}<div id="msg" role="status"></div><p>${i<4?jump(k,i+1,'Next · '+topics[k][i+1][0]):jump(k,0,'Review from start')}</p></div><footer><a href="learn.html">Practice tests</a><a href="campus.html">Campus tools</a><a href="https://www.youtube.com/@SirSagarMahajan/search?query=${encodeURIComponent(title)}">Search channel</a>${typeof videos!=='undefined'?videos.filter(a=>a[3]===k).map(a=>'<a href="https://www.youtube.com/watch?v='+a[2]+'">▶ '+a[1]+'</a>').join(''):''}<a href="mailto:sirsagarmahajan@gmail.com?subject=${encodeURIComponent('Feedback · '+title)}">Give feedback</a></footer>`;
main.querySelectorAll('nav [data-go]').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.go.slice(0,-1)===k)));if(dsa){stop=lab(root,algo,examples,trace,extra,more);const choice=get('algo'),loadSample=choice.onchange;choice.onchange=()=>{const n=Number(choice.value),unit=algo[n][1];if(unit!==i){render('dsa',unit);get('algo').value=String(n);get('algo').onchange();get('algo').scrollIntoView({block:'center'});return}loadSample();studyAddress('dsa',unit,n)}}
get('shareUnit').onclick=async()=>{let address=new URL(location.href);if(dsa)address.hash='study-dsa'+(i+1)+'-a'+(Number(get('algo').value)+1);let box=get('linkBox');box.value=address.href;try{await navigator.clipboard.writeText(box.value);get('shareState').textContent='Link copied'}catch{box.style.display="block";box.select();get('shareState').textContent='Copy the selected link'}};get('allNotes').onclick=()=>{let rows=main.querySelectorAll('.chapter');let expand=Array.from(rows).some(e=>!e.open);rows.forEach(e=>e.open=expand);get('allNotes').textContent=expand?'Collapse notes':'Expand all notes'};dialog.scrollTop=0;get('search').oninput=e=>{let v=e.target.value.trim().toLowerCase(),hits=all.filter(([s,j,r])=>[names[s],items.find(t=>t[1]===s)?.[0],...r,...chapters[s+j].flat(),...(s==='dsa'?algo.filter(a=>a[1]===j).map(a=>a[0]):[])].join(' ').toLowerCase().includes(v));get('hits').innerHTML=v?hits.map(([s,j,r])=>jump(s,j,names[s]+' · '+r[0])).join('')||'No match. Try a subject or a shorter word.':'';get('lesson').hidden=!!v};for(let [control,prop] of [['star','stars'],['done','done']])get(control).onclick=()=>{state[prop]=state[prop].includes(id)?state[prop].filter(x=>x!==id):state[prop].concat(id);save();render()};options.forEach((v,j)=>get('ans'+j).onclick=()=>{let ok=v===right;get('result').textContent=(ok?'Correct. ':'Answer: '+right+'. ')+en;get('choices').querySelectorAll('button').forEach(el=>el.disabled=true);state.scores.unshift([id,ok,Date.now()]);state.scores.length=Math.min(100,state.scores.length);save()});get('dash').onclick=dashboard;
get('sheet').onclick=()=>download(names[k]+'-revision.txt',new Blob([topics[k].map(r=>[r[0],r[3],r[1],r[2]].join('\n')).join('\n\n')]));function pages(){return [[title,en],['मराठीत समजून घ्या',mr],['How it works',flow],...notes.flatMap(([h,b,m])=>[[h,b],[h==='Self-check'?'उत्तर':'मराठीत · '+h,m]]),...(dsa?extra.filter((row,n)=>algo[n][1]===i).map(([name,desc,tryIt])=>[name,desc+' '+tryIt]):[]),['AI in practice',ai],['Interview',ask],['Check yourself',q+'   •   '+options.join('   /   ')],['Answer',right+' — '+en]]}function escapeText(t){return t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}function lessonHTML(){return '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>'+escapeText(title)+'</title><style>body{margin:0;font:clamp(18px,3vw,35px)/1.55 system-ui;color:#11304c}section{box-sizing:border-box;min-height:100vh;padding:8vw;background:#eff8fa;border-top:8px solid #00746e;scroll-snap-align:start}h1{color:#006c65}html{scroll-snap-type:y proximity}@media print{section{min-height:0;break-inside:avoid;padding:12px}body{font-size:13pt}h1{font-size:16pt}}</style>'+pages().map(([h,t],x)=>'<section><small>Sir Sagar Mahajan · '+names[k]+' / '+(i+1)+' · '+(x+1)+'</small><h1>'+escapeText(h)+'</h1>'+escapeText(t)+'</section>').join('')}
function ppt(){let p=pages(),files=[],ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',schema='xmlns:p="'+ns+'presentationml/2006/main" xmlns:r="'+rel+'" xmlns:a="'+ns+'drawingml/2006/main"',types='',tree='<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>',rels=(name,list)=>files.push([name,'<Relationships xmlns="'+ns+'package/2006/relationships">'+list.map(([type,path],j)=>`<Relationship Id="rId${j+1}" Type="${rel}/${type}" Target="${path}"/>`).join('')+'</Relationships>']);function add(path,type,xml){files.push([path,xml]);types+='<Override PartName="/'+path+'" ContentType="application/vnd.openxmlformats-officedocument.presentationml.'+type+'+xml"/>'}rels('_rels/.rels',[['officeDocument','ppt/presentation.xml']]);rels('ppt/_rels/presentation.xml.rels',[['slideMaster','slideMasters/slideMaster1.xml'],...p.map((_,j)=>['slide','slides/slide'+(j+1)+'.xml'])]);add('ppt/presentation.xml','presentation.main',`<p:presentation ${schema}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${p.map((_,j)=>`<p:sldId id="${256+j}" r:id="rId${2+j}"/>`).join('')}</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`);let blank='<p:cSld><p:spTree>'+tree+'</p:spTree></p:cSld>';add('ppt/slideMasters/slideMaster1.xml','slideMaster',`<p:sldMaster ${schema}>${blank}<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>`);rels('ppt/slideMasters/_rels/slideMaster1.xml.rels',[['slideLayout','../slideLayouts/slideLayout1.xml']]);add('ppt/slideLayouts/slideLayout1.xml','slideLayout',`<p:sldLayout ${schema} type="blank">${blank}</p:sldLayout>`);rels('ppt/slideLayouts/_rels/slideLayout1.xml.rels',[['slideMaster','../slideMasters/slideMaster1.xml']]);p.forEach(([h,t],j)=>{let shape=(num,text,y,sz,color,ht)=>`<p:sp><p:nvSpPr><p:cNvPr id="${num}" name="Text ${num}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="760000" y="${y}"/><a:ext cx="10600000" cy="${ht}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr><p:txBody><a:bodyPr><a:normAutofit/></a:bodyPr><a:lstStyle/><a:p><a:r><a:rPr sz="${sz}" b="${num===3?1:0}"><a:solidFill><a:srgbClr val="${color}"/></a:solidFill><a:latin typeface="Arial"/><a:cs typeface="Nirmala UI"/></a:rPr><a:t>${escapeText(text)}</a:t></a:r></a:p></p:txBody></p:sp>`;add('ppt/slides/slide'+(j+1)+'.xml','slide',`<p:sld ${schema}><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="F1F9FB"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>${tree}${shape(2,'SIR SAGAR MAHAJAN     /     '+names[k]+'     /     '+(i+1)+'                                      '+(j+1)+' of '+p.length,540000,1500,'00736C',500000)}${shape(3,h,1330000,3400,'07304C',1100000)}${shape(4,t,2720000,2300,'163E54',3500000)}</p:spTree></p:cSld></p:sld>`);rels('ppt/slides/_rels/slide'+(j+1)+'.xml.rels',[['slideLayout','../slideLayouts/slideLayout1.xml']])});files.push(['[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types+'</Types>']);return archive(files)}get('slides').onclick=()=>download(names[k]+'-'+(i+1)+'-revision.pptx',ppt());get('print').onclick=()=>{let f=document.createElement('iframe');f.style.cssText='position:fixed;left:-9999px;width:800px;height:900px';f.onload=()=>{f.contentWindow.print();setTimeout(()=>f.remove(),60000)};f.srcdoc=lessonHTML();root.append(f)}
let msg=get('msg');async function pull(f){let res=await fetch(courseLink(k,f),{credentials:'omit',signal:AbortSignal.timeout(90000)});if(!res.ok)throw Error();let b=new Uint8Array(await res.arrayBuffer());if(![37,80,208].includes(b[0]))throw Error();return b}main.querySelectorAll('[data-file]').forEach(a=>a.onclick=async e=>{e.preventDefault();let f=a.dataset.file;msg.textContent='Loading…';try{download(f.split('/').pop(),new Blob([await pull(f)]));msg.textContent='Download ready.'}catch{msg.textContent='Unable to fetch. Try the original course page.'}});get('pack').onclick=async e=>{let el=e.target;el.disabled=true;msg.textContent='Preparing your unit…';let bundle=[['Detailed notes.txt',notes.map(r=>r.join('\n')).join('\n\n')],['Revision.txt',note],['Lesson.html',lessonHTML()],['Revision.pptx',new Uint8Array(await ppt().arrayBuffer())],['Practice.txt',topics[k].map(r=>r[9]+'\n'+r[4]+' '+r[5]).join('\n\n')]];if(dsa)algo.forEach(([t,n],j)=>{if(i!==n)return;let r=more[j-10],folder=t.replace(/[^a-zA-Z0-9 ]/g,'').trim()+'/';let steps=r?walk(j,r[3],r[4]):trace(j,[8,3,12,5,19,7],12);bundle.push([folder+'Walkthrough.txt',extra[j].join('\n')+'\n'+(r?'Input: '+r[3]+' '+r[4]+'\nCore snippets require surrounding declarations. Run walk.js with Node.js.\n':'')+steps.map(([a,b,t])=>t+' ['+a.join(', ')+']').join('\n')]);examples[j].forEach((code,l)=>bundle.push([folder+(r?['C.txt','Cpp.txt','Java.txt','Python.txt','walk.js']:['run.c','run.cpp','Demo.java','run.py'])[l],code]))});let missed=[];for(let f of raw){try{bundle.push([f.split('/').pop(),await pull(f)])}catch{missed.push(f);bundle.push([f.split('/').pop()+'.url','[InternetShortcut]\r\nURL='+courseLink(k,f)])}}download(names[k]+'-'+(i+1)+'.zip',archive(bundle));msg.textContent=missed.length?'Included links for files that could not be fetched: '+missed.join(', '):'Unit ready.';el.disabled=false}}
function dashboard(){stop();main.innerHTML=`${button('back','← Lesson')}<h2>My progress</h2><progress max="25" value="${state.done.length}"></progress> ${state.done.length} / 25 completed<p>${local?'Saved in this browser. Use a private synced folder to move your record between devices.':'Session only. Export to keep your progress.'}</p>${button('export','Export progress')}${button('import','Import progress')}<input hidden type="file" accept=".json" id="pick"><div id="status"></div><h3>Saved topics</h3>${all.filter(([k,i])=>state.stars.includes(k+i)).map(([k,i,r])=>jump(k,i,r[0])).join('')||'Select ☆ Save on a lesson.'}<h3>Test history</h3>${state.scores.map(([v,ok,date])=>jump(v.slice(0,-1),+v.slice(-1),(ok?'✓ ':'Review · ')+names[v.slice(0,-1)]+' '+(+v.slice(-1)+1)+' · '+new Date(date).toLocaleDateString())).join('')||'Try a practice question.'}`;dialog.scrollTop=0;get('back').onclick=()=>render();get('export').onclick=()=>download('Sagar-progress.json',new Blob([JSON.stringify(state)]));get('import').onclick=()=>get('pick').click();get('pick').onchange=async e=>{try{let f=e.target.files[0];if(f.size>65536)throw Error();let x=JSON.parse(await f.text()),valid=v=>all.some(([s,j])=>s+j===v);if(![x.stars,x.done].every(a=>Array.isArray(a)&&a.every(valid))||!Array.isArray(x.scores)||!x.scores.every(a=>Array.isArray(a)&&valid(a[0])&&typeof a[1]==='boolean'&&Number.isFinite(a[2])))throw Error();for(let p of ['done','stars'])state[p]=[...new Set([...state[p],...x[p]])];state.scores=[...new Map([...state.scores,...x.scores].map(a=>[a[2],a])).values()].sort((a,b)=>b[2]-a[2]).slice(0,100);save();dashboard()}catch{get('status').textContent='Choose a valid learning progress JSON file.'}}}
function open(k){render(k,k==='dsa'?2:0);if(!dialog.open)dialog.showModal()}document.addEventListener('click',e=>{let a=e.target.closest('[data-study]');if(a)open(a.dataset.study)});new MutationObserver(()=>{if(content.querySelector('[data-study]'))return;let fs=content.querySelector('#run'),library=content.querySelector('button.row[onclick^="visit"]');if(fs||library)content.insertAdjacentHTML('afterbegin','<button class="action" data-study="'+(fs?'fs':'dsa')+'">Learning Hub · Search & practice</button>')}).observe(content,{childList:true});function studyAddress(k,i,n){
 const suffix=Number.isInteger(n)?'-a'+(n+1):'';
 const hash='#study-'+k+(i+1)+suffix;
 if(location.hash!==hash)history.replaceState(history.state,'',hash);
}
function followStudyLink(){
 const m=location.hash.match(/^#study(?:-(dv|stqa|se|fs|dsa)([1-5])(?:-a([0-9]{1,2}))?)?$/);
 if(!m){if(dialog.open)dialog.close();return}
 const k=m[1]||'dsa',n=Number(m[3])-1,hasLab=k==='dsa'&&!!algo[n];
 render(k,hasLab?algo[n][1]:m[2]?Number(m[2])-1:2);
 if(!dialog.open)dialog.showModal();
 if(hasLab){get('algo').value=String(n);get('algo').onchange();get('algo').scrollIntoView({block:'center'})}
}
window.addEventListener('DOMContentLoaded',followStudyLink,{once:true});
window.addEventListener('hashchange',followStudyLink);})({
 "dv0": [
  [
   "Start with a decision",
   "A helpdesk needs staffing levels and a service comparison. Count arrivals per hour for staffing. For service, divide late tickets by all eligible tickets in each shift. Define “late” and the time window before counting. A chart reveals patterns quickly but hides individual records, so provide the table for exact lookup.",
   "कर्मचारी किती हवेत हे ठरवताना संख्या पाहा. कोणती शिफ्ट वेळेत काम करते हे ठरवताना उशिराचे प्रमाण पाहा."
  ],
  [
   "Identify the observation",
   "One row might mean a ticket or a message within a ticket. Three replies must not become three customers. Numeric measurements support arithmetic. A roll number is a categorical identifier even when written with digits. Ordinal ratings have order but the gaps need not be equal.",
   "एका ओळीचा अर्थ आधी ठरवा. ००७ हा क्रमांक आहे, त्याची सरासरी काढणे निरर्थक आहे."
  ],
  [
   "Encoding and visual honesty",
   "Use aligned lengths for comparison and position for trends. Start magnitude bars at zero. A cropped line axis may reveal small movement if the scale is explicit. Label units, source and dates. Pair colours with labels or shapes. A 3D pie can make the front slice look larger.",
   "८८ आणि ९० मधील फरक फक्त दोन आहे. अक्ष ८७ पासून सुरू केल्यास बार दिशाभूल करू शकतात."
  ],
  [
   "Python toolkit",
   "NumPy computes np.mean([4,6,20]) = 10. pandas groups rows with df.groupby('shift')['wait'].median(). A scikit-learn pipeline fits preprocessing on training rows before prediction. statsmodels can estimate a regression coefficient with a confidence interval. Compare fitted and actual values before interpreting a pattern.",
   "४, ६, २० यांची सरासरी १० आणि मध्यक ६ आहे. विद्यार्थ्यांना नेहमी किती वेळ लागतो हे सांगताना दोन्ही दाखवा."
  ],
  [
   "Self-check",
   "A has 12 late tickets among 120 and B has 9 among 60. Which needs more follow-up calls and which has worse punctuality?",
   "उत्तर तपासा. A ला १२ फोन करावे लागतील. B चे प्रमाण १५% आहे तर A चे १०% आहे."
  ]
 ],
 "dv1": [
  [
   "Cleaning without losing evidence",
   "Keep the raw file. Profile missingness and unique keys, trim whitespace, harmonize case and convert units. Flag impossible values separately. Decide duplicates using a business key and timestamp. Record counts after each step so that a change in the chart can be explained.",
   "दोन तिकिटांवर एकच नाव असले तरी ती वेगळी असू शकतात. ID व वेळ तपासूनच नोंद काढा."
  ],
  [
   "Missing data and preprocessing",
   "An unfinished ticket has unknown duration, not zero. Report how many are pending. Median imputation can preserve row count but reduces variation. Compare the result with complete cases. For modelling, learn replacement values from training data only. Standardization subtracts the mean and divides by standard deviation when it is nonzero.",
   "प्रलंबित तिकिटाला शून्य वेळ दिल्यास सेवा खोटी जलद दिसते. रिकाम्या नोंदींचे कारण नोंदवा."
  ],
  [
   "Univariate analysis",
   "For 2, 3, 4, 91 minutes the sum is 100, mean 25 and median 3.5. The long right tail pulls the mean upward. A histogram shows how often waits fall inside chosen intervals. Change bin width to see whether an apparent peak survives. Use category frequencies for text fields.",
   "९१ मिनिटे ही नोंद चुकीची आहे असे लगेच मानू नका. ती खरी गंभीर तक्रार असू शकते."
  ],
  [
   "Bivariate and multivariate analysis",
   "Plot ticket volume versus wait time. For category versus number, compare shift box plots. For two categories, use row percentages in a cross-tab. Split the volume plot by staffing level and colour by issue type. A pooled association can reverse within groups if the mix differs.",
   "दुपारची गर्दी व कमी कर्मचारी हे दोन्ही कारणीभूत असू शकतात. समान कर्मचारीसंख्या असलेल्या गटांची तुलना करा."
  ],
  [
   "Self-check",
   "Durations are 60 seconds, 2 minutes and blank. What is the median of the observed waits in minutes?",
   "६० सेकंद म्हणजे १ मिनिट. दोन उपलब्ध नोंदींचा मध्यक १.५ मिनिटे आहे. एक नोंद अपूर्ण आहे."
  ]
 ],
 "dv2": [
  [
   "Matplotlib workflow",
   "Create a figure and axes with fig, ax = plt.subplots(). Use ax.bar(['A','B'],[8,9]) for categories or ax.plot(days,counts) for ordered time. Add ax.set_ylabel('Tickets') and plt.show(). A pie needs mutually exclusive slices of one meaningful whole. Avoid it for many similar shares.",
   "बारमध्ये गटांची तुलना करा. दिवस क्रमाने लावून रेषा काढा. एकाच व्यक्तीला अनेक गटांत मोजले असेल तर pie टाळा."
  ],
  [
   "Distribution and association",
   "Scatter plots preserve pairs. Histograms count numeric intervals. In a standard box plot the box spans Q1 to Q3. IQR = Q3 − Q1. Whiskers reach observed points within 1.5 IQR of the box. Values beyond are investigation candidates. Equal medians can conceal very different spreads.",
   "Q1 = १०, Q3 = १८ तर IQR = ८. वरची मर्यादा ३० असल्याने ३१ वेगळा बिंदू दिसतो."
  ],
  [
   "Heatmap, treemap and waffle",
   "A heatmap maps a matrix to colour, such as weekday by hour. Keep the colour scale fixed across weeks. A treemap nests rectangles whose area reflects size. A 10 by 10 waffle chart uses one cell per percentage point. Round counts consistently so all 100 cells are assigned.",
   "१०० चौकटींपैकी ६० बस, २५ सायकल आणि १५ पायी असे रंगवा. रंगांसोबत संख्या लिहा."
  ],
  [
   "Word clouds and Seaborn",
   "Normalize repeated words and remove irrelevant stop words before sizing words by frequency. Losing context can turn “not helpful” into “helpful”. A strip plot jitters observations, a swarm arranges points to reduce overlap, a box summarizes spread and a joint plot adds marginal distributions. Try sns.jointplot(data=df,x='hours',y='marks').",
   "शब्द कितीदा आला हे कळते, मत सकारात्मक आहे का हे कळत नाही. मूळ वाक्य पुन्हा वाचा."
  ],
  [
   "Self-check",
   "Six marks are 41, 48, 52, 55, 59, 63. Count values in 40–49, 50–59 and 60–69. What should the three bars show?",
   "अनुक्रमे २, ३ आणि १. एकूण उंची ६ आहे का ते तपासा."
  ]
 ],
 "dv3": [
  [
   "Tableau and Power BI",
   "Both connect, transform, model and visualize data. Tableau emphasizes fields on shelves and marks. Power BI uses Power Query for shaping and DAX measures for calculations under filter context. Compare existing skills, sharing permissions, licence constraints and data refresh needs before choosing.",
   "डेटा कुठून येतो, कोण पाहणार आणि किती वेळाने बदलतो हे आधी विचारा."
  ],
  [
   "Tableau design flow",
   "Connect a file, inspect the preview, set types, check relationships, build a worksheet and assemble a dashboard. Test filters with a known record. A story can sequence views into an argument. Publish only after checking the intended audience and excluding personal details.",
   "एका ओळखीच्या ऑर्डरवरून मूळ रक्कम आणि आलेखातील रक्कम जुळवा. मगच dashboard शेअर करा."
  ],
  [
   "Types, dimensions and measures",
   "Data type describes values such as text, date, Boolean or number. Role controls grouping versus aggregation. A numeric ID can be a dimension. Discrete fields give headers and continuous fields give axes. Month names alone combine years, so use a year-month date when comparing consecutive months.",
   "जानेवारी २०२५ व जानेवारी २०२६ एकत्र येऊ नयेत म्हणून वर्षासहित महिना वापरा."
  ],
  [
   "File system and portability",
   "A .twb stores workbook definitions and connections. A .twbx can package local data and related assets. A .hyper file holds an extract. A .tds describes a data source and .tdsx can package supporting files. Live server permissions remain relevant. Test the package from a different folder.",
   "फक्त .twb पाठवल्यावर दुसऱ्या संगणकावर Excel चा मूळ पत्ता सापडेलच असे नाही."
  ],
  [
   "Self-check",
   "A workbook shows SUM(StudentID). How do you count students who appear in several rows?",
   "ID ला dimension करा. वेगळ्या विद्यार्थ्यांसाठी COUNTD वापरा. उदाहरणार्थ ७,७,९ मध्ये उत्तर २ आहे."
  ]
 ],
 "dv4": [
  [
   "Connect and validate",
   "A live source queries upstream data. An extract is a snapshot with a refresh schedule. Relating Orders to Items preserves their different levels of detail more naturally than a careless join. One ₹500 order joined to three items can incorrectly sum to ₹1,500. Check row counts and totals before charting.",
   "एका बिलात तीन वस्तू असल्या तरी बिलाची रक्कम तीनदा मोजू नका. मूळ बिलाशी ताळमेळ तपासा."
  ],
  [
   "Calculated fields",
   "For each row use [Sales] − [Cost] for profit. Overall margin is SUM([Profit]) / SUM([Sales]) when the denominator is nonzero. IF [Marks] >= 40 THEN 'Pass' ELSE 'Fail' END needs an earlier ISNULL check for absent marks. DATETRUNC('month',[Order Date]) retains the year.",
   "₹१०० वर ₹५० नफा आणि ₹९०० वर ₹९० नफा मिळाला तर एकत्रित मार्जिन १४% आहे. टक्केवारींची साधी सरासरी ३०% चुकीची ठरेल."
  ],
  [
   "Build the views",
   "Put continuous month on Columns, SUM(Sales) on Rows and select Line. On a second sheet put City on Rows and SUM(Sales) on Columns, sort descending and use bars. Use a scatter plot for profit versus sales with one mark per order by placing order ID on Detail.",
   "एकच बिंदू दिसत असल्यास सगळा डेटा एकत्र झाला आहे का पाहा. Detail वर ID ठेवून तपशील वाढवा."
  ],
  [
   "Dashboard actions",
   "Place a trend and ranked cities together. Add a common date filter and make the city sheet filter the trend on selection. Define clearing the selection to show all. Test a single city, no results, clear selection and a narrow screen. Display units and refresh date.",
   "शहर निवडल्यावर रेषा बदलावी. निवड रद्द केल्यावर सर्व शहरांची मूळ बेरीज परत यायला हवी."
  ],
  [
   "Self-check",
   "Eight of ten tickets finished in under ten minutes. Which KPI answers the service target directly?",
   "वेळेत पूर्ण झालेली ८ भागिले एकूण १० म्हणजे ८०%. सरासरी वेळ एकटी हे उत्तर देत नाही."
  ]
 ],
 "stqa0": [
  [
   "Testing as engineering",
   "Testing gathers evidence about risk. Agree on the requirement, environment and expected result before execution. A test oracle is the reference used to judge output. A passing sample increases confidence only for the behaviour exercised. It cannot prove that every path works.",
   "अपेक्षित उत्तर आधी लिहा. प्रत्यक्ष उत्तर पाहून अपेक्षा बदलल्यास तीच चूक योग्य वाटू शकते."
  ],
  [
   "Quality across the SDLC",
   "During requirements, testers clarify ambiguous words. During design they review interfaces and identify risks. During coding, developers run unit checks. Integration checks contracts, system testing checks end-to-end behaviour, and acceptance involves users. Maintenance triggers impact analysis and regression.",
   "डिझाइनच्या वेळीच दोन विभाग रुपये आणि पैसे वेगवेगळे वापरत आहेत हे लक्षात आल्यास पुढचा दोष टाळता येतो."
  ],
  [
   "Error, fault, defect and failure",
   "A person misunderstands “at least 40”. The resulting condition marks > 40 is a fault or defect in the code. A failure is visible when a valid 40 is rejected. Testing at 41 executes the faulty line without revealing the defect. Debugging isolates and corrects its cause.",
   "चूक विचारात होते, दोष कोडमध्ये राहतो आणि चुकीचा निकाल वापरकर्त्याला दिसतो. प्रत्येक इनपुटवर दोष दिसेलच असे नाही."
  ],
  [
   "Testing process and responsibilities",
   "Plan scope and exit criteria, analyse risks, design cases, prepare data, execute, record actual results and close with residual risks. A reproducible issue includes build, steps, inputs, expected and actual output. Retest the fix and run related cases. Prioritize high impact and high likelihood when time is short.",
   "सर्व शक्यता तपासणे महाग असते. शुल्क दोनदा वसूल होण्याची चूक आधी तपासा. रंगातील किरकोळ फरक नंतर तपासा."
  ],
  [
   "Self-check",
   "A system accepts marks 0 through 100. Which valid case reveals a condition written as marks < 100 instead of marks <= 100?",
   "१०० निवडा. ९९ दोन्हीकडे मान्य आहे आणि १०१ दोन्हीकडे अमान्य आहे."
  ]
 ],
 "stqa1": [
  [
   "Static and dynamic white-box tests",
   "A review reads design or code without running it. Use coding standards and compare the changed structure with a known version. Dynamic white-box testing executes statements and branches. A control-flow graph represents blocks as nodes and transfers as edges. For a connected graph with one entry and exit, V = E − N + 2.",
   "नोड ७ व कडा ९ असतील तर V = ४. चार स्वतंत्र मार्गांचा आधार मिळतो. याचा अर्थ चारच संभाव्य मार्ग आहेत असा नाही."
  ],
  [
   "Coverage and test levels",
   "A single true case can execute every statement in an if without else but miss its false branch. Branch coverage = outcomes exercised / total outcomes × 100. Unit tests isolate a function. Integration tests compare data passed across modules. A functional check evaluates results against a requirement even when internals are available.",
   "रक्कम बरोबर मोजली तरी पावतीवर वेगळे एकक गेले तर integration test मध्ये दोष सापडेल."
  ],
  [
   "Black-box design",
   "From a valid interval 18–60 take representatives below, within and above it. Test 17,18,19,59,60,61 around boundaries. Error guessing adds blanks and decimals. Random tests explore combinations but may miss rare boundaries. Record a seed for repeatability.",
   "केवळ मधली ३० ही किंमत तपासून १८ चालते का हे कळणार नाही."
  ],
  [
   "Decision tables and states",
   "Discount requires membership AND total ≥ ₹500. A cause-effect graph connects both conditions through AND to the discount. The decision table has four combinations. Only yes/yes earns it. For lockout after three failures, trace 0 → 1 → 2 → locked and test that success at 2 resets the count.",
   "सवलतीसाठी दोन्ही अटी हव्यात. खाते लॉक होण्याचा निर्णय मात्र आधीच्या प्रयत्नांवर अवलंबून असतो."
  ],
  [
   "System tests and defect bash",
   "Exercise realistic tasks and measure errors and time. Check keyboard focus, accessible labels, UI messages, device settings, browser versions and old/new file sharing. In a timed defect bash assign different journeys, collect evidence, merge duplicates and retest fixes. Keep the smallest failing configuration.",
   "माऊसने चालणारा फॉर्म Tab ने वापरता येत नसेल तर accessibility तपासा. जुन्या ब्राउझरपुरती चूक असेल तर compatibility तपासा."
  ],
  [
   "Self-check",
   "A decision has two outcomes. Three tests take only the true path. What is the branch coverage?",
   "दोनपैकी एकच परिणाम तपासला. उत्तर ५०%. आणखी एक false case जोडा."
  ]
 ],
 "stqa2": [
  [
   "System test categories",
   "Functionality asks whether an upload works. Robustness tests damaged files. Documentation checks that help matches actual steps. Security tests use authorized test accounts to confirm a student cannot change another record. Regression repeats working journeys after a change. Include preconditions, exact input, expected output and cleanup.",
   "शिक्षक गुण बदलू शकतो, विद्यार्थी फक्त पाहू शकतो. दोन्ही भूमिकांसाठी वेगळ्या चाचण्या लिहा."
  ],
  [
   "Performance and availability",
   "Measure response time and throughput under stated hardware. Load testing exercises expected demand. Stress pushes beyond capacity and observes recovery. Scalability compares resources and throughput as demand rises. Reliability concerns failure-free operation over time. Availability = uptime / observed time. A 100-hour window with 3 hours down gives 97%.",
   "सेवा वारंवार थोडा वेळ बंद पडू शकते. उपलब्धता चांगली असली तरी खंड कितीदा पडला हेही मोजा."
  ],
  [
   "Automation choices",
   "Automate stable, repeated checks with clear oracles. Keep exploratory usability work human-led. Compare environment support, reporting, skills and maintenance costs. JUnit asserts Java results, JMeter creates protocol-level workload and Selenium drives a browser. Isolate test data and attach logs and build IDs to bug reports.",
   "एकटी चाचणी पास आणि संचात फेल होत असेल तर मागील चाचणीने डेटा बदलला का तपासा. लगेच विलंब वाढवू नका."
  ],
  [
   "Selenium suite",
   "IDE records and replays interactions. RC is a historical server-based approach. WebDriver controls a browser via its driver. Grid schedules browser sessions across machines. Wait for an observable condition, locate a stable element and assert the result. Recording a click alone does not check success.",
   "Save क्लिक केल्यावर यशाचा संदेश आणि पुन्हा उघडल्यावर नोंद टिकली का ते तपासा."
  ],
  [
   "Six Sigma, TQM and complexity",
   "DMAIC means define a measurable problem, measure the baseline, analyse causes, improve and control. TQM involves the whole team in continuous quality. Cyclomatic complexity counts independent paths, so a highly branched module deserves extra review. It is not a defect count.",
   "प्रथम अपयशाचे प्रमाण मोजा. मूळ कारण शोधा. बदलानंतर तितक्याच कालावधीतील निकालांची तुलना करा."
  ],
  [
   "Self-check",
   "A portal is expected to serve 300 users. Name the test at 300 and the test that keeps increasing traffic until failure and checks recovery.",
   "३०० वर load testing. मर्यादा ओलांडून सेवा पुन्हा सुरू होते का पाहणे म्हणजे stress testing."
  ]
 ],
 "stqa3": [
  [
   "Acceptance, verification and validation",
   "Write a testable acceptance criterion with the user. Given two borrowed books, borrowing a third succeeds. Given three, a fourth is refused and the count stays three. Verification compares work products with specifications. Validation asks whether the feature solves the real task. Record user decisions and unresolved issues.",
   "अहवाल आराखड्यासारखा असूनही कर्मचाऱ्याला थकबाकी शोधता आली नाही तर वास्तविक गरज पूर्ण झाली नाही."
  ],
  [
   "Review techniques and SQA plan",
   "An author leads a walkthrough to explain decisions. A formal inspection uses preparation, defined roles, a checklist, defect recording and follow-up. An SQA plan specifies scope, standards, roles, review gates, evidence, metrics and escalation. An internal audit samples actual records against that plan.",
   "नियम लिहून ठेवणे पुरेसे नाही. तीन releases निवडा आणि प्रत्येकाची review नोंद आहे का पाहा."
  ],
  [
   "Models and frameworks",
   "The ISO 9000 family addresses quality management and ISO 9001 specifies system requirements. CMM describes staged maturity. CMMI integrates process improvement across disciplines. Test maturity models focus on testing practices. SPICE assesses process capability. Select the framework according to the decision being made.",
   "संपूर्ण संस्थेची प्रक्रिया आणि फक्त testing ची क्षमता हे वेगळे प्रश्न आहेत. त्याप्रमाणे मॉडेल निवडा."
  ],
  [
   "Preventing defects",
   "PSP tracks individual estimates, effort and defect patterns. TSP coordinates team roles and plans. Cleanroom emphasizes incremental development, precise specifications, correctness reasoning and statistical usage testing. A prevention action changes how future work is done. Verify it by reviewing later defect data.",
   "एक दोष दुरुस्त करणे आणि तो पुन्हा होऊ नये म्हणून checklist बदलणे यात फरक आहे."
  ],
  [
   "Self-check",
   "A team claims every change had a review, but two of five sampled releases lack evidence. What can the auditor conclude?",
   "पाचपैकी दोन नोंदींचा पुरावा नाही. प्रक्रिया पाळली हे सिद्ध होत नाही. पुरावा नसणे म्हणजे review झालाच नाही असेही ठाम म्हणता येत नाही."
  ]
 ],
 "stqa4": [
  [
   "Maintenance and in-process metrics",
   "Corrective work fixes defects. Adaptive work responds to a changed environment. Perfective work improves an existing feature. Preventive work reduces future failure risk. Track reopened defects, review yield and backlog age during development. Use comparable denominators when release sizes differ.",
   "१० चुका १०० बदलांत आणि १२ चुका २०० बदलांत आहेत. दुसऱ्या वेळी संख्या वाढली तरी प्रमाण १०% वरून ६% झाले."
  ],
  [
   "Check sheet and Pareto",
   "A checklist reminds reviewers what to verify. A check sheet tallies observed events. For payment 20, login 12, reports 4 and search 4, sort descending and compute cumulative shares 50%, 80%, 90%, 100%. Address frequent categories while considering severity separately.",
   "पहिल्या दोन प्रकारांत ४० पैकी ३२ दोष आहेत. दुर्मिळ पण गंभीर दोषाला कमी प्राधान्य देऊ नका."
  ],
  [
   "Histogram, run and control charts",
   "A histogram groups repair times into intervals and loses time order. A run chart keeps dates so shifts appear. A control chart adds a centre line and process-based limits. With limits 2 and 10, a count of 11 calls for investigation. Control limits describe behaviour, not customer targets.",
   "हिस्टोग्राममध्ये कालक्रम हरवतो. मर्यादेबाहेरचा बिंदू दिसला तर त्या दिवशी काय बदलले हे शोधा."
  ],
  [
   "Scatter and fishbone",
   "Plot review hours against later defects for the same releases. A downward pattern suggests association, but size may confound it. On a cause-and-effect diagram place the failure at the head. Branch into people, methods, tools and environment. Test each proposed cause with evidence.",
   "कारणांच्या आकृतीतील प्रत्येक फांदी एक शक्यता आहे. पुरावा मिळाल्यावरच कारण मान्य करा."
  ],
  [
   "DRE and maturity",
   "Defect removal effectiveness = pre-release defects removed / (pre-release defects removed + related escaped defects found in a defined window). For 45 and 5 the result is 90%. Fix the observation window across releases. Assess maturity using repeatability, documented practices, measurement and improvement alongside the metric.",
   "प्रकाशनानंतर एक आठवडा आणि सहा महिने अशा वेगळ्या कालावधीतील DRE ची सरळ तुलना करू नका."
  ],
  [
   "Self-check",
   "A team removes 36 defects and later finds 4 more. What is DRE? What if both counts are zero?",
   "३६ भागिले ४० म्हणजे ९०%. दोन्ही शून्य असतील तर भागाकार अनिर्धारित आहे."
  ]
 ],
 "fs0": [
  [
   "Client, server and tiers",
   "A client requests a resource. A response carries a status such as 200, 404 or 500, headers describing the content and often a body. A two-tier desktop client may contact a database directly. In a three-tier web app a browser calls an application service, which enforces business rules before querying storage.",
   "कॅन्टीनमध्ये ग्राहक, काउंटर आणि स्वयंपाकघर यांचा विचार करा. ग्राहक थेट साठा बदलत नाही. नियम काउंटरवर तपासले जातात."
  ],
  [
   "Experiment 1 • Responsive profile",
   "In profile.html use header, nav, main and footer. Connect three links to section IDs, add a meaningful image alt, bio, contact and skills. Use display: grid with repeat(auto-fit, minmax(140px, 1fr)). Test narrow layouts and Tab navigation. Compare image transfer size before and after compression and lazy-load below-fold images.",
   "प्रत्येक लिंकवर क्लिक करून योग्य भाग उघडतो का पाहा. मोबाइलवर मजकूर वाचायला आडवे सरकावे लागू नये."
  ],
  [
   "Experiment 2 • Objects and functions",
   "A class groups state with behaviour. A constructor initializes each Student and a method can read this.marks. Build five objects. A function such as getPassedStudents = rows => rows.filter(s => s.marks >= 40) returns a new array under an example 40-mark rule. For 39,40,51,62,20 expect three matches. Check the assigned threshold before use.",
   "प्रत्येक विद्यार्थ्याचा स्वतंत्र object बनवा. filter मूळ यादी न बदलता अट पूर्ण करणारी नवी यादी देते."
  ],
  [
   "AJAX, JSON and jQuery",
   "Handle submit with a function, prevent the default navigation and show a loading state. With fetch, check response.ok before awaiting response.json(). Render names through textContent. In jQuery, use a selector, .on('click', handler) and $.getJSON with .done and .fail. Test empty, delayed and failed responses.",
   "JSON हा डेटा लिहिण्याचा प्रकार आहे. AJAX ही पान पुन्हा न उघडता डेटा मागवण्याची पद्धत आहे."
  ],
  [
   "Progressive Web Apps",
   "A manifest describes name, icons, start URL and display mode. A service worker can intercept requests in its scope. Install caches the shell, activate retires old caches and fetch chooses a response. Try a localhost server, load once, then test offline. Keep personal responses out of shared caches.",
   "पहिल्याच ऑफलाइन भेटीत फाइल उपलब्ध असेलच असे नाही. आधी ती साठवली गेली का हे पाहा."
  ],
  [
   "Self-check",
   "The browser shows a 404 and then a JSON parsing error. Which should you investigate first?",
   "आधी विनंतीचा URL आणि HTTP status तपासा. चुकून मिळालेले HTML हे JSON म्हणून वाचल्यास दुसरी चूक दिसते."
  ]
 ],
 "fs1": [
  [
   "Experiment 3 • Java 8",
   "A functional interface has one abstract method. Define interface Operation { int apply(int a,int b); }. Assign Operation add = (a,b) -> a+b, then call add.apply(7,3) to obtain 10. Integer::sum is a method reference for the same behaviour. For division, handle zero and explain integer truncation.",
   "एकच interface ठेवून बेरीज, वजाबाकी व गुणाकाराची कृती वेगवेगळी देता येते. ७ भागिले ३ पूर्णांकात २ येते."
  ],
  [
   "Streams and grouping",
   "A stream pipeline starts with a source, uses intermediate operations such as filter and map, then runs a terminal operation. students.stream().mapToInt(Student::getMarks).average() returns an OptionalDouble. Handle the empty list. Use Collectors.partitioningBy for pass/fail or groupingBy for a category.",
   "सरासरी काढताना यादी रिकामी असल्यास खोटे शून्य दाखवू नका. आधी नोंदी आहेत का ते पाहा."
  ],
  [
   "Experiment 4 • JDBC CRUD",
   "Add the driver matching your database. Obtain a Connection from a DataSource or DriverManager. In a practice table insert ID 7, select it, update its marks, then delete only that ID. executeQuery returns a ResultSet. Call next() before reading. executeUpdate returns affected rows. Use try-with-resources.",
   "प्रत्येक बदलानंतर SELECT करून नोंद तपासा. UPDATE किंवा DELETE आधी WHERE कोणत्या नोंदी निवडते ते समजून घ्या."
  ],
  [
   "Experiment 5 • Parameters",
   "Prepare UPDATE Student SET marks=? WHERE id=? and call setInt(1,85) then setInt(2,7). Positions start at one. Values travel separately from SQL syntax. Check the update count is one, then read ID 7 back. Use a suitable typed setter for text and decimal values.",
   "पहिल्या प्रश्नचिन्हाला गुण व दुसऱ्याला ID द्या. क्रम उलटला तर चुकीची नोंद बदलू शकते."
  ],
  [
   "Stored procedures and batches",
   "Use prepareCall with {call total_marks(?,?)} for a matching stored procedure. Bind the input and register an OUT parameter before execute. For repeated updates bind each row then addBatch. Disable auto-commit for one logical unit, executeBatch, check results, commit on success and roll back on failure.",
   "Batch मुळे अनेक विनंत्या एकत्र जातात. सर्व बदल एकत्र यशस्वी होण्यासाठी transaction वेगळी हाताळावी लागते."
  ],
  [
   "Self-check",
   "An update returns zero affected rows. Is that proof of a broken connection?",
   "नाही. ID अस्तित्वात आहे का, मूल्य आधीच तेच आहे का आणि driver बदललेल्या नोंदी कशा मोजतो हे तपासा."
  ]
 ],
 "fs2": [
  [
   "Container and lifecycle",
   "A servlet container maps a URL by annotation or web.xml deployment descriptor. It constructs a servlet, calls init, dispatches requests via service to doGet or doPost, then calls destroy on removal. Concurrent requests may share the same instance. Keep request data in local variables.",
   "एका servlet वर अनेक विनंत्या येऊ शकतात. एका विद्यार्थ्याचे नाव shared field मध्ये ठेवल्यास दुसऱ्याला दिसू शकते."
  ],
  [
   "Configuration and data flow",
   "ServletConfig holds settings for one servlet. ServletContext represents the web application. A request parameter is client-supplied text. A request attribute is a server-side object. Forward preserves that request. Redirect asks the browser to send a new request, so old request attributes are absent.",
   "फॉर्ममधील नाव parameter आहे. डेटाबेसमधून आणलेला कर्मचारी object attribute म्हणून पुढे पाठवा."
  ],
  [
   "Experiments 6–8 • Three endpoints",
   "Map a greeting form to a servlet, trim the name and output escaped text. For addition and subtraction parse two numbers and an allowed operation. Test 8 − 3 = 5 and reject blanks. For employee lookup bind the number in a JDBC query, forward a result object and render a table or a clear missing-record message.",
   "रिकामे नाव, अंकाऐवजी अक्षर आणि न सापडलेला कर्मचारी अशा तीन चाचण्या वेगळ्या लिहा."
  ],
  [
   "Experiment 9 • Cookies and sessions",
   "HTTP requests are independent. A cookie can return a preference on the next matching request. A session identifier links requests to server-side state. Use request.getSession() when creating a session, getSession(false) when checking and invalidate() on logout. Compare two separate browser profiles.",
   "Cookie ब्राउझरकडे असते. Session मधील माहिती सर्व्हरवर राहू शकते. दोन स्वतंत्र वापरकर्त्यांची माहिती एकमेकांत मिसळता कामा नये."
  ],
  [
   "Experiment 10 • JSP, EL and JSTL",
   "Forward a greeting model to a JSP. Expression Language reads properties such as student.name. JSTL c:out escapes ordinary HTML text by default, c:if chooses content and c:forEach repeats rows. jsp:include adds a reusable fragment. A custom tag can encapsulate repeated formatting. Keep database access in the service layer.",
   "JSP मध्ये माहितीचे सादरीकरण करा. नावात विशेष चिन्ह आले तरी ते मजकूर म्हणूनच दिसले पाहिजे."
  ],
  [
   "Self-check",
   "A greeting vanishes only after sendRedirect. Why?",
   "नवीन request तयार झाली. त्याच विनंतीतील माहिती दाखवायची असेल तर forward वापरा."
  ]
 ],
 "fs3": [
  [
   "Maven project structure",
   "Use src/main/java for classes, src/main/resources for configuration and src/test/java for tests. A pom.xml identifies groupId, artifactId and version. Dependencies bring libraries onto appropriate classpaths. dependencyManagement controls versions but does not itself add a dependency.",
   "लायब्ररीची आवृत्ती ठरवणे आणि ती प्रकल्पात समाविष्ट करणे या दोन वेगळ्या क्रिया आहेत."
  ],
  [
   "Build lifecycle",
   "From the folder containing pom.xml on Windows run mvn clean package. Clean removes earlier build outputs. The default lifecycle compiles classes, runs tests and packages the artifact in target. A successful package does not prove that the deployed server can reach the database.",
   "जुनी फाइल वापरली गेली नाही याची खात्री करा. build यशस्वी झाल्यावरही प्रत्यक्ष डेटाबेस जोडणी तपासा."
  ],
  [
   "ORM architecture",
   "An entity maps a class to a table and an identifier maps to its key. Configuration builds a shared SessionFactory. A short-lived Session tracks managed objects. A transaction groups changes. Configure connection details, dialect when needed and mapping entries in hibernate.cfg.xml. Keep actual passwords outside source code.",
   "SessionFactory पुन्हा पुन्हा बनवू नका. एका व्यवहारासाठी स्वतंत्र Session वापरा."
  ],
  [
   "Experiment 11 • Student lifecycle",
   "Map Student with @Entity, an Integer id annotated @Id and @GeneratedValue, name and marks. IDENTITY uses a database identity column while SEQUENCE obtains a sequence value. Persist a new student and commit. Reload by generated ID in a new session. Change marks on the managed object and commit to flush the update.",
   "नवीन नोंदीचा ID लक्षात ठेवा. पुढच्या Session मधून त्याच ID चे गुण बदलले आहेत का पाहा."
  ],
  [
   "HQL and deletion",
   "Use from Student s where s.marks >= :cutoff and bind the named parameter. HQL uses mapped entities and properties. SQL uses physical tables and columns. Remove the selected managed entity in a transaction. Roll back on error and verify deletion in a fresh session.",
   "तक्त्याचे नाव students असले तरी HQL मध्ये entity चे नाव Student असू शकते."
  ],
  [
   "Self-check",
   "Why might a change to a detached object not reach the database?",
   "Session बंद झाल्यावर object चे बदल आपोआप पाहिले जात नाहीत. नवीन transaction मध्ये नोंद पुन्हा वाचा किंवा merge ने मिळालेली managed प्रत वापरा."
  ]
 ],
 "fs4": [
  [
   "IoC and dependency injection",
   "With inversion of control the Spring container constructs and wires objects. Constructor injection makes required dependencies explicit. A Teacher receives a Course instead of constructing it internally. When several Course beans match, choose a qualifier or primary candidate.",
   "Teacher ला Course बाहेरून मिळाला तर चाचणीसाठी दुसरा Course सहज देता येतो."
  ],
  [
   "Experiment 12 • Bean scope",
   "Register Course and Teacher using component scanning or bean methods. Ask the same container for a singleton twice and compare references with ==. Repeat with a prototype and expect different instances. A prototype injected once into a singleton stays the same reference unless requested again through a provider.",
   "दोनदा getBean करून तुलना करा. एकाच singleton मध्ये एकदाच दिलेल्या prototype वरून निष्कर्ष काढू नका."
  ],
  [
   "Bean lifecycle",
   "The container creates the bean, supplies dependencies and calls initialization callbacks. The bean then serves requests. Closing the context invokes configured destruction callbacks for managed singletons. Prototype cleanup after delivery is the responsibility of the client.",
   "जोडणी उघडणे आणि बंद करणे कोणाची जबाबदारी आहे ते scope नुसार ठरवा."
  ],
  [
   "MVC request flow",
   "DispatcherServlet receives a request. HandlerMapping finds a handler for the HTTP method and path. A handler adapter invokes the controller. The controller delegates to a service and supplies model data to a view or returns a response body. A missing mapping differs from a failed database write.",
   "विनंती controller पर्यंत पोचली का हे आधी पाहा. मार्ग चुकीचा असेल तर database तपासण्यात वेळ घालवू नका."
  ],
  [
   "Experiment 13 • Product and AOP",
   "GET displays a product form. POST binds ID, name and price, validates them and calls a transactional service. Use Spring JDBC or Hibernate to persist. A before advice logs the attempt at the selected method. Confirm success only after commit, then redirect to a details view. Try a negative price and duplicate ID.",
   "नोंद करण्याआधी log आला म्हणजे व्यवहार पूर्ण झाला असे नाही. commit झाल्यावरच यश दाखवा."
  ],
  [
   "Self-check",
   "A second write fails after the first succeeds. How can the application avoid a partial order?",
   "दोन्ही बदल एका service transaction मध्ये ठेवा. अपयश आल्यावर rollback होईल अशी exception policy तपासा."
  ]
 ],
 "se0": [
  [
   "From a problem to a product",
   "Software includes executable instructions, data, configuration and the documentation needed to maintain it. Software engineering coordinates requirements, design, construction, verification and support. In a leave portal the goal is a traceable decision, not merely a form. Identify students, approvers and administrators before fixing scope.",
   "रजा अर्ज सादर झाला एवढे पुरेसे नाही. निर्णय कोणी घेतला आणि विद्यार्थ्याला तो कसा कळला हेही पहा."
  ],
  [
   "Life-cycle choices",
   "A sequential model supports stable scope and formal handoffs. A V-model pairs specification levels with corresponding tests. Prototype an unclear form before committing to it. Incremental delivery ships useful slices. Spiral cycles prioritize risk reduction. Agile iterations invite feedback and adjust a prioritized backlog.",
   "प्रथम अर्ज नोंदणी, मग मंजुरी, त्यानंतर अहवाल असा प्रत्येक टप्पा वापरता येईल असा ठेवा."
  ],
  [
   "Elicitation and feasibility",
   "Interview users, observe a real task and review existing forms. Check technical feasibility, cost, operational fit and schedule. Distinguish what the system must do from quality constraints such as speed or accessibility. Resolve conflicting expectations in a joint review.",
   "विद्यार्थ्याला सोपी प्रक्रिया आणि प्रशासनाला पुरावा हवा. दोघांच्या अपेक्षा एकाच उदाहरणावर तपासा."
  ],
  [
   "Self-check",
   "The requirement says “send an alert promptly”. How could a team make this testable?",
   "उदाहरणार्थ सामान्य भाराखाली मंजुरीनंतर ६० सेकंदांत १०० पैकी किमान ९५ सूचना पाठवा. पाठवणे आणि पोहोचणे यातला फरक स्पष्ट करा."
  ]
 ],
 "se1": [
  [
   "SRS and traceability",
   "An SRS records scope, actors, interfaces, functional rules, constraints and acceptance criteria. Give each requirement an ID. Link R7 to a use case, design component and test T7. When a rule changes, follow the links to find affected code and tests.",
   "R7 मध्ये रजेची मर्यादा बदलली तर संबंधित तपासणी आणि चाचणी दोन्ही बदला."
  ],
  [
   "Use cases and user stories",
   "A use case names actor, trigger, preconditions, main flow, alternate paths and final state. A story expresses who needs what and why. Add examples such as an overlapping leave request being rejected with the old balance unchanged. Check exceptions before estimating.",
   "सुट्टी उपलब्ध नसल्यावर काय घडेल हे लिहिले नाही तर मुख्य प्रवाह चालूनही प्रणाली अपुरी राहते."
  ],
  [
   "Estimation and schedule",
   "Break work into deliverables and estimate effort separately from elapsed time. A 2-day design precedes parallel 4-day implementation and 3-day documentation. A 1-day final review waits for both. With separate staff, duration is 2 + max(4,3) + 1 = 7 days for 10 person-days.",
   "समांतर कामासाठी माणसे उपलब्ध असणे गरजेचे आहे. एका व्यक्तीकडे दोन्ही कामे असल्यास ७ दिवस पुरणार नाहीत."
  ],
  [
   "Self-check",
   "If documentation takes five days instead of three, what happens to the plan?",
   "कालावधी २ + ५ + १ म्हणजे ८ दिवस होतो. आता documentation हा जास्त वेळ घेणारा मार्ग आहे."
  ]
 ],
 "se2": [
  [
   "Architecture and modularity",
   "High cohesion keeps related rules together. Low coupling limits what modules must know about one another. Put leave balance rules in a service and persistence in a repository. A replacement database should change the adapter while the service contract stays stable.",
   "वेगवेगळ्या स्क्रीनवर तीच गणना लिहिल्यास नियम बदलताना अनेक दुरुस्त्या कराव्या लागतात."
  ],
  [
   "Models answer different questions",
   "A use-case diagram shows actors and goals. A class diagram captures structure and multiplicities. A sequence diagram orders messages. An activity diagram shows decisions and parallel work. A state diagram constrains changes such as Pending to Approved or Rejected. A DFD follows data between processes and stores.",
   "विनंती कोणी केली यासाठी use case, कोणत्या क्रमाने कॉल झाले यासाठी sequence, अर्जाची स्थिती कशी बदलली यासाठी state diagram वापरा."
  ],
  [
   "From design to evidence",
   "One Student can own many LeaveRequests. Store student_id on the request. Sequence the messages submit → check balance → save → acknowledge. If saving fails, do not confirm success. Review consistency between states, stored fields and screen messages.",
   "अर्ज सेव्ह न झाल्यास यश दाखवू नका. त्रुटीनंतर पुन्हा प्रयत्न केल्यास दुबार नोंद होऊ नये."
  ],
  [
   "Self-check",
   "Where should a new vacation rule be implemented when both a web app and a mobile app use it?",
   "सामायिक service मध्ये अट ठेवा. दोन्ही clients वर समान निकाल तपासा."
  ]
 ],
 "se3": [
  [
   "Verification and validation",
   "Review a design against written requirements before execution. Ask real representatives to complete a realistic journey. A technically correct approval report can still be unusable if staff cannot find pending applications. Record observations as evidence.",
   "कागदावरील नियम आणि प्रत्यक्ष काम दोन्ही तपासा. वापरकर्त्याची अडचण नोंदवा."
  ],
  [
   "Levels and case design",
   "Unit-test balance calculation. Integrate it with the repository. Exercise the entire browser journey as a system. Ask the approver to accept the result. For a five-day cap choose 4, 5 and 6. Include invalid input and verify that a rejected operation leaves balances untouched.",
   "पाच दिवस मंजूर होतात का आणि सहा दिवस नाकारल्यावर शिल्लक कायम आहे का हे स्वतंत्रपणे पाहा."
  ],
  [
   "Quality and change control",
   "QA improves the process through standards, reviews and audits. QC inspects actual outputs. Capture reproducible defects, separate severity from scheduling priority, verify the fix and run regression tests. Version code and test data together so an old result can be reproduced.",
   "गंभीरता म्हणजे परिणाम किती मोठा आहे. प्राधान्य म्हणजे दुरुस्ती किती लवकर हवी."
  ],
  [
   "Self-check",
   "A corrected rule passes its original failing input. Why rerun other tests?",
   "सामायिक गणना इतरही ठिकाणी वापरली असेल. बदलाने जुने काम बिघडले नाही याचा पुरावा हवा."
  ]
 ],
 "se4": [
  [
   "Project tracking and risk",
   "Baseline scope and schedule. Compare actual completion with planned milestones. A risk has a probability, impact, owner, trigger and response. A 20% chance of a 10-day delay gives 2 days of expected exposure, not a guaranteed delay. Prototype a risky dependency early.",
   "जोखीम प्रत्यक्ष अडचण होण्याआधी जबाबदार व्यक्ती, संकेत आणि पर्याय ठरवा."
  ],
  [
   "Cost and estimation",
   "Estimate effort from comparable tasks or size and productivity. Function points consider user-visible functions, whereas lines of code depend on language. COCOMO models relate estimated size to effort using calibrated parameters. State assumptions and a range instead of pretending an early estimate is exact.",
   "२० समान कामे आणि दर दिवशी ४ कामे हा अंदाज असला तरी integration, review आणि सुट्या स्वतंत्रपणे मोजा."
  ],
  [
   "Maintenance and release",
   "Corrective changes repair faults. Adaptive changes meet environmental changes. Perfective changes improve service. Preventive refactoring reduces future risk. Review a change request, identify dependencies, implement in version control, test, tag the release and prepare rollback with compatible data.",
   "नवीन आवृत्ती मागे घेताना जुना कोड नवीन डेटासह चालेल का ते आधी तपासा."
  ],
  [
   "Self-check",
   "A team upgrades a driver because an operating system changed, then removes duplicate logic without changing results. Classify both.",
   "पहिले adaptive maintenance आहे. भविष्यातील चूक टाळण्यासाठी केलेले दुसरे preventive refactoring आहे."
  ]
 ],
 "dsa0": [
  [
   "Choose a representation",
   "An abstract data type says which operations are promised. A representation says how memory stores them. Arrays hold consecutive elements. Linked nodes need links but can grow individually. A tree represents hierarchy and a graph represents general connections. Choose by the common operation and memory budget.",
   "मशीनचे सलग मोजमाप array मध्ये, कामांची रांग queue मध्ये, जोडलेल्या यंत्रांचा आराखडा graph मध्ये मांडता येतो."
  ],
  [
   "Experiment 1 • Array operations",
   "For fixed-width elements at base B, index i lives at B + i × width. With B=100 and width=4, index 3 begins at 112. To insert at index 1 in [5,9,12], reserve space, move 12 then 9 right and write 7. To delete, shift left and reduce length. Validate capacity and position first.",
   "उजवीकडे जागा करताना शेवटापासून सुरुवात करा. उलट क्रम घेतल्यास ९ ने १२ पुसले जाईल."
  ],
  [
   "Experiment 2 • Strings",
   "C strings end with a zero byte. Joining CAT and CAR needs seven bytes including the terminator. Compare characters from the start. T exceeds R so CAT follows CAR in ASCII order. A substring beginning at index 1 of CAT with length 2 gives AT. Validate the range and add a terminator in C.",
   "अक्षरे तीन असली तरी C मध्ये शेवटच्या शून्यासाठी चौथी जागा लागते. strcmp च्या उत्तराचे चिन्ह महत्त्वाचे आहे."
  ],
  [
   "Analysis",
   "Count work as input n grows. Indexed access is constant time. A scan needs at most n inspections. Moving n values for insertion is linear even though writing the new value takes one step. O gives an upper bound, Ω a lower bound and Θ a tight growth bound.",
   "इनपुट दुप्पट केल्यावर एक फेरी साधारण दुप्पट आणि दोन पूर्ण nested फेऱ्या चौपट काम करतात."
  ],
  [
   "Self-check",
   "How many old elements move when inserting before index 2 in an array of length 6 with spare capacity?",
   "२, ३, ४, ५ या चार घटकांना पुढे हलवावे लागते."
  ]
 ],
 "dsa1": [
  [
   "Experiment 3 • Stack",
   "With top = −1 an array stack is empty. Check top + 1 against capacity before push. Read the current top before decrementing it on pop. A linked stack adds and removes the head. Save the old head, advance it and release removed storage in C. Each end operation takes constant time.",
   "रिकाम्या स्टॅकवर pop म्हणजे underflow. भरलेल्या मर्यादित stack वर push म्हणजे overflow."
  ],
  [
   "Expressions",
   "Infix 8 − 2 × 3 becomes postfix 8 2 3 * −. Push operands. On an operator pop the right operand first and the left operand next. Push the result. Multiplication gives 6, then 8 − 6 gives 2. Valid evaluation ends with exactly one value. Check division by zero.",
   "वजाबाकीत प्रथम बाहेर आलेली संख्या उजवीकडची असते. क्रम बदलला तर २ ऐवजी ऋण २ येईल."
  ],
  [
   "Experiment 4 • Queue",
   "Add at rear and remove at front. An array queue can waste freed slots. A circular queue uses (rear + 1) mod capacity. Track count so equal indices are unambiguous. A linked queue holds front and rear pointers. Removing its last node must clear both.",
   "चार जागांत rear तीनवर असेल तर पुढील जागा शून्य आहे. भरलेली व रिकामी रांग ओळखण्यासाठी count ठेवा."
  ],
  [
   "Self-check",
   "Insert 2, 5 and 8. Remove once using a stack and once using a queue. Which item leaves?",
   "Stack मधून ८ निघतो. Queue मधून २ निघतो. उरलेले घटकही लिहून पहा."
  ]
 ],
 "dsa2": [
  [
   "Experiment 5 • Search invariant",
   "Before each binary search step any remaining match lies between low and high inclusive. Use mid = low + floor((high − low)/2). On a mismatch exclude mid by moving one endpoint past it. Stop when low exceeds high. Linear search can return the first match on an unsorted list. Sorting first changes original indices.",
   "[२,४,६,८,१०] मध्ये ८ शोधताना आधी ६ व मग ८ पाहतो. सारखी मूल्ये असतील तर पहिली जागा हवी असल्यास डावीकडे शोध सुरू ठेवा."
  ],
  [
   "Experiment 6 • Compare simple sorts",
   "Bubble passes move a maximum to the right. Selection fixes one minimum at the left. Insertion keeps a sorted prefix. For n=5, full bubble and selection perform 4+3+2+1=10 comparisons. Insertion on sorted values needs only four key comparisons. The lab bubble loop runs all passes.",
   "समान गुणांच्या विद्यार्थ्यांचा मूळ क्रम टिकणे म्हणजे stability. काटेकोर > वापरणारे bubble आणि insertion स्थिर असतात. नेहमीचे selection तसे नाही."
  ],
  [
   "Merge, quick and heap",
   "Merge sort recursively sorts halves and merges in O(n log n) time using O(n) temporary space. Quicksort partitions around a pivot. Balanced splits give O(n log n), repeated extreme pivots give O(n²). Heap sort builds a max heap and moves its root to the end repeatedly. Its worst-case time is O(n log n).",
   "आधीच क्रमाने असलेल्या यादीत शेवटचा pivot सतत घेतल्यास विभाग असमतोल होऊ शकतात. प्रत्येक पायरीत किती घटक उरतात ते मोजा."
  ],
  [
   "Measure fairly",
   "Generate one input and give each method a fresh copy. Compare sorted, reverse, random and duplicate-heavy inputs. Exclude printing and input generation from timing. Check the result preserves every occurrence. Report comparisons, moves, time and extra memory separately.",
   "पहिल्या sort ने लावलेला क्रम दुसऱ्याला तसाच दिल्यास तुलना चुकीची ठरते."
  ],
  [
   "Self-check",
   "Which method fits a small, almost sorted hand of cards? Explain the work saved.",
   "Insertion sort मध्ये थोडेच घटक हलतात. आधी क्रमात असलेला भाग पुन्हा पूर्ण लावावा लागत नाही."
  ]
 ],
 "dsa3": [
  [
   "Experiment 7 • Singly linked list",
   "A node stores data and next. To insert after A set new.next = A.next before A.next = new. To remove the next node save it, reconnect A to its successor, then release it. Updating a known link is O(1), locating its predecessor can be O(n).",
   "नवी जोडणी करताना जुनी पुढची लिंक आधी साठवा. नाहीतर उरलेली यादी हरवेल."
  ],
  [
   "Doubly linked list",
   "Each node also stores prev. Between A and B set the new node’s two links and update both neighbours. Deletion connects A.next to B and B.prev to A. If either neighbour is missing, update head or tail. Check forward and backward order after each edit.",
   "पुढे चालताना क्रम योग्य दिसला तरी मागची लिंक चुकीची असू शकते. शेवटापासून मागे येऊनही तपासा."
  ],
  [
   "Circular list",
   "The tail links to the head. Traverse a nonempty ring once by stopping on return to the starting node. In a one-node ring next points to itself. On removing the sole node clear the head and tail. A ring suits round-robin scheduling.",
   "शेवटच्या नोडला null नसते. पहिल्या नोडवर परत आलात की थांबा, नाहीतर फेरी संपणार नाही."
  ],
  [
   "Reversal and checks",
   "For a linear singly linked list keep previous, current and saved next. Save the successor, turn the arrow around, then advance both pointers. On exit the previous pointer is the new head. Reverse twice to verify order and length. Cover empty and single-node inputs.",
   "फक्त किंमती उलट लिहिणे आणि प्रत्यक्ष लिंक उलटवणे या वेगळ्या प्रक्रिया आहेत."
  ],
  [
   "Self-check",
   "Insert 7 between 3 and 9. Which assignment must come first if only the node 3 is known?",
   "आधी ७ ची next लिंक ९ कडे लावा. नंतर ३ ची लिंक ७ कडे वळवा."
  ]
 ],
 "dsa4": [
  [
   "Experiment 8 • Build and traverse",
   "In a binary search tree smaller keys go left and larger keys right. Define a duplicate policy. Insert 6,3,8,2,5. Preorder visits root before children and gives 6,3,2,5,8. Inorder gives 2,3,5,6,8. Postorder gives 2,5,3,8,6. Search costs O(height), linear when skewed.",
   "मूळ नोडला कधी भेट देता यावर traversal बदलतो. कोणत्याही binary tree चा inorder क्रम लावलेला असेलच असे नाही."
  ],
  [
   "Experiment 9 • Graph representation",
   "A graph has vertices and edges. In an undirected graph record each link both ways. A matrix needs V² cells and checks adjacency in constant time. A list needs O(V+E) space and enumerates existing neighbours efficiently. For edges AB and BC the row for B in A,B,C order is [1,0,1].",
   "A आणि C थेट जोडलेले नसले तरी B मार्गे जाता येते. थेट कडा आणि पूर्ण मार्ग वेगळे आहेत."
  ],
  [
   "BFS and DFS",
   "BFS marks a vertex when enqueuing it, then explores by distance in edges. DFS follows one branch before backtracking with a stack or recursion. With adjacency lists both take O(V+E) for a complete traversal. Restart from unseen vertices for disconnected components. Neighbour order can change the visit sequence.",
   "BFS ने वजन नसलेल्या आलेखात कमीत कमी कडांचा मार्ग मिळतो. वेगवेगळे वजन असल्यास हा नियम लागू होत नाही."
  ],
  [
   "Weighted paths and spanning trees",
   "Dijkstra repeatedly settles the smallest tentative distance and relaxes outgoing edges. Require nonnegative weights. Prim extends a tree using the cheapest crossing edge. Kruskal sorts edges and skips those joining already connected endpoints. A spanning tree minimizes total connection cost, not every journey from one source.",
   "एकाच शहरापासून सर्वांत कमी अंतर आणि सर्व शहरांना जोडणाऱ्या रस्त्यांची किमान एकत्रित किंमत हे भिन्न प्रश्न आहेत."
  ],
  [
   "Experiment 10 • Hash tables",
   "With h(k)=k mod 5, keys 7,12,17 share bucket 2. Chaining keeps a list at that bucket. Linear probing tries 2,3,4 and wraps at the end. Stop after one table cycle. Mark deleted slots so later lookups continue. Load factor is entries divided by buckets. Expected lookup can be O(1) under good distribution, worst case O(n).",
   "एकाच जागी दोन कळा आल्या म्हणजे collision. पहिली कळ काढली तरी पुढची कळ शोधता आली पाहिजे."
  ],
  [
   "Self-check",
   "Why does inorder fail to give sorted output on some binary trees?",
   "डावी बाजू लहान व उजवी मोठी हा BST नियम हवा. फक्त दोन मुले असणे पुरेसे नाही."
  ]
 ]
},
[
 [
  "Array insertion",
  "0",
  "O(n)",
  "5 9 12",
  "1 7",
  "Index and value",
  "Shift the suffix right from the end before writing the value.",
  "Insert at index 0 and then at the end."
 ],
 [
  "Array deletion",
  "0",
  "O(n)",
  "5 7 9 12",
  "1",
  "Index",
  "Copy each successor one cell to the left and reduce the length.",
  "Delete the last element. How many shifts occur?"
 ],
 [
  "String concatenation",
  "0",
  "O(n+m)",
  "GEAR",
  "BOX",
  "Second word",
  "Copy characters in order into a buffer with room for the terminator.",
  "Join two one-letter strings."
 ],
 [
  "String comparison",
  "0",
  "O(min(n,m))",
  "CAT",
  "CAR",
  "Second word",
  "Stop at the first unequal character or at the shorter length.",
  "Compare CAR with CART."
 ],
 [
  "Substring extraction",
  "0",
  "O(length)",
  "ENGINE",
  "1 3",
  "Start and length",
  "Start at a zero-based position. Copy exactly the requested number of characters.",
  "Extract the last two characters."
 ],
 [
  "Array stack operations",
  "1",
  "O(n)",
  "2 7 9",
  "2",
  "Number of pops",
  "Write at the top. Pop the newest value first.",
  "Try one extra pop to observe underflow."
 ],
 [
  "Linked stack operations",
  "1",
  "O(n)",
  "2 7 9",
  "2",
  "Number of pops",
  "Push a node at the head. Pop by moving head to its successor.",
  "Trace the last removal."
 ],
 [
  "Circular queue",
  "1",
  "O(n)",
  "4 8 2 9 5 7",
  "3",
  "Capacity",
  "When full, serve one item before the next arrival. Wrap the index using modulo.",
  "Change capacity to two and watch front and rear."
 ],
 [
  "Linked queue",
  "1",
  "O(n)",
  "4 8 2 9",
  "2",
  "Number of removals",
  "Attach each node at the tail and remove from the head.",
  "Remove all elements and check both pointers."
 ],
 [
  "Postfix evaluation",
  "1",
  "O(n)",
  "8 2 3 * -",
  "",
  "Space-separated integer tokens",
  "Pop right before left. Integer division truncates toward zero.",
  "Try 9 3 / 4 +."
 ],
 [
  "Infix to postfix",
  "1",
  "O(n)",
  "A+B*(C-D)",
  "",
  "Single letters or digits",
  "Hold operators on a stack. Pop higher or equal precedence before pushing a left-associative operator.",
  "Compare A+B*C with (A+B)*C."
 ],
 [
  "Merge sort",
  "2",
  "O(n log n)",
  "7 4 1 3 9 2",
  "",
  "",
  "Split until one item remains. Merge by taking the smaller front value.",
  "Track two equal elements through a merge."
 ],
 [
  "Quick sort",
  "2",
  "O(n²) worst case",
  "7 4 1 3 9 2",
  "",
  "",
  "Use the final value as pivot and partition the current range.",
  "Try already sorted input."
 ],
 [
  "Heap sort",
  "2",
  "O(n log n)",
  "7 4 1 3 9 2",
  "",
  "",
  "Build a max heap. Move the root to the last unsorted slot and restore the heap.",
  "Predict the first value placed at the end."
 ],
 [
  "Singly linked list",
  "3",
  "O(n)",
  "3 9 12",
  "1 7",
  "Insert index and value",
  "Insert before the chosen index, then delete that same node to restore the original chain.",
  "Test insertion at the head."
 ],
 [
  "Doubly linked list",
  "3",
  "O(n)",
  "3 9 12",
  "1 7",
  "Insert index and value",
  "Adjust both forward and backward links. Verify reverse order before removal.",
  "Insert after the tail."
 ],
 [
  "Circular linked list",
  "3",
  "O(n)",
  "3 9 12",
  "1 7",
  "Insert index and value",
  "After each change the last node must link back to the head.",
  "Insert at zero. Check the last arrow."
 ],
 [
  "Reverse linked list",
  "3",
  "O(n)",
  "3 9 12",
  "",
  "",
  "Save the next node before reversing the current link.",
  "Reverse twice to recover the input."
 ],
 [
  "BST preorder",
  "4",
  "O(n²) build worst, O(n) walk",
  "6 3 8 2 5",
  "",
  "",
  "Insert smaller keys left and larger keys right. Skip duplicates. Visit root before subtrees.",
  "Which value is printed first?"
 ],
 [
  "BST inorder",
  "4",
  "O(n²) build worst, O(n) walk",
  "6 3 8 2 5",
  "",
  "",
  "Visit left subtree, root and right subtree. Skip duplicate keys.",
  "Try descending input and inspect tree height."
 ],
 [
  "BST postorder",
  "4",
  "O(n²) build worst, O(n) walk",
  "6 3 8 2 5",
  "",
  "",
  "Visit both children before the parent. Duplicate keys are ignored.",
  "Why does the root come last?"
 ],
 [
  "BFS • adjacency list",
  "4",
  "O(V+E) traversal",
  "0-1 0-2 1-3 2-4 3-4",
  "0",
  "Start vertex",
  "Undirected edges in input order. Mark on enqueue. Visit the component of the start vertex.",
  "Add a cycle and confirm each vertex appears once."
 ],
 [
  "DFS • adjacency list",
  "4",
  "O(V+E) traversal",
  "0-1 0-2 1-3 2-4 3-4",
  "0",
  "Start vertex",
  "Visit unseen neighbours recursively in input order and backtrack on return.",
  "Change edge order and compare the traversal."
 ],
 [
  "Adjacency matrix",
  "4",
  "O(V²+E)",
  "0-1 0-2 1-3 2-4",
  "",
  "",
  "Each undirected edge sets two symmetric entries. Rows use first appearance order.",
  "Find the row for vertex 1."
 ],
 [
  "Hash chaining",
  "4",
  "O(n) expected build with good distribution",
  "7 12 17 9",
  "5",
  "Bucket count",
  "Use nonnegative remainders and append colliding values to a bucket.",
  "Try -3 and 2 in five buckets."
 ],
 [
  "Linear probing",
  "4",
  "O(n²) worst for n slots",
  "7 12 17 9",
  "5",
  "Table size",
  "Move forward one slot on collision. Stop after one full cycle.",
  "Enter more keys than slots."
 ],
 [
  "Dijkstra shortest paths",
  "4",
  "O(V²+E)",
  "0-1:4 0-2:1 2-1:2 1-3:1 2-3:6",
  "0",
  "Source vertex",
  "Use undirected, nonnegative integer weights. Choose the closest unsettled vertex.",
  "Compare 0 to 1 directly and through 2."
 ],
 [
  "Prim minimum spanning tree",
  "4",
  "O(VE) edge scans",
  "0-1:4 0-2:1 2-1:2 1-3:1 2-3:6",
  "0",
  "Start vertex",
  "Choose the cheapest edge leaving the connected set.",
  "Can a heavier edge ever be required?"
 ],
 [
  "Kruskal minimum spanning tree",
  "4",
  "O(E log E) with union by size",
  "0-1:4 0-2:1 2-1:2 1-3:1 2-3:6",
  "",
  "",
  "Use the cheapest remaining edge only when it joins two different components.",
  "Compare the final weight with Prim."
 ]
],
[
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
 ],
 [
  "Array insertion",
  "Shift the suffix right from the end before writing the value.",
  "Insert at index 0 and then at the end."
 ],
 [
  "Array deletion",
  "Copy each successor one cell to the left and reduce the length.",
  "Delete the last element. How many shifts occur?"
 ],
 [
  "String concatenation",
  "Copy characters in order into a buffer with room for the terminator.",
  "Join two one-letter strings."
 ],
 [
  "String comparison",
  "Stop at the first unequal character or at the shorter length.",
  "Compare CAR with CART."
 ],
 [
  "Substring extraction",
  "Start at a zero-based position. Copy exactly the requested number of characters.",
  "Extract the last two characters."
 ],
 [
  "Array stack operations",
  "Write at the top. Pop the newest value first.",
  "Try one extra pop to observe underflow."
 ],
 [
  "Linked stack operations",
  "Push a node at the head. Pop by moving head to its successor.",
  "Trace the last removal."
 ],
 [
  "Circular queue",
  "When full, serve one item before the next arrival. Wrap the index using modulo.",
  "Change capacity to two and watch front and rear."
 ],
 [
  "Linked queue",
  "Attach each node at the tail and remove from the head.",
  "Remove all elements and check both pointers."
 ],
 [
  "Postfix evaluation",
  "Pop right before left. Integer division truncates toward zero.",
  "Try 9 3 / 4 +."
 ],
 [
  "Infix to postfix",
  "Hold operators on a stack. Pop higher or equal precedence before pushing a left-associative operator.",
  "Compare A+B*C with (A+B)*C."
 ],
 [
  "Merge sort",
  "Split until one item remains. Merge by taking the smaller front value.",
  "Track two equal elements through a merge."
 ],
 [
  "Quick sort",
  "Use the final value as pivot and partition the current range.",
  "Try already sorted input."
 ],
 [
  "Heap sort",
  "Build a max heap. Move the root to the last unsorted slot and restore the heap.",
  "Predict the first value placed at the end."
 ],
 [
  "Singly linked list",
  "Insert before the chosen index, then delete that same node to restore the original chain.",
  "Test insertion at the head."
 ],
 [
  "Doubly linked list",
  "Adjust both forward and backward links. Verify reverse order before removal.",
  "Insert after the tail."
 ],
 [
  "Circular linked list",
  "After each change the last node must link back to the head.",
  "Insert at zero. Check the last arrow."
 ],
 [
  "Reverse linked list",
  "Save the next node before reversing the current link.",
  "Reverse twice to recover the input."
 ],
 [
  "BST preorder",
  "Insert smaller keys left and larger keys right. Skip duplicates. Visit root before subtrees.",
  "Which value is printed first?"
 ],
 [
  "BST inorder",
  "Visit left subtree, root and right subtree. Skip duplicate keys.",
  "Try descending input and inspect tree height."
 ],
 [
  "BST postorder",
  "Visit both children before the parent. Duplicate keys are ignored.",
  "Why does the root come last?"
 ],
 [
  "BFS • adjacency list",
  "Undirected edges in input order. Mark on enqueue. Visit the component of the start vertex.",
  "Add a cycle and confirm each vertex appears once."
 ],
 [
  "DFS • adjacency list",
  "Visit unseen neighbours recursively in input order and backtrack on return.",
  "Change edge order and compare the traversal."
 ],
 [
  "Adjacency matrix",
  "Each undirected edge sets two symmetric entries. Rows use first appearance order.",
  "Find the row for vertex 1."
 ],
 [
  "Hash chaining",
  "Use nonnegative remainders and append colliding values to a bucket.",
  "Try -3 and 2 in five buckets."
 ],
 [
  "Linear probing",
  "Move forward one slot on collision. Stop after one full cycle.",
  "Enter more keys than slots."
 ],
 [
  "Dijkstra shortest paths",
  "Use undirected, nonnegative integer weights. Choose the closest unsettled vertex.",
  "Compare 0 to 1 directly and through 2."
 ],
 [
  "Prim minimum spanning tree",
  "Choose the cheapest edge leaving the connected set.",
  "Can a heavier edge ever be required?"
 ],
 [
  "Kruskal minimum spanning tree",
  "Use the cheapest remaining edge only when it joins two different components.",
  "Compare the final weight with Prim."
 ]
],
{
 "dv": "Counts and rates|Compare 8 absences in 40 with 9 in 60. Divide by class size before comparing risk. Use counts to plan seats and rates to compare groups.|४० पैकी ८ म्हणजे २०%, तर ६० पैकी ९ म्हणजे १५%. संख्या आणि प्रमाण वेगवेगळे निष्कर्ष देतात.|Count → denominator → rate|Which class has the higher rate?|First class|Second class|Equal|Compare model errors per 100 predictions.|Why label both axes and show group size?\nExploratory analysis|Check IDs, units and blanks before plotting. Compare the median with the mean for 2, 3, 4, 91 minutes. Investigate 91 before deleting it.|आधी रिकाम्या नोंदी आणि एकके तपासा. ९१ ही खरी नोंद असू शकते. मधल्या दोन संख्यांची सरासरी ३.५ आहे.|Clean → summarize → explore|Which statistic is less affected by 91?|Median|Mean|Range|Check outliers before model training.|How would you distinguish a missing mark from zero?\nChart selection|Use bars for categories, lines for time and a histogram for intervals. In a scatter plot each dot represents one pair of measurements.|गटांसाठी बार, कालानुसार बदलासाठी रेषा आणि दोन मोजमापांच्या संबंधासाठी बिंदू वापरा.|Question → variables → chart|Show height versus weight for each person.|Scatter plot|Pie chart|Single total|A heatmap shows which classes a model confuses.|Why can correlation be misleading?\nTableau and Power BI|Import an Excel table. Keep IDs as text to preserve leading zeros. Use dates for time and measures for totals. Check the sum against Excel.|००४२ हा ओळख क्रमांक आहे. बेरीज टाळण्यासाठी तो मजकूर ठेवा. एकूण रक्कम मूळ तक्त्याशी जुळवा.|Connect → type → verify|What should store 0042 as an identifier?|Text|Average|Date|Check how a prediction dashboard groups IDs.|When would you package a Tableau workbook?\nTableau dashboards|Drag Month to Columns and SUM(Sales) to Rows. Add a city filter to both the line and bar views. Test one city against its original rows.|महिना Columns वर व विक्री Rows वर ठेवा. एका शहराचा फिल्टर दोन्ही आलेखांवर लागू होतो का पाहा.|Source → sheet → dashboard|Which counts unique orders?|COUNTD([ID])|SUM([ID])|MAX([ID])|Show forecasts alongside actual sales.|How would you reveal a stale extract?",
 "stqa": "Errors and failures|A pass requires 40 or more. A developer misunderstands the rule, writes > 40, and a student with 40 fails. Separate the mistake, faulty condition and observed result.|४० गुणांना पास हवे. कोडमध्ये > ४० लिहिल्यामुळे विद्यार्थी नापास दिसतो. चुकीची अट हा दोष आहे.|Error → defect → failure|What is the observed failure?|40 is rejected|The operator >|The written rule|Compare an AI-generated test with the requirement.|How would you report the defect?\nTesting methods|Review code without running it for static checks. Run 39, 40 and 41 against the pass rule for a boundary test. Follow both outcomes to check branches.|कोड न चालवता केलेली तपासणी static आहे. ३९, ४० आणि ४१ या चाचण्या सीमेजवळील चूक दाखवतात.|Rule → input → expected result|Which detects > in place of ≥ at 40?|40|39|41|Verify generated edge cases manually.|When would a decision table help?\nQuality assurance|Run JUnit for Java units, Selenium for browser actions and JMeter for load. Repeat earlier passing checks after a fix to catch regressions.|दुरुस्तीनंतर आधी चालणाऱ्या सुविधा पुन्हा तपासा. यालाच regression testing म्हणतात.|Risk → tool → evidence|Which simulates a load of many requests?|JMeter|JUnit assertion|Code review|Review unstable tests before trusting AI triage.|What makes a test worth automating?\nAcceptance and quality|Verify the report against its design. Then ask a clerk to find an overdue fee. Passing the design check does not guarantee success in that task.|अहवाल आराखड्याशी जुळतो का पाहा. मग कर्मचाऱ्याला थकबाकी शोधता येते का तपासा.|Specification → verification → user validation|Who best confirms the report fits the task?|Actual user|Compiler|Build server|Ask users to review AI summaries for missing tasks.|How does an inspection differ from a walkthrough?\nQuality tools|If 45 defects are removed before release and 5 found later, effectiveness is 45/50 = 90%. Sort categories by count for a Pareto chart. Investigate causes with a fishbone diagram.|प्रकाशनाआधी ४५ आणि नंतर ५ दोष सापडले. परिणामकारकता ४५ भागिले ५० म्हणजे ९०%.|Count → prioritize → investigate|Which chart ranks defect categories by frequency?|Pareto|Scatter|Run chart|Check automated defect labels against a sample.|Does a smaller defect count prove quality improved?",
 "fs": "Web development and frontend|A browser sends an HTTP request. The server replies with a status, headers and content. JavaScript can update one region without a full reload.|ब्राउझर विनंती पाठवतो. उत्तर आल्यावर फक्त आवश्यक भाग बदला.|HTML → CSS → JavaScript|Which describes structured data sent as text?|JSON|CSS Grid|DOM event|Check generated HTML with the keyboard.|How does an AJAX request differ from navigating to a page?\nJava 8 and JDBC|A lambda supplies behaviour to a functional interface. JDBC lets a Java application send typed values to a database and read rows.|Lambda वापरून कृती ठरवा. JDBC वापरून डेटाबेसशी संवाद साधा.|Connection → statement → result|Which binds a value to a SQL placeholder?|PreparedStatement|ArrayList|ServletConfig|Check suggested SQL against a test database.|Why bind parameters instead of joining strings?\nServlets, JSP and sessions|A servlet processes requests and forwards data to a view. JSP renders the model. A session links requests from the same browser.|Servlet विनंती हाताळतो. JSP माहिती दाखवते. Session मुळे पुढील विनंतीत संदर्भ टिकतो.|Request → servlet → JSP|Where should one user’s cart be stored between requests?|User session|Shared servlet field|Application-wide counter|Test generated views with blank inputs.|What changes after a redirect?\nMaven and Hibernate|Maven builds the project and resolves dependencies. Hibernate maps Java objects to database rows within a persistence context.|Maven प्रकल्प बांधतो. Hibernate ऑब्जेक्ट व तक्त्यातील नोंद जोडतो.|Entity → session → transaction|What does HQL normally reference?|Entity names|CSS classes|HTML IDs|Inspect generated mappings against the schema.|What happens when a managed object changes?\nSpring Core and MVC|The container creates beans and supplies dependencies. A front controller routes requests to handlers. A service defines a business operation.|Spring आवश्यक वस्तू पुरवतो. योग्य controller निवडून विनंती हाताळली जाते.|Controller → service → repository|Which supplies a required service at creation?|Constructor injection|A CSS selector|A cookie|Review generated controllers for missing validation.|Where should a transaction start?",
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
 ],
 [
  "Array insertion",
  0,
  "O(n)"
 ],
 [
  "Array deletion",
  0,
  "O(n)"
 ],
 [
  "String concatenation",
  0,
  "O(n+m)"
 ],
 [
  "String comparison",
  0,
  "O(min(n,m))"
 ],
 [
  "Substring extraction",
  0,
  "O(length)"
 ],
 [
  "Array stack operations",
  1,
  "O(n)"
 ],
 [
  "Linked stack operations",
  1,
  "O(n)"
 ],
 [
  "Circular queue",
  1,
  "O(n)"
 ],
 [
  "Linked queue",
  1,
  "O(n)"
 ],
 [
  "Postfix evaluation",
  1,
  "O(n)"
 ],
 [
  "Infix to postfix",
  1,
  "O(n)"
 ],
 [
  "Merge sort",
  2,
  "O(n log n)"
 ],
 [
  "Quick sort",
  2,
  "O(n²) worst case"
 ],
 [
  "Heap sort",
  2,
  "O(n log n)"
 ],
 [
  "Singly linked list",
  3,
  "O(n)"
 ],
 [
  "Doubly linked list",
  3,
  "O(n)"
 ],
 [
  "Circular linked list",
  3,
  "O(n)"
 ],
 [
  "Reverse linked list",
  3,
  "O(n)"
 ],
 [
  "BST preorder",
  4,
  "O(n²) build worst, O(n) walk"
 ],
 [
  "BST inorder",
  4,
  "O(n²) build worst, O(n) walk"
 ],
 [
  "BST postorder",
  4,
  "O(n²) build worst, O(n) walk"
 ],
 [
  "BFS • adjacency list",
  4,
  "O(V+E) traversal"
 ],
 [
  "DFS • adjacency list",
  4,
  "O(V+E) traversal"
 ],
 [
  "Adjacency matrix",
  4,
  "O(V²+E)"
 ],
 [
  "Hash chaining",
  4,
  "O(n) expected build with good distribution"
 ],
 [
  "Linear probing",
  4,
  "O(n²) worst for n slots"
 ],
 [
  "Dijkstra shortest paths",
  4,
  "O(V²+E)"
 ],
 [
  "Prim minimum spanning tree",
  4,
  "O(VE) edge scans"
 ],
 [
  "Kruskal minimum spanning tree",
  4,
  "O(E log E) with union by size"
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
 ],
 [
  "for(int j=n;j>i;--j) a[j]=a[j-1]; a[i]=v; ++n;",
  "a.insert(a.begin()+i,v);",
  "a.add(i,v);",
  "a.insert(i,v)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id===10||id===11){check(k>=0&&k<n+(id===10?1:0),'Choose a valid zero-based index.');if(id===10){for(let j=n;j>k;j--){a[j]=a[j-1];push(a,'Shift right',j)}a[k]=v}else{for(let j=k;j<n-1;j++){a[j]=a[j+1];push(a,'Shift left',j)}a.pop()}push(a,'New length '+a.length);return frames}\nreturn frames;\n}\nconsole.log(walk(10, \"5 9 12\", \"1 7\"));"
 ],
 [
  "for(int j=i;j+1<n;++j) a[j]=a[j+1]; --n;",
  "a.erase(a.begin()+i);",
  "a.remove(i);",
  "del a[i]",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id===10||id===11){check(k>=0&&k<n+(id===10?1:0),'Choose a valid zero-based index.');if(id===10){for(let j=n;j>k;j--){a[j]=a[j-1];push(a,'Shift right',j)}a[k]=v}else{for(let j=k;j<n-1;j++){a[j]=a[j+1];push(a,'Shift left',j)}a.pop()}push(a,'New length '+a.length);return frames}\nreturn frames;\n}\nconsole.log(walk(11, \"5 7 9 12\", \"1\"));"
 ],
 [
  "if(strlen(a)+strlen(b)<capacity) strcat(a,b);",
  "string result=a+b;",
  "String result=a+b;",
  "result=a+b",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if(id>=12&&id<=14){check(/^[A-Za-z0-9]{1,18}$/.test(raw)&&(id===14||/^[A-Za-z0-9]{1,18}$/.test(param)),'Use 1–18 English letters or digits per word.');a=[...raw];push(a,'First word');if(id===12){for(const c of param){a.push(c);push(a,'Append '+c,a.length-1)}push(a,'Result '+a.join('')+' • C buffer needs '+(a.length+1)+' bytes')}\n if(id===13){let i=0;while(i<a.length&&a[i]===param[i]){push(a,'Equal at '+i,i);i++}push(a,raw===param?'Equal':(a[i]||'end')+' versus '+(param[i]||'end')+' • first word comes '+(raw<param?'before':'after')+' second',i)}\n if(id===14){let [i,n,...r]=ints(param);check(!r.length&&i>=0&&n>=0&&i+n<=a.length,'Use a start and a length inside the word.');for(let j=i;j<i+n;j++){out.push(a[j]);push(a,'Copy → '+out.join(''),j)}push(out,'Length '+n)}return frames}\nreturn frames;\n}\nconsole.log(walk(12, \"GEAR\", \"BOX\"));"
 ],
 [
  "int order=strcmp(a,b);",
  "int order=a.compare(b);",
  "int order=a.compareTo(b);",
  "order=(a>b)-(a<b)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if(id>=12&&id<=14){check(/^[A-Za-z0-9]{1,18}$/.test(raw)&&(id===14||/^[A-Za-z0-9]{1,18}$/.test(param)),'Use 1–18 English letters or digits per word.');a=[...raw];push(a,'First word');if(id===12){for(const c of param){a.push(c);push(a,'Append '+c,a.length-1)}push(a,'Result '+a.join('')+' • C buffer needs '+(a.length+1)+' bytes')}\n if(id===13){let i=0;while(i<a.length&&a[i]===param[i]){push(a,'Equal at '+i,i);i++}push(a,raw===param?'Equal':(a[i]||'end')+' versus '+(param[i]||'end')+' • first word comes '+(raw<param?'before':'after')+' second',i)}\n if(id===14){let [i,n,...r]=ints(param);check(!r.length&&i>=0&&n>=0&&i+n<=a.length,'Use a start and a length inside the word.');for(let j=i;j<i+n;j++){out.push(a[j]);push(a,'Copy → '+out.join(''),j)}push(out,'Length '+n)}return frames}\nreturn frames;\n}\nconsole.log(walk(13, \"CAT\", \"CAR\"));"
 ],
 [
  "memcpy(out,a+start,len); out[len]=0;",
  "auto part=a.substr(start,len);",
  "String part=a.substring(start,start+len);",
  "part=a[start:start+length]",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if(id>=12&&id<=14){check(/^[A-Za-z0-9]{1,18}$/.test(raw)&&(id===14||/^[A-Za-z0-9]{1,18}$/.test(param)),'Use 1–18 English letters or digits per word.');a=[...raw];push(a,'First word');if(id===12){for(const c of param){a.push(c);push(a,'Append '+c,a.length-1)}push(a,'Result '+a.join('')+' • C buffer needs '+(a.length+1)+' bytes')}\n if(id===13){let i=0;while(i<a.length&&a[i]===param[i]){push(a,'Equal at '+i,i);i++}push(a,raw===param?'Equal':(a[i]||'end')+' versus '+(param[i]||'end')+' • first word comes '+(raw<param?'before':'after')+' second',i)}\n if(id===14){let [i,n,...r]=ints(param);check(!r.length&&i>=0&&n>=0&&i+n<=a.length,'Use a start and a length inside the word.');for(let j=i;j<i+n;j++){out.push(a[j]);push(a,'Copy → '+out.join(''),j)}push(out,'Length '+n)}return frames}\nreturn frames;\n}\nconsole.log(walk(14, \"ENGINE\", \"1 3\"));"
 ],
 [
  "if(top+1<cap) a[++top]=v; if(top>=0) x=a[top--];",
  "a.push_back(v); x=a.back(); a.pop_back();",
  "stack.push(v); x=stack.pop();",
  "stack.append(v)\nx=stack.pop()",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if([15,16,18].includes(id)){check(k>=0&&k<=n+1,'Use a removal count between 0 and length + 1.');let head=null,tail=null;function list(){let r=[];for(let x=head;x;x=x.next)r.push(x.value);return r}for(let value of a){let node={value,next:null};if(id===15)s.push(value);else if(id===16){node.next=head;head=node}else{if(tail)tail.next=node;else head=node;tail=node}push(id===15?s:list(),(id===18?'Enqueue ':'Push ')+value+(id===15?' • top at right':' • head at left'))}while(k-->0){if(!s.length&&!head){push([],'Underflow • stop');break}let x;if(id===15)x=s.pop();else{x=head.value;head=head.next;if(!head)tail=null}push(id===15?s:list(),'Removed '+x)}return frames}\nreturn frames;\n}\nconsole.log(walk(15, \"2 7 9\", \"2\"));"
 ],
 [
  "node->next=head; head=node; Node *old=head; head=head->next; free(old);",
  "forward_list<int> s; s.push_front(v); s.pop_front();",
  "Deque<Integer> s=new LinkedList<>(); s.push(v); s.pop();",
  "head=(value,head)\nvalue,head=head",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if([15,16,18].includes(id)){check(k>=0&&k<=n+1,'Use a removal count between 0 and length + 1.');let head=null,tail=null;function list(){let r=[];for(let x=head;x;x=x.next)r.push(x.value);return r}for(let value of a){let node={value,next:null};if(id===15)s.push(value);else if(id===16){node.next=head;head=node}else{if(tail)tail.next=node;else head=node;tail=node}push(id===15?s:list(),(id===18?'Enqueue ':'Push ')+value+(id===15?' • top at right':' • head at left'))}while(k-->0){if(!s.length&&!head){push([],'Underflow • stop');break}let x;if(id===15)x=s.pop();else{x=head.value;head=head.next;if(!head)tail=null}push(id===15?s:list(),'Removed '+x)}return frames}\nreturn frames;\n}\nconsole.log(walk(16, \"2 7 9\", \"2\"));"
 ],
 [
  "if(count<cap){a[rear]=v; rear=(rear+1)%cap; count++;}",
  "if(count<cap){a[rear]=v; rear=(rear+1)%cap; ++count;}",
  "if(count<cap){a[rear]=v; rear=(rear+1)%cap; count++;}",
  "if count<cap:\n    a[rear]=v\n    rear=(rear+1)%cap\n    count+=1",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id===17){check(k>0&&k<=12,'Capacity must be 1–12.');let q=Array(k).fill('·'),f=0,r=0,count=0;for(let x of a){if(count===k){let old=q[f];q[f]='·';f=(f+1)%k;count--;push(q,'Serve '+old+' • front '+f)}q[r]=x;r=(r+1)%k;count++;push(q,'Add '+x+' • front '+f+' • next write '+r)}return frames}\nreturn frames;\n}\nconsole.log(walk(17, \"4 8 2 9 5 7\", \"3\"));"
 ],
 [
  "node->next=NULL; if(tail) tail->next=node; else head=node; tail=node;",
  "list<int> q; q.push_back(v); q.pop_front();",
  "Queue<Integer> q=new LinkedList<>(); q.offer(v); q.poll();",
  "node=[v,None]\nif tail: tail[1]=node\nelse: head=node\ntail=node",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if([15,16,18].includes(id)){check(k>=0&&k<=n+1,'Use a removal count between 0 and length + 1.');let head=null,tail=null;function list(){let r=[];for(let x=head;x;x=x.next)r.push(x.value);return r}for(let value of a){let node={value,next:null};if(id===15)s.push(value);else if(id===16){node.next=head;head=node}else{if(tail)tail.next=node;else head=node;tail=node}push(id===15?s:list(),(id===18?'Enqueue ':'Push ')+value+(id===15?' • top at right':' • head at left'))}while(k-->0){if(!s.length&&!head){push([],'Underflow • stop');break}let x;if(id===15)x=s.pop();else{x=head.value;head=head.next;if(!head)tail=null}push(id===15?s:list(),'Removed '+x)}return frames}\nreturn frames;\n}\nconsole.log(walk(18, \"4 8 2 9\", \"2\"));"
 ],
 [
  "int r=s[top--]; int l=s[top--]; s[++top]=l-r;",
  "int r=s.top(); s.pop(); int l=s.top(); s.pop(); s.push(l-r);",
  "int r=s.pop(); int l=s.pop(); s.push(l-r);",
  "r=s.pop()\nl=s.pop()\ns.append(l-r)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if(id===19){let tokens=parts(raw);check(tokens.length<=25,'Use at most 25 tokens.');for(let x of tokens){if(/^-?\\d{1,4}$/.test(x))s.push(+x);else{check(s.length>=2&&/^[+*/-]$/.test(x),'Supply two operands before each operator.');let r=s.pop(),l=s.pop();check(x!=='/'||r!==0,'Cannot divide by zero.');let v=x==='+'?l+r:x==='-'?l-r:x==='*'?l*r:Math.trunc(l/r);check(Number.isSafeInteger(v),'Use smaller numbers.');s.push(v);x=l+' '+x+' '+r+' = '+v}push(s,'Read '+x,s.length-1)}check(s.length===1,'One result must remain. Add the missing operator.');return frames}\nreturn frames;\n}\nconsole.log(walk(19, \"8 2 3 * -\", \"\"));"
 ],
 [
  "while(top>=0 && s[top]!='(' && rankOf(s[top])>=rankOf(op)) emit(s[top--]); s[++top]=op;",
  "while(!s.empty() && s.top()!='(' && rankOf(s.top())>=rankOf(op)){emit(s.top());s.pop();} s.push(op);",
  "while(!s.isEmpty() && s.peek()!='(' && rankOf(s.peek())>=rankOf(op)) emit(s.pop()); s.push(op);",
  "while s and s[-1]!='(' and rank[s[-1]]>=rank[op]:\n    out.append(s.pop())\ns.append(op)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if(id===20){let rank={'+':1,'-':1,'*':2,'/':2},need=true;check(raw.length<=35,'Use 35 characters or fewer.');for(let x of raw.replace(/\\s/g,'')){if(need&&/[A-Za-z0-9]/.test(x)){out.push(x);need=false}else if(need&&x==='(')s.push(x);else if(!need&&x===')'){while(s.length&&s.at(-1)!=='(')out.push(s.pop());check(s.pop()==='(','Unmatched closing bracket.')}else{check(!need&&rank[x],'Use single operands and binary + − * / operators.');while(rank[s.at(-1)]>=rank[x])out.push(s.pop());s.push(x);need=true}push(s,'Read '+x+' • output '+out.join(' '))}check(!need&&!s.includes('('),'Complete the expression and close brackets.');while(s.length){out.push(s.pop());push(s,'Output '+out.join(' '))}push(out,'Postfix '+out.join(' '));return frames}\nreturn frames;\n}\nconsole.log(walk(20, \"A+B*(C-D)\", \"\"));"
 ],
 [
  "while(i<m && j<r){if(a[i]<=a[j]) tmp[k++]=a[i++]; else tmp[k++]=a[j++];} while(i<m)tmp[k++]=a[i++]; while(j<r)tmp[k++]=a[j++];",
  "merge(a.begin()+l,a.begin()+m,a.begin()+m,a.begin()+r,tmp.begin()+l);",
  "while(i<m && j<r){if(a[i]<=a[j]) tmp[k++]=a[i++]; else tmp[k++]=a[j++];} while(i<m)tmp[k++]=a[i++]; while(j<r)tmp[k++]=a[j++];",
  "while i<m and j<r:\n    if a[i]<=a[j]: tmp.append(a[i]); i+=1\n    else: tmp.append(a[j]); j+=1\ntmp.extend(a[i:m]+a[j:r])",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n function swap(i,j){[a[i],a[j]]=[a[j],a[i]];push(a,'Swap '+i+' and '+j,i,j)}\n if(id===21){function merge(l,r){if(r-l<2)return;let m=(l+r)>>1;push(a,'Divide ['+l+', '+(r-1)+'] at '+m,l,r-1);merge(l,m);merge(m,r);let x=a.slice(l,m),y=a.slice(m,r),i=0,j=0;for(let h=l;h<r;h++)a[h]=j===y.length||i<x.length&&x[i]<=y[j]?x[i++]:y[j++];push(a,'Merge sorted halves',l,r-1)}merge(0,n)}\n if(id>=21&&id<=23)push(a,'Sorted');\nreturn frames;\n}\nconsole.log(walk(21, \"7 4 1 3 9 2\", \"\"));"
 ],
 [
  "int m=l; for(int i=l;i<r;i++) if(a[i]<a[r]){int t=a[m];a[m++]=a[i];a[i]=t;} int t=a[m];a[m]=a[r];a[r]=t;",
  "int m=l; for(int i=l;i<r;i++) if(a[i]<a[r]) swap(a[m++],a[i]); swap(a[m],a[r]);",
  "int m=l; for(int i=l;i<r;i++) if(a[i]<a[r]){int t=a[m];a[m++]=a[i];a[i]=t;} int t=a[m];a[m]=a[r];a[r]=t;",
  "m=l\nfor i in range(l,r):\n    if a[i]<a[r]:\n        a[m],a[i]=a[i],a[m]\n        m+=1\na[m],a[r]=a[r],a[m]",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n function swap(i,j){[a[i],a[j]]=[a[j],a[i]];push(a,'Swap '+i+' and '+j,i,j)}\n if(id===22){function quick(l,r){if(l>=r)return;let m=l;push(a,'Pivot '+a[r],r);for(let i=l;i<r;i++)if(a[i]<a[r])swap(i,m++);swap(m,r);quick(l,m-1);quick(m+1,r)}quick(0,n-1)}\n if(id>=21&&id<=23)push(a,'Sorted');\nreturn frames;\n}\nconsole.log(walk(22, \"7 4 1 3 9 2\", \"\"));"
 ],
 [
  "while(2*i+1<n){int j=2*i+1;if(j+1<n && a[j+1]>a[j])j++;if(a[i]>=a[j])break;int t=a[i];a[i]=a[j];a[j]=t;i=j;}",
  "make_heap(a.begin(),a.end()); sort_heap(a.begin(),a.end());",
  "while(2*i+1<n){int j=2*i+1;if(j+1<n && a[j+1]>a[j])j++;if(a[i]>=a[j])break;int t=a[i];a[i]=a[j];a[j]=t;i=j;}",
  "while 2*i+1<n:\n    j=2*i+1\n    if j+1<n and a[j+1]>a[j]: j+=1\n    if a[i]>=a[j]: break\n    a[i],a[j]=a[j],a[i]\n    i=j",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n function swap(i,j){[a[i],a[j]]=[a[j],a[i]];push(a,'Swap '+i+' and '+j,i,j)}\n if(id===23){function down(i,len){while(2*i+1<len){let j=2*i+1;if(j+1<len&&a[j+1]>a[j])j++;if(a[i]>=a[j])break;swap(i,j);i=j}}for(let i=(n>>1)-1;i>=0;i--)down(i,n);for(let j=n-1;j>0;j--){swap(0,j);down(0,j)}}\n if(id>=21&&id<=23)push(a,'Sorted');\nreturn frames;\n}\nconsole.log(walk(23, \"7 4 1 3 9 2\", \"\"));"
 ],
 [
  "node->next=p->next; p->next=node;",
  "node->next=p->next; p->next=node;",
  "node.next=p.next; p.next=node;",
  "node.next=p.next\np.next=node",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id>=24&&id<=27){let nodes=a.map(value=>({value,next:null,prev:null}));let head=nodes[0],ring=id===26,dbl=id===25;nodes.forEach((x,i)=>{x.next=nodes[i+1]||(ring?head:null);if(dbl)x.prev=nodes[i-1]||null});let show=t=>{let r=[],x=head;while(x&&r.length<=n){r.push(x.value);x=x.next;if(x===head)break}push(r,t+(ring?' • last → head':''))};if(id===27){let prev=null;while(head){let next=head.next;head.next=prev;prev=head;head=next;out.unshift(prev.value);push(out,'Reversed prefix • next '+(head?.value??'end'))}head=prev;show('New head')}else{check(k>=0&&k<=n,'Index must lie between zero and length.');let prev=nodes[k-1]||(ring?nodes.at(-1):null),next=nodes[k]||(ring?head:null),node={value:v,next};if(prev)prev.next=node;if(k===0)head=node;if(dbl){node.prev=prev;if(next)next.prev=node}show('Inserted '+v);if(dbl){let r=[];for(let p=k===n?node:nodes.at(-1);p;p=p.prev)r.push(p.value);push(r,'Follow prev from tail')}if(prev)prev.next=next;if(k===0)head=next;if(dbl&&next)next.prev=prev;show('Deleted '+v)}}\nreturn frames;\n}\nconsole.log(walk(24, \"3 9 12\", \"1 7\"));"
 ],
 [
  "node->prev=p; node->next=p->next; if(node->next)node->next->prev=node; p->next=node;",
  "node->prev=p; node->next=p->next; if(node->next)node->next->prev=node; p->next=node;",
  "node.prev=p; node.next=p.next; if(node.next!=null) node.next.prev=node; p.next=node;",
  "node.prev=p\nnode.next=p.next\nif node.next: node.next.prev=node\np.next=node",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id>=24&&id<=27){let nodes=a.map(value=>({value,next:null,prev:null}));let head=nodes[0],ring=id===26,dbl=id===25;nodes.forEach((x,i)=>{x.next=nodes[i+1]||(ring?head:null);if(dbl)x.prev=nodes[i-1]||null});let show=t=>{let r=[],x=head;while(x&&r.length<=n){r.push(x.value);x=x.next;if(x===head)break}push(r,t+(ring?' • last → head':''))};if(id===27){let prev=null;while(head){let next=head.next;head.next=prev;prev=head;head=next;out.unshift(prev.value);push(out,'Reversed prefix • next '+(head?.value??'end'))}head=prev;show('New head')}else{check(k>=0&&k<=n,'Index must lie between zero and length.');let prev=nodes[k-1]||(ring?nodes.at(-1):null),next=nodes[k]||(ring?head:null),node={value:v,next};if(prev)prev.next=node;if(k===0)head=node;if(dbl){node.prev=prev;if(next)next.prev=node}show('Inserted '+v);if(dbl){let r=[];for(let p=k===n?node:nodes.at(-1);p;p=p.prev)r.push(p.value);push(r,'Follow prev from tail')}if(prev)prev.next=next;if(k===0)head=next;if(dbl&&next)next.prev=prev;show('Deleted '+v)}}\nreturn frames;\n}\nconsole.log(walk(25, \"3 9 12\", \"1 7\"));"
 ],
 [
  "if(head){Node *p=head;do{visit(p);p=p->next;}while(p!=head);}",
  "if(head){Node *p=head;do{visit(p);p=p->next;}while(p!=head);}",
  "if(head!=null){Node p=head;do{visit(p);p=p.next;}while(p!=head);}",
  "if head:\n    p=head\n    while True:\n        visit(p)\n        p=p.next\n        if p is head: break",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id>=24&&id<=27){let nodes=a.map(value=>({value,next:null,prev:null}));let head=nodes[0],ring=id===26,dbl=id===25;nodes.forEach((x,i)=>{x.next=nodes[i+1]||(ring?head:null);if(dbl)x.prev=nodes[i-1]||null});let show=t=>{let r=[],x=head;while(x&&r.length<=n){r.push(x.value);x=x.next;if(x===head)break}push(r,t+(ring?' • last → head':''))};if(id===27){let prev=null;while(head){let next=head.next;head.next=prev;prev=head;head=next;out.unshift(prev.value);push(out,'Reversed prefix • next '+(head?.value??'end'))}head=prev;show('New head')}else{check(k>=0&&k<=n,'Index must lie between zero and length.');let prev=nodes[k-1]||(ring?nodes.at(-1):null),next=nodes[k]||(ring?head:null),node={value:v,next};if(prev)prev.next=node;if(k===0)head=node;if(dbl){node.prev=prev;if(next)next.prev=node}show('Inserted '+v);if(dbl){let r=[];for(let p=k===n?node:nodes.at(-1);p;p=p.prev)r.push(p.value);push(r,'Follow prev from tail')}if(prev)prev.next=next;if(k===0)head=next;if(dbl&&next)next.prev=prev;show('Deleted '+v)}}\nreturn frames;\n}\nconsole.log(walk(26, \"3 9 12\", \"1 7\"));"
 ],
 [
  "while(p){Node *q=p->next;p->next=prev;prev=p;p=q;}head=prev;",
  "while(p){Node *q=p->next;p->next=prev;prev=p;p=q;}head=prev;",
  "while(p!=null){Node q=p.next;p.next=prev;prev=p;p=q;}head=prev;",
  "while p:\n    q=p.next\n    p.next=prev\n    prev,p=p,q\nhead=prev",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id>=24&&id<=27){let nodes=a.map(value=>({value,next:null,prev:null}));let head=nodes[0],ring=id===26,dbl=id===25;nodes.forEach((x,i)=>{x.next=nodes[i+1]||(ring?head:null);if(dbl)x.prev=nodes[i-1]||null});let show=t=>{let r=[],x=head;while(x&&r.length<=n){r.push(x.value);x=x.next;if(x===head)break}push(r,t+(ring?' • last → head':''))};if(id===27){let prev=null;while(head){let next=head.next;head.next=prev;prev=head;head=next;out.unshift(prev.value);push(out,'Reversed prefix • next '+(head?.value??'end'))}head=prev;show('New head')}else{check(k>=0&&k<=n,'Index must lie between zero and length.');let prev=nodes[k-1]||(ring?nodes.at(-1):null),next=nodes[k]||(ring?head:null),node={value:v,next};if(prev)prev.next=node;if(k===0)head=node;if(dbl){node.prev=prev;if(next)next.prev=node}show('Inserted '+v);if(dbl){let r=[];for(let p=k===n?node:nodes.at(-1);p;p=p.prev)r.push(p.value);push(r,'Follow prev from tail')}if(prev)prev.next=next;if(k===0)head=next;if(dbl&&next)next.prev=prev;show('Deleted '+v)}}\nreturn frames;\n}\nconsole.log(walk(27, \"3 9 12\", \"\"));"
 ],
 [
  "if(p){visit(p);walk(p->left);walk(p->right);}",
  "if(p){visit(p);walk(p->left);walk(p->right);}",
  "if(p!=null){visit(p);walk(p.left);walk(p.right);}",
  "if p:\n    visit(p)\n    walk(p.left)\n    walk(p.right)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id>=28&&id<=30){let root=null;function insert(x,v){if(!x)return {v,l:null,r:null};if(v!==x.v){let d=v<x.v?'l':'r';push([x.v,v],v+' goes '+(d==='l'?'left':'right')+' of '+x.v);x[d]=insert(x[d],v)}else push([v],'Duplicate skipped');return x}for(let v of a)root=insert(root,v);function visit(x){if(!x)return;function emit(){out.push(x.v);push(out,'Visit '+x.v,out.length-1)}if(id===28)emit();visit(x.l);if(id===29)emit();visit(x.r);if(id===30)emit()}visit(root)}\nreturn frames;\n}\nconsole.log(walk(28, \"6 3 8 2 5\", \"\"));"
 ],
 [
  "if(p){walk(p->left);visit(p);walk(p->right);}",
  "if(p){walk(p->left);visit(p);walk(p->right);}",
  "if(p!=null){walk(p.left);visit(p);walk(p.right);}",
  "if p:\n    walk(p.left)\n    visit(p)\n    walk(p.right)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id>=28&&id<=30){let root=null;function insert(x,v){if(!x)return {v,l:null,r:null};if(v!==x.v){let d=v<x.v?'l':'r';push([x.v,v],v+' goes '+(d==='l'?'left':'right')+' of '+x.v);x[d]=insert(x[d],v)}else push([v],'Duplicate skipped');return x}for(let v of a)root=insert(root,v);function visit(x){if(!x)return;function emit(){out.push(x.v);push(out,'Visit '+x.v,out.length-1)}if(id===28)emit();visit(x.l);if(id===29)emit();visit(x.r);if(id===30)emit()}visit(root)}\nreturn frames;\n}\nconsole.log(walk(29, \"6 3 8 2 5\", \"\"));"
 ],
 [
  "if(p){walk(p->left);walk(p->right);visit(p);}",
  "if(p){walk(p->left);walk(p->right);visit(p);}",
  "if(p!=null){walk(p.left);walk(p.right);visit(p);}",
  "if p:\n    walk(p.left)\n    walk(p.right)\n    visit(p)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id>=28&&id<=30){let root=null;function insert(x,v){if(!x)return {v,l:null,r:null};if(v!==x.v){let d=v<x.v?'l':'r';push([x.v,v],v+' goes '+(d==='l'?'left':'right')+' of '+x.v);x[d]=insert(x[d],v)}else push([v],'Duplicate skipped');return x}for(let v of a)root=insert(root,v);function visit(x){if(!x)return;function emit(){out.push(x.v);push(out,'Visit '+x.v,out.length-1)}if(id===28)emit();visit(x.l);if(id===29)emit();visit(x.r);if(id===30)emit()}visit(root)}\nreturn frames;\n}\nconsole.log(walk(30, \"6 3 8 2 5\", \"\"));"
 ],
 [
  "seen[start]=1; q[r++]=start; while(f<r){int u=q[f++]; visit(u); for(int i=0;i<deg[u];++i){int v=adj[u][i]; if(!seen[v]){seen[v]=1;q[r++]=v;}}}",
  "seen[start]=true;q.push(start);while(!q.empty()){int u=q.front();q.pop();visit(u);for(int v:adj[u])if(!seen[v]){seen[v]=true;q.push(v);}}",
  "seen[start]=true;q.add(start);while(!q.isEmpty()){int u=q.remove();visit(u);for(int v:adj[u])if(!seen[v]){seen[v]=true;q.add(v);}}",
  "seen={start}\nq=deque([start])\nwhile q:\n    u=q.popleft(); visit(u)\n    for v in adj[u]:\n        if v not in seen: seen.add(v); q.append(v)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if([31,32,33,36,37,38].includes(id)){\n let words=parts(raw);check(words.length<=18,'Use at most 18 edges.');let edges=words.map(w=>{check((id>=36?/^\\d-\\d:\\d{1,3}$/:/^\\d-\\d$/).test(w),id>=36?'Use edges like 0-1:4 with vertices 0…9 and weights 0…999.':'Use edges like 0-1 1-2 with vertices 0…9.');return w.split(/[-:]/).map(Number)}),V=[...new Set(edges.flatMap(e=>e.slice(0,2)))],adj=new Map(V.map(v=>[v,[]])),seen=new Set(),start=+param;\n if(id!==33&&id!==38)check(/^\\d$/.test(param)&&V.includes(start),'Choose a start vertex in the graph.');for(let [x,y,w] of edges){adj.get(x).push([y,w]);adj.get(y).push([x,w])}\n if(id===33){for(let v of V)push(V.map(u=>+adj.get(v).some(([x])=>x===u)),'Row '+v+' • columns '+V.join(', '));return frames}\n for(let v of V)push(adj.get(v).map(([x,w])=>w===undefined?x:x+' ('+w+')'),'Neighbours of '+v);\n if(id===31){let q=[start];seen.add(start);for(let i=0;i<q.length;i++){let v=q[i];out.push(v);for(let [x] of adj.get(v))if(!seen.has(x)){q.push(x);seen.add(x)}push(out,'Visit '+v+' • queue '+(q.slice(i+1).join(', ')||'empty'),i)}}\n return frames}\nreturn frames;\n}\nconsole.log(walk(31, \"0-1 0-2 1-3 2-4 3-4\", \"0\"));"
 ],
 [
  "seen[u]=1; visit(u); for(int i=0;i<deg[u];++i){int v=adj[u][i]; if(!seen[v]) dfs(v);}",
  "seen[u]=true;visit(u);for(int v:adj[u])if(!seen[v])dfs(v);",
  "seen[u]=true;visit(u);for(int v:adj[u])if(!seen[v])dfs(v);",
  "seen.add(u)\nvisit(u)\nfor v in adj[u]:\n    if v not in seen: dfs(v)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if([31,32,33,36,37,38].includes(id)){\n let words=parts(raw);check(words.length<=18,'Use at most 18 edges.');let edges=words.map(w=>{check((id>=36?/^\\d-\\d:\\d{1,3}$/:/^\\d-\\d$/).test(w),id>=36?'Use edges like 0-1:4 with vertices 0…9 and weights 0…999.':'Use edges like 0-1 1-2 with vertices 0…9.');return w.split(/[-:]/).map(Number)}),V=[...new Set(edges.flatMap(e=>e.slice(0,2)))],adj=new Map(V.map(v=>[v,[]])),seen=new Set(),start=+param;\n if(id!==33&&id!==38)check(/^\\d$/.test(param)&&V.includes(start),'Choose a start vertex in the graph.');for(let [x,y,w] of edges){adj.get(x).push([y,w]);adj.get(y).push([x,w])}\n if(id===33){for(let v of V)push(V.map(u=>+adj.get(v).some(([x])=>x===u)),'Row '+v+' • columns '+V.join(', '));return frames}\n for(let v of V)push(adj.get(v).map(([x,w])=>w===undefined?x:x+' ('+w+')'),'Neighbours of '+v);\n if(id===32){function dfs(v){seen.add(v);out.push(v);push(out,'Enter '+v,out.length-1);for(let [x] of adj.get(v))if(!seen.has(x))dfs(x);push(out,'Return from '+v)}dfs(start)}\n return frames}\nreturn frames;\n}\nconsole.log(walk(32, \"0-1 0-2 1-3 2-4 3-4\", \"0\"));"
 ],
 [
  "A[u][v]=A[v][u]=1;",
  "A[u][v]=A[v][u]=1;",
  "A[u][v]=A[v][u]=1;",
  "A[u][v]=A[v][u]=1",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if([31,32,33,36,37,38].includes(id)){\n let words=parts(raw);check(words.length<=18,'Use at most 18 edges.');let edges=words.map(w=>{check((id>=36?/^\\d-\\d:\\d{1,3}$/:/^\\d-\\d$/).test(w),id>=36?'Use edges like 0-1:4 with vertices 0…9 and weights 0…999.':'Use edges like 0-1 1-2 with vertices 0…9.');return w.split(/[-:]/).map(Number)}),V=[...new Set(edges.flatMap(e=>e.slice(0,2)))],adj=new Map(V.map(v=>[v,[]])),seen=new Set(),start=+param;\n if(id!==33&&id!==38)check(/^\\d$/.test(param)&&V.includes(start),'Choose a start vertex in the graph.');for(let [x,y,w] of edges){adj.get(x).push([y,w]);adj.get(y).push([x,w])}\n if(id===33){for(let v of V)push(V.map(u=>+adj.get(v).some(([x])=>x===u)),'Row '+v+' • columns '+V.join(', '));return frames}\n for(let v of V)push(adj.get(v).map(([x,w])=>w===undefined?x:x+' ('+w+')'),'Neighbours of '+v);\n if(id>=37){let cost=0;function take([x,y,w]){out.push(x+'–'+y);cost+=w;push(out,'Add weight '+w+' • total '+cost,out.length-1)}if(id===37){seen.add(start);while(seen.size<V.length){let best;for(let e of edges)if(seen.has(e[0])!==seen.has(e[1])&&(!best||e[2]<best[2]))best=e;if(!best)break;seen.add(best[0]);seen.add(best[1]);take(best)}}else{let par=V.slice().map((_,i)=>i),size=V.map(()=>1),find=i=>par[i]===i?i:par[i]=find(par[i]);for(let e of edges.sort((a,b)=>a[2]-b[2])){let x=find(V.indexOf(e[0])),y=find(V.indexOf(e[1]));if(x===y){push(out,'Skip cycle '+e[0]+'–'+e[1]);continue}if(size[x]<size[y])[x,y]=[y,x];par[y]=x;size[x]+=size[y];take(e)}}push(out,out.length===V.length-1?'Minimum weight '+cost:'Disconnected graph • no spanning tree')}\n return frames}\nreturn frames;\n}\nconsole.log(walk(33, \"0-1 0-2 1-3 2-4\", \"\"));"
 ],
 [
  "int h=((x%m)+m)%m; node->key=x;node->next=NULL;if(last[h])last[h]->next=node;else first[h]=node;last[h]=node;",
  "buckets[((x%m)+m)%m].push_back(x);",
  "buckets[Math.floorMod(x,m)].add(x);",
  "buckets[x%m].append(x)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id===34||id===35){check(k>=1&&k<=12,'Use 1–12 buckets.');let table=Array.from({length:k},()=>[]),show=(t,h)=>push(table.map(x=>x.join(' → ')||'·'),t,h);for(let x of a){let h=((x%k)+k)%k,j=0;if(id===35)while(j<k&&table[h].length){show('Collision at '+h,h);h=(h+1)%k;j++}if(j===k){show('Full • cannot insert '+x,-1);break}table[h].push(x);show('Store '+x+' in bucket '+h,h)}}return frames\nreturn frames;\n}\nconsole.log(walk(34, \"7 12 17 9\", \"5\"));"
 ],
 [
  "int h=((x%m)+m)%m;for(int j=0;j<m;j++){int i=(h+j)%m;if(!used[i]){used[i]=1;table[i]=x;break;}}",
  "int h=((x%m)+m)%m;for(int j=0;j<m;j++){int i=(h+j)%m;if(!used[i]){used[i]=1;table[i]=x;break;}}",
  "int h=Math.floorMod(x,m);for(int j=0;j<m;j++){int i=(h+j)%m;if(!used[i]){used[i]=true;table[i]=x;break;}}",
  "for j in range(m):\n    i=(x+j)%m\n    if table[i] is None: table[i]=x; break\nelse: raise ValueError('Full')",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');\n if(id===34||id===35){check(k>=1&&k<=12,'Use 1–12 buckets.');let table=Array.from({length:k},()=>[]),show=(t,h)=>push(table.map(x=>x.join(' → ')||'·'),t,h);for(let x of a){let h=((x%k)+k)%k,j=0;if(id===35)while(j<k&&table[h].length){show('Collision at '+h,h);h=(h+1)%k;j++}if(j===k){show('Full • cannot insert '+x,-1);break}table[h].push(x);show('Store '+x+' in bucket '+h,h)}}return frames\nreturn frames;\n}\nconsole.log(walk(35, \"7 12 17 9\", \"5\"));"
 ],
 [
  "if(d[u]!=INF && d[u]+w<d[v]){d[v]=d[u]+w;parent[v]=u;}",
  "if(d[u]!=INF && d[u]+w<d[v]){d[v]=d[u]+w;parent[v]=u;}",
  "if(d[u]!=INF && d[u]+w<d[v]){d[v]=d[u]+w;parent[v]=u;}",
  "if d[u]+w<d[v]:\n    d[v]=d[u]+w\n    parent[v]=u",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if([31,32,33,36,37,38].includes(id)){\n let words=parts(raw);check(words.length<=18,'Use at most 18 edges.');let edges=words.map(w=>{check((id>=36?/^\\d-\\d:\\d{1,3}$/:/^\\d-\\d$/).test(w),id>=36?'Use edges like 0-1:4 with vertices 0…9 and weights 0…999.':'Use edges like 0-1 1-2 with vertices 0…9.');return w.split(/[-:]/).map(Number)}),V=[...new Set(edges.flatMap(e=>e.slice(0,2)))],adj=new Map(V.map(v=>[v,[]])),seen=new Set(),start=+param;\n if(id!==33&&id!==38)check(/^\\d$/.test(param)&&V.includes(start),'Choose a start vertex in the graph.');for(let [x,y,w] of edges){adj.get(x).push([y,w]);adj.get(y).push([x,w])}\n if(id===33){for(let v of V)push(V.map(u=>+adj.get(v).some(([x])=>x===u)),'Row '+v+' • columns '+V.join(', '));return frames}\n for(let v of V)push(adj.get(v).map(([x,w])=>w===undefined?x:x+' ('+w+')'),'Neighbours of '+v);\n if(id===36){let d=new Map(V.map(v=>[v,Infinity]));d.set(start,0);let show=t=>push(V.map(x=>x+' → '+(isFinite(d.get(x))?d.get(x):'∞')),t);show('Initial distances');while(true){let v;for(let x of V)if(!seen.has(x)&&d.get(x)<(d.get(v)??Infinity))v=x;if(v===undefined)break;seen.add(v);show('Settle '+v);for(let [x,w] of adj.get(v))if(d.get(x)>d.get(v)+w){d.set(x,d.get(v)+w);show('Improve '+x+' via '+v)}}show('Final distances from '+start)}\n return frames}\nreturn frames;\n}\nconsole.log(walk(36, \"0-1:4 0-2:1 2-1:2 1-3:1 2-3:6\", \"0\"));"
 ],
 [
  "if(inTree[u]!=inTree[v] && w<best){best=w;fromNode=u;toNode=v;}",
  "if(inTree[u]!=inTree[v] && w<best){best=w;fromNode=u;toNode=v;}",
  "if(inTree[u]!=inTree[v] && w<best){best=w;fromNode=u;toNode=v;}",
  "if (u in tree)!=(v in tree) and w<best:\n    best=w; edge=(u,v)",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if([31,32,33,36,37,38].includes(id)){\n let words=parts(raw);check(words.length<=18,'Use at most 18 edges.');let edges=words.map(w=>{check((id>=36?/^\\d-\\d:\\d{1,3}$/:/^\\d-\\d$/).test(w),id>=36?'Use edges like 0-1:4 with vertices 0…9 and weights 0…999.':'Use edges like 0-1 1-2 with vertices 0…9.');return w.split(/[-:]/).map(Number)}),V=[...new Set(edges.flatMap(e=>e.slice(0,2)))],adj=new Map(V.map(v=>[v,[]])),seen=new Set(),start=+param;\n if(id!==33&&id!==38)check(/^\\d$/.test(param)&&V.includes(start),'Choose a start vertex in the graph.');for(let [x,y,w] of edges){adj.get(x).push([y,w]);adj.get(y).push([x,w])}\n if(id===33){for(let v of V)push(V.map(u=>+adj.get(v).some(([x])=>x===u)),'Row '+v+' • columns '+V.join(', '));return frames}\n for(let v of V)push(adj.get(v).map(([x,w])=>w===undefined?x:x+' ('+w+')'),'Neighbours of '+v);\n if(id>=37){let cost=0;function take([x,y,w]){out.push(x+'–'+y);cost+=w;push(out,'Add weight '+w+' • total '+cost,out.length-1)}if(id===37){seen.add(start);while(seen.size<V.length){let best;for(let e of edges)if(seen.has(e[0])!==seen.has(e[1])&&(!best||e[2]<best[2]))best=e;if(!best)break;seen.add(best[0]);seen.add(best[1]);take(best)}}else{let par=V.slice().map((_,i)=>i),size=V.map(()=>1),find=i=>par[i]===i?i:par[i]=find(par[i]);for(let e of edges.sort((a,b)=>a[2]-b[2])){let x=find(V.indexOf(e[0])),y=find(V.indexOf(e[1]));if(x===y){push(out,'Skip cycle '+e[0]+'–'+e[1]);continue}if(size[x]<size[y])[x,y]=[y,x];par[y]=x;size[x]+=size[y];take(e)}}push(out,out.length===V.length-1?'Minimum weight '+cost:'Disconnected graph • no spanning tree')}\n return frames}\nreturn frames;\n}\nconsole.log(walk(37, \"0-1:4 0-2:1 2-1:2 1-3:1 2-3:6\", \"0\"));"
 ],
 [
  "if(find(u)!=find(v)){unite(u,v);cost+=w;}",
  "if(find(u)!=find(v)){unite(u,v);cost+=w;}",
  "if(find(u)!=find(v)){unite(u,v);cost+=w;}",
  "if find(u)!=find(v):\n    unite(u,v)\n    cost+=w",
  "function walk(id,raw,param=''){\n const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};\n check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];\n if([31,32,33,36,37,38].includes(id)){\n let words=parts(raw);check(words.length<=18,'Use at most 18 edges.');let edges=words.map(w=>{check((id>=36?/^\\d-\\d:\\d{1,3}$/:/^\\d-\\d$/).test(w),id>=36?'Use edges like 0-1:4 with vertices 0…9 and weights 0…999.':'Use edges like 0-1 1-2 with vertices 0…9.');return w.split(/[-:]/).map(Number)}),V=[...new Set(edges.flatMap(e=>e.slice(0,2)))],adj=new Map(V.map(v=>[v,[]])),seen=new Set(),start=+param;\n if(id!==33&&id!==38)check(/^\\d$/.test(param)&&V.includes(start),'Choose a start vertex in the graph.');for(let [x,y,w] of edges){adj.get(x).push([y,w]);adj.get(y).push([x,w])}\n if(id===33){for(let v of V)push(V.map(u=>+adj.get(v).some(([x])=>x===u)),'Row '+v+' • columns '+V.join(', '));return frames}\n for(let v of V)push(adj.get(v).map(([x,w])=>w===undefined?x:x+' ('+w+')'),'Neighbours of '+v);\n if(id>=37){let cost=0;function take([x,y,w]){out.push(x+'–'+y);cost+=w;push(out,'Add weight '+w+' • total '+cost,out.length-1)}if(id===37){seen.add(start);while(seen.size<V.length){let best;for(let e of edges)if(seen.has(e[0])!==seen.has(e[1])&&(!best||e[2]<best[2]))best=e;if(!best)break;seen.add(best[0]);seen.add(best[1]);take(best)}}else{let par=V.slice().map((_,i)=>i),size=V.map(()=>1),find=i=>par[i]===i?i:par[i]=find(par[i]);for(let e of edges.sort((a,b)=>a[2]-b[2])){let x=find(V.indexOf(e[0])),y=find(V.indexOf(e[1]));if(x===y){push(out,'Skip cycle '+e[0]+'–'+e[1]);continue}if(size[x]<size[y])[x,y]=[y,x];par[y]=x;size[x]+=size[y];take(e)}}push(out,out.length===V.length-1?'Minimum weight '+cost:'Disconnected graph • no spanning tree')}\n return frames}\nreturn frames;\n}\nconsole.log(walk(38, \"0-1:4 0-2:1 2-1:2 1-3:1 2-3:6\", \"\"));"
 ]
],
":host{all:initial}dialog{--ink:#133450;--muted:#466276;--paper:#fff;--soft:#edf6f8;--a:#006e69;background:var(--paper);color:var(--ink);font:16px/1.55 system-ui;width:min(880px,96vw);max-width:96vw;max-height:92dvh;box-sizing:border-box;border:0;border-radius:22px;padding:0;overflow:auto;box-shadow:0 20px 90px #00142b77}dialog.dark{--ink:#edfbff;--paper:#0b2136;--soft:#15364a;--muted:#bbd4db;--a:#72ebcf;color-scheme:dark}dialog::backdrop{background:#001b32a8}header{background:#092e48;color:white;padding:15px 5%;display:flex;align-items:center;justify-content:space-between;gap:8px}main{padding:18px 5% 28px}button,a,select,input{box-sizing:border-box;max-width:100%;border:1px solid #84a5b55e;border-radius:10px;font:inherit;font-size:14px;color:var(--ink);background:var(--soft);padding:10px 13px;cursor:pointer;text-decoration:none;display:inline-block;margin:2px;vertical-align:middle}button:hover,a:hover{border-color:var(--a)}button.on,.on{background:#00746e;color:white}input{cursor:text}#search{width:100%;margin:10px 0}h2{font-size:clamp(22px,4vw,32px);line-height:1.2;margin:12px 0}h3{font-size:18px;margin:14px 0 6px}small,summary{color:var(--a);font-weight:650;cursor:pointer}p{margin:8px 0 14px}section,details{border-radius:14px;background:var(--soft);padding:16px;margin:14px 0;overflow-wrap:anywhere}section button,section a,section input,section select,details button{background:var(--paper)}pre{background:#082639;color:#c6f9ea;padding:16px;border-radius:12px;overflow:auto;font:14px/1.65 monospace}i{display:inline-block;text-align:center;padding:8px;margin:2px;border:1px solid #6999aa;border-radius:8px;min-width:24px;font-style:normal}i.on{outline:2px solid var(--a)}.flow{color:var(--a);font-weight:bold;text-align:center;padding:14px;border-block:1px solid #87b0bd66}.muted{color:var(--muted);font-size:14px}progress{accent-color:#00a482;vertical-align:middle}#hits button{display:block;width:100%;text-align:left}button:disabled{opacity:.65;cursor:default}@media(max-width:550px){dialog{font-size:15px}button,a,select{padding:9px}section{padding:11px}header{font-size:14px}}.mind{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center}.mind b{grid-column:1/-1;background:var(--a);color:var(--paper);padding:10px;border-radius:14px}.mind div{padding:9px;background:var(--paper);border-top:3px solid var(--a);border-radius:7px;font-size:14px}.mind strong{display:block;color:var(--a)}.mind div:last-child{grid-column:1/-1}nav button[aria-pressed=true]{background:#00746e;color:white}.chapter{margin:8px 0;padding:13px 16px}.chapter[open]{border-left:4px solid #12a597}.chapter p{line-height:1.72;margin:12px 0}.chapter [lang=mr]{border-top:1px solid #80aabd66;padding-top:12px}.chapter summary{font-size:16px}#src,#log{white-space:pre-wrap;overflow-wrap:anywhere}#paramLabel{font-size:14px;margin:0 6px}#key[hidden]{display:none}#algo{width:100%}#cells{overflow-wrap:anywhere}",
function trace(id,input,k){let a=input.slice(),frames=[],s=[],step=(i,t,j=-1)=>frames.push([a.slice(),i,t,j]),swap=(i,j)=>[a[i],a[j]]=[a[j],a[i]];if(id===3)a.sort((x,y)=>x-y);step(-1,id===3?'Sorted first. Indices start at 0.':'Start with '+a.length+' items.');let n=a.length;if(id===3||id===4){let l=0,r=n-1;while(l<=r){let m=id===3?Math.floor((l+r)/2):l;step(m,'Check index '+m+' in ['+l+', '+r+'] • '+a[m]+' vs '+k);if(a[m]===k){step(m,'Found at index '+m);return frames}if(id===4||a[m]<k)l=m+1;else r=m-1}step(-1,'Absent • return −1')}else if(id===5){for(let i=n-1;i>0;i--)for(let j=0;j<i;j++){step(j,'Compare neighbours',j+1);if(a[j]>a[j+1]){swap(j,j+1);step(j,'Swap out-of-order values',j+1)}}}else if(id===6){for(let i=1;i<n;i++){let j=i;step(i,'Insert '+a[i]+' into the sorted prefix');while(j&&a[j-1]>a[j]){swap(j,j-1);j--;step(j,'Move left to index '+j)}}}else if(id===7){for(let i=0;i<n;i++){let m=i;for(let j=i+1;j<n;j++){if(a[j]<a[m])m=j;step(m,'Smallest so far = '+a[m],j)}swap(i,m);step(i,'Fix position '+i)}}else{let sum=0;for(let i=0;i<n;i++){let j=id===1?n-1-i:i;sum+=a[j];s.push(a[j]);step(j,!id?'Running sum = '+sum:(id===1?'Pop':id===2?'Serve':id===9?'Level '+Math.floor(Math.log2(i+1)):'Follow next')+' → '+s.join(', '))}}if(id>=5&&id<=7)step(-1,'Sorted • '+a.join(', '));return frames},
function lab(root,algo,examples,trace,extra,more){
function walk(id,raw,param=''){
 const frames=[],push=(a,t,i=-1,j=-1)=>frames.push([a.slice(),i,t,j]),check=(ok,m)=>{if(!ok)throw Error(m)},parts=s=>s.trim().split(/[ ,]+/),ints=s=>{const x=parts(s);check(x.length<=12&&x.every(n=>/^-?\d{1,4}$/.test(n)),'Use 1–12 integers from −9999 to 9999.');return x.map(Number)};
 check(raw.trim()&&raw.length<=140&&param.length<=40,'Enter a short example like the one shown.');let a=[],b=[],out=[],s=[];
 if(id>=12&&id<=14){check(/^[A-Za-z0-9]{1,18}$/.test(raw)&&(id===14||/^[A-Za-z0-9]{1,18}$/.test(param)),'Use 1–18 English letters or digits per word.');a=[...raw];push(a,'First word');if(id===12){for(const c of param){a.push(c);push(a,'Append '+c,a.length-1)}push(a,'Result '+a.join('')+' • C buffer needs '+(a.length+1)+' bytes')}
 if(id===13){let i=0;while(i<a.length&&a[i]===param[i]){push(a,'Equal at '+i,i);i++}push(a,raw===param?'Equal':(a[i]||'end')+' versus '+(param[i]||'end')+' • first word comes '+(raw<param?'before':'after')+' second',i)}
 if(id===14){let [i,n,...r]=ints(param);check(!r.length&&i>=0&&n>=0&&i+n<=a.length,'Use a start and a length inside the word.');for(let j=i;j<i+n;j++){out.push(a[j]);push(a,'Copy → '+out.join(''),j)}push(out,'Length '+n)}return frames}
 if(id===19){let tokens=parts(raw);check(tokens.length<=25,'Use at most 25 tokens.');for(let x of tokens){if(/^-?\d{1,4}$/.test(x))s.push(+x);else{check(s.length>=2&&/^[+*/-]$/.test(x),'Supply two operands before each operator.');let r=s.pop(),l=s.pop();check(x!=='/'||r!==0,'Cannot divide by zero.');let v=x==='+'?l+r:x==='-'?l-r:x==='*'?l*r:Math.trunc(l/r);check(Number.isSafeInteger(v),'Use smaller numbers.');s.push(v);x=l+' '+x+' '+r+' = '+v}push(s,'Read '+x,s.length-1)}check(s.length===1,'One result must remain. Add the missing operator.');return frames}
 if(id===20){let rank={'+':1,'-':1,'*':2,'/':2},need=true;check(raw.length<=35,'Use 35 characters or fewer.');for(let x of raw.replace(/\s/g,'')){if(need&&/[A-Za-z0-9]/.test(x)){out.push(x);need=false}else if(need&&x==='(')s.push(x);else if(!need&&x===')'){while(s.length&&s.at(-1)!=='(')out.push(s.pop());check(s.pop()==='(','Unmatched closing bracket.')}else{check(!need&&rank[x],'Use single operands and binary + − * / operators.');while(rank[s.at(-1)]>=rank[x])out.push(s.pop());s.push(x);need=true}push(s,'Read '+x+' • output '+out.join(' '))}check(!need&&!s.includes('('),'Complete the expression and close brackets.');while(s.length){out.push(s.pop());push(s,'Output '+out.join(' '))}push(out,'Postfix '+out.join(' '));return frames}
 if([31,32,33,36,37,38].includes(id)){
 let words=parts(raw);check(words.length<=18,'Use at most 18 edges.');let edges=words.map(w=>{check((id>=36?/^\d-\d:\d{1,3}$/:/^\d-\d$/).test(w),id>=36?'Use edges like 0-1:4 with vertices 0…9 and weights 0…999.':'Use edges like 0-1 1-2 with vertices 0…9.');return w.split(/[-:]/).map(Number)}),V=[...new Set(edges.flatMap(e=>e.slice(0,2)))],adj=new Map(V.map(v=>[v,[]])),seen=new Set(),start=+param;
 if(id!==33&&id!==38)check(/^\d$/.test(param)&&V.includes(start),'Choose a start vertex in the graph.');for(let [x,y,w] of edges){adj.get(x).push([y,w]);adj.get(y).push([x,w])}
 if(id===33){for(let v of V)push(V.map(u=>+adj.get(v).some(([x])=>x===u)),'Row '+v+' • columns '+V.join(', '));return frames}
 for(let v of V)push(adj.get(v).map(([x,w])=>w===undefined?x:x+' ('+w+')'),'Neighbours of '+v);
 if(id===31){let q=[start];seen.add(start);for(let i=0;i<q.length;i++){let v=q[i];out.push(v);for(let [x] of adj.get(v))if(!seen.has(x)){q.push(x);seen.add(x)}push(out,'Visit '+v+' • queue '+(q.slice(i+1).join(', ')||'empty'),i)}}
 if(id===32){function dfs(v){seen.add(v);out.push(v);push(out,'Enter '+v,out.length-1);for(let [x] of adj.get(v))if(!seen.has(x))dfs(x);push(out,'Return from '+v)}dfs(start)}
 if(id===36){let d=new Map(V.map(v=>[v,Infinity]));d.set(start,0);let show=t=>push(V.map(x=>x+' → '+(isFinite(d.get(x))?d.get(x):'∞')),t);show('Initial distances');while(true){let v;for(let x of V)if(!seen.has(x)&&d.get(x)<(d.get(v)??Infinity))v=x;if(v===undefined)break;seen.add(v);show('Settle '+v);for(let [x,w] of adj.get(v))if(d.get(x)>d.get(v)+w){d.set(x,d.get(v)+w);show('Improve '+x+' via '+v)}}show('Final distances from '+start)}
 if(id>=37){let cost=0;function take([x,y,w]){out.push(x+'–'+y);cost+=w;push(out,'Add weight '+w+' • total '+cost,out.length-1)}if(id===37){seen.add(start);while(seen.size<V.length){let best;for(let e of edges)if(seen.has(e[0])!==seen.has(e[1])&&(!best||e[2]<best[2]))best=e;if(!best)break;seen.add(best[0]);seen.add(best[1]);take(best)}}else{let par=V.slice().map((_,i)=>i),size=V.map(()=>1),find=i=>par[i]===i?i:par[i]=find(par[i]);for(let e of edges.sort((a,b)=>a[2]-b[2])){let x=find(V.indexOf(e[0])),y=find(V.indexOf(e[1]));if(x===y){push(out,'Skip cycle '+e[0]+'–'+e[1]);continue}if(size[x]<size[y])[x,y]=[y,x];par[y]=x;size[x]+=size[y];take(e)}}push(out,out.length===V.length-1?'Minimum weight '+cost:'Disconnected graph • no spanning tree')}
 return frames}
 a=ints(raw);let n=a.length,[k,v,...other]=param?ints(param):[],two=id===10||id>=24&&id<=26;check(!other.length&&(two?v!==undefined:v===undefined),'Check the number of parameters.');push(a,'Input');
 if(id===10||id===11){check(k>=0&&k<n+(id===10?1:0),'Choose a valid zero-based index.');if(id===10){for(let j=n;j>k;j--){a[j]=a[j-1];push(a,'Shift right',j)}a[k]=v}else{for(let j=k;j<n-1;j++){a[j]=a[j+1];push(a,'Shift left',j)}a.pop()}push(a,'New length '+a.length);return frames}
 if([15,16,18].includes(id)){check(k>=0&&k<=n+1,'Use a removal count between 0 and length + 1.');let head=null,tail=null;function list(){let r=[];for(let x=head;x;x=x.next)r.push(x.value);return r}for(let value of a){let node={value,next:null};if(id===15)s.push(value);else if(id===16){node.next=head;head=node}else{if(tail)tail.next=node;else head=node;tail=node}push(id===15?s:list(),(id===18?'Enqueue ':'Push ')+value+(id===15?' • top at right':' • head at left'))}while(k-->0){if(!s.length&&!head){push([],'Underflow • stop');break}let x;if(id===15)x=s.pop();else{x=head.value;head=head.next;if(!head)tail=null}push(id===15?s:list(),'Removed '+x)}return frames}
 if(id===17){check(k>0&&k<=12,'Capacity must be 1–12.');let q=Array(k).fill('·'),f=0,r=0,count=0;for(let x of a){if(count===k){let old=q[f];q[f]='·';f=(f+1)%k;count--;push(q,'Serve '+old+' • front '+f)}q[r]=x;r=(r+1)%k;count++;push(q,'Add '+x+' • front '+f+' • next write '+r)}return frames}
 function swap(i,j){[a[i],a[j]]=[a[j],a[i]];push(a,'Swap '+i+' and '+j,i,j)}
 if(id===21){function merge(l,r){if(r-l<2)return;let m=(l+r)>>1;push(a,'Divide ['+l+', '+(r-1)+'] at '+m,l,r-1);merge(l,m);merge(m,r);let x=a.slice(l,m),y=a.slice(m,r),i=0,j=0;for(let h=l;h<r;h++)a[h]=j===y.length||i<x.length&&x[i]<=y[j]?x[i++]:y[j++];push(a,'Merge sorted halves',l,r-1)}merge(0,n)}
 if(id===22){function quick(l,r){if(l>=r)return;let m=l;push(a,'Pivot '+a[r],r);for(let i=l;i<r;i++)if(a[i]<a[r])swap(i,m++);swap(m,r);quick(l,m-1);quick(m+1,r)}quick(0,n-1)}
 if(id===23){function down(i,len){while(2*i+1<len){let j=2*i+1;if(j+1<len&&a[j+1]>a[j])j++;if(a[i]>=a[j])break;swap(i,j);i=j}}for(let i=(n>>1)-1;i>=0;i--)down(i,n);for(let j=n-1;j>0;j--){swap(0,j);down(0,j)}}
 if(id>=21&&id<=23)push(a,'Sorted');
 if(id>=24&&id<=27){let nodes=a.map(value=>({value,next:null,prev:null}));let head=nodes[0],ring=id===26,dbl=id===25;nodes.forEach((x,i)=>{x.next=nodes[i+1]||(ring?head:null);if(dbl)x.prev=nodes[i-1]||null});let show=t=>{let r=[],x=head;while(x&&r.length<=n){r.push(x.value);x=x.next;if(x===head)break}push(r,t+(ring?' • last → head':''))};if(id===27){let prev=null;while(head){let next=head.next;head.next=prev;prev=head;head=next;out.unshift(prev.value);push(out,'Reversed prefix • next '+(head?.value??'end'))}head=prev;show('New head')}else{check(k>=0&&k<=n,'Index must lie between zero and length.');let prev=nodes[k-1]||(ring?nodes.at(-1):null),next=nodes[k]||(ring?head:null),node={value:v,next};if(prev)prev.next=node;if(k===0)head=node;if(dbl){node.prev=prev;if(next)next.prev=node}show('Inserted '+v);if(dbl){let r=[];for(let p=k===n?node:nodes.at(-1);p;p=p.prev)r.push(p.value);push(r,'Follow prev from tail')}if(prev)prev.next=next;if(k===0)head=next;if(dbl&&next)next.prev=prev;show('Deleted '+v)}}
 if(id>=28&&id<=30){let root=null;function insert(x,v){if(!x)return {v,l:null,r:null};if(v!==x.v){let d=v<x.v?'l':'r';push([x.v,v],v+' goes '+(d==='l'?'left':'right')+' of '+x.v);x[d]=insert(x[d],v)}else push([v],'Duplicate skipped');return x}for(let v of a)root=insert(root,v);function visit(x){if(!x)return;function emit(){out.push(x.v);push(out,'Visit '+x.v,out.length-1)}if(id===28)emit();visit(x.l);if(id===29)emit();visit(x.r);if(id===30)emit()}visit(root)}
 if(id===34||id===35){check(k>=1&&k<=12,'Use 1–12 buckets.');let table=Array.from({length:k},()=>[]),show=(t,h)=>push(table.map(x=>x.join(' → ')||'·'),t,h);for(let x of a){let h=((x%k)+k)%k,j=0;if(id===35)while(j<k&&table[h].length){show('Collision at '+h,h);h=(h+1)%k;j++}if(j===k){show('Full • cannot insert '+x,-1);break}table[h].push(x);show('Store '+x+' in bucket '+h,h)}}return frames
}
let $=id=>root.getElementById(id),frames=[],pos=0,clock,stop=()=>clearInterval(clock),id=+$('algo').value;function diagram(id,raw,current){let nodes=[],edges=[],tree=id>=28&&id<=30,graph=[31,32,33,36,37,38].includes(id);if(!tree&&!graph)return '';if(tree){let root=null,depth=0,order=0;for(let v of raw.trim().split(/[ ,]+/).map(Number)){if(!root){root={v};continue}let x=root;while(x.v!==v){let side=v<x.v?'l':'r';if(!x[side]){x[side]={v};edges.push([x.v,v]);break}x=x[side]}}function place(x,d){if(!x)return;depth=Math.max(d,depth);place(x.l,d+1);nodes.push([x.v,order++,d]);place(x.r,d+1)}place(root,0);nodes=nodes.map(([v,x,y])=>[v,34+x*500/Math.max(1,nodes.length-1),30+y*64])}else{edges=raw.trim().split(/[ ,]+/).map(e=>e.split(/[-:]/).map(Number));let vs=[...new Set(edges.flatMap(e=>e.slice(0,2)))];nodes=vs.map((v,i)=>[v,282+222*Math.sin(2*Math.PI*i/vs.length),174-136*Math.cos(2*Math.PI*i/vs.length)])}let h=tree?Math.max(...nodes.map(x=>x[2]))+35:352;return `<svg viewBox="0 0 570 ${h}" style="display:block;width:100%;max-width:560px;margin:auto" role="img" aria-label="${tree?'Binary search tree':'Undirected graph'} for the input">`+edges.map(([a,b,w])=>{let [,x,y]=nodes.find(n=>n[0]===a),[,u,v]=nodes.find(n=>n[0]===b);return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="currentColor" stroke-opacity=".5" stroke-width="2"/>`+(w===undefined?'':`<text x="${.63*x+.37*u}" y="${.63*y+.37*v-5}" font-size="16" fill="currentColor">${w}</text>`)}).join('')+nodes.map(([v,x,y])=>`<circle cx="${x}" cy="${y}" r="22" fill="${current===v?'#a5490d':'#006e69'}"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="${String(v).length>3?13:17}" fill="white">${v}</text>`).join('')+'</svg>'}
function draw(){let [a,i,text,j]=frames[pos];$('chart').innerHTML=diagram(id,$('nums').value,a[i]);$('cells').innerHTML=a.map((x,y)=>(id===9&&[1,3,7].includes(y)?'<br>':[8,16,18,24,25,26,27].includes(id)&&y?(id===25?' ↔ ':' → '):'')+'<i class="'+([i,j].includes(y)?'on':'')+'">'+x+'<br><sub>'+y+'</sub></i>').join('');$('step').textContent=(pos+1)+' / '+frames.length+' · '+text;if(pos===frames.length-1)stop()}
function reset(){stop();id=+$('algo').value;let a=$('nums').value.trim().split(/[ ,]+/),k=$('key').value;let info=more[id-10];$('key').hidden=info?!info[4]:![3,4].includes(id);$('paramLabel').textContent=$('key').hidden?'':info?info[5]:'Search key';$('nums').setAttribute('aria-label',info?'Example input':'Array values');$('key').setAttribute('aria-label',$('paramLabel').textContent||'Parameter');$('help').textContent=info?'Try your own input using the same format. Use Example to restore the sample.':'Enter up to 12 integers. Binary search sorts first. Labels below the values start at zero.';$('hint').textContent=info?'Core logic only. Supply the surrounding function, variables, types and required libraries. Download the unit ZIP for the runnable JavaScript trace.':'Call run with the array and key. C also takes the length. Sort first for binary search. Sort routines update the input.';$('cost').textContent=algo[id][2]+' time • excludes animation snapshots';$('src').textContent=examples[id][+$('lang').value];$('reason').textContent=extra[id][1]+' Practice: '+extra[id][2];$('chart').innerHTML='';$('log').textContent='';frames=[];pos=0;if(info){try{frames=walk(id,$('nums').value.trim(),k.trim())}catch(err){$('cells').textContent=err.message;$('step').textContent='';return}}else if(a.length>12||[...a,k].some(v=>!/^[-+]?\d{1,5}$/.test(v))){$('cells').textContent='Enter 1–12 integers (up to 5 digits) and an integer key.';$('step').textContent='';return}else frames=trace(id,a.map(Number),+k);draw();$('log').textContent=frames.map(([a,i,t],n)=>(n+1)+'. '+t+'  ['+a.join(', ')+']').join('\n')}
function sample(){let row=more[+$('algo').value-10];$('nums').value=row?row[3]:'8, 3, 12, 5, 19, 7';$('key').value=row?row[4]:'12';reset()}$('example').onclick=$('algo').onchange=sample;$('key').oninput=$('nums').oninput=reset;$('lang').onchange=()=>$('src').textContent=examples[id][+$('lang').value];$('pause').onclick=stop;$('reset').onclick=reset;$('play').onclick=()=>{stop();if(!frames.length)return;if(pos===frames.length-1){pos=0;draw()}if(frames.length>1)clock=setInterval(()=>{pos++;draw()},850)};for(let x of ['next','prev'])$(x).onclick=()=>{stop();if(frames.length){pos=Math.min(frames.length-1,Math.max(0,pos+(x==='next'?1:-1)));draw()}};sample();return stop},
function archive(entries){let body=[],central=[],offset=0,enc=new TextEncoder(),u=n=>[n&255,(n>>>8)&255],d=n=>[...u(n),...u(n>>>16)];for(let [name,data] of entries){let f=enc.encode(name),b=typeof data==='string'?enc.encode(data):data,c=-1;for(let x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}let meta=[20,0,0,8,0,0,0,0,33,0,...d(~c),...d(b.length),...d(b.length),...u(f.length),0,0];let h=new Uint8Array([80,75,3,4,...meta,...f]);body.push(h,b);central.push(80,75,1,2,20,0,...meta,...Array(10).fill(0),...d(offset),...f);offset+=h.length+b.length}let count=u(entries.length);return new Blob([...body,new Uint8Array([...central,80,75,5,6,0,0,0,0,...count,...count,...d(central.length),...d(offset),0,0])],{type:'application/zip'})});

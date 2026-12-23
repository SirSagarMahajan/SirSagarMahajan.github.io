const publicCourseRepos={dv:'23UAIOEL2401X-Data-Visualization',stqa:'23UAIOEL3602X-STQA',dsa:'DSA-for-Mechanical',se:'Software-Engineering-'};
const directFile=path=>/\.(pptx?|pdf)$/i.test(path);
function courseLink(key,path,handler){
 if(!directFile(path))return handler+new URLSearchParams({course:key,path});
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
 if(!file.size||!(bytes[0]===37&&bytes[1]===80||bytes[0]===80&&bytes[1]===75||bytes[0]===208&&bytes[1]===207))throw Error();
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
const site='https://sirsagarmahajan.github.io/',endpoint='https://script.google.com/macros/s/AKfycbzu6Fl5Uk1LVulid_SFBn8HneggGO4UraSIZQxT8mnR5DLEahQq5BSwtp8H37a075aE/exec?authuser=0&',panel=$('#panel'),content=$('#content');
const link=(text,url,cls='action')=>'<a class="'+cls+'" href="'+url+'" rel="noopener noreferrer">'+text+'</a>';
function course(key){
 const files=known(key),rows=[];
 const fileButton=f=>link(f.split('.').pop().toUpperCase(),courseLink(key,f,endpoint),'');
 if(units[key])units[key].forEach((name,j)=>rows.push('<div class=line><span>'+roman[j]+' · '+name+'</span>'+files.slice(j*2,j*2+2).map(fileButton).join('')+'</div>'));
 else files.filter(f=>!f.endsWith('.zip')).forEach(f=>rows.push('<div class=line><span>'+f.split('/').pop().replace(/_/g,' ')+'</span>'+fileButton(f)+'</div>'));
 return '<p>Choose PPT, PPTX or PDF for a direct download.</p>'+ (key==='dsa'?'<p>C files use Google verification. If prompted, use one Google account in a private window.</p>':'')+''+rows.join('')+'<p>'+link('Live student library',site+'faculty.html#library')+'</p>'
}

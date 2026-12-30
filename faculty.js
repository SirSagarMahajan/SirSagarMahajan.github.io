const records=[{"path": "sv-record-1-v2.json", "key": "sttp202611", "selector": "#training .cert", "pos": 0}, {"path": "sv-record-2-v2.json", "key": "SVM", "selector": "#training .cert", "pos": 1}, {"path": "sv-record-3-v2.json", "key": "SM", "selector": "#training .cert", "pos": 2}, {"path": "sv-record-4-v2.json", "key": "Mr", "selector": "#training .cert", "pos": 3}, {"path": "sv-record-5-v2.json", "key": "22", "selector": "#training .cert", "pos": 4}, {"path": "sv-record-6-v2.json", "key": "23", "selector": "#training .cert", "pos": 5}, {"path": "sv-record-7-v2.json", "key": "24", "selector": "#training .cert", "pos": 6}, {"path": "sv-record-8-v2.json", "key": "26", "selector": ".member", "pos": 0}, {"path": "sv-record-9-v2.json", "key": "2", "selector": ".job div", "pos": 1}, {"path": "sv-record-10-v2.json", "key": "12", "selector": ".job div", "pos": 2}, {"path": "sv-record-11-v2.json", "key": "13", "selector": ".job div", "pos": 3}, {"path": "sv-record-12-v2.json", "key": "14", "selector": ".job div", "pos": 5}, {"path": "sv-record-13-v2.json", "key": "16", "selector": ".job div", "pos": 6}, {"path": "sv-record-14-v2.json", "key": "15", "selector": ".job div", "pos": 7}, {"path": "sv-record-15-v2.json", "key": "17", "selector": ".job div", "pos": 8}, {"path": "sv-record-16-v2.json", "key": "25", "selector": ".aside p", "pos": 3}, {"path": "sv-record-17-v2.json", "key": "11", "selector": ".aside p", "pos": 0}, {"path": "sv-record-18-v2.json", "key": "9", "selector": ".aside p", "pos": 1}, {"path": "sv-record-19-v2.json", "key": "7", "selector": ".aside p", "pos": 2}, {"path": "sv-record-20-v2.json", "key": "18", "selector": ".paper div", "pos": 1}, {"path": "sv-record-21-v2.json", "key": "19", "selector": ".paper div", "pos": 2}, {"path": "sv-record-22-v2.json", "key": "21", "selector": ".paper div", "pos": 3}, {"path": "sv-record-23-v2.json", "key": "20", "selector": ".paper div", "pos": 4}, {"path": "sv-record-24-v2.json", "key": "ip1", "selector": "#anirec .ipActions", "pos": 0}, {"path": "sv-record-25-v2.json", "key": "ip2", "selector": "#vayustra .ipActions", "pos": 0},{"path":"sv-record-taskflow.json","key":"ip3","selector":"#taskflow","pos":0}];
function profile(i=0){
 const labels=['Profile','Research','Achievements']
 const tabs=labels.map((l,j)=>'<button type="button" aria-pressed="'+(i===j)+'" onclick="profile('+j+')">'+l+'</button>').join('')
 show('Faculty','Sagar Mahajan','<div class="facultyTabs" role="group" aria-label="Faculty sections">'+tabs+'</div><article id="bio"></article>')
 panel.classList.add('faculty')
 const bio=$('#bio')
 if(!i)bio.innerHTML='<div class="introBio"><span class="photo big">'+$('.profile .photo').innerHTML+'</span><div><h3>Assistant Professor</h3><p>Computer Science & Engineering (Artificial Intelligence)</p><p>G H Raisoni College of Engineering and Management, Pune</p></div></div>'
 else bio.innerHTML='<h3>'+(i===1?'Research and publications':'Achievements and training')+'</h3>'
 if(i===0)bio.insertAdjacentHTML('beforeend',socialGrid()+'<button class="ytLink" onclick="channelView()">'+playMark+' Watch video lessons</button>')
 if(i===1)bio.insertAdjacentHTML('afterbegin','<h3>Research profiles</h3>'+socialGrid(true))
 bio.append($('#faculty'+i).content.cloneNode(true))
 for(const d of records){
 const target=bio.querySelectorAll(d.selector)[d.pos];if(!target)continue
 const box=document.createElement('details'),label=document.createElement('summary');label.textContent='View document';box.append(label);target.append(box)
 box.ontoggle=async()=>{
 if(!box.open||box.dataset.state)return
 box.dataset.state='loading';label.textContent='Loading…'
 try{
 const res=await fetch(site+d.path,{signal:AbortSignal.timeout(25000)});if(!res.ok)throw Error()
 const doc=await res.json();if(doc.key!==d.key||!doc.image)throw Error()
 window.smAnalytics?.('document-'+doc.key,doc.name)
 for(const src of [doc.image,...(doc.more||[])]){
 const img=new Image();img.alt=doc.name;img.src='data:image/jpeg;base64,'+src;box.append(img)
 }
 box.dataset.state='ready';label.textContent='Document preview'
 }catch{delete box.dataset.state;label.textContent='Could not load. Close and reopen to retry.'}
 }
 }
 panel.scrollTop=0
}

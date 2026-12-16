const $=s=>document.querySelector(s)
let group='通用',confirmed=false
const symbols=[
'M4 5h6v5H4z M14 14h6v6h-6z M10 7h7v7 M7 10v7h7',
'M12 21V9m0 5C5 14 3 10 3 4c6 0 9 4 9 10Zm0-3c0-6 4-8 9-8 0 5-2 8-9 8Z',
'M4 4h12l4 4v12H4z M8 9h5M8 13h8M8 17h5',
'M3 6h12M9 3v3m3 0c0 5-4 9-9 11M6 9l5 6m1 6 5-12 5 12M14 17h6',
'M3 21l2-6L17 3l4 4-12 12-6 2M14 6l4 4',
'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
'M7 3h10v6a5 5 0 0 1-10 0zM7 5H3q0 8 6 8m8-8h4q0 8-6 8m-3 2v6m-5 0h10',
'M4 20V4m0 16h17M7 15l5-5 3 3 6-8',
'M4 5h16v14H4zM8 10l3 3 5-5',
'M3 4h18v16H3zM3 9h18M9 9v11',
'M5 12V9a7 7 0 0 1 14 0v11l-4-2-3 2-3-2-4 2zM9 9v2m6-2v2',
'M2 9l10-6 10 6-10 6zM6 12v5l6 4 6-4v-5M22 9v8']
function render(){
 const school=group==='西科大',q=$('input').value.trim().toLowerCase()
 const rows=projects.filter(r=>r.school===school&&(school||group==='通用'||group===r.group)&&[r.id,r.title,r.group,r.tag,r.desc,...r.topics].join(' ').toLowerCase().includes(q))
 for(const b of document.querySelectorAll('[data-group]'))b.setAttribute('aria-pressed',b.dataset.group===group)
 $('#notice').hidden=!school;$('#confirm').hidden=confirmed
 $('#total').textContent=String(rows.length).padStart(2,'0')
 $('#empty').hidden=rows.length!==0
 $('#grid').innerHTML=rows.map(r=>{
 let i=projects.indexOf(r), locked=school&&!confirmed
 let link=(url,title)=>'<a href="'+url+'" '+(r.local&&url===r.url?'':'target="_blank" rel="noopener noreferrer" ')+'aria-label="'+r.title+' '+title+'">'+title+' ↗</a>'
 let action=locked?'仅供西科大学生使用':(r.url?link(r.url,r.id==='goodnight-bunny'?'体验恐怖短篇':'打开网站'):'')+link(r.repo,r.url?'源码':'桌面版安装说明')
 return `<article data-kind="${r.group}"><div class="info"><span class="icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[Math.min(i,11)]}"/></svg></span>${r.group} / ${r.tag}<span class="idx">${String(i+1).padStart(2,'0')}</span></div><h3>${r.title}</h3><p>${r.desc}</p><div class="tools">${action}</div></article>`
 }).join('')
}
function switchTo(g){
 group=g;$('input').value='';render()
 history.replaceState(null,'',g==='西科大'?'#swust':'#works')
}
function go(){switchTo(location.hash==='#swust'?'西科大':'通用');$('#works').scrollIntoView()}
window.addEventListener('hashchange',()=>{if(location.hash)go()})
document.querySelectorAll('a[href="#works"],a[href="#swust"]').forEach(a=>a.onclick=e=>{e.preventDefault();switchTo(a.hash==='#swust'?'西科大':'通用');$('#works').scrollIntoView()})
document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>switchTo(b.dataset.group))
$('#confirm').onclick=()=>{confirmed=true;try{sessionStorage.setItem('swust-use-notice-v1','ok')}catch{}render();$('#grid a')?.focus()}
$('#reset').onclick=()=>switchTo('通用')
$('input').oninput=render
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&e.target!==$('input')){e.preventDefault();$('input').focus()}})
if(location.hash==='#swust'||location.hash==='#works')go();else render()

// Project a twisted ribbon onto the feature cover.
let svg='',pi=Math.PI
function point(u,v){
 const w=2*u+.4, r=132+49*Math.cos(w)*v, x=r*Math.cos(u), y=r*Math.sin(u), z=60*Math.sin(w)*v+28*Math.sin(3*u)
 return [270+x*.94+y*.32,145+y*.62-x*.32-z*.84].map(n=>n.toFixed(1)).join(',')
}
for(let n=0;n<3;n++)svg+='<ellipse cx="270" cy="144" rx="'+(200+n*10)+'" ry="'+(80+15*n)+'" transform="rotate(-29 270 144)" stroke="white" opacity=".29" fill="none" stroke-dasharray="3 5"/>'
for(let j=0;j<168;j++){
 const u=j*2*pi/168, v=u+2*pi/168
 const path=[point(u,-1),point(u,1),point(v,1),point(v,-1)]
 svg+='<path d="M'+path.join('L')+'Z" fill="#2145ed" fill-opacity=".74" stroke="#d1ecff" stroke-width=".85"/>'
}
for(let j=0;j<8;j++){
 const p=point(j*pi/4+.18,j%2?1:-1).split(',')
 svg+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(j%3?4:7)+'" fill="#d6ff78" stroke="#1841e4" stroke-width="2"/>'
}
$('#orbit').innerHTML=svg

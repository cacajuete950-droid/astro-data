// Ruota Indovina v20 caricabile da script: GPT scrive solo
// <div id="ruota"></div><script>RUOTA="name=..&date=AAAA-MM-GG&tz=N"</script><script src="https://cacajuete950-droid.github.io/astro-data/ruota.js"></script>
(function(){
function avvia(){
var box=document.getElementById('ruota')||document.body.appendChild(document.createElement('div'));
box.innerHTML="<div id=\"astro20\">\n<style>\n#astro20{background:white;color:#222;padding:5px;border-radius:12px;font-family:Arial,sans-serif;max-width:600px;margin:auto}\n#astro20 *{box-sizing:border-box}\n#astro20 .wheel{width:100%;display:block;max-width:550px;margin:auto;touch-action:none;user-select:none;-webkit-user-select:none}\n#astro20 .bar{display:flex;gap:4px;justify-content:center;margin:6px auto;max-width:370px}\n#astro20 button{flex:1;min-width:0;max-width:45px;height:37px;border:1px solid #ddd;border-radius:7px;background:white;padding:4px;font-size:21px;cursor:pointer}\n#astro20 .off{opacity:.3}\n#astro20 .on{background:#eaf1fc;border-color:#8aa4c9}\n#astro20 .revealed{background:#e8f2eb;border-color:#8eaf98}\n#astro20 .label{text-align:center;color:#777;font-size:10px;margin-top:8px}\n</style>\n<div id=\"name20\" style=\"text-align:center;font-weight:600\">Luiza Conlaz</div>\n<div id=\"date20\" class=\"label\">25 ottobre 1993</div>\n<svg id=\"wheel20\" class=\"wheel\" viewBox=\"0 0 400 400\">\n<circle cx=\"200\" cy=\"200\" r=\"193\" fill=\"white\" stroke=\"#999\"/>\n<g id=\"base20\"></g><g id=\"guides20\" pointer-events=\"none\"></g><g id=\"planets20\"></g>\n</svg>\n<div id=\"status20\" style=\"text-align:center;color:#666;font-size:12px;min-height:17px\">Tocca un pianeta per le guide.</div>\n<div class=\"label\">IPOTIZZA</div><div class=\"bar\" id=\"guess20\"></div>\n<div class=\"label\">SVELA</div><div class=\"bar\" id=\"reveal20\"></div>\n<div class=\"bar\" id=\"aspects20\"></div>\n</div>";

(()=>{
// BEGIN DATA — sostituire esclusivamente questa sezione per una nuova persona.
// ponytail: posizioni calcolate qui dai parametri del link (stesso motore di astro-data), niente conti a mano di GPT.
// Link: indovina.html?name=NOME&date=AAAA-MM-GG&time=HH:MM&place=CITTA&tz=1  (tz numero: Italia 1, 2 con ora legale)
const natal=(()=>{const q=new URLSearchParams(window.RUOTA||location.search);
if(!q.get('date'))return {name:'Luiza Conlaz',date:'25 ottobre 1993',place:'Bucharest (luogo ipotizzato)',time:'12:00 (orario convenzionale)',longitude:{sun:212.00834,moon:336.36761,mer:232.49312,ven:191.68516,mars:229.49282,j:206.57299,s:323.63991,u:288.55785,n:288.55250,p:234.51019}};
const d=q.get('date'),t=q.get('time')||'12:00',tz=parseFloat(q.get('tz'))||0;
const dt=new Date(d+'T'+t+':00Z');dt.setTime(dt.getTime()-tz*3600000);const T=Astronomy.MakeTime(dt);
const L=b=>b==='Moon'?(Astronomy.EclipticGeoMoon(T).lon+360)%360:Astronomy.Ecliptic(Astronomy.GeoVector(b,T,true)).elon;
const M=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],[y,m,g]=d.split('-');
return{name:q.get('name')||'?',date:(q.get('nodate')?'':(+g)+' '+M[m-1]+' '+y),place:q.get('place')||'',time:t+(q.get('time')?'':' (orario convenzionale)'),
longitude:{sun:L('Sun'),moon:L('Moon'),mer:L('Mercury'),ven:L('Venus'),mars:L('Mars'),j:L('Jupiter'),s:L('Saturn'),u:L('Uranus'),n:L('Neptune'),p:L('Pluto')}};})();
// END DATA
const root=document.getElementById('astro20'),svg=root.querySelector('#wheel20'),planetLayer=root.querySelector('#planets20'),guideLayer=root.querySelector('#guides20');
root.querySelector('#name20').textContent=natal.name;root.querySelector('#date20').textContent=natal.date;
const slow=[['j','Giove','♃'],['s','Saturno','♄'],['u','Urano','♅'],['n','Nettuno','♆'],['p','Plutone','♇']].map(p=>[...p,natal.longitude[p[0]]]);
const personal=[['sun','Sole','☉'],['moon','Luna','☽'],['mer','Mercurio','☿'],['ven','Venere','♀'],['mars','Marte','♂']].map(p=>[...p,natal.longitude[p[0]]]);
const A=[[0,'☌','Congiunzione','#9563b5'],[60,'⚹','Sestile','#27865e'],[90,'□','Quadratura','#ce3939'],[120,'△','Trigono','#3266c4'],[180,'☍','Opposizione','#ce3939']];
const pos={},mode={},nodes={},revealed=new Set(),active=new Set([90,120]);
let edit=null,drag=null,real=true,skipClick=false,layout={},lastKey='';
const norm=a=>(a%360+360)%360,delta=(a,b)=>norm(a-b+180)-180;
const has=id=>Object.prototype.hasOwnProperty.call(pos,id),visible=id=>has(id)||revealed.has(id),hyp=id=>has(id)&&!revealed.has(id);
const val=id=>revealed.has(id)?personal.find(p=>p[0]===id)[3]:pos[id];
const lim=id=>id==='mer'?28:48;
const clamp=(a,b,l)=>norm(b+Math.max(-l,Math.min(l,delta(a,b))));
const pt=(a,r)=>[200-r*Math.cos(a*Math.PI/180),200+r*Math.sin(a*Math.PI/180)],xy=(a,r)=>pt(a,r).join(' ');
const line=(a,r,b,s,c,w=1,o=1)=>`<path d="M ${xy(a,r)} L ${xy(b,s)}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/>`;
const arc=(a,b,r,c,w,o)=>`<path d="M ${xy(a,r)} A ${r} ${r} 0 0 0 ${xy(b,r)}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
function fit(a,refs){
let c=[norm(a)];
refs.forEach(id=>c.push(norm(val(id)-lim(id)),norm(val(id)+lim(id))));
let ok=c.filter(x=>refs.every(id=>Math.abs(delta(x,val(id)))<=lim(id)+1e-6));
return ok.length?ok.sort((x,y)=>Math.abs(delta(x,a))-Math.abs(delta(y,a)))[0]:norm(a)
}
function set(id,a){
if(revealed.has(id))return;
a=norm(a);
if(id==='sun'){
pos.sun=fit(a,['mer','ven'].filter(k=>revealed.has(k)));
for(let k of ['mer','ven'])if(hyp(k))pos[k]=clamp(pos[k],val('sun'),lim(k))
}else if(id==='mer'||id==='ven'){
let k=id==='mer'?'ven':'mer';
pos[id]=visible('sun')?clamp(a,val('sun'),lim(id)):visible(k)?clamp(a,val(k),76):a
}else pos[id]=a
}
function reconcile(){
if(hyp('sun'))set('sun',pos.sun);
else if(visible('sun')){
for(let k of ['mer','ven'])if(hyp(k))set(k,pos[k])
}else if(visible('mer')&&visible('ven')){
if(hyp('mer'))set('mer',pos.mer);
else if(hyp('ven'))set('ven',pos.ven)
}}
function add(id){
if(revealed.has(id))return;
if(has(id)){
delete pos[id];delete mode[id];if(edit===id)edit=null
}else{
let a=15;
if(id==='sun'){
let refs=['mer','ven'].filter(visible);
if(refs.length)a=fit(val(refs[0]),refs)
}else if(id==='mer'||id==='ven'){
let other=id==='mer'?'ven':'mer';
if(visible('sun'))a=val('sun')+(id==='mer'?-18:25);
else if(visible(other))a=val(other)+(id==='mer'?-25:25)
}
set(id,a);edit=id
}
draw()
}
function reveal(id){
if(revealed.has(id))revealed.delete(id);
else{revealed.add(id);if(edit===id)edit=null}
reconcile();draw()
}
const Z=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
let base='';
for(let i=0;i<12;i++){
let q=pt(i*30+15,177);
base+=`<path d="M ${xy(i*30,193)} A193 193 0 0 0 ${xy((i+1)*30,193)} L ${xy((i+1)*30,161)} A161 161 0 0 1 ${xy(i*30,161)} Z" fill="${['#fff7f2','#f4f7ef','#fff9ed','#eff5fc'][i%4]}" stroke="#999" stroke-width=".65"/><text x="${q[0]}" y="${q[1]}" dominant-baseline="central" text-anchor="middle" font-size="25" font-family="DejaVu Sans,Noto Sans Symbols 2,serif" fill="${['#b94036','#477b40','#b28a24','#346da5'][i%4]}">${Z[i]}︎</text>`
}
for(let i=0;i<360;i+=2)base+=line(i,161,i,i%10===0?150:156,'#999',.55);
for(let r of [193,161,148,103])base+=`<circle cx="200" cy="200" r="${r}" fill="none" stroke="#999" stroke-width=".65"/>`;
root.querySelector('#base20').innerHTML=base;
function planets(){
return slow.map(p=>({id:p[0],n:p[1],g:p[2],a:p[3]})).concat(personal.filter(p=>visible(p[0])).map(p=>({id:p[0],n:p[1],g:p[2],a:val(p[0]),hyp:hyp(p[0]),rev:revealed.has(p[0])})))
}
const R=132;
function arrange(P){
let key=P.map(p=>p.id+':'+p.a.toFixed(5)).join('|');
if(key===lastKey)return;
lastKey=key;
let sorted=P.slice().sort((a,b)=>a.a-b.a),n=sorted.length;
let cut=0,big=-1;
for(let i=0;i<n;i++){
let gap=norm(sorted[(i+1)%n].a-sorted[i].a);
if(gap>big){big=gap;cut=(i+1)%n}
}
let order=sorted.slice(cut).concat(sorted.slice(0,cut));
let counts=Array(12).fill(0);
for(let p of order)counts[Math.floor(norm(p.a)/30)]++;
let offset=order[0].a;
let items=order.map(p=>{
let a=offset+norm(p.a-offset),s=Math.floor(a/30)*30;
let k=counts[Math.floor(norm(p.a)/30)];
let r=k<=2?13:k===3?12:k===4?9:k===5?7.2:Math.max(3.8,34/k);
return {...p,target:a,lo:s+1.5,hi:s+28.5,r}
});
function solve(scale){
let rows=[];
for(let i=0;i<n;i++){
let p=items[i],row=[];
for(let d=p.lo;d<=p.hi+.001;d+=.5){
let cost=(d-p.target)**2;
if(i===0){row.push({d,cost,prev:-1});continue}
let prev=rows[i-1],best=Infinity,idx=-1;
let sep=2*Math.asin(Math.min(.99,(scale*(p.r+items[i-1].r)+1.5)/(2*R)))*180/Math.PI;
for(let j=0;j<prev.length;j++){
if(d-prev[j].d+1e-6>=sep&&prev[j].cost<best){best=prev[j].cost;idx=j}
}
row.push({d,cost:cost+best,prev:idx});
}
rows.push(row);
}
let last=rows[n-1],idx=-1,best=Infinity;
for(let j=0;j<last.length;j++)if(last[j].cost<best){best=last[j].cost;idx=j}
if(idx<0)return false;
let result={};
for(let i=n-1;i>=0;i--){
let q=rows[i][idx],p=items[i];
result[p.id]={a:p.a,d:norm(q.d),r:p.r*scale};
idx=q.prev
}
layout=result;return true
}
if(!solve(1)&&!solve(.9)&&!solve(.8)&&!solve(.65)&&!solve(.5)){
layout={};for(let p of items)layout[p.id]={a:p.a,d:p.a,r:8}
}
}
function cycle(id){
mode[id]=((mode[id]||0)+1)%3;
draw();
root.querySelector('#status20').textContent=slow.concat(personal).find(p=>p[0]===id)[1]+' · '+['Nessuna guida','Linee e tacche','Solo tacche'][mode[id]]
}
function draw(){
let P=planets();arrange(P);let h='';
if(real)for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
let p=P[i],q=P[j],d=Math.abs(delta(p.a,q.a)),a=A.find(a=>active.has(a[0])&&Math.abs(a[0]-d)<=8);
if(a)h+=a[0]===0?arc(p.a-8,p.a+8,140,a[3],4,.6):line(p.a,103,q.a,103,a[3],1.5,.75)
}
for(let p of P){
let m=mode[p.id]||0;if(!m)continue;
for(let a of A.filter(a=>active.has(a[0])))for(let d of a[0]===0||a[0]===180?[a[0]]:[a[0],-a[0]]){
let t=p.a+d;
if(m===1&&d!==0)h+=line(p.a,103,t,148,a[3],2.5,.55);
h+=arc(t-8,t+8,154,a[3],10,.28)+line(t,148,t,161,a[3],3.5,1)
}}
for(let k of Object.keys(nodes))if(!layout[k]){nodes[k].remove();delete nodes[k]}
for(let p of P){
let l=layout[p.id],q=pt(l.d,R),c=p.hyp?'#3769a8':'#222',m=mode[p.id]||0;
h+=line(p.a,148,p.a,161,c,2.5)+line(p.a,148,l.d,R,c,.9,.8);
if(!nodes[p.id]){
let g=document.createElementNS('http://www.w3.org/2000/svg','g');
g.setAttribute('data-planet',p.id);
g.setAttribute('role','button');
g.setAttribute('aria-label',p.n);
g.style.cursor='pointer';
g.innerHTML='<circle/><text text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans,Noto Sans Symbols 2,serif" pointer-events="none">'+p.g+'︎</text>';
planetLayer.appendChild(g);nodes[p.id]=g
}
let g=nodes[p.id];g.setAttribute('transform','translate('+q.join(' ')+')');
let ci=g.querySelector('circle');
ci.setAttribute('r',l.r);
ci.setAttribute('fill',m===1?'#f5e7be':p.hyp?'#edf3fc':p.rev?'#e8f2eb':'white');
ci.setAttribute('stroke',m?'#b49b59':p.hyp?'#a5bbdc':p.rev?'#8eaf98':'none');
ci.setAttribute('stroke-width',m===2?2:1);
let txt=g.querySelector('text');
txt.setAttribute('font-size',l.r*1.72);
txt.setAttribute('fill',c)
}
guideLayer.innerHTML=h;
root.querySelectorAll('[data-add]').forEach(b=>{
let id=b.dataset.add;b.disabled=revealed.has(id);
b.classList.toggle('on',hyp(id));b.classList.toggle('off',revealed.has(id));
b.textContent=personal.find(p=>p[0]===id)[2]+'︎'+(has(id)?'−':'+')
});
root.querySelectorAll('[data-reveal]').forEach(b=>{
b.classList.toggle('revealed',revealed.has(b.dataset.reveal));
b.classList.toggle('off',!revealed.has(b.dataset.reveal))
});
root.querySelectorAll('[data-a]').forEach(b=>b.classList.toggle('off',!active.has(+b.dataset.a)));
root.querySelector('#real20').classList.toggle('off',!real)
}
function coords(e){
let r=svg.getBoundingClientRect(),x=(e.clientX-r.left)*400/r.width-200,y=(e.clientY-r.top)*400/r.height-200;
return {a:norm(Math.atan2(y,-x)*180/Math.PI),r:Math.hypot(x,y)}
}
svg.addEventListener('click',e=>{
if(skipClick){skipClick=false;return}
let g=e.target.closest('[data-planet]');
if(g){
let id=g.dataset.planet;if(hyp(id))edit=id;cycle(id)
}else if(edit&&hyp(edit)&&coords(e).r>=145){
set(edit,coords(e).a);draw()
}
});
svg.addEventListener('pointerdown',e=>{
skipClick=false;
let g=e.target.closest('[data-planet]');
if(!g||!hyp(g.dataset.planet))return;
let id=g.dataset.planet;edit=id;
drag={id,pointer:e.pointerId,x:e.clientX,y:e.clientY,prev:coords(e).a,a:val(id),moved:false}
});
svg.addEventListener('pointermove',e=>{
if(!drag||drag.pointer!==e.pointerId)return;
if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>3){
drag.moved=true;try{svg.setPointerCapture(e.pointerId)}catch{}
}
if(!drag.moved)return;
let c=coords(e);if(c.r<10)return;
drag.a=norm(drag.a+delta(c.a,drag.prev));drag.prev=c.a;
set(drag.id,drag.a);draw()
});
svg.addEventListener('pointerup',()=>{
if(!drag)return;skipClick=drag.moved;drag=null
});
svg.addEventListener('pointercancel',()=>{drag=null});
const gb=root.querySelector('#guess20'),rb=root.querySelector('#reveal20'),ab=root.querySelector('#aspects20');
gb.innerHTML=personal.map(p=>`<button data-add="${p[0]}" title="Ipotizza ${p[1]}">${p[2]}︎+</button>`).join('');
rb.innerHTML=personal.map(p=>`<button data-reveal="${p[0]}" title="Svela ${p[1]}">${p[2]}︎</button>`).join('');
ab.innerHTML=A.map(a=>`<button data-a="${a[0]}" title="${a[2]}" style="color:${a[3]}">${a[1]}︎</button>`).join('')+'<button id="real20" title="Aspetti reali">⌘</button><button id="reset20" title="Azzera">×</button>';
gb.querySelectorAll('button').forEach(b=>b.onclick=()=>add(b.dataset.add));
rb.querySelectorAll('button').forEach(b=>b.onclick=()=>reveal(b.dataset.reveal));
ab.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{let a=+b.dataset.a;active.has(a)?active.delete(a):active.add(a);draw()});
root.querySelector('#real20').onclick=()=>{real=!real;draw()};
root.querySelector('#reset20').onclick=()=>{
for(let k of Object.keys(pos))delete pos[k];
for(let k of Object.keys(mode))delete mode[k];
revealed.clear();edit=null;active.clear();active.add(90);active.add(120);real=true;draw();
root.querySelector('#status20').textContent='Tocca un pianeta per le guide.'
};
draw();
})();

}
if(window.Astronomy) avvia(); else { var s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.js'; s.onload=avvia; document.head.appendChild(s); }
})();

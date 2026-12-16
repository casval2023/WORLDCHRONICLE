'use strict'
const $=s=>document.querySelector(s),c=$('canvas'),g=c.getContext('2d'),modal=$('dialog'),key='WC001',base={at:'東京',goal:'上海',turn:0,hits:0,roll:0,to:'',index:0,fix:0}
let s={...base},x,y,z,w,h,min,selected,opts,d,locked=false,timer,warning=''
function msg(t){clearTimeout(timer);$('#notice').textContent=t;timer=setTimeout(()=>$('#notice').textContent='',2500)}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{warning='保存不可';msg('端末保存が利用できません')}}
try{let a=JSON.parse(localStorage.getItem(key));if(a){
if(!Object.hasOwn(nodes,a.at)||!cities.includes(a.goal)||a.at===a.goal||![a.roll,a.fix].every(n=>Number.isInteger(n)&&n>=0&&n<=6)||![a.turn,a.hits,a.index].every(n=>Number.isSafeInteger(n)&&n>=0)||a.to&&!routes(a.at,a.roll).get(a.to)?.[a.index])throw Error();s=a}}catch{msg('保存データを読めません。初期位置から開始')}
function focusOn(id){let n=nodes[id];x=n.x;y=n.y;z=Math.max(min,Math.min(1.65,w/385,h/265));draw()}
function resize(){let r=c.getBoundingClientRect();w=r.width;h=r.height;let p=Math.min(devicePixelRatio,2);c.width=w*p;c.height=h*p;g.setTransform(p,0,0,p,0,0);min=Math.min(w/2050,h/900);focusOn(s.at)}
const land=[
'10,90 123,48 189,85 242,62 285,130 376,159 332,223 284,270 244,315 260,386 205,355 180,423 201,465 158,447 102,418 52,354 29,299 14,237 -27,160 -80,123 -53,94',
'195,465 257,464 326,508 381,537 366,641 311,684 263,760 248,829 229,775 216,673 168,586 156,504',
'473,407 544,344 671,348 741,362 799,447 837,486 888,481 813,564 829,615 770,702 712,771 668,712 633,576 598,532 516,529 479,483',
'431,275 506,253 570,191 639,198 615,140 698,69 751,126 721,190 830,96 1110,70 1199,93 1360,54 1483,100 1615,65 1840,107 1791,161 1641,121 1578,215 1510,232 1446,204 1467,282 1408,227 1354,273 1394,337 1350,406 1256,458 1221,520 1188,492 1248,607 1170,559 1137,428 1091,487 1022,387 922,351 953,418 851,458 787,333 705,324 669,250 644,251 669,317 597,256 480,321 430,325',
'1644,129 1710,150 1663,188','1640,207 1657,241 1625,304 1525,350 1484,339 1586,291','1484,496 1521,545 1504,585','1283,646 1424,688 1430,707 1307,683','1415,711 1497,653 1566,672 1613,645 1679,741 1622,817 1555,767 1424,794','454,125 511,175 465,203','1440,409 1463,422 1442,465','370,50 468,42 405,137 343,103','1354,555 1423,585 1398,632 1336,613'
].map(l=>l.split(' ').map(p=>p.split(',').map(Number)))
function line(points,color,size,fill=false){g.beginPath();for(let a of points)g.lineTo(...a);if(fill){g.closePath();g.fillStyle=fill;g.fill()}g.lineWidth=size;g.strokeStyle=color;g.stroke()}
function dot(a,b,r,color){g.beginPath();g.arc(a,b,r,0,7);g.fillStyle=color;g.fill()}
function label(t,a,b,bg,fg='#fff'){g.font='bold 12px sans-serif';let l=g.measureText(t).width+13;g.fillStyle=bg;g.beginPath();g.roundRect(a-l/2,b-10,l,20,6);g.fill();g.fillStyle=fg;g.textAlign='center';g.fillText(t,a,b+4)}
function pos(n){return [w/2+dx(n.x-x)*z,h/2+(n.y-y)*z]}
function draw(){
 if(!w)return
 g.fillStyle='#156482';g.fillRect(0,0,w,h);g.lineJoin='round'
 for(let t=0;t<w;t+=42)for(let u=0;u<h;u+=42)dot(t,u,1,'#78d0d850')
 let overview=z<.49
 for(let k=-1;k<=1;k++){
 g.save();g.translate(w/2+(k*W-x)*z,h/2-y*z);g.scale(z,z)
 for(let l of land){line(l,'#459eaa',16);line(l,'#f4e4ac',6,'#82c99b');g.save();g.clip();for(let i=0;i<94;i++){let a=(i*131+27)%1700,b=(i*73)%800;line([[a-12,b+6],[a,b-11],[a+12,b+6]],'#66b58b',2,'#6abd92')}g.restore()}
 for(let {a,b} of edges){let p=nodes[a],q=nodes[b],v=[[p.x,p.y],[p.x+dx(q.x-p.x),q.y]];line(v,'#174258',7);g.setLineDash([5,3]);line(v,'#ecf0d3',3);g.setLineDash([])}
 if(selected)for(let i=1;i<selected.length;i++){let p=nodes[selected[i-1]],q=nodes[selected[i]];line([[p.x,p.y],[p.x+dx(q.x-p.x),q.y]],'#ffad24',8)}
 g.restore()}
 let priority=[s.at,s.goal,s.to]
 for(let id of new Set([...Object.keys(nodes).filter(id=>!priority.includes(id)),s.goal,s.at,s.to])){
 if(!id)continue
 let n=nodes[id],[a,b]=pos(n),ok=opts.has(id),r=overview?3:n.city?9:6
 if(ok||id===s.goal||id===s.at){dot(a,b,r+9,'#ffe28659');dot(a,b,r+4,id===s.at?'white':'#ffe266')}
 dot(a,b,r+1.7,'#102f46');dot(a,b,r,ok?'#ffd440':n.city?'#fff9da':'#61d3f2')
 if(n.city&&!overview)dot(a,b,3,'#1e5971')
 if((n.city&&!overview)||priority.includes(id))label(id,a,b+22,id===s.to?'#f6b736':id===s.goal?'#ffc652':'#113249ed',id===s.goal||id===s.to?'#182631':'white')
 if(id===s.goal){line([[a,b-5],[a,b-40]],'#222e3a',3);line([[a,b-40],[a+25,b-33],[a,b-25]],'#fff',1,'#ef4d36')}
 if(id===s.at){dot(a,b-26,16,'white');dot(a,b-26,13,'#dc4432');g.fillStyle='white';g.font='bold 13px sans-serif';g.textAlign='center';g.fillText('1P',a,b-21)}
 }
}
function refresh(){
 d=distances(s.goal);opts=routes(s.at,s.roll);selected=opts.get(s.to)?.[s.index]
 let p=nodes[s.at],q=nodes[s.goal],arrow='→↘↓↙←↖↑↗'[(Math.round(Math.atan2(q.y-p.y,dx(q.x-p.x))*4/Math.PI)+8)%8]
 $('#time').textContent=(1+Math.floor(s.turn/12))+'年 '+(1+s.turn%12)+'月'
 $('#goal').textContent=arrow+' '+s.goal+'　'+d[s.at]+'マス'
 $('#pin').textContent='◉ 現在地　'+s.at
 $('#die').textContent=s.roll?'⚀⚁⚂⚃⚄⚅'[s.roll-1]:'⚄'
 $('#status').innerHTML='<small>'+[warning,s.fix?'固定 '+s.fix:'', '到着 '+s.hits+'回'].filter(Boolean).join('　')+'</small>'+(selected?s.to+'　'+(s.to===s.goal?'目的地！':selected.includes(s.goal)?'目的地を通過':'残り '+d[s.to]+'マス'):s.roll?opts.size?'黄色の '+opts.size+' 地点から選択':'移動先なし':'サイコロを振ろう')
 $('#choices').hidden=!opts.size;$('#action').textContent=selected?'移動決定':s.roll?opts.size?'おすすめ':'手番終了':'サイコロ'
 let count=opts.get(s.to)?.length||0;$('#alt').hidden=count<2;$('#alt').textContent='経路 '+(s.index+1)+'/'+count
 draw()
}
function choose(id){if(!opts.has(id))return;s.to=id;s.index=0;refresh();save();modal.close();let a=nodes[s.at],b=nodes[id];x=(a.x+dx(b.x-a.x)/2+W)%W;y=(a.y+b.y)/2;let extent=selected.map(i=>pos(nodes[i]));z=Math.max(min,Math.min(1.35,...extent.map(([u,v])=>z/Math.max(.001,Math.abs(u-w/2)/Math.max(40,w/2-62),Math.abs(v-h/2)/Math.max(40,h/2-55)))));draw()}
function sorted(){return [...opts.keys()].sort((a,b)=>d[a]-d[b]||Number(nodes[b].city)-Number(nodes[a].city))}
$('#action').onclick=()=>{
 if(locked)return
 locked=true;setTimeout(()=>locked=false,330)
 if(!s.roll){s.roll=s.fix||1+Math.floor(Math.random()*6);refresh();save();focusOn(s.at);if(opts.size){
 const origin=nodes[s.at]
 for(const id of opts.keys()){
   const target=nodes[id]
   const scale=Math.min((w-95)/(2*Math.abs(dx(target.x-origin.x))),(h-74)/(2*Math.abs(target.y-origin.y)))
   z=Math.min(z,Math.max(.58,scale))
 }
 draw()
}
if(opts.has(s.goal))msg('目的地にぴったり行ける！');return}
 if(!selected&&opts.size){locked=false;choose(sorted()[0]);locked=true;return}
 s.turn++;if(selected)s.at=s.to
 if(s.at===s.goal){s.hits++;let dest=cities.filter(id=>d[id]>=5&&d[id]<=12);s.goal=dest[Math.floor(Math.random()*dest.length)]||cities.find(id=>id!==s.at);msg(s.at+' 到着！ 次は '+s.goal)}
 s.roll=0;s.to='';s.index=0;refresh();save();focusOn(s.at)
}
$('#alt').onclick=()=>{s.index=(s.index+1)%opts.get(s.to).length;refresh();save()}
function panel(t,html){$('h3').textContent=t;$('#content').innerHTML=html;modal.showModal();modal.scrollTop=0}
$('#choices').onclick=()=>{panel('行き先を選択',sorted().map(id=>'<button class="item" data-id="'+id+'">'+id+'　'+(d[id]?'残り '+d[id]+'マス':'目的地')+'　'+opts.get(id).length+'経路</button>').join(''));for(let el of document.querySelectorAll('.item'))el.onclick=()=>choose(el.dataset.id)}
$('#menu').onclick=()=>{
let sel=(id,label,list,value)=>'<label>'+label+'<select id="'+id+'">'+list.map(v=>'<option '+(v===value?'selected':'')+' value="'+v+'">'+(v||'ランダム')+'</option>').join('')+'</select></label>'
panel('V001　移動テスト','<p>ドラッグで移動、ピンチで拡大縮小。◎で全体表示。現在地・目的地ボタンでその地点へ。</p><p>黄色の地点か「候補」で選び、移動決定。費用は全路線無料。出目は使い切り、直後の逆走は行き止まりのみ。</p>'+sel('fix','出目の固定',[0,1,2,3,4,5,6],s.fix)+sel('start','現在地',[...new Set([s.at,...cities])],s.at)+sel('end','目的地',cities,s.goal)+'<small>適用すると未確定の出目・経路を解除します。</small><div id="note"></div><button id="apply">設定を適用</button><button id="reset">最初から</button>')
function apply(){modal.close();refresh();focusOn(s.at);save()}
$('#apply').onclick=()=>{if($('#start').value===$('#end').value){$('#note').textContent='現在地と別の目的地を選択してください';return}
Object.assign(s,{at:$('#start').value,goal:$('#end').value,fix:+$('#fix').value,roll:0,to:'',index:0});apply()}
$('#reset').onclick=()=>{if(confirm('月と到着記録をリセットしますか？')){s={...base};apply()}}
}
$('#pin').onclick=()=>focusOn(s.at);$('#goal').onclick=()=>focusOn(s.goal)
$('#fit').onclick=()=>{x=950;y=432;z=min;draw()}
function zoom(f){z=Math.max(min,Math.min(3,z*f));draw()}
$('#plus').onclick=()=>zoom(1.4);$('#minus').onclick=()=>zoom(1/1.4)
c.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.13:1/1.13)}
let pointers=new Map(),drag=false,travel=0
function gap(){let [a,b]=pointers.values();return b?Math.hypot(a.x-b.x,a.y-b.y):0}
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);travel=0;drag=pointers.size>1}
c.onpointermove=e=>{let old=pointers.get(e.pointerId);if(!old)return;let prev=gap();pointers.set(e.pointerId,e);if(prev){zoom(gap()/prev);return}
let u=e.x-old.x,v=e.y-old.y;travel+=Math.hypot(u,v);if(travel>5)drag=true
if(drag){x=((x-u/z)%W+W)%W;y=Math.min(840,Math.max(0,y-v/z));draw()}}
c.onpointercancel=e=>pointers.delete(e.pointerId)
c.onpointerup=e=>{pointers.delete(e.pointerId);if(drag)return
let best=25,id
for(let n of Object.values(nodes)){let [a,b]=pos(n),l=Math.hypot(e.offsetX-a,e.offsetY-b);if(l<best){best=l;id=n.id}}
if(!id)return
if(opts.has(id))choose(id);else{if(z<.49)focusOn(id);msg(id+'　'+(s.roll?'この出目では停まれません':'目的地まで '+d[id]+'マス'))}}
window.onresize=resize;refresh();resize()

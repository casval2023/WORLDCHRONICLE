'use strict'
const $=q=>document.querySelector(q),c=$('canvas'),g=c.getContext('2d'),modal=$('dialog')
const base={history:[],leg:4,cash:1000,owned:{},stop:null,at:'東京',goal:'大阪',turn:0,hits:0,roll:0,to:'',index:0,fix:0,speed:1,sound:1,quality:1,zoom:1,ride:'陸'}
let key="wc004",s=fresh(false),x=140,y=-35,z=100,w,h,min,selected,opts,d,busy=false,timer,token,skip=false,audio,warning='',avoid=0
const earth=new Image(),jp=new Image(),atlas=new Image()
earth.src='earth.webp';jp.src='jp.webp';atlas.src='atlas.webp'
for(let img of [earth,jp,atlas]){img.onload=()=>draw();img.onerror=()=>msg('画像を読み込めません')}
function msg(t,ms=2400){clearTimeout(timer);$('#toast').textContent=t;timer=setTimeout(()=>$('#toast').textContent='',ms)}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{warning='保存不可';msg('保存できません。設定から書き出せます')}}
function valid(a){
 if(!a||a.builder&&![1,2].includes(a.builder)||a.years!==undefined&&(!Object.hasOwn(spans,a.years)||!Number.isInteger(a.years)||!Number.isInteger(a.stage)||a.stage<0||a.stage>6))return false
 try{activate(a);return Object.hasOwn(live,a.at)&&Object.hasOwn(live,a.goal)&&(!a.other||Object.hasOwn(live,a.other.at))&&validBase(a)}finally{activate(s)}
}
function validBase(a){return a&&moneyOK(a)&&orderOK(a)&&duoOK(a)&&["at","to","goal"].every(k=>typeof a[k]==="string")&&Object.hasOwn(nodes,a.at)&&cities.includes(a.goal)&&a.at!==a.goal&&[a.roll,a.fix].every(n=>Number.isInteger(n)&&n>=0&&n<=48)&&a.fix<=6&&[a.turn,a.hits,a.index].every(n=>Number.isSafeInteger(n)&&n>=0)&&a.hits<=a.turn&&(!a.to||!!routes(a.at,a.roll).get(a.to)?.[a.index])&&[0,.5,1].includes(a.speed)&&[a.quality,a.zoom,a.sound].every(v=>[0,1].includes(v))&&['陸','海','空'].includes(a.ride)}
function clamp(v,l,u){return Math.max(l,Math.min(u,v))}
function at(id){return nodes[id]}
function pos(n){return [w*.5+dx(n.x-x)*z,h*.5+(n.y-y)*z*1.2]}
function mode(a,b){return modes[a+'|'+b]}
function autoScale(id){let m=Math.min(...at(id).links.map(a=>Math.hypot(dx(at(a).x-at(id).x),(at(a).y-at(id).y)*1.2)));return clamp(Math.min(85,w/6,h/4.4)/m,9,245)}
function focus(id,scale=autoScale(id)){x=at(id).x;y=at(id).y;z=clamp(scale,min,380);draw()}
function fit(ids){let n=at(ids[0]),xs=ids.map(id=>dx(at(id).x-n.x)),ys=ids.map(id=>at(id).y)
let l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys)
x=dx(n.x+(r+l)/2);y=(b+t)/2;z=clamp(Math.min((w-112)/(r-l||.01),(h-180)/((b-t)*1.2||.01)),min,Math.max(30,autoScale(ids[0])*1.35));draw()}
function resize(){w=innerWidth;h=innerHeight;let p=s.quality?Math.min(devicePixelRatio,2):1;c.width=w*p;c.height=h*p;g.setTransform(p,0,0,p,0,0);min=Math.min(w/360,h/175);focus(s.at)}
function line(pts,color,size,dash=[]){g.beginPath();for(let a of pts)g.lineTo(...a);g.lineWidth=size;g.strokeStyle=color;g.setLineDash(dash);g.stroke();g.setLineDash([])}
function dot(a,b,r,color){g.beginPath();g.arc(a,b,r,0,7);g.fillStyle=color;g.fill()}
function label(t,a,b,bg,fg='white'){g.font='bold 12px sans-serif';let l=g.measureText(t).width+14;g.fillStyle=bg;g.beginPath();g.roundRect(a-l/2,b-11,l,22,7);g.fill();g.fillStyle=fg;g.textAlign='center';g.fillText(t,a,b+4)}
function sprite(i,a,b,size,flip=false,angle=0){
 if(!atlas.naturalWidth)return
 g.save();g.translate(a,b);g.rotate(angle);g.scale(flip?-1:1,1)
 g.drawImage(atlas,Math.floor(i%4*313.5)+2,Math.floor(i/4)*313.5+2,309,309,-size/2,-size/2,size,size);g.restore()
}
const art={東京:3,大阪:5,京都:6,パリ:11,カイロ:10,松山:5,名古屋:5,金沢:7,長崎:7,高知:7,ロンドン:9,チューリッヒ:9,ローマ:9,ベルリン:9,マドリード:9,エディンバラ:9}
const decor=[[4,138.73,35.36,94],[13,137.54,36.05,90],[13,137.85,35.74,66],[12,139,35.78,56],[12,138.2,35.35,52],[12,138.91,36.26,56],[12,135.8,34.3,62],[13,142.9,43.7,80],[13,86.8,27.9,73],[13,7.6,46.1,75],[13,-72,-17,78],[13,-110,44,68],[12,-60,-5,67]]
function draw(){
 if(!w||!opts)return
 g.fillStyle='#205777';g.fillRect(0,0,w,h);g.lineJoin='round'
 const detail=clamp((z-15)/20,0,1)
 for(let k=-1;k<=1;k++){
 let ox=w/2+(k*360-x)*z,oy=h/2-y*z*1.2
 if(earth.naturalWidth)g.drawImage(earth,ox-180*z,oy-108*z,360*z,216*z)
 if(detail&&jp.naturalWidth){g.globalAlpha=detail;g.drawImage(jp,ox+125*z,oy-56.4*z,23*z,26.4*z);g.globalAlpha=1}
 }
 if(s.years&&!s.stage){
 const tint=g.createLinearGradient(0,0,w,h);tint.addColorStop(0,'#97693255');tint.addColorStop(.55,'#788b3944');tint.addColorStop(1,'#d4aa6955');g.fillStyle=tint;g.fillRect(0,0,w,h)
 for(let i=0;i<36;i++){const [a,b]=pos({x:43.8+(i*37%31)*.09,y:-34.3+(i*19%29)*.079});if(z>32)sprite(i%6?12:13,a,b,clamp(.29*z,16,57))}
 }
 let visible=Object.values(nodes).filter(n=>n.id in live).map(n=>[n,...pos(n)]).filter(([n,a,b])=>a>-110&&b>-110&&a<w+110&&b<h+110)
 if(s.quality&&z>6)for(let [i,lon,lat,size] of decor){let [a,b]=pos({x:lon,y:-lat});if(Math.abs(a-w/2)<w/2+95&&Math.abs(b-h/2)<h/2+95)sprite(i,a,b-10,size*clamp(z/(lon>130&&lon<145?120:20),.36,1.4))}
 let occupied=[]
 for(let [n,a,b] of visible.filter(v=>v[0].city).sort((u,v)=>+(v[0].id===s.at)-+(u[0].id===s.at))){
 const id=n.id,space=z/autoScale(id)
 if(space<.32||z<5||occupied.some(([p,q])=>Math.abs(a-p)<47&&Math.abs(b-q)<41))continue
 let size=clamp(61*space,31,78)
 if(s.years&&s.stage<4)villageArt(a,b-size*.55-5,size);else sprite(art[id]??(cities.indexOf(id)<28?7:8),a+(id===s.at?size*.67:0),b-size*.55-5,size)
 occupied.push([a,b])
 }
 function rail(i,j,m,on=false){
 let [a,b]=pos(at(i)),[u,v]=pos(at(j)),u2=a+dx(at(j).x-at(i).x)*z
 if(u!==u2&&Math.abs(u-u2)>z*180&&a>w/2){a-=360*z;u2-=360*z}
 const dist=Math.hypot(u2-a,v-b),th=clamp(dist/48,.24,1)
 for(let shift of [0,...(Math.min(a,u2)<0?[360*z]:Math.max(a,u2)>w?[-360*z]:[])]){
 let l=a+shift,r=u2+shift;if(Math.max(l,r)<0||Math.min(l,r)>w||Math.min(b,v)>h||Math.max(b,v)<0)continue
 let pts=[[l,b],[r,v]]
 if(on){line(pts,'#5a310a',8);line(pts,'white',7);line(pts,ink[player(s.pid).c],5)}
 else if(m==='陸'&&s.years&&s.stage<4){line(pts,'#5b3d2488',6*th);line(pts,'#e9c68c',3*th)}
 else if(m==='海'&&s.years&&!s.stage){line(pts,'#19607e',12*th);line(pts,'#5bb5c9',8*th)}
 else if(m==='陸'){line(pts,'#482f25',8*th);line(pts,'#efcca0',5*th);line(pts,'#533f35',4*th,[5*th,2*th])}
 else{line(pts,'#163d5788',3*th);line(pts,m==='空'?'#fff2cb':'#76eff8',2.6*th,m==='空'?[7,6]:[3,4])}
 }}
 for(let e of roads)rail(e.a,e.b,e.mode)
 if(selected)for(let i=1;i<selected.length;i++)rail(selected[i-1],selected[i],null,true)
 let tagged=[],priority=id=>id===s.to?4:id===s.at?3:id===s.goal?2:+opts.has(id)
 for(let [n,a,b] of visible.sort(([l],[r])=>priority(r.id)-priority(l.id))){
 let id=n.id,ok=opts.has(id),active=ok||id===s.goal||id===s.at,scale=z/autoScale(id)
 if(!active&&scale<.21&&!n.city)continue
 let compact=ok&&opts.size>40&&scale<.55&&id!==s.goal&&id!==s.at&&id!==s.to
 let r=compact?clamp(scale*14,2,7):active?10:clamp(scale*10,n.city?3:1.5,n.city?10:7)
 if(ok){dot(a,b,compact?r+4:17,'#ffdc5388');dot(a,b,compact?r+2.5:14,'#ffcc24')}
 if(id===s.to)dot(a,b,16,'#ffe135')
 dot(a,b,r+1.5,'#132437');dot(a,b,r,'#fff7dd');dot(a,b,r*.76,n.city?'#912e32':warp(id)?'#a74bf4':yellow(id)?'#ffd434':red(id)?'#f24643':'#2167a1')
 if(warp(id)&&r>5){g.fillStyle='white';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText('✦',a,b+4)}
 if(id===s.goal&&(!s.stop?.hit||s.stop.committed&&document.querySelector(".drawCard .greet")?.textContent)){line([[a,b-7],[a,b-50]],'#3b271c',4);line([[a,b-49],[a+28,b-41],[a,b-32]],'#ffe895',2);g.fillStyle='#ffc135';g.fill()}
 if((id===s.to||id===s.at||n.city&&(active||scale>.42))&&!tagged.some(([p,q])=>Math.abs(a-p)<80&&Math.abs(b-q)<32)){
 tagged.push([a,b,id,active])}
 }
 for(let [a,b,id,active] of tagged){label(id,a,b+25,active?'#ffdc90':'#122b40f2',active?'#222d39':'white')
 }
 if(s.other){let [xx,yy]=pos(at(s.other.at));label((3-s.pid)+'P',xx+(s.at===s.other.at?53:22),yy-16,ink[player(3-s.pid).c])}
 let [a,b]=pos(token||at(s.at)),m=token?.mode||s.ride
 if(z>5||token){dot(a,b,9,'white');dot(a,b,7,ink[player(s.pid).c]);if(eraIndex()!==4){g.save();g.font='29px sans-serif';g.textAlign='center';g.fillText(Array.from(['🚶🛶🚶','🐎⛵🐫','🐎⛵🐫','🚂🚢🎈','','🚄🚤🚀'][eraIndex()])[{陸:0,海:1,空:2}[m]],a,b-12);g.restore()}else vehicle(m==='陸'?0:m==='海'?1:2,a,b-24,60,token?.flip,token?.angle)}
 else dot(a,b,7,ink[player(s.pid).c])
}
function sorted(){return [...opts.keys()].sort((a,b)=>d[a]-d[b]||Number(red(a))-Number(red(b))||Number(at(b).city)-Number(at(a).city))}
function refresh(){
 activate(s)
 d=distances(s.goal);opts=routes(s.at,s.roll);selected=opts.get(s.to)?.[s.index]
 let origin=selected?s.to:s.at,p=at(origin),q=at(s.goal),arrow='→↘↓↙←↖↑↗'[(Math.round(Math.atan2(q.y-p.y,dx(q.x-p.x))*4/Math.PI)+8)%8]
 let month=s.turn-(s.stop?1:0);$('#time').innerHTML=(1+Math.floor(month/12))+(s.years&&!s.extended?'/'+s.years:'')+'年 '+(1+(month+3)%12)+'月 ・ 資産 ▸<small>'+yen(s.cash)+'</small>'
 $('#goal').innerHTML=s.stop?.hit?'次の目的地は確定後':'<small>'+(selected?'移動後':'現在地')+' '+(d[origin]?arrow+' 最短'+d[origin]+'マス':'到着！')+'</small>'+s.goal
 $('#pin').className='p'+s.pid;paintPlayers();$('#cards').hidden=false;$('#cards').textContent='カード '+s.hand.length;$('#cards').disabled=false;$('#pin').innerHTML='<small>'+ident(s.pid)+' '+local(s.at,month+1).season+' ・ '+(s.chronicle?epoch()[0]+' ':'')+transport(s.ride)+'</small>'+s.at
 $('#tip').textContent=selected?s.to+' '+local(s.to,s.turn+1).season+' '+(red(s.to)?'⚠ 赤マス支出':kind(s.to))+'　'+[...new Set(selected.slice(1).map((v,i)=>transport(mode(selected[i],v))))].join('→')+'　'+(s.to===s.goal?'到着！':selected.includes(s.goal)?'目的地通過':'残り '+d[s.to]+'マス'):s.roll?(s.dice?.length>1?s.dice.join('＋')+'＝':'')+s.roll+' の目　金枠の '+opts.size+' 地点から選択':warning||(s.fix?'出目固定　'+s.fix:s.turn?'':'まずはサイコロを振ろう')
 $('#options').hidden=!opts.size;$('#action').textContent=selected?'移動決定':s.roll?opts.size?'おすすめ':'手番終了':'⚄ サイコロ'
 let count=opts.get(s.to)?.length||0;$('#alt').hidden=count<2;$('#alt').textContent='経路 '+(s.index+1)+'/'+count
 draw()
}
function choose(id){if(busy||!opts.has(id))return;s.to=id;s.index=0;refresh();save();modal.close();fit(selected)}
function tone(freq,len=.09){
 if(!s.sound)return
 try{audio??=new AudioContext();audio.resume();let o=audio.createOscillator(),gain=audio.createGain();o.frequency.value=freq;gain.gain.value=.065;gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+len);o.connect(gain);gain.connect(audio.destination);o.start();o.stop(audio.currentTime+len)}catch{}
}
function anim(ms,fn){return new Promise(done=>{let start=performance.now();function frame(t){let r=skip||!s.speed?1:clamp((t-start)/(ms*s.speed),0,1);try{fn(r)}catch(e){console.warn(e);done();return}if(r<1)requestAnimationFrame(frame);else done()}frame(start)})}
let faces=[[0,0],[0,90],[-90,0],[90,0],[0,-90],[0,180]]
$('#cube').innerHTML=faces.map(([a,b],i)=>'<span style="transform:rotateX('+a+'deg) rotateY('+b+'deg) translateZ(40px)">'+[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][i].map(n=>'<b style="position:absolute;width:19%;height:19%;border-radius:50%;background:currentColor;left:'+(22+n%3*28)+'%;top:'+(22+Math.floor(n/3)*28)+'%;transform:translate(-50%,-50%)"></b>').join('')+'</span>').join('')
$('#roll').onclick=()=>skip=true
function closeFan(){$('#fan').hidden=true}
function lock(b){busy=b;document.body.classList.toggle('busy',b);closeFan();skip=false;$('#tip').hidden=b;if(b)msg('');else avoid=performance.now()+150}
async function fly(){
 const v=pick(places.filter(t=>t!==s.at))
 s.at=v;s.ride='陸';s.turn++
 const hit=v===s.goal
 if(hit)arrive()
 credit(hit);s.roll=0;s.to='';s.index=0;save();refresh();focus(v)
 msg('✦ '+v+' へ！')
 if(hit)await postcard()
}
async function move(){
 let path=selected
 if(path)for(let i=1;i<path.length;i++){
 let a=at(path[i-1]),b=at(path[i]),u=dx(b.x-a.x),v=b.y-a.y,m=mode(a.id,b.id),ox=x,oy=y,oz=z,tz=s.zoom?Math.min(autoScale(a.id),Math.max(8,125/Math.hypot(u,v))):z
 await anim(path.at(-1)===s.goal&&i===path.length-1?420:175,t=>{
 token={x:a.x+u*t,y:a.y+v*t,mode:m,flip:m!=='空'&&u<0,angle:m==='空'?Math.atan2(v*1.2,u):0}
 x=dx(ox+dx(a.x-ox)*t+u*t);y=oy+(a.y-oy)*t+v*t;z=oz+(tz-oz)*t;draw()});if(!skip)tone(215+i*22,.05)
 }
 token=null;s.turn++;if(path){s.at=path.at(-1);s.ride=mode(path.at(-2),s.at)}
 let hit=s.at===s.goal
 if(hit)arrive()
 credit(hit);s.roll=0;s.to='';s.index=0;refresh();save();focus(s.at,s.zoom?autoScale(s.at):z)
 if(hit)await postcard()

}
$('#action').onclick=async()=>{
 if(busy||performance.now()<avoid)return
 if(s.roll&&opts.size&&!selected){choose(sorted()[0]);return}
 lock(true)
 try{if(!s.roll){
 s.roll=s.fix||1+Math.floor(Math.random()*6);save()
 await showDice([s.roll])
 refresh();if(s.zoom)fit([s.at,...opts.keys()]);else focus(s.at,z)
 tone(opts.has(s.goal)?990:520,.23);if(opts.has(s.goal))msg('目的地にぴったり行ける！')
 }else await move()}finally{lock(false);if(s.stop)stopPanel()}
}
$('#alt').onclick=()=>{s.index=(s.index+1)%opts.get(s.to).length;refresh();fit(selected);save()}
function panel(t,html){$('#close').hidden=false;$("#close").textContent="閉じる";closeFan();$('#title').textContent=t;$('#body').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
$('#close').onclick=finish;$('#time').onclick=account;modal.oncancel=e=>{e.preventDefault();if($('#solo')||$('#ready')||$('#pick9')||$('#reel')||$('#warpNow')||$('#again'))return;if($('#body [data-use]'))return stopPanel();if(s.stop?.undo?.length)undo(false);else finish()}
$('#options').onclick=()=>{
 if(s.roll>12){
  const all=sorted()
  function page(offset,only){
   const list=only?all.filter(v=>at(v).city):all
   panel(s.roll+'マス ・ '+list.length+'候補','<div class="bar"><button id="prev">‹</button><button id="citiesOnly">'+(only?'全地点に戻る':'都市のみ')+'</button><button id="next">›</button></div>'+list.slice(offset,offset+12).map(v=>'<button class="item" data-id="'+v+'">'+v+' ・ '+kind(v)+'　残り'+d[v]+'マス</button>').join(''))
   $('#prev').disabled=!offset;$('#prev').onclick=()=>page(offset-12,only)
   $('#next').disabled=offset+12>=list.length;$('#next').onclick=()=>page(offset+12,only)
   $('#citiesOnly').onclick=()=>page(0,!only)
   for(const el of modal.querySelectorAll('[data-id]'))el.onclick=()=>choose(el.dataset.id)
  }
  return page(0,false)
 }
 panel(s.roll+' マスの行き先',sorted().map(id=>'<button class="item" data-id="'+id+'">'+id+' ・'+kind(id)+' '+local(id,s.turn+1).season+'　'+(d[id]?'残り '+d[id]+'マス':'目的地')+'　'+opts.get(id).length+'経路<small>'+(s.roll>12?[]:opts.get(id)[0]).map((a,i,p)=>i?transport(mode(p[i-1],a))+' '+a:a).join(' › ')+'</small></button>').join(''));for(let el of document.querySelectorAll('.item'))el.onclick=()=>choose(el.dataset.id)}
$('#help').onclick=()=>{
 let best=sorted()[0],safe=sorted().find(id=>!red(id)),city=sorted().find(id=>at(id).city&&id!==best)
 panel('作戦会議','<div class="award">'+climateHint(s.to||best||s.goal)+'</div><p><i></i><b>紅井 アカネ</b><br>'+(s.roll?(opts.has(s.goal)?s.goal+'に到着できますよ！':city?'寄り道なら'+city+'へ！ ここから行ける街ですよ。':'金枠のマスをタップして経路を見ましょう！'):'目的地は'+s.goal+'！ 右下のサイコロから出発しましょう。')+'</p><p><i class="rei"></i><b>蒼井 レイ</b><br>'+(best&&red(best)?'最短は赤マスです。'+(safe?safe+'ならあと'+d[safe]+'マスで支出を避けられます。':'どの候補も赤マスです。'):best?'最短候補は'+best+'。移動後は残り'+d[best]+'マスです。':'最短であと'+d[s.at]+'マス。目的地を通過しても到着にはなりません。')+'</p><button id="suggest">'+(best?'おすすめ経路を表示':'目的地を見る')+'</button><p>土の道や線路は陸路、水色は水路、白の破線は空路です。紫の✦はワープ。どの路線も無料。移動中はタップで早送りできます。</p><small>V004.4.1 物件ごとに停車1回につき購入か増資を1回。夏は青が有利で、冬は赤に注意。</small>')
 if(s.years){
  const left=spans[s.years].slice(0,s.stage+1).reduce((a,b)=>a+b)-Math.floor(s.turn/12)
  $('#suggest').insertAdjacentHTML('beforebegin','<section>'+epoch()[0]+' ・ '+places.length+'拠点<br>'+news[s.stage]+'<br>'+(s.stage<6?'あと'+left+'回の決算で'+periods[s.stage+1][0]+'へ':left>0?'最終決算まであと'+left+'年':'延長戦')+'</section>')
  if(s.stage===3){
   $('#suggest').insertAdjacentHTML('beforebegin',s.builder?'<section>'+ident(s.builder)+'が運河を開拓済み</section>':'<section>スエズ・パナマ運河を全員に早期開放。産業時代には無料で開通します。<button id="canals" '+(s.roll||s.cash<1000?'disabled':'')+'>出目前に開拓 ・ '+yen(1000)+'</button></section>')
   if($('#canals'))$('#canals').onclick=()=>{
    if(s.roll||s.builder||s.cash<1000||!confirm('1,000金貨を支払い、両運河を開通しますか？'))return
    s.builder=s.pid;s.cash-=1000;modal.close();refresh();save();msg('運河が開通！ 全員が近道を使えます')
   }
  }
 }
 if(best&&red(best)&&safe){
  $('#suggest').insertAdjacentHTML('afterend','<button id="detour">赤を避ける</button>')
  $('#detour').onclick=()=>choose(safe)
 }
 $('#suggest').onclick=()=>{modal.close();best?choose(best):focus(s.goal)}
}
$('#menu').onclick=()=>$('#fan').hidden=!$('#fan').hidden
$('#config').onclick=()=>{
 let select=(id,title,list,v)=>'<label>'+title+'<select id="'+id+'">'+list.map(q=>{let [a,b]=Array.isArray(q)?q:[q,q];return '<option value="'+a+'" '+(a===v?'selected':'')+'>'+b+'</option>'}).join('')+'</select></label>'
 panel('設定・デバッグ　V004.4.1',select('fix','出目固定',[[0,'ランダム'],1,2,3,4,5,6],s.fix)+select('start','現在地',[...new Set([s.at,...places])],s.at)+select('end','目的地',places,s.goal)+select('speed','演出速度',[[1,'通常'],[.5,'高速'],[0,'瞬間']],s.speed)+select('quality','画質',[[1,'標準'],[0,'軽量']],s.quality)+select('sound','効果音',[[1,'あり'],[0,'なし']],s.sound)+select('zoom','自動ズーム',[[1,'あり'],[0,'なし']],s.zoom)+'<small>地点か固定値の変更で手番の出目を解除します。</small><div id="hint"></div><button id="apply">適用</button><button id="reset">最初から</button><button id="profiles">名前とカラー</button><button id="mode">人数選択</button><hr><button id="out">保存を書き出す</button><button id="load">読み込む</button><input id="file" type="file" hidden accept=".json"><p>左上で現在地、上中央で目的地へ。地図をドラッグ・ピンチできます。経路上の点がない交差は乗換不可。</p>')
 if(!s.roll&&!s.played&&s.hand.length<8){
  $('#body').insertAdjacentHTML('beforeend',select('testcard','動作確認用カード',Object.keys(types).map(k=>[k,types[k][0]]),'linear')+'<button id="addTest">手札に1枚追加</button>')
  $('#addTest').onclick=()=>{s.hand.push($('#testcard').value);save();refresh();modal.close();cards()}
 }
 function apply(){modal.close();refresh();resize();if(selected)fit(selected);save()}
 $('#apply').onclick=()=>{let a=$('#start').value,b=$('#end').value,f=+$('#fix').value;if(a===b||s.other?.at===b){$('#hint').textContent='プレイヤーのいない目的地を指定してください';return}
 if(a!==s.at||b!==s.goal||f!==s.fix)Object.assign(s,{at:a,goal:b,leg:a!==s.at||b!==s.goal?distances(a)[b]:s.leg??0,fix:f,roll:0,to:'',index:0,ride:'陸'})
 for(let k of ['speed','quality','sound','zoom'])s[k]=+$('#'+k).value;apply()}
 $('#profiles').onclick=setup
 $('#mode').onclick=()=>{save();startScreen()}
 $('#reset').onclick=()=>{if(confirm('資産・月・到着記録と設定を初期化しますか？')){s=fresh(!!s.other);apply();setup(true)}}
 $('#out').onclick=()=>{let a=document.createElement('a');a.download=s.other?'WC004_2P_save.json':'WC004_1P_save.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({key,s})],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
 $('#load').onclick=()=>$('#file').click()
 $('#file').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;if(f.size>18000)throw Error();let v=JSON.parse(await f.text());if(!['wc004','wc004pair'].includes(v.key)){
   if(s.other)throw Error()
   v.s={...v.s,hand:['express','half'],pid:1,other:null}
  }
  let refund=migrate(v);if(["wc003","wc0031","wc0032"].includes(v.key))v.key=key;if(v.key==="wc0011"&&v.s){v.s={...v.s,cash:1000,owned:{},stop:null};v.key=key}if(!v.s.realm)v.s={...v.s,...world()};if(v.key!==key||!!v.s.other!==!!s.other||!valid(v.s)||!['at','goal','to'].every(k=>typeof v.s[k]==='string'))throw Error()
 if(confirm('現在の進行を保存ファイルで置き換えますか？'+(refund?' 旧増資額の差額 '+yen(refund)+' を現金に戻します。':''))){s=v.s;apply();resumeStop()}
 }catch{$('#hint').textContent='同じ人数の保存ファイルを指定してください'}}
}
$('#pin').onclick=()=>{closeFan();focus(s.at)};$('#goal').onclick=()=>{closeFan();focus(s.goal)}
$('#world').onclick=()=>{closeFan();x=30;y=-11;z=min;draw()}
$('#japan').onclick=()=>{closeFan();x=137;y=-36;z=Math.min(w/21,h/24);draw()}
function zoom(f){z=clamp(z*f,min,380);draw()}
$('#plus').onclick=()=>zoom(1.5);$('#minus').onclick=()=>zoom(1/1.5)
c.onwheel=e=>{e.preventDefault();if(!busy)zoom(e.deltaY<0?1.13:1/1.13)}
let pointers=new Map(),drag=false,travel=0
function gap(){let [a,b]=pointers.values();return b?Math.hypot(a.x-b.x,a.y-b.y):0}
c.onpointerdown=e=>{if(busy){skip=true;return}closeFan();c.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);travel=0;drag=pointers.size>1}
c.onpointermove=e=>{let old=pointers.get(e.pointerId);if(!old)return;let prev=gap();pointers.set(e.pointerId,e);if(prev){zoom(gap()/prev);return}
let u=e.x-old.x,v=e.y-old.y;travel+=Math.hypot(u,v);if(travel>5)drag=true
if(drag){x=(dx(x-u/z)%W+W)%W;x=dx(x);y=clamp(y-v/(1.2*z),-80,80);draw()}}
c.onpointercancel=e=>pointers.delete(e.pointerId)
c.onpointerup=e=>{if(!pointers.delete(e.pointerId)||drag||busy)return
let best=25,id
for(let n of Object.values(nodes)){if(!(n.id in live))continue;let [a,b]=pos(n),l=Math.hypot(e.offsetX-a,e.offsetY-b);if(l<best){best=l;id=n.id}}
if(!id)return
if(opts.has(id))choose(id);else{focus(id);msg(id+'　'+(s.roll?'この出目では停まれません':'目的地まで '+d[id]+'マス'))}}
const spans={10:[1,1,1,1,1,2,3],30:[3,4,4,3,4,5,7],50:[5,7,7,5,6,8,12],100:[8,12,14,10,12,18,26]}
const hamlets='岩陰村 石刃村 泉の村 鹿の村 麦の村 大河村 柳の村 陶土村 塩の村 渡し村 葦の村 羊の村 砂丘村 棗の村 水鳥村 入江村'.split(' ')
const hubs=['ニネヴェ','バビロン','ウルク','ウル']
const hubsOf=i=>hubs[(i>>3)*2+(i%4>>1)]
const worldCities=cities.slice(),baseCount=edges.length
const seaEra=['大航海','馬車','帆船','帆船','香辛料園 港の倉庫 造船所']
const periods=[epochs[0],epochs[1],epochs[2],seaEra,['産業革命',...epochs[3].slice(1)],epochs[4],['宇宙開発',...epochs[5].slice(1)]]
const news=['大河村から出発。川沿いは丸木舟で進めます。','16集落が4都市に統合。ペルシャ湾の沿岸航路が開通！','地中海と東アジアの近海航路が開通！','大西洋とインド洋を横断する航路が開通！','スエズとパナマの近道が開通！','航空路が開通。大陸間をひとっ飛び！','軌道輸送で大陸間を短縮！']
function makeNetwork(){
 for(let [i,v] of hamlets.entries()){
  add(v,44+(i%4)*.57+(i>>2)*.14,-34+(i>>2)*.52+Math.sin(i*3)*.085)
  stock.push(['麦農場','狩猟小屋','石工房']);zone[v]='大河流域'
 }
 for(let [i,h] of hubs.entries()){add(h,[43.15,44.42,45.64,46.1][i],-[36.36,32.54,31.32,30.96][i]);zone[h]='メソポタミア'}
 function link(a,b,code,stage){
  const from=edges.length;path(a,b,code)
  for(let j=from;j<edges.length;j++){
   edges[j].open=stage
   if(b==='ドバイ'&&j<edges.length-1){
    const n=nodes[edges[j].b],f=(j-from+1)/(edges.length-from)
    n.y+=Math.sin(Math.PI*f)*(a==='ウル'?1.12:a==='ウルク'?-1.22:0)
   }
  }
 }
 hamlets.forEach((v,i)=>{
  if(i%4!==3)link(v,hamlets[i+1],i===5?'陸5':'陸3',0)
  if(i<12)link(v,hamlets[i+4],i%4===2?'海4':'陸4',0)
 })
 const rows=[[],['ニネヴェ 陸5 バビロン 陸4 ウルク 陸3 ウル 海6 ドバイ 陸8 デリー','ニネヴェ 陸8 カイロ 陸9 バビロン','ウルク 陸6 ドバイ'],
 ['ニネヴェ 陸6 イスタンブール','デリー 陸8 バンコク','北京 陸5 ソウル','上海 海5 福岡'],
 ['リスボン 海11 ニューヨーク','シンガポール 海10 ドバイ','ジャカルタ 海8 パース','シドニー 海6 オークランド','リマ 海8 サンフランシスコ'],
 ['アテネ 海5 ドバイ','マイアミ 海5 リマ'],[],['東京 空5 ニューヨーク','パリ 空4 シドニー']]
 rows.forEach((lines,i)=>lines.forEach(row=>{const q=row.split(' ');for(let j=0;j<q.length-1;j+=2)link(q[j],q[j+2],q[j+1],i)}))
}
let live,roads,places,network=-9
function activate(a){
 const stage=a.years?a.stage:-1
 const early=stage===3&&!!a.builder,code=early?30:stage
 if(network===code)return
 network=code
 for(const n of Object.values(nodes))n.links=[]
 roads=edges.filter((e,i)=>i<baseCount?stage<0||stage>=2&&(e.mode==='陸'||e.mode==='海'&&stage>=((i>=edgesOcean)?3:2)||e.mode==='空'&&stage>=5):stage===0?e.open===0:stage>0&&e.open>0&&e.open<=(early?4:stage))
 for(const e of roads){nodes[e.a].links.push(e.b);nodes[e.b].links.push(e.a)}
 live=distances(stage<0?'東京':stage===0?hamlets[5]:hubs[0])
 places=cities.filter(c=>c in live)
 roads=roads.filter(e=>e.a in live)
}
const edgesOcean=edges.findIndex(e=>e.a==='リスボン'&&e.mode==='海')
makeNetwork()
function target(a,exclude){
 const dist=distances(a),pool=places.filter(v=>v!==a&&v!==exclude)
 const close=pool.filter(v=>dist[v]>=6&&dist[v]<=(s.stage===0?18:49)&&!s.history.slice(-4).includes(v))
 const far=close.filter(v=>!hubs.includes(v)&&zone[v]!==zone[a])
 return pick(far.length&&Math.random()<.72?far:close.length?close:pool)
}
function advance(){
 if(!s.years)return
 const year=s.turn/12
 if(year===s.years)s.finished=true
 if(s.stage===6||year!==spans[s.years].slice(0,s.stage+1).reduce((x,y)=>x+y))return
 if(!s.stage){
  const merge=id=>{
   const v=hamlets.includes(id)?id:hamlets.slice().sort((a,b)=>distances(id)[a]-distances(id)[b])[0]
   return hubsOf(hamlets.indexOf(v))
  }
  for(const p of [s,s.other].filter(Boolean)){p.at=merge(p.at);p.ride='陸'}
  s.goal=merge(s.goal)
 }
 s.stage++;activate(s)
 if([s.at,s.other?.at].includes(s.goal))s.goal=target(s.at,s.other?.at)
 s.leg=distances(s.at)[s.goal]
 s.opening=true
}
function initJourney(){
 s.chronicle=true;s.years=+$('#years').value;s.stage=0
 s.at=hamlets[5];if(s.other)s.other.at=s.at
 s.goal=hamlets[6];s.leg=5;activate(s)
}
function regular(k){return k!==216&&k!==217}
function district(k){return hamlets[Math.floor((k-219)/3)]}
function villageArt(a,b,size){
 g.save();g.translate(a,b);g.scale(size/60,size/60)
 for(const [x,y] of [[-12,-8],[11,-3],[-4,6]]){
 g.fillStyle='#44291066';g.beginPath();g.ellipse(x,y,14,4,0,0,7);g.fill()
 g.fillStyle='#b47d42';g.fillRect(x-9,y-9,18,10);g.fillStyle='#422e1d';g.fillRect(x-2,y-7,5,8)
 g.fillStyle='#f1c37b';g.beginPath();g.moveTo(x-13,y-8);g.lineTo(x,y-21);g.lineTo(x+13,y-8);g.closePath();g.fill();g.strokeStyle='#684623';g.lineWidth=1;g.stroke()
 }g.restore()
}

$('#cards').onclick=cards;window.onresize=resize;refresh();resize();startScreen()

async function showDice(values){
 const layer=$('#roll'),first=$('#cube'),dice=[first]
 for(let j=1;j<values.length;j++){const second=first.cloneNode(true);second.removeAttribute('id');layer.append(second);dice.push(second)}
 const cols=values.length>6?4:Math.min(values.length,3)
 layer.style.gridTemplateColumns='repeat('+cols+',82px)'
 layer.style.zoom=Math.min(1,(innerWidth-10)/(cols*102),innerHeight/300)
 layer.style.gridAutoFlow='row';layer.style.alignContent='center';layer.style.gap='min(4vw,20px)'
 layer.hidden=false
 try{
  tone(330)
  await anim(values.length>1?1150:820,t=>dice.forEach((el,i)=>{
   const [a,b]=faces[values[i]-1],r=Math.min(1,t/(.72+i*.035)),k=(1-r)**1.5
   el.style.transform='translateY('+(-70*Math.abs(Math.sin(r*Math.PI*2))*(1-r))+'px) rotateY('+(k*(i?-720:720)-b)+'deg) rotateX('+(k*720-a)+'deg)'
  }))
 }finally{layer.hidden=true;dice.slice(1).forEach(el=>el.remove())}
}

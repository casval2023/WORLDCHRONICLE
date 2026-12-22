'use strict'
// 都市の並びは core.js の cities と共通。金額の単位は万円。
const stock=`下町もんじゃ店 築地の鮮魚市場 湾岸放送局
中華街の肉まん店 赤レンガ倉庫 客船ターミナル
おでん横丁 茶園 楽器工場
味噌カツ店 窯元 自動車工場
八つ橋本舗 西陣の織元 東山の旅館
たこ焼き屋 道頓堀の劇場 臨海テーマパーク
洋菓子店 神戸牛ステーキ館 神戸港コンテナ埠頭
きび団子店 白桃農園 デニム工場
お好み焼き店 牡蠣いかだ 造船所
屋台ラーメン 明太子工房 国際展示場
カステラ店 ガラス工房 外洋造船所
馬刺し食堂 阿蘇牧場 半導体工場
白くま茶房 黒豚農場 焼酎蔵
沖縄そば店 泡盛蔵 海辺のホテル
讃岐うどん店 オリーブ園 瀬戸内フェリー
坊っちゃん団子店 みかん園 温泉旅館
カツオのたたき屋 ゆず農園 製紙工場
すだち直売所 藍染工房 製薬会社
和菓子屋 金箔工芸館 加賀料理旅館
おやき店 りんご園 スキー場
笹団子店 魚沼の田んぼ 日本酒蔵
牛たん店 笹かま工場 光学機器工場
きりたんぽ店 秋田杉製材所 風力発電所
りんごパイ店 りんご農園 港湾冷蔵倉庫
朝市食堂 昆布加工場 夜景ホテル
味噌ラーメン店 ビール園 雪まつり会館
タコしゃぶ店 牧草地 北海フェリー
炉端焼き店 酪農牧場 漁業会社
屋台トッポギ コスメ工房 映像制作会社
市場の刺身屋 水産加工場 国際貿易港
北京ダック店 茶館 電子機器工場
小籠包店 絹織物工場 浦東金融ビル
飲茶楼 映画スタジオ 海上物流会社
夜市の屋台 烏龍茶園 電子部品工場
マンゴー屋台 ココナツ農園 通信会社
パッタイ食堂 タイシルク工房 水上市場
チキンライス店 蘭の温室 海運会社
サテ屋台 バティック工房 自動車組立工場
ミートパイ店 羊牧場 湾岸劇場
チャイ屋台 スパイス市場 IT企業
デーツ専門店 金の市場 砂漠リゾート
豆料理店 香油工房 ナイル観光船
珈琲店 紅茶農園 サファリロッジ
港の魚料理店 ぶどう園 海洋研究所
魚炊き込み飯屋 落花生農場 西岸交易港
パン屋 香水工房 高級百貨店
紅茶専門店 ミュージカル劇場 金融街ビル
ジェラート店 革工房 映画撮影所
ピロシキ店 毛皮市場 宇宙研究所
ケバブ店 絨毯市場 海峡フェリー
プロフ食堂 綿花農場 絹の道物流基地
エッグタルト店 コルク工場 大西洋貿易港
ベーグル店 劇場街スタジオ 摩天楼
キューバサンド店 ヨットハーバー 海浜リゾート
深皿ピザ店 穀物倉庫 商品取引所
サーモン食堂 製材所 水上飛行会社
タコス屋台 映画衣装工房 映画配給会社
トルティーヤ店 銀細工工房 自動車工場
セビーチェ店 アルパカ織物店 鉱業会社
アサイー店 サンバ劇場 海岸ホテル
エンパナーダ店 牛牧場 タンゴ劇場
かき氷店 パイン農園 ワイキキホテル
ソーセージ屋 ビール醸造所 鉄道車両工場
チュロス店 生ハム工房 サッカー場
チョコレート店 時計工房 湖畔銀行
スコーン店 ウイスキー蒸留所 古城ホテル
乳茶店 牧草地 銅鉱山
フォー食堂 漆器工房 バイク工場
海鮮料理店 真珠養殖場 鉄鉱石輸出港
港のスープ店 ケーブルカー 技術開発会社
ギリシャ料理店 オリーブ農園 島巡り客船
キウイ直売所 羊毛工場 帆船マリーナ`.split('\n').map(line=>line.split(' '))
if(stock.length!==cities.length||stock.some(row=>row.length!==3))throw Error('物件データ不整合')
const cost=[0,1,2,3,4,5],gain=[0,1,1.75,3,5,8]
const epochs=[
 ['原始','徒歩','丸木舟','遠征','採集地 狩猟小屋 黒曜石工房'],
 ['古代','馬車','帆船','隊商','穀物畑 青銅工房 交易所'],
 ['中世','騎馬','帆船','隊商','荘園 織物工房 城塞市場'],
 ['産業','鉄道','汽船','飛行船','農場 製糸工場 蒸気機関工場'],
 ['現代','鉄道','海路','空路',''],
 ['宇宙','磁気鉄道','高速船','軌道船','水耕農園 軌道港 月面開発社']]
function eraIndex(){if(typeof s!=="undefined"&&s.years)return [0,1,2,2,3,4,5][s.stage];return typeof s!=="undefined"&&s.chronicle?Math.min(5,Math.floor(Math.max(0,s.turn-(s.stop?1:0))/36)):4}
function epoch(){return s.years?periods[s.stage]:epochs[eraIndex()]}
function transport(m){return epoch()[{陸:1,海:2,空:3}[m]]}
function opened(i){return [24,36,48,60,72,72][i]}
const ventures=[
 ['ベルリン','大規模製鉄所',10,8,3],['名古屋','自動車メーカー',30,7,3],['台北','半導体工場',50,6,4],['ドバイ','国際空港',100,5,4],['東京','宇宙開発企業',300,4,4],['シンガポール','軌道エレベーター',500,4,5],['ニューヨーク','月面都市開発公社',1000,3,5],['パリ','木星資源採取船団',3000,3,5]]
function book(city,owned=s.owned){
 if(hubs.includes(city))return hamlets.filter((v,i)=>hubsOf(i)===city).flatMap(v=>book(v,owned))
 const i=cities.indexOf(city),offset=i>=72?3:0, monopoly=stock[i].every((_,j)=>owned[3*i+j+offset])
 const result=stock[i].map((name,j)=>{
  const k=3*i+j+offset,lv=owned[k]||0,price=[1000,4000,16000][j]+[200,1000,4000][j]*((i+2*j)%3)
  const protectedAsset=/(農場|農園|牧場|牧草地|茶園|田んぼ|いかだ|養殖場|みかん園|りんご園|ぶどう園|オリーブ園)$/.test(name)
  const profit=protectedAsset?price*.06:[400,800,1600][j]+((i+j)%4)*[40,80,160][j]
  if(eraIndex()!==4)name=city+'・'+(protectedAsset?['採集地','穀物畑','荘園','農場','','水耕農園'][eraIndex()]+(j+1):epoch()[4].split(' ')[j])
  if(i>=72&&eraIndex()===0&&protectedAsset)name=city+'・採集地'
  if(i>=72&&eraIndex()===4)name=city+'・'+['穀物農場','食品工場','建設会社'][j]
  return {name,k,lv,protectedAsset,value:price*cost[lv],income:Math.round(profit*gain[lv]*(monopoly?1.5:1)),pay:lv===5?0:price*(cost[lv+1]-cost[lv])}
 })
 ventures.forEach(([c,name,amount,rate,min],j)=>{
  if(c!==city)return
  const k=300+j,lv=owned[k]||0,price=amount*10000
  if(eraIndex()>=min||lv)result.push({k,name,lv,value:lv*price,pay:lv<5?price:0,income:Math.round(price*rate*gain[lv]/100)})
 })
 if(city==='岡山'&&owned[216]){
  const lv=owned[216]||0
  result.push({name:'★ 世界年代記パーク',k:216,lv,value:lv*1000000,income:lv*50000,pay:lv?0:1000000})
 }
 if(city===s.realm&&s.found){
  const lv=owned[217]||0
  result.push({name:'★ '+city+'・星の記憶殿',k:217,lv,value:lv*1e8,income:lv*5e6,pay:lv?0:1e8})
 }
 return result
}
function ledger(owned=s.owned){
 let value=0,income=0,rows=[]
 for(let city of (s.years?[...worldCities,...(s.stage?hubs:hamlets)]:worldCities)){
  let list=book(city,owned).filter(p=>p.lv)
  if(!list.length)continue
  rows.push({city,list})
  for(let p of list){value+=p.value;income+=p.income}
 }
 return {value,income,rows}
}
const yen=n=>s.years&&s.stage<5?n.toLocaleString('ja-JP')+['貝','銀貨','金貨','金貨','金貨'][s.stage]:(n/10000).toLocaleString('ja-JP',{maximumFractionDigits:4})+'億円'
function warp(id){return !nodes[id].city&&Number(id.slice(2))%23===0&&!red(id)&&!yellow(id)}
function red(id){return !nodes[id].city&&Number(id.slice(2))%3===0}
function kind(id){return warp(id)?'✦ ワープ':yellow(id)?'カード':nodes[id].city?'物件':red(id)?'赤 −':'青 ＋'}
const zones={
 '東アジア':[...cities.slice(0,34),'ウランバートル'],
 '東南アジア':['マニラ','バンコク','シンガポール','ジャカルタ','ハノイ'],
 '南・中央・西アジア':['デリー','ドバイ','タシケント'],
 'オセアニア':['シドニー','パース','オークランド'],
 'アフリカ':['カイロ','ナイロビ','ケープタウン','ダカール'],
 '欧州':['パリ','ロンドン','ローマ','モスクワ','イスタンブール','リスボン','ベルリン','マドリード','チューリッヒ','エディンバラ','アテネ'],
 '北米・太平洋':['ニューヨーク','マイアミ','シカゴ','バンクーバー','ロサンゼルス','メキシコシティ','ホノルル','サンフランシスコ'],
 '南米':['リマ','リオデジャネイロ','ブエノスアイレス']
}
const zone=Object.fromEntries(Object.entries(zones).flatMap(([k,v])=>v.map(c=>[c,k])))
function pick(list){return list[Math.floor(Math.random()*list.length)]}
function nextCity(history,dist,exclude){
 const here=zone[history.at(-1)],leave=zone[history.at(-2)]===here
 const all=cities.slice(0,72).filter(c=>c!==exclude&&!history.slice(-5).includes(c)&&(!leave||zone[c]!==here)&&dist[c]>=6)
 const unlocked=all.filter(c=>(cities.indexOf(c)*37+31)%72<opened(eraIndex()))
 const available=unlocked.length?unlocked:all
 const near=available.filter(c=>dist[c]<=49)
 const pool=near.length?near:available
 const groups=[...new Set(pool.map(c=>zone[c]))],past=new Set(history.map(c=>zone[c]))
 const region=pick(groups.flatMap(r=>Array(r===here?1:past.has(r)?3:5).fill(r)))
 const options=pool.filter(c=>zone[c]===region)
 const bands=[options.filter(c=>dist[c]<15),options.filter(c=>dist[c]>=15&&dist[c]<30),options.filter(c=>dist[c]>=30)]
 return pick(pick(bands.flatMap((v,i)=>v.length?Array([2,5,3][i]).fill(v):[])))
}
function scale(turn,table){
 const year=Math.max(1,Math.ceil(turn/12))
 for(let i=1;i<table.length;i++){
  const [x,y]=table[i-1],[u,v]=table[i]
  if(year<=u)return y+(year-x)*(v-y)/(u-x)
 }
 return table.at(-1)[1]
}
const growth=[[1,1],[5,1.8],[10,3],[20,6],[30,10],[50,25],[70,50],[100,100]]
const grants=[[1,5000],[5,10000],[10,20000],[20,50000],[30,100000],[50,300000],[70,600000],[100,1000000]]
const blue=[[100,300],[100,400],[200,700],[300,1000],[400,1200],[500,1500],[700,2000],[800,2500],[500,1500],[300,1000],[200,800],[100,500]]
const minus=[[800,4000],[800,4000],[500,2500],[300,1200],[200,800],[100,500],[100,300],[100,400],[200,800],[300,1200],[500,2000],[700,3500]]
function local(id,turn){
 const lat=-nodes[id].y,m=(turn+2+(lat<0?6:0))%12,tropic=Math.abs(lat)<10
 return {m,tropic,season:tropic?'🌴 熱帯':['❄ 冬','🌸 春','☀ 夏','🍁 秋'][Math.floor((m+1)%12/3)],side:lat<0?'南半球':'北半球'}
}
function prizes(turn,loss,id=s.at){
 const {m,tropic}=local(id,turn),[lo,hi]=(loss?minus:blue)[m]
 const spread=loss&&m<2?[800,1200,1600,2000,2400,3000,3500,4000]:Array.from({length:8},(_,i)=>Math.round((lo+i*(hi-lo)/7)/10)*10)
 const factor=scale(turn,growth)
 return [0,5,2,7,1,6,3,4].map(i=>(loss?-1:1)*Math.round(factor*(tropic?(spread[i]+300+i*(loss?125:100))/2:spread[i])))
}
function drawFactor(loss,r=Math.random()){return r<.02?5:r<(loss ? .10 : .12)?2:1}
function award(hit){
 if(!hit)return 0
 return Math.round(scale(s.turn,grants)*(s.leg>=40?1.5:s.leg>=30?1.25:1))
}
function arrive(){
 s.hits++
 const history=[...(s.history||[]),s.at].slice(-32)
 s.history=history;s.goal=s.years?target(s.at,s.other?.at):nextCity(history,d,s.other?.at)
}
function climateHint(id){
 if(warp(id))return '紫のワープマス。ランダムな都市に移動できます。'
 if(yellow(id))return id+'はカードマス。手札は8枚までです。'
 const place=local(id,s.turn+1)
 const loss=red(id),range=prizes(s.turn+1,loss,id).map(Math.abs)
 return id+'は'+place.side+'の'+place.season+'。'+(nodes[id].city?'物件を購入できます。':(loss?'支出':'収入')+'は通常'+yen(Math.min(...range))+'〜'+yen(Math.max(...range))+'。')
}
function undo(all){
 const history=s.stop.undo
 if(!history?.length)return
 do{
  const batch=history.pop()
  for(const k of batch){
   const p=book(s.at).find(x=>x.k===k)
   if(s.stop.coupons?.[k]){
    const c=s.stop.coupons[k];s.cash+=c.paid;s.hand.splice(c.idx,0,c.id);delete s.stop.coupons[k]
   }else if(s.stop.coupon&&s.stop.discountKey===k){
    if(s.stop.coupon==='half')s.cash+=p.value/2
    s.hand.splice(s.stop.cardAt,0,s.stop.coupon);delete s.stop.coupon;delete s.stop.discountKey
   }else s.cash+=p.value/p.lv
   if(--s.owned[k]===0)delete s.owned[k]
   s.stop.used=s.stop.used.filter(x=>x!==k)
  }
 }while(all&&history.length)
 save();refresh();stopPanel();tone(440)
}
function orderOK(a){
 if(a.history!==undefined&&(!Array.isArray(a.history)||a.history.some(c=>!cities.includes(c))))return false
 if(a.leg!==undefined&&(!Number.isSafeInteger(a.leg)||a.leg<0))return false
 const p=a.stop
 if(!p)return true
 if(p.committed&&(!nodes[a.at]?.city||p.spin))return false
 if(p.mult!==undefined&&![1,2,5].includes(p.mult))return false
 if(p.forgiven!==undefined&&!Number.isSafeInteger(p.forgiven))return false
 if(p.undo===undefined)return true
 if(!Array.isArray(p.undo)||p.undo.some(b=>!Array.isArray(b)||!b.length))return false
 const ids=p.undo.flat()
 return new Set(ids).size===ids.length&&ids.every(k=>Number.isInteger(k)&&a.owned[k]&&p.used.includes(k)&&(k<216?cities[Math.floor(k/3)]===a.at:k>=300?ventures[k-300]?.[0]===a.at:k>=219?(district(k)===a.at||hubsOf(Math.floor((k-219)/3))===a.at):k===217&&a.realm===a.at))
}
const welcomes={大阪:'水の都へようこそ！ 道頓堀はお祭り騒ぎです。',東京:'東京タワーに歓迎の灯がともりました！',パリ:'セーヌのほとりに、花束を持った人たちが集まりました。',カイロ:'ナイルの風に乗って、祝福の歌が届きました。',シドニー:'港のヨットが一斉に帆を上げました！',神戸:'港を彩る船が汽笛を鳴らしてお出迎え！',札幌:'北の大地に、歓迎のファンファーレが響きます。',リオデジャネイロ:'街じゅうの太鼓が、あなたの到着を告げます！'}
function fanfare(note){
 tone(note,.18);tone(note*1.5,.12)
}
async function postcard(...args){
 try{await present(...args)}catch(e){console.warn(e);$('#fest')?.remove();msg('演出を省略しました')}
}
async function present(next=false,exclusive=false){
 if(!s.speed||skip)return
 const city=next?s.goal:s.at,stage=document.createElement('div')
 stage.id='fest';stage.className=next?'drawCard':''
 const info=next?zone[city]+' ・ あと '+d[s.at]+' マス':welcomes[city]||city+'のみなさんが、旅の仲間を迎えに来ました！'
 stage.innerHTML='<div class="burst"></div><div class="ticket"><div class="badge"></div><div class="caps">'+(next?'NEXT DESTINATION　／　次の目的地':'WORLD CHRONICLE　／　'+zone[city])+'</div><div class="cityName"></div><div class="greet"></div><div class="prize"></div></div><div class="bypass">タップでスキップ</div>'
 document.body.append(stage);stage.onclick=()=>skip=true
 const face=stage.querySelector('.badge'),i=s.years&&s.stage<4?12:art[city]??(s.ride==='海'?1:s.ride==='空'?2:0)
 face.style.backgroundImage='url("'+atlas.src+'")';face.style.backgroundPosition=(i%4*100/3)+'% '+Math.floor(i/4)*100/3+'%'
 const title=stage.querySelector('.cityName'),caption=stage.querySelector('.greet'),prize=stage.querySelector('.prize')
 if(!next){
  const burst=stage.querySelector('.burst')
  for(let i=0;i<62;i++){
   const bit=document.createElement('b')
   bit.style.cssText='left:'+Math.random()*100+'%;background:'+pick(['#ffca60','#fff2cd','#fa6c53','#54ebdc'])+';animation-duration:'+(1.4+Math.random()*2)+'s;animation-delay:-'+Math.random()*2+'s'
   burst.append(bit)
  }
 }
 const names=places.filter(c=>c!==s.at),notes=[392,523,659,784,1047,988,1047]
 let last=-1
 if(next){x=25;y=-15;z=min;draw();face.style.opacity=0}
 await anim(next?3000:3500,t=>{
  if(next){
   const j=Math.floor(16*(1-(1-Math.min(1,t/.55))**2))
   if(j!==last){
    last=j;title.textContent=j<16?names[(j*13+s.turn)%names.length]:city
    if(!skip)j<16?tone(310+j*23,.04):fanfare(880)
    if(j===16){face.style.opacity=1;caption.textContent=info;prize.textContent=(exclusive?'独占達成！　':'')+'到着援助金目安 '+yen(award(true))}
   }
   if(t>.55){
    const r=Math.min(1,(t-.55)/.30),v=r*r*(3-2*r)
    x=dx(25+dx(at(city).x-25)*v);z=min*(Math.max(min,autoScale(city))/min)**v
    y=-15+(at(city).y+15)*v+(h*.26*v)/(1.2*z);draw()
    const [a,b]=pos(at(city))
    dot(a,b,24+5*Math.sin(33*t),'#ffd84c77');dot(a,b,12,'#fff2ca');dot(a,b,8,'#ef772b')
   }else {
    draw()
    const [a,b]=pos(at(title.textContent)||at(city))
    dot(a,b,10,'#ffda58')
   }
  }else{
   const j=Math.min(6,Math.floor(t*15))
   if(j!==last){last=j;if(!skip)fanfare(notes[j])}
   title.textContent=city+' 到着！';caption.textContent=info
   prize.textContent=(s.stop.forgiven?'借金免除！　':'')+'援助金 ＋'+yen(Math.round(s.stop.amount*clamp((t-.14)/.44,0,1)))
  }
 })
 stage.remove()
}
function migrate(v){
 if(v.key!=='wc002'||!v.s)return
 const a=v.s
 if(a.stop){a.stop.used=nodes[a.at].city?book(a.at,a.owned).filter(p=>p.lv).map(p=>p.k):[];a.stop.spin=false}
 if(!valid(a))throw Error()
 let refund=0
 for(const city of cities)for(const p of book(city,a.owned))if(p.lv>2)
  refund+=p.value/p.lv*([0,1,2,4,8,16][p.lv]-p.lv)
 a.cash+=refund;v.key=key
 return refund
}
function moneyOK(a){
 return (!a.realm||cities.includes(a.realm))&&(!a.owned?.[217]||a.found===true)&&Number.isSafeInteger(a.cash)&&Math.abs(a.cash)<1e14&&a.owned&&typeof a.owned==='object'&&!Array.isArray(a.owned)&&Object.entries(a.owned).every(([k,l])=>String(+k)===k&&Number.isInteger(+k)&&+k>=0&&(+k<216||(+k>=300&&+k<308)||a.years&&+k>=219&&+k<267||([216,217].includes(+k)&&l===1))&&Number.isInteger(l)&&l>=1&&l<=5)&&(a.stop===null||a.stop&&a.turn>0&&!a.roll&&typeof a.stop.hit==='boolean'&&Number.isSafeInteger(a.stop.amount)&&Array.isArray(a.stop.used)&&a.stop.used.every(k=>Number.isInteger(k))&&typeof a.stop.spin==="boolean"&&(!a.stop.spin||!nodes[a.at].city))
}
function world(){
 return {realm:cities[Math.floor(Math.random()*72)],found:false,visits:0,echo:0}
}
function credit(hit){
 const forgiven=hit&&s.cash<0?-s.cash:0,amount=award(hit)
 s.cash+=amount+forgiven
 s.stop={undo:[],amount,hit,forgiven,used:[],spin:!nodes[s.at].city}
 if(warp(s.at)){s.stop.spin=false;s.stop.warp=true}
 if(yellow(s.at)){s.stop.spin=false;s.stop.cardSpace=true;s.stop.gift=drawCard();s.stop.pending=true}
 if(red(s.at)&&s.played==='guard'){s.stop.spin=false;s.stop.saved=true}
 if(s.stop.spin){s.stop.slot=Math.floor(Math.random()*8);s.stop.mult=drawFactor(red(s.at));s.stop.early=Math.random()<.5}
 if(s.at===s.realm&&!s.found){
  s.visits++
  if(Math.random()<Math.min(.5,.08+s.visits*.02+(book(s.at).some(p=>p.lv)?.05:0)))s.stop.discovery=s.found=true
 }
 if(s.at==='稚内'&&s.owned[79]&&s.echo===0)s.echo=s.turn
 if(s.echo>0&&s.turn-s.echo>=12&&s.owned[79]&&s.at==='パース'){
  s.echo=-1;s.stop.letter=true;s.cash+=700
 }
}
function resumeStop(){
 if(s.years&&!s.extended&&!s.stop&&s.turn>=s.years*12){s.finished=true;s.yearReport=true;save()}
 if(s.ended)return ending()
 if(s.pass||s.yearReport)return handover()
 if(s.stop?.committed){
  if(s.stop.hit)s.leg=d[s.at]
  endTurn();return
 }
 if(s.stop)return stopPanel()
 if(s.cash<0&&saleChoices(s.owned).length)debt()
}
function countMoney(el,from,to){
 if(!el)return
 const begin=performance.now()
 function drawSum(){
  if(!el.isConnected)return
  const t=s.speed?Math.min(1,(performance.now()-begin)/(430*s.speed)):1
  el.textContent=yen(Math.round(to+(from-to)*(1-t)**3))
  if(t<1)requestAnimationFrame(drawSum)
 }
 drawSum()
}
function wheel(){
 const loss=red(s.at),values=prizes(s.turn,loss),stop=s.stop
 if(!Number.isInteger(stop.slot)||stop.slot<0||stop.slot>7){stop.slot=Math.floor(Math.random()*8);save()}
 const target=stop.slot,mult=stop.mult||1
 function done(){
  if(!stop.spin||s.stop!==stop)return
  stop.spin=false;stop.amount=values[target]*mult;s.cash+=stop.amount
  save();refresh();tone(loss?180:880,.25);stopPanel()
  countMoney($('#current'),s.cash-stop.amount,s.cash)
 }
 if(!s.speed)return done()
 const sign=loss?'−':'＋'
 panel((loss?'赤マス　支出':'青マス　収入')+'　'+Math.ceil(s.turn/12)+'年 '+((s.turn+2)%12+1)+'月',
 (mult>1&&stop.early?'<div class="multiplier">'+(loss?'緊急出費':'特別ボーナス')+' ×'+mult+'</div>':'')+'<div class="wheel" style="--hue:'+(loss?'#ff9c91':'#89e3ff')+'"><div class="reel"><div id="strip">'+Array.from({length:12},(_,j)=>'<div>'+sign+yen(Math.abs(values[(j+7)%8]))+'</div>').join('')+'</div></div><button id="halt">ストップ</button></div>')
 $('#close').hidden=true
 const strip=$('#strip'),button=$('#halt'),start=performance.now()
 let braking=false,origin,travel,time
 function position(t){return (t-start)/(78*s.speed)}
 function paint(v){strip.style.transform='translateY('+(-24-(v%8)*52)+'px)'}
 button.onclick=()=>{
  if(braking)return
  braking=true;button.disabled=true;button.textContent='…';time=performance.now();origin=position(time)
  travel=3+(target-origin-3+8000000)%8
 }
 function frame(t){
  if(!strip.isConnected)return
  if(braking){
   let r=clamp((t-time)/(760*s.speed),0,1)
   paint(origin+travel*(1-(1-r)**2))
   if(r===1){
    paint(target)
    if(mult>1&&!stop.early){
     button.textContent=(loss?'追加請求！':'特別ボーナス！')+' ×'+mult
     button.classList.add('multiplier');tone(loss?130:990,.35)
     setTimeout(done,1050*s.speed)
    }else setTimeout(done,240*s.speed)
    return
   }
  }else paint(position(t))
  requestAnimationFrame(frame)
 }
 paint(0);requestAnimationFrame(frame)
}
function account(){
 let {rows,value,income}=ledger()
 panel('資産台帳　｜　到着 '+s.hits+'回',rankHTML(false)+'<section>純資産　<strong>'+yen(value+s.cash)+'</strong><br>現金 '+yen(s.cash)+'　物件 '+yen(value)+'<br>3月の配当見込　+'+yen(income)+'</section><small class="guard">◆ 保護物件は借金時も保有。初期利回りは6％。</small>'+
 (s.found?'<section>★ '+s.realm+'・星の記憶殿　'+(s.owned[217]?'保有中':yen(1e8))+'</section>':'')+
 (rows.length?rows.map(({city,list})=>'<section><strong>'+city+(!hubs.includes(city)&&list.filter(p=>regular(p.k)&&p.k<300).length===3?'　独占 ×1.5':'')+'</strong>'+list.map(p=>'<div>'+(p.protectedAsset?'◆ ':'')+p.name+(regular(p.k)?' Lv.'+p.lv:'')+'　年 +'+yen(p.income)+'</div>').join('')+'</section>').join(''):'<p>都市に止まると物件を購入できます。</p>'))
}
const totalIncome=rows=>rows.reduce((a,p)=>a+p.income,0)
function visit(rows,chosen){
 const owned={...s.owned};let sum=0
 for(const p of rows)if(chosen.includes(p.k)&&p.pay&&!s.stop.used.includes(p.k)&&sum+p.pay<=s.cash){
  owned[p.k]=p.lv+1;sum+=p.pay
 }
 return {owned,sum,delta:totalIncome(book(s.at,owned))-totalIncome(rows)}
}
function stopPanel(){
 if(s.stop.pending)return reel()
 if(s.stop.warp){
  panel('✦ ワープマス','開通済みのどこかの都市へ移動します。<button class="gold full" id="warpNow">ワープする</button><button class="full" id="stay">ここに残る</button>')
  $('#close').hidden=true
  $('#stay').onclick=()=>endTurn()
  $('#warpNow').onclick=async()=>{modal.close();lock(true);s.turn--;try{await fly()}finally{lock(false);stopPanel()}}
  return
 }
 const {amount,hit,spin,used,forgiven,discovery,letter}=s.stop
 if(spin)return wheel()
 const repay=s.cash<0&&saleChoices(s.owned).length
 if(s.stop.cardSpace||s.stop.saved){
  const id=s.stop.gift
  panel(s.stop.saved?'旅のお守り':'黄色のカードマス','<section class="bonus"><strong>'+(s.stop.saved?'支出を防いだ！':id?types[id][0]+(s.stop.rejected?' を手放しました':' 獲得！'):'手札がいっぱい')+'</strong><br>'+(id?types[id][1]:s.stop.saved?'今回は損失なしです。':'手札の上限は8枚です。使うか捨てて空きを作ろう。')+'</section>')
 }else if(!nodes[s.at].city){
  panel(amount<0?'赤マス　｜　臨時支出':'青マス　｜　臨時収入','<section class="bonus">'+Math.ceil(s.turn/12)+'年 '+((s.turn+2)%12+1)+'月 ・ '+local(s.at,s.turn).season+'<br>'+(s.stop.mult>1?'<div class="multiplier">'+yen(amount/s.stop.mult)+' ×'+s.stop.mult+'</div>':'')+'<strong style="color:'+(amount<0?'#ff9990':'#8be3ff')+'">'+(amount<0?'−':'＋')+yen(Math.abs(amount))+'</strong><br>所持金 <span id="current">'+yen(s.cash)+'</span>'+(repay?'<br>物件を半額で売却して返済します。':s.cash<0?'<br>今後の収入で返済。目的地に着けば借金免除！':'')+'</section>')
 }else{
 const history=s.stop.undo??=[]
 const rows=book(s.at),total=totalIncome(rows),monopoly=rows.length<=4&&rows.slice(0,3).every(p=>p.lv)
 const eligible=p=>!s.other?.owned[p.k]&&p.pay&&!used.includes(p.k)&&p.pay<=s.cash
 panel(ident(s.pid)+' ・ '+s.at+' 物件市場',(hubs.includes(s.at)?'<small>旧集落ごとの3件で独占。所有者と増資段階は継承済みです。</small>':'')+(hit?'<div class="award">'+(forgiven?'借金 '+yen(forgiven)+' 免除！　':'')+'到着 ＋'+yen(amount) +'</div>':'')+
 (discovery?'<div class="flash">地下の扉が開いた。星の記憶殿を発見！</div>':'')+
 (letter?'<div class="flash">北の牧草地から届いた七粒の種が、南の大地で芽吹いた。＋'+yen(700)+'</div>':'')+
 '<div>現金 <strong id="current">'+yen(s.cash)+'</strong>　年収 '+yen(total)+(monopoly?'　<strong>独占 ×1.5</strong>':'')+'</div>'+
 '<small>金額は購入・増資1回分。◆は保護物件。収益率は現在または初回購入時。</small><div class="market head"><span>物件名</span><span>金額</span><span>増資</span><span>収益率</span></div>'+
 rows.map(p=>{
  const owner=s.other?.owned[p.k]?3-s.pid:p.lv?s.pid:0
  const q=owner===3-s.pid?book(s.at,s.other.owned).find(r=>r.k===p.k):p
  const preview=owner?q:book(s.at,{...s.owned,[p.k]:1}).find(r=>r.k===p.k)
  const price=q.lv?q.value/q.lv:q.pay
  const rate=(100*preview.income/preview.value).toFixed(1).replace(/\.0$/,'')
  const name=q.name.startsWith(s.at+'・')?q.name.slice(s.at.length+1):q.name
  return {price,html:'<button class="market '+(owner?'p'+owner:'')+'" data-buy="'+p.k+'" '+(eligible(p)?'':'disabled')+'><span>'+(owner?owner+'P ':'')+(q.protectedAsset?'◆':'')+name+'</span><b>'+yen(price)+'</b><em>'+(regular(q.k)?'▮'.repeat(q.lv)+'▯'.repeat(5-q.lv):'★')+'</em><span>'+rate+'%</span></button>'}
 }).sort((a,b)=>a.price-b.price).map(r=>r.html).join('')+'<div class="bar"><button id="buyAll">一括購入</button><button id="raiseAll">一括増資</button><button id="undo">↶ 1つ戻す</button><button id="clear">全取消</button></div><small>同じ地区の通常3件で独占・配当1.5倍。年収増は独占効果込み。</small>')
 couponUI(rows,history)
 for(const id of ['#undo','#clear']){
  $(id).disabled=!history.length
  $(id).onclick=()=>undo(id==='#clear')
 }
 function invest(items,bulk){
  if(!items.length)return
  const plan=visit(rows,items.map(p=>p.k))
  if(!plan.sum)return
  if((bulk||!regular(items[0].k))&&!confirm(items.map(p=>p.name).join('、')+'\n支払 '+yen(plan.sum)+' ／ 年収 +'+yen(plan.delta)+'\n残金 '+yen(s.cash-plan.sum)+'　実行しますか？'))return
  const before=s.cash
  history.push(items.map(p=>p.k));s.cash-=plan.sum;s.owned=plan.owned;used.push(...items.map(p=>p.k))
  save();refresh();stopPanel();countMoney($('#current'),before,s.cash)
  tone(780)
 }
 for(const button of modal.querySelectorAll('[data-buy]'))button.onclick=()=>{
  const p=rows.find(q=>q.k===+button.dataset.buy)
  if(button.isConnected&&eligible(p))invest([p],false)
 }
 for(const raise of [false,true]){
  const el=$(raise?'#raiseAll':'#buyAll'),list=[]
  let left=s.cash
  for(const p of rows.filter(p=>regular(p.k)&&eligible(p)&&!!p.lv===raise).sort((a,b)=>a.pay-b.pay)){
   if(left>=p.pay){left-=p.pay;list.push(p)}
  }
  el.disabled=!list.length
  if(list.length)el.textContent+=' '+list.length+'件'
  el.onclick=()=>invest(list,true)
 }
 }
 $('#close').textContent=repay?'返済へ':nodes[s.at].city?'確定して進む':s.turn%12?'次の月へ':'決算へ'
}
function saleChoices(owned){
 let items=[]
 for(const {city,list} of ledger(owned).rows){
  for(const p of list)if(!p.protectedAsset){
   const left={...owned};delete left[p.k]
   items.push({...p,city,refund:p.value/2,loss:totalIncome(list)-totalIncome(book(city,left))})
  }
 }
 return items
}
let selling=false
function debt(){
 selling=true
 let temp={...s.owned},cash=s.cash,order=[]
 function take(p){order.push(p);delete temp[p.k];cash+=p.refund}
 function paint(){
  let choices=saleChoices(temp),done=cash>=0||!choices.length
  panel('返済会議　｜　物件売却','<div class="stick">残高 <strong>'+yen(cash)+'</strong>　年収減 '+yen(ledger().income-ledger(temp).income)+'<div class="bar"><button id="autoSale">蒼井に任せる</button><button id="clearSale">選び直す</button><button class="gold" id="commit">売却確定</button></div></div><small>半額で売却。年収減には独占解除を含みます。◆保護は対象外。</small>'+
  order.map(p=>'<div class="award">選択　'+p.city+'・'+p.name+' ＋'+yen(p.refund)+'</div>').join('')+
  (done?(cash<0?'<p>残りの借金は持ち越します。</p>':'<p>返済できます。内容を確認してください。</p>'):choices.map(p=>'<button class="sale" data-sale="'+p.k+'">'+p.city+'・'+p.name+'　＋'+yen(p.refund)+'<small>年収 −'+yen(p.loss)+'</small></button>').join('')))
  $('#close').hidden=true
  $('#commit').disabled=!done;$('#autoSale').disabled=done;$('#clearSale').disabled=!order.length
  $('#clearSale').onclick=debt
  $('#autoSale').onclick=()=>{
   while(cash<0&&choices.length){
    choices.sort((a,b)=>a.loss-b.loss||Math.max(0,a.refund+cash)-Math.max(0,b.refund+cash)||b.refund-a.refund)
    take(choices[0]);choices=saleChoices(temp)
   }
   paint()
  }
  for(const el of modal.querySelectorAll('[data-sale]'))el.onclick=()=>{take(choices.find(p=>p.k===+el.dataset.sale));paint()}
  $('#commit').onclick=()=>{
   if(!done||!selling)return
   s.owned=temp;s.cash=cash;selling=false;$('#close').hidden=false;save();refresh()
   if(s.stop)finish();else modal.close()
  }
 }
 paint()
}
async function finish(){
 if($('#pick9')||$('#reel')||$('#warpNow')||$('#again')||selling||busy||modal.open&&($('#ready')||$('#solo')))return
 if($('#body [data-use]'))return stopPanel()
 if(s.stop?.spin){$('#halt').click();return}
 if(!s.stop){modal.close();return}
 if(s.cash<0&&saleChoices(s.owned).length)return debt()
 const hit=s.stop.hit
 const exclusive=nodes[s.at].city&&!hubs.includes(s.at)&&book(s.at).slice(0,3).every(p=>p.lv)&&s.stop.undo?.flat().some(k=>regular(k)&&s.owned[k]===1)
 if(hit||exclusive){
  s.stop.committed=true;save();lock(true);modal.close()
  if(exclusive){msg(s.at+' 独占達成！ 配当 ×1.5');fanfare(660);await anim(850,()=>{});msg('')}
  if(hit){s.leg=d[s.at];await postcard(true,exclusive);focus(s.at)}
  lock(false)
 }
 endTurn()
 if(hit&&!s.other&&!s.yearReport)msg('次の目的地　'+s.goal+'　あと '+d[s.at]+'マス')
}
const diceCount={express:2,rapid:3,bullet:4,meteor:5,linear:8}
const types={
 fly:['ぶっ飛び','開通済みの都市へランダムに移動。到着後に買い物もできます。'],
 rapid:['特急','サイコロ3個 ・ 3〜18マス'],
 bullet:['高速鉄道','サイコロ4個 ・ 4〜24マス'],
 meteor:['流星特急','サイコロ5個 ・ 5〜30マス'],
 linear:['リニア','サイコロ8個 ・ 8〜48マス'],
 express:['急行','サイコロを2個振って、合計の2〜12マス進む。'],
 guide:['道しるべ','1〜6の好きな数を選んで進む。'],
 guard:['旅のお守り','この手番の赤マスの支出を0にしてから通常移動。'],
 debt:['徳政令','全員の借金を0にしてから通常移動。売却済みの物件は戻りません。'],
 half:['半額券','物件市場で通常物件を1件、半額で買う。増資には使えません。'],
 free:['無料券','物件市場で1億円相当以下の通常物件を1件、無料で買う。']
}
function yellow(id){return !nodes[id].city&&!red(id)&&Number(id.slice(2))%5===0}
const seatData=()=>({hand:['express','half'],cash:1000,owned:{},ride:'陸',at:'東京',hits:0,echo:0})
const fresh=two=>({...base,...world(),...seatData(),pid:1,other:two?seatData():null})
const palette=['赤','青','緑','黄','紫','オレンジ','ピンク','黒']
const ink=['#d23439','#2466d4','#098549','#f6ca20','#8844cf','#ed7623','#f34393','#222837']
const light=['#ff9d99','#8ccaff','#79eeb6','#ffeb72','#d6aaff','#ffb477','#ffaddc','#e3e6ef']
function player(n){
 const a=s.profiles?.[n-1]
 return a&&Number.isInteger(a.c)&&ink[a.c]&&typeof a.name==='string'?a:{c:n-1,name:''}
}
const ident=n=>n+'P '+(player(n).name||palette[player(n).c]).slice(0,8).replace(/[&<>"']/g,'')
function paintPlayers(){
 const el=$('#playerColors')||document.head.appendChild(document.createElement('style'))
 el.id='playerColors'
 el.textContent=[1,2].map(n=>'.p'+n+'{--player:'+light[player(n).c]+'!important}').join('')+'.die span{box-shadow:inset 0 0 0 5px '+ink[player(s.pid).c]+'}#pin{border-bottom:5px solid '+ink[player(s.pid).c]+'}'
}
function setup(initial=false){
 const ns=s.other?[1,2]:[1]
 panel('名前とカラー',(initial===true?'<label>時代<select id="era"><option value="1">年代記 ・ 集落から宇宙へ</option><option value="0">現代固定</option></select></label><label id="lengthBox">プレイ期間<select id="years"><option value="10">10年 ・ 短期</option><option value="30" selected>30年 ・ 標準</option><option value="50">50年</option><option value="100">100年</option></select></label><small>年代記は大河村から開始。1貝＝1万円相当。現代固定は無期限です。</small>':'')+ns.map(n=>'<div class="profile">'+n+'P <input maxlength="8" placeholder="名前（任意）" id="name'+n+'"><select id="color'+n+'">'+palette.map((a,i)=>'<option value="'+i+'">'+a+'</option>').join('')+'</select></div>').join('')+'<div id="warn"></div><button class="gold full" id="begin">決定</button>')
 for(const n of ns){
  const sel=$('#color'+n)
  $('#name'+n).value=player(n).name
  sel.value=player(n).c
  sel.onchange=()=>sel.style.borderLeft='16px solid '+ink[sel.value]
  sel.onchange()
 }
 if($('#era'))$('#era').onchange=()=>$('#lengthBox').hidden=$('#era').value==='0'
 $('#begin').onclick=()=>{
  const list=ns.map(n=>({name:$('#name'+n).value.trim().replace(/[&<>"']/g,''),c:+$('#color'+n).value}))
  if(list[1]?.c===list[0].c){$('#warn').textContent='別々の色を選んでね';return}
  if($('#era')?.value==='1')initJourney()
  s.profiles=list;save();modal.close();refresh();focus(s.at)
 }
}
const rides=new Map()
function vehicle(i,x,y,size,flip,angle){
 if(!atlas.naturalWidth)return
 const k=player(s.pid).c,id=i*10+k
 if(!rides.has(id)){
  const tile=document.createElement('canvas');tile.width=tile.height=128
  const ctx=tile.getContext('2d')
  ctx.drawImage(atlas,Math.floor(i*313.5)+2,2,309,309,0,0,128,128)
  ctx.globalCompositeOperation='source-atop';ctx.globalAlpha=.55;ctx.fillStyle=ink[k];ctx.fillRect(0,0,128,128)
  rides.set(id,tile)
 }
 g.save();g.translate(x,y);g.rotate(angle||0);g.scale(flip?-1:1,1);g.drawImage(rides.get(id),-size/2,-size/2,size,size);g.restore()
}

function duoOK(a){
 const hand=h=>Array.isArray(h)&&h.length<=8&&h.every(c=>Object.hasOwn(types,c))
 if(a.overflow!==undefined&&(!Array.isArray(a.overflow)||a.overflow.length>2||a.overflow.some(o=>!o||!(o.pid===1||a.other&&o.pid===2)||!Object.hasOwn(types,o.gift))))return false
 if(a.stop?.coupons&&Object.entries(a.stop.coupons).some(([k,v])=>!v||!regular(+k)||!a.stop.undo?.flat().includes(+k)||!['free','half'].includes(v.id)||!Number.isInteger(v.idx)||v.idx<0||v.idx>7||!Number.isSafeInteger(v.paid)||(v.id==='free'?v.paid!==0:v.paid<=0)))return false
 if(a.dice&&(!Array.isArray(a.dice)||a.dice.length>8||a.dice.some(n=>!Number.isInteger(n)||n<1||n>6)))return false
 if(!hand(a.hand)||![1,2].includes(a.pid)||a.played&&!Object.hasOwn(types,a.played))return false
 if(a.stop?.gift&&!Object.hasOwn(types,a.stop.gift))return false
 if(a.stop?.coupon&&(!['half','free'].includes(a.stop.coupon)||!a.stop.undo?.flat().includes(a.stop.discountKey)||!regular(a.stop.discountKey)||a.owned[a.stop.discountKey]!==1||a.hand.length>=8))return false
 const o=a.other
 if(!o)return a.pid===1
 return typeof o.at==='string'&&Object.hasOwn(nodes,o.at)&&o.at!==a.goal&&hand(o.hand)&&Number.isSafeInteger(o.hits)&&o.hits>=0&&['陸','海','空'].includes(o.ride)&&moneyOK({...a,owned:o.owned,cash:o.cash,stop:null})&&!Object.keys(o.owned).some(k=>a.owned[k])
}
function startScreen(){
 panel('WORLD CHRONICLE　V004.4.1','<div class="startGame"><strong>だれと旅する？</strong><button id="solo">1人で遊ぶ<small>自分のペースで世界を巡る</small></button><button id="pair">2人で対戦<small>1台を交代で使う ・ 名前と色を選べます</small></button><small>それぞれ別に自動保存。前の版のデータは1人用の設定から読み込めます。</small></div>')
 $('#close').hidden=true
 for(const two of [false,true])$(two?'#pair':'#solo').onclick=()=>{
  let k=two?'wc004pair':'wc004'
  let data
  try{data=localStorage.getItem(k)}catch{warning='保存不可'}
  try{
   const state=data?JSON.parse(data):fresh(two)
   if(!valid(state)||!!state.other!==two)throw Error()
   key=k;s=state
  }catch{msg('このモードの保存データを読めません');return}
  modal.close();save();refresh();resize();if(selected)fit(selected);if(!data)setup(true);else resumeStop()
 }
}
function rankHTML(annual){
 const entries=[s,s.other].filter(Boolean).map((p,i)=>{
  const {income,value}=ledger(p.owned)
  return {pid:i?3-s.pid:s.pid,cash:p.cash,value,income,sum:p.cash+value}
 }).sort((a,b)=>b.sum-a.sum||a.pid-b.pid)
 const tied=entries.length===2&&entries[0].sum===entries[1].sum
 return '<div class="ranks">'+entries.map((e,i)=>'<div class="rank p'+e.pid+'"><div><strong>'+(tied?'同率1':i+1)+'位　'+ident(e.pid)+'</strong><b>'+yen(e.sum)+'</b></div><small>現金 '+yen(e.cash)+' ＋ 物件 '+yen(e.value)+'<br>'+(annual?'受取配当':'配当見込')+' ＋'+yen(e.income)+'</small></div>').join('')+'</div>'
}
function drawCard(){return pick(['express','express','express','guide','guide','guard','guard','debt','half','half','free','fly','fly','rapid','rapid','rapid','bullet','bullet','meteor','linear'])}
function cardGift(p){
 const gift=drawCard()
 if(p.hand.length<8)p.hand.push(gift)
 else (s.overflow??=[]).push({pid:p===s?s.pid:3-s.pid,gift})
}
function discardNine(p,pid,gift,done){
 const list=[...p.hand,gift]
 panel(ident(pid)+' ・ 1枚手放す','<small>新着を含む9枚から選んでください。</small><div id="pick9">'+list.map((v,i)=>'<button data-nine="'+i+'" class="'+(i===8?'gold':'')+'">'+(i===8?'新着 ':'')+types[v][0]+'</button>').join('')+'</div>')
 $('#close').hidden=true
 for(const el of modal.querySelectorAll('[data-nine]'))el.onclick=()=>{
  const i=+el.dataset.nine
  if(!confirm(types[list[i]][0]+'を手放しますか？'))return
  list.splice(i,1);p.hand=list;done(i)
 }
}
function reel(){
 const st=s.stop,id=st.gift
 panel('黄色マス ・ カード抽選','<div id="reel">？</div><button id="haltCard" class="gold full">止める</button>')
 $('#close').hidden=true
 const el=$('#reel'),start=performance.now()
 function finishDraw(){
  if(!el.isConnected)return
  function settle(i){
   st.pending=false;st.rejected=i===8;save();refresh();stopPanel()
  }
  if(s.hand.length===8)discardNine(s,s.pid,id,settle)
  else{s.hand.push(id);settle(-1)}
 }
 $('#haltCard').onclick=finishDraw
 function step(t){
  if(!el.isConnected)return
  if(!s.speed||t-start>=1150*s.speed)return finishDraw()
  el.textContent=types[Object.keys(types)[Math.floor((t-start)/80+100)%Object.keys(types).length]][0]
  requestAnimationFrame(step)
 }
 requestAnimationFrame(step)
}
function ending(){
 panel('旅の記録 ・ '+s.years+'年','<div class="award">大河村から星々へ　旅が終わりました</div>'+rankHTML(false)+'<button class="full gold" id="again">同じ人数で新しく開始</button><button class="full" id="home">タイトルに戻る</button>')
 $('#close').hidden=true
 $('#again').onclick=()=>{if(confirm('この人数の記録を新しい旅で置き換えますか？')){s=fresh(!!s.other);save();refresh();resize();setup(true)}}
 $('#home').onclick=startScreen
}
function endTurn(){
 const due=(!s.other||s.pid===2)&&s.turn%12===0
 s.stop=null;s.played=null;s.dice=null
 if(s.other){
  if(s.pid===1)s.turn--
  const prev={}
  for(const k of Object.keys(seatData())){prev[k]=s[k];s[k]=s.other[k]}
  s.other=prev;s.pid=3-s.pid
 }
 if(due){
  for(const p of [s,s.other].filter(Boolean)){
   p.cash+=ledger(p.owned).income
   if(!s.years||s.turn!==s.years*12)cardGift(p)
  }
  advance();s.yearReport=true
 }
 s.pass=!!s.other
 save();refresh();focus(s.at)
 if(s.yearReport||s.pass)handover()
 else modal.close()
}
function handover(){
 if(s.overflow?.length){
  const {pid,gift}=s.overflow[0]
  return discardNine(pid===s.pid?s:s.other,pid,gift,()=>{s.overflow.shift();save();refresh();handover()})
 }
 const report=s.yearReport
 if(report){
  panel((s.finished?"最終結果　":"")+s.turn/12+'年目　3月決算 ・ 総資産順位',rankHTML(true)+(s.years?(s.opening?'<div class="award">'+periods[s.stage-1][0]+' → '+epoch()[0]+'<br>'+news[s.stage]+'<br>全'+places.length+'都市 ・ 次の目的地 '+s.goal+'</div>':''):s.chronicle&&s.turn%36===0&&s.turn<=180?'<div class="award">新時代へ　'+epochs[eraIndex()-1][0]+' → '+epoch()[0]+'<br>'+epoch().slice(1,4).join(' ・ ')+'<br>目的地候補 '+opened(eraIndex())+'都市</div>':'')+'<small>配当受取後の総資産で集計。</small>')
  fanfare(660)
 }else{
  panel('交代の時間　｜　'+(1+Math.floor(s.turn/12))+'年 '+(1+(s.turn+3)%12)+'月','<div class="pass p'+s.pid+'"><strong>'+ident(s.pid)+' の番です</strong><p>次の人に渡してね</p>'+s.at+' → '+s.goal+'　あと '+d[s.at]+'マス<br><small>相手の現在地　'+s.other.at+'</small></div>')
 }
 $('#close').hidden=true
 $('#body').insertAdjacentHTML('beforeend','<button class="gold full" id="ready">'+(s.finished?'結果を確定して延長戦へ':report?(s.pass?'次の年へ':'4月へ進む'):'準備OK ・ 出発！')+'</button>')
 if(s.finished){
  $('#ready').textContent='延長戦を選ぶ'
  $('#ready').insertAdjacentHTML('beforebegin','<button class="gold full" id="endGame">表彰してゲーム終了</button>')
  $('#endGame').onclick=()=>{s.ended=true;save();ending()}
 }
 $('#ready').onclick=()=>{
  if(s.finished)s.extended=true
  if(report){s.yearReport=false;s.opening=false;s.finished=false;}else s.pass=false
  save();if(s.pass)return handover()
  modal.close();avoid=performance.now()+200
 }
}
function cards(){
 const readOnly=s.roll||s.played
 panel(ident(s.pid)+'　手札 '+s.hand.length+' / 8'+(readOnly?'（確認のみ）':''),'<small>移動前に1枚。市場では無料券と半額券を各1枚使えます。</small>'+s.hand.map((id,i)=>'<div class="trade"><div><strong>'+types[id][0]+'</strong><small>'+types[id][1]+'</small></div><button data-card="'+i+'" '+(s.roll||s.played||['free','half'].includes(id)||id==='debt'&&s.cash>=0&&(!s.other||s.other.cash>=0)?'disabled':'')+'>'+(['free','half'].includes(id)?'物件市場で':'使う')+'</button><button class="discard" data-drop="'+i+'">捨てる</button></div>').join('')+(!s.hand.length?'<p>今は手札がありません。</p>':''))
 if(readOnly){for(const b of modal.querySelectorAll('[data-drop]'))b.hidden=true}
 for(const b of modal.querySelectorAll('[data-drop]'))b.onclick=()=>{
  if(confirm(types[s.hand[b.dataset.drop]][0]+'を捨てますか？')){s.hand.splice(+b.dataset.drop,1);save();refresh();cards()}
 }
 for(const b of modal.querySelectorAll('[data-card]'))b.onclick=()=>{
  const i=+b.dataset.card,id=s.hand[i]
  async function execute(n){
   if(s.roll||s.played||s.hand[i]!==id)return
   s.hand.splice(i,1);s.played=id
   if(id==='debt')for(const p of [s,s.other].filter(Boolean))p.cash=Math.max(p.cash,0)
   modal.close()
   if(id==='fly'){
    lock(true);try{await fly()}finally{lock(false);stopPanel()}
    return
   }
   if(id==='guide'||diceCount[id]){
    s.dice=n?[n]:Array.from({length:diceCount[id]},()=>s.fix||1+Math.floor(Math.random()*6))
    s.roll=s.dice.reduce((a,b)=>a+b)
    if(diceCount[id]){
     save();lock(true)
     try{await showDice(s.dice)}finally{lock(false)}
    }
    refresh();fit([s.at,...opts.keys()])
   }else refresh()
   tone(690);save();msg(types[id][0]+'　'+(s.roll?s.roll+'マス':'サイコロを振ろう'))
  }
  if(id==='guide'){
   panel('何マス進む？','<div class="bar">'+[1,2,3,4,5,6].map(n=>'<button data-step="'+n+'">'+n+'</button>').join('')+'</div>')
   for(const el of modal.querySelectorAll('[data-step]'))el.onclick=()=>execute(+el.dataset.step)
  }else if(confirm(types[id][1]+' 使いますか？'))execute()
 }
}
function couponUI(rows,history){
 const st=s.stop
 const used=new Set([st.coupon,...Object.values(st.coupons||{}).map(v=>v.id)])
 for(const id of ['free','half']){
  if(used.has(id)||!s.hand.includes(id))continue
  const cost=p=>id==='half'?p.pay/2:0
  const list=rows.filter(p=>regular(p.k)&&!p.lv&&!s.other?.owned[p.k]&&p.pay>0&&(id==='free'?p.pay<=10000:s.cash>=cost(p))).sort((a,b)=>a.pay-b.pay)
  if(!list.length)continue
  const b=document.createElement('button');b.className='gold';b.id='use'+id;b.textContent=types[id][0]+'を使う'
  $('#buyAll').parentNode.before(b)
  b.onclick=()=>{
   panel(types[id][0]+' ・ 購入',list.map((p,i)=>'<button class="item" data-use="'+i+'">'+p.name+'<br><small>'+yen(p.pay)+' → 支払 '+yen(cost(p))+'</small></button>').join(''))
   $('#close').textContent='戻る'
   for(const el of modal.querySelectorAll('[data-use]'))el.onclick=()=>{
    const p=list[+el.dataset.use],idx=s.hand.indexOf(id),paid=cost(p)
    if(!el.isConnected||idx<0||s.owned[p.k]||s.other?.owned[p.k]||s.cash<paid||id==='half'&&paid<=0)return
    ;(st.coupons??={})[p.k]={id,idx,paid}
    s.hand.splice(idx,1);s.cash-=paid;history.push([p.k]);st.used.push(p.k);s.owned[p.k]=1
    save();refresh();stopPanel()
   }
  }
 }
}

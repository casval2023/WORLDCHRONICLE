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
function book(city,owned=s.owned){
 const i=cities.indexOf(city), monopoly=stock[i].every((_,j)=>owned[3*i+j])
 const result=stock[i].map((name,j)=>{
  const k=3*i+j,lv=owned[k]||0,price=[1000,4000,16000][j]+[200,1000,4000][j]*((i+2*j)%3)
  const protectedAsset=/(農場|農園|牧場|牧草地|茶園|田んぼ|いかだ|養殖場|みかん園|りんご園|ぶどう園|オリーブ園)$/.test(name)
  const profit=protectedAsset?price*.06:[400,800,1600][j]+((i+j)%4)*[40,80,160][j]
  return {name,k,lv,protectedAsset,value:price*cost[lv],income:Math.round(profit*gain[lv]*(monopoly?1.5:1)),pay:lv===5?0:price*(cost[lv+1]-cost[lv])}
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
 for(let city of cities){
  let list=book(city,owned).filter(p=>p.lv)
  if(!list.length)continue
  rows.push({city,list})
  for(let p of list){value+=p.value;income+=p.income}
 }
 return {value,income,rows}
}
const yen=n=>n===1e8?"1兆円":Math.abs(n)>=10000&&n%10000===0?(n/10000).toLocaleString('ja-JP')+'億円':n.toLocaleString('ja-JP')+'万円'
function red(id){return !nodes[id].city&&Number(id.slice(2))%3===0}
function kind(id){return nodes[id].city?'物件':red(id)?'赤 −':'青 ＋'}
function prizes(turn,loss){
 const m=(turn+2)%12, year=Math.floor((turn-1)/12)
 const pct=[45,60,85,100,115,145,175,200,125,100,75,50]
 const season=pct[(m+(loss?6:0))%12]
 return [300,650,450,800,350,700,500,600].map(v=>(loss?-1:1)*Math.round(v*season*(10+year)/1000))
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
 return (!a.realm||cities.includes(a.realm))&&(!a.owned?.[217]||a.found===true)&&Number.isSafeInteger(a.cash)&&Math.abs(a.cash)<1e14&&a.owned&&typeof a.owned==='object'&&!Array.isArray(a.owned)&&Object.entries(a.owned).every(([k,l])=>String(+k)===k&&Number.isInteger(+k)&&+k>=0&&(+k<stock.length*3||([216,217].includes(+k)&&l===1))&&Number.isInteger(l)&&l>=1&&l<=5)&&(a.stop===null||a.stop&&a.turn>0&&!a.roll&&typeof a.stop.hit==='boolean'&&Number.isSafeInteger(a.stop.amount)&&Array.isArray(a.stop.used)&&a.stop.used.every(k=>Number.isInteger(k))&&typeof a.stop.spin==="boolean"&&(!a.stop.spin||!nodes[a.at].city))
}
function world(){
 return {realm:cities[Math.floor(Math.random()*cities.length)],found:false,visits:0,echo:0}
}
function credit(hit){
 const forgiven=hit&&s.cash<0?-s.cash:0,amount=hit?5000:0
 s.cash+=amount+forgiven
 s.stop={amount,hit,forgiven,used:[],spin:!nodes[s.at].city}
 if(s.stop.spin)s.stop.slot=Math.floor(Math.random()*8)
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
 const target=stop.slot
 function done(){
  if(!stop.spin||s.stop!==stop)return
  stop.spin=false;stop.amount=values[target];s.cash+=stop.amount
  save();refresh();tone(loss?180:880,.25);stopPanel()
  countMoney($('#current'),s.cash-stop.amount,s.cash)
 }
 if(!s.speed)return done()
 const sign=loss?'−':'＋'
 panel((loss?'赤マス　支出':'青マス　収入')+'　'+Math.ceil(s.turn/12)+'年 '+((s.turn+2)%12+1)+'月',
 '<div class="wheel" style="--hue:'+(loss?'#ff9c91':'#89e3ff')+'"><div class="reel"><div id="strip">'+Array.from({length:12},(_,j)=>'<div>'+sign+yen(Math.abs(values[(j+7)%8]))+'</div>').join('')+'</div></div><button id="halt">ストップ</button></div>')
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
   if(r===1){paint(target);setTimeout(done,240*s.speed);return}
  }else paint(position(t))
  requestAnimationFrame(frame)
 }
 paint(0);requestAnimationFrame(frame)
}
function account(){
 let {rows,value,income}=ledger()
 panel('資産台帳　｜　到着 '+s.hits+'回','<section>純資産　<strong>'+yen(value+s.cash)+'</strong><br>現金 '+yen(s.cash)+'　物件 '+yen(value)+'<br>3月の配当見込　+'+yen(income)+'</section><small class="guard">◆ 保護物件は借金時も保有。初期利回りは6％。</small>'+
 (s.found?'<section>★ '+s.realm+'・星の記憶殿　'+(s.owned[217]?'保有中':'1兆円')+'</section>':'')+
 (rows.length?rows.map(({city,list})=>'<section><strong>'+city+(list.filter(p=>p.k<216).length===3?'　独占 ×1.5':'')+'</strong>'+list.map(p=>'<div>'+(p.protectedAsset?'◆ ':'')+p.name+(p.k<216?' Lv.'+p.lv:'')+'　年 +'+yen(p.income)+'</div>').join('')+'</section>').join(''):'<p>都市に止まると物件を購入できます。</p>'))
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
 const {amount,hit,spin,used,forgiven,discovery,letter}=s.stop
 if(spin)return wheel()
 const repay=s.cash<0&&saleChoices(s.owned).length
 if(!nodes[s.at].city){
  panel(amount<0?'赤マス　｜　臨時支出':'青マス　｜　臨時収入','<section class="bonus">'+Math.ceil(s.turn/12)+'年 '+((s.turn+2)%12+1)+'月<br><strong style="color:'+(amount<0?'#ff9990':'#8be3ff')+'">'+(amount<0?'−':'＋')+yen(Math.abs(amount))+'</strong><br>所持金 <span id="current">'+yen(s.cash)+'</span>'+(repay?'<br>物件を半額で売却して返済します。':s.cash<0?'<br>今後の収入で返済。目的地に着けば借金免除！':'')+'</section>')
 }else{
 const rows=book(s.at),total=totalIncome(rows),monopoly=rows.slice(0,3).every(p=>p.lv)
 const eligible=p=>p.pay&&!used.includes(p.k)&&p.pay<=s.cash
 panel(s.at+'　物件市場',(hit?'<div class="award">'+(forgiven?'借金 '+yen(forgiven)+' 免除！　':'')+'到着 ＋'+yen(amount)+'　次は '+s.goal+'</div>':'')+
 (discovery?'<div class="flash">地下の扉が開いた。星の記憶殿を発見！</div>':'')+
 (letter?'<div class="flash">北の牧草地から届いた七粒の種が、南の大地で芽吹いた。＋700万円</div>':'')+
 '<div>現金 <strong id="current">'+yen(s.cash)+'</strong>　年収 '+yen(total)+(monopoly?'　<strong>独占 ×1.5</strong>':'')+'</div>'+
 rows.map(p=>{
  let after=book(s.at,{...s.owned,[p.k]:p.lv+1}),next=after.find(q=>q.k===p.k),rate=p.pay?(next.income/next.value*100).toFixed(1):0
  return '<div class="trade"><div>'+(p.protectedAsset?'<span class="guard">◆保護 </span>':'')+p.name+(p.lv&&p.k<216?' Lv.'+p.lv:'')+'<small>'+(p.lv?'年 '+yen(p.income)+'　':'')+(p.pay?'投資後 '+rate+'%　年収 +'+yen(totalIncome(after)-total):p.k>=216?'独占対象外':'最大増資済み')+'</small></div><button data-buy="'+p.k+'" '+(eligible(p)?'':'disabled')+'>'+(!p.pay?'保有済み':used.includes(p.k)?'次回から増資':(p.pay>s.cash?'不足':p.lv?'増資':'購入')+' '+yen(p.pay))+'</button></div>'
 }).join('')+'<div class="bar"><button id="buyAll">一括購入</button><button id="raiseAll">一括増資</button></div><small>通常3件で独占・配当1.5倍。年収増は独占効果込み。</small>')
 function invest(items,bulk){
  if(!items.length)return
  const plan=visit(rows,items.map(p=>p.k))
  if(!plan.sum)return
  if((bulk||items[0].k>=216)&&!confirm(items.map(p=>p.name).join('、')+'\n支払 '+yen(plan.sum)+' ／ 年収 +'+yen(plan.delta)+'\n残金 '+yen(s.cash-plan.sum)+'　実行しますか？'))return
  const before=s.cash
  s.cash-=plan.sum;s.owned=plan.owned;used.push(...items.map(p=>p.k))
  save();refresh();stopPanel();countMoney($('#current'),before,s.cash)
  if(!monopoly&&book(s.at).slice(0,3).every(p=>p.lv)){
   $('#body').insertAdjacentHTML('afterbegin','<div class="flash">✦ '+s.at+' 独占達成！　配当 ×1.5</div>')
   tone(660);setTimeout(()=>tone(990,.26),110)
  }else tone(780)
 }
 for(const button of modal.querySelectorAll('[data-buy]'))button.onclick=()=>{
  const p=rows.find(q=>q.k===+button.dataset.buy)
  if(button.isConnected&&eligible(p))invest([p],false)
 }
 for(const raise of [false,true]){
  const el=$(raise?'#raiseAll':'#buyAll'),list=[]
  let left=s.cash
  for(const p of rows.filter(p=>p.k<216&&eligible(p)&&!!p.lv===raise).sort((a,b)=>a.pay-b.pay)){
   if(left>=p.pay){left-=p.pay;list.push(p)}
  }
  el.disabled=!list.length
  if(list.length)el.textContent+=' '+list.length+'件'
  el.onclick=()=>invest(list,true)
 }
 }
 $('#close').textContent=repay?'返済へ':s.turn%12?'次の月へ':'決算へ'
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
function finish(){
 if(selling)return
 if(s.stop?.spin){$('#halt').click();return}
 if(!s.stop){modal.close();return}
 if(s.cash<0&&saleChoices(s.owned).length)return debt()
 s.stop=null
 if(s.turn%12===0){
  let {income,value}=ledger()
  s.cash+=income
  panel(s.turn/12+'年目 3月決算','<section class="bonus">年間配当を受け取りました<br><strong>＋'+yen(income)+'</strong><br>現金 '+yen(s.cash)+'<br>純資産 '+yen(value+s.cash)+'</section>');tone(880)
 }else modal.close()
 save();refresh()
}

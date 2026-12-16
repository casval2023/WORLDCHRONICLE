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
const cost=[0,1,2,4,8,16],gain=[0,1,1.75,3,5,8]
function book(city,owned=s.owned){
 const i=cities.indexOf(city), monopoly=stock[i].every((_,j)=>owned[3*i+j])
 return stock[i].map((name,j)=>{
  const k=3*i+j,lv=owned[k]||0,price=[1000,4000,16000][j]+[200,1000,4000][j]*((i+2*j)%3)
  const profit=[400,800,1600][j]+((i+j)%4)*[40,80,160][j]
  return {name,k,lv,value:price*cost[lv],income:profit*gain[lv]*(monopoly?1.5:1),pay:lv===5?0:price*(cost[lv+1]-cost[lv])}
 })
}
function ledger(){
 let value=0,income=0,rows=[]
 for(let city of cities){
  let list=book(city).filter(p=>p.lv)
  if(!list.length)continue
  rows.push({city,list})
  for(let p of list){value+=p.value;income+=p.income}
 }
 return {value,income,rows}
}
const yen=n=>n.toLocaleString('ja-JP')+'万円'
function credit(hit){
 const month=(s.turn-1)%12+1
 let amount=hit?5000:nodes[s.at].city?0:(month>=6&&month<=8?2:1)*(300+100*Math.floor(Math.random()*6))
 s.cash+=amount
 s.stop={amount,hit}
}
function account(){
 let {rows,value,income}=ledger()
 panel('資産台帳　｜　到着 '+s.hits+'回','<section>純資産　<strong>'+yen(value+s.cash)+'</strong><br>現金 '+yen(s.cash)+'　物件 '+yen(value)+'<br>12月の配当見込　+'+yen(income)+'</section>'+ (rows.length?rows.map(({city,list})=>'<section><strong>'+city+(list.length===3?'　独占 ×1.5':'')+'</strong>'+list.map(p=>'<div>'+p.name+' Lv.'+p.lv+'　年 +'+yen(p.income)+'</div>').join('')+'</section>').join(''):'都市に止まると物件を購入できます。'))
}
function stopPanel(){
 let {amount,hit}=s.stop
 if(!nodes[s.at].city){
  panel('青マス　｜　臨時収入','<section class="bonus">'+(((s.turn-1)%12>=5&&(s.turn-1)%12<=7)?'夏のボーナス ×2':'旅の収入')+'<br><strong>＋'+yen(amount)+'</strong><br>所持金 '+yen(s.cash)+'</section>')
 }else{
 let rows=book(s.at),total=rows.reduce((a,p)=>a+p.income,0),n=rows.filter(p=>p.lv).length
 panel(s.at+'　物件市場', (hit?'<div class="award">目的地報酬 ＋'+yen(amount)+'　次は '+s.goal+'</div>':'')+
 '<div>現金 <strong>'+yen(s.cash)+'</strong>　当地の年収 '+yen(total)+'</div>'+
 rows.map(p=>{
 let delta=p.pay?book(s.at,{...s.owned,[p.k]:p.lv+1}).reduce((a,x)=>a+x.income,0)-total:0
 return '<div class="trade"><div>'+p.name+(p.lv?' Lv.'+p.lv:'')+'<small>'+(p.lv?'年 '+yen(p.income)+'　':'')+(p.pay?'年収 +'+yen(delta):'増資完了')+'</small></div><button data-buy="'+p.k+'" '+(!p.pay||p.pay>s.cash?'disabled':'')+'>'+(!p.pay?'最大':(p.pay>s.cash?'資金不足':p.lv?'増資':'購入')+' '+yen(p.pay))+'</button></div>'
 }).join('')+'<small>'+(n===3?'独占中！ この都市の配当は1.5倍':'全3件で独占・配当1.5倍。年収の増加額に独占効果を含みます。')+'</small>')
 for(let button of modal.querySelectorAll('[data-buy]'))button.onclick=()=>{
  let p=book(s.at).find(p=>p.k===+button.dataset.buy)
  if(!p?.pay||p.pay>s.cash||!button.isConnected)return
  s.cash-=p.pay;s.owned={...s.owned,[p.k]:p.lv+1};save();refresh();tone(780);stopPanel()
 }
 }
 $('#close').textContent=s.turn%12?'次の月へ':'決算へ'
}
function finish(){
 if(!s.stop){modal.close();return}
 s.stop=null
 if(s.turn%12===0){
  let {income,value}=ledger()
  s.cash+=income
  panel(s.turn/12+'年目　決算','<section class="bonus">年間配当を受け取りました<br><strong>＋'+yen(income)+'</strong><br>現金 '+yen(s.cash)+'<br>純資産 '+yen(value+s.cash)+'</section>');tone(880)
 }else modal.close()
 save();refresh()
}
function moneyOK(a){
 return Number.isSafeInteger(a.cash)&&a.cash>=0&&a.cash<1e14&&a.owned&&typeof a.owned==='object'&&!Array.isArray(a.owned)&&Object.entries(a.owned).every(([k,l])=>String(+k)===k&&Number.isInteger(+k)&&+k>=0&&+k<stock.length*3&&Number.isInteger(l)&&l>=1&&l<=5)&&(a.stop===null||a.stop&&a.turn>0&&!a.roll&&typeof a.stop.hit==='boolean'&&Number.isSafeInteger(a.stop.amount)&&a.stop.amount>=0)
}

const W=360, nodes={},edges=[],cities=[],modes={}
function dx(d){return d-W*Math.round(d/W)}
function add(id,x,y,city=true){nodes[id]={id,x,y,city,links:[]};if(city)cities.push(id)}
const data=`東京 139.76 35.68
横浜 139.62 35.42
静岡 138.38 34.98
名古屋 136.9 35.17
京都 135.76 35.01
大阪 135.50 34.69
神戸 135.18 34.69
岡山 133.92 34.66
広島 132.46 34.4
福岡 130.4 33.59
長崎 129.88 32.75
熊本 130.7 32.8
鹿児島 130.56 31.59
那覇 127.68 26.21
高松 134.05 34.34
松山 132.77 33.84
高知 133.53 33.55
徳島 134.55 34.07
金沢 136.65 36.56
長野 138.19 36.65
新潟 139.04 37.91
仙台 140.87 38.27
秋田 140.1 39.72
青森 140.75 40.82
函館 140.73 41.77
札幌 141.35 43.06
稚内 141.67 45.41
釧路 144.38 42.99
ソウル 126.98 37.56
釜山 129.07 35.18
北京 116.4 39.9
上海 121.47 31.23
香港 114.17 22.3
台北 121.56 25.04
マニラ 120.98 14.6
バンコク 100.5 13.75
シンガポール 103.85 1.29
ジャカルタ 106.8 -6.2
シドニー 151.21 -33.87
デリー 77.2 28.6
ドバイ 55.27 25.2
カイロ 31.24 30.04
ナイロビ 36.82 -1.29
ケープタウン 18.42 -33.93
ダカール -17.45 14.7
パリ 2.35 48.86
ロンドン -0.12 51.5
ローマ 12.49 41.9
モスクワ 37.62 55.75
イスタンブール 28.98 41.01
タシケント 69.27 41.3
リスボン -9.14 38.72
ニューヨーク -74 40.71
マイアミ -80.19 25.76
シカゴ -87.63 41.88
バンクーバー -123.12 49.28
ロサンゼルス -118.24 34.05
メキシコシティ -99.13 19.43
リマ -77.04 -12.05
リオデジャネイロ -43.18 -22.9
ブエノスアイレス -58.38 -34.6
ホノルル -157.86 21.31
ベルリン 13.4 52.52
マドリード -3.7 40.4
チューリッヒ 8.54 47.37
エディンバラ -3.19 55.95
ウランバートル 106.9 47.9
ハノイ 105.83 21.03
パース 115.86 -31.95
サンフランシスコ -122.42 37.78
アテネ 23.72 37.98
オークランド 174.76 -36.85`
for(let row of data.split('\n')){let [id,x,y]=row.split(' ');add(id,+x,-y)}
function path(a,b,code){
 let mode=code[0],n=+code.slice(1),s=nodes[a],t=nodes[b],prev=a
 let bend=mode=='空'? -Math.min(8,Math.abs(dx(t.x-s.x))*.18):0
 for(let i=1;i<=n;i++){
  let f=i/n,id=i===n?b:'区間'+(edges.length+1)
  if(i!==n)add(id,dx(s.x+dx(t.x-s.x)*f),s.y+(t.y-s.y)*f+bend*4*f*(1-f),false)
  nodes[prev].links.push(id);nodes[id].links.push(prev)
  modes[prev+'|'+id]=modes[id+'|'+prev]=mode
  edges.push({a:prev,b:id,mode,cost:0,era:0});prev=id
 }
}
for(const row of [
'東京 陸1 横浜 陸3 静岡 陸4 名古屋 陸3 京都 陸1 大阪 陸1 神戸 陸3 岡山 陸4 広島 陸5 福岡 陸3 長崎',
'東京 空4 大阪 空5 福岡 陸2 熊本 陸3 鹿児島 海6 那覇 海5 台北 海4 上海 海7 長崎',
'大阪 海3 徳島 陸2 高松 陸3 松山 陸3 高知 陸3 徳島','岡山 陸2 高松','広島 海2 松山',
'東京 陸4 長野 陸4 金沢 陸4 京都','名古屋 陸4 金沢','長野 陸3 新潟 陸4 秋田 陸4 青森 海2 函館 陸4 札幌 陸4 稚内',
'東京 陸5 仙台 陸6 青森','新潟 陸4 仙台','札幌 陸5 釧路','東京 空6 札幌 空13 バンクーバー',
'東京 空7 ソウル 陸4 釜山 海3 福岡','ソウル 空5 北京 陸6 上海 陸6 香港 海4 台北 海5 マニラ 空7 シンガポール 海4 ジャカルタ 空7 パース 陸9 シドニー 空6 オークランド',
'香港 陸4 ハノイ 陸5 バンコク 陸6 シンガポール','バンコク 空7 デリー 空6 ドバイ 空6 カイロ 陸8 ナイロビ 陸10 ケープタウン',
'デリー 陸6 タシケント 陸9 ウランバートル 陸5 北京','タシケント 陸9 モスクワ 陸7 ベルリン 陸4 パリ 陸5 マドリード 陸3 リスボン 海6 ダカール 空10 カイロ',
'カイロ 海5 アテネ 陸4 イスタンブール 陸7 モスクワ','アテネ 海5 ローマ 陸4 チューリッヒ 陸3 パリ 陸3 ロンドン 陸4 エディンバラ','ベルリン 陸4 チューリッヒ',
'ロンドン 空10 ニューヨーク 陸5 シカゴ 陸9 バンクーバー 陸5 サンフランシスコ 陸3 ロサンゼルス 陸6 メキシコシティ 海5 マイアミ 陸6 ニューヨーク',
'東京 空12 ホノルル 海10 サンフランシスコ','シカゴ 空6 ロサンゼルス','メキシコシティ 空9 リマ 陸8 ブエノスアイレス 陸6 リオデジャネイロ 空7 リマ','リオデジャネイロ 海10 ダカール']){
 let r=row.split(' ');for(let i=0;i<r.length-1;i+=2)path(r[i],r[i+2],r[i+1])
}
function distances(start){let d={[start]:0},q=[start];for(let id of q)for(let v of nodes[id].links)if(d[v]===undefined){d[v]=d[id]+1;q.push(v)}return d}
function routes(start,n){
 let res=new Map()
 // One representative per directed edge at each depth covers every reachable endpoint.
 if(n>12&&n<=48&&Number.isInteger(n)&&nodes[start]){
  let layer=[[start]]
  for(let k=0;k<n;k++){
   const next=new Map()
   for(const path of layer){
    const v=path.at(-1),links=nodes[v].links
    for(const u of links)if(u!==path.at(-2)||links.length===1){
     const id=v+'|'+u
     if(!next.has(id))next.set(id,path.concat(u))
    }
   }
   layer=[...next.values()]
  }
  for(const path of layer){
   const v=path.at(-1)
   if(!res.has(v))res.set(v,[])
   res.get(v).push(path)
  }
  return res
 }
 function step(route,k){let v=route.at(-1),links=nodes[v].links
 if(!k){if(!res.has(v))res.set(v,[]);res.get(v).push(route);return}
 for(let next of links)if(next!==route.at(-2)||links.length===1)step([...route,next],k-1)}
 if(nodes[start]&&Number.isInteger(n)&&n>=1&&n<=12)step([start],n)
 return res
}
if(typeof module!=='undefined')module.exports={nodes,edges,cities,distances,routes,dx,modes}

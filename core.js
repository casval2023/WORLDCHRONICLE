const W=2000, nodes={},edges=[],cities=[];
function add(id,x,y,city=true){nodes[id]={id,x,y,city,links:[]};if(city)cities.push(id)}
function dx(d){return d-W*Math.round(d/W)}
const points={
東京:[1630,285],大阪:[1540,331],札幌:[1670,161],ソウル:[1453,257],上海:[1373,358],北京:[1300,224],香港:[1310,465],台北:[1450,443],マニラ:[1510,540],バンコク:[1180,490],シンガポール:[1260,617],ジャカルタ:[1380,690],シドニー:[1630,754],デリー:[1070,362],ドバイ:[915,400],カイロ:[758,380],ナイロビ:[795,550],ケープタウン:[723,745],ダカール:[525,480],パリ:[566,237],ロンドン:[487,172],ローマ:[654,304],モスクワ:[883,148],イスタンブール:[784,248],タシケント:[1055,229],リスボン:[444,302],ニューヨーク:[298,251],マイアミ:[252,373],シカゴ:[162,202],バンクーバー:[1980,139],ロサンゼルス:[49,306],メキシコシティ:[125,407],リマ:[184,585],リオデジャネイロ:[352,645],ブエノスアイレス:[258,757],ホノルル:[1830,472]}
for(let [id,p] of Object.entries(points))add(id,...p)
function link(a,b){nodes[a].links.push(b);nodes[b].links.push(a);edges.push({a,b,era:0,cost:0})}
function path(a,b,n){
 const s=nodes[a],t=nodes[b];let prev=a
 for(let i=1;i<n;i++){let id='区間'+(edges.length+1);add(id,(s.x+dx(t.x-s.x)*i/n+W)%W,s.y+(t.y-s.y)*i/n,false);link(prev,id);prev=id}
 link(prev,b)
}
for(const row of [
'東京 2 大阪 3 上海 2 香港 3 バンコク 2 シンガポール 2 ジャカルタ 4 シドニー 4 マニラ 2 台北 2 大阪 2 ソウル 2 上海 2 台北 2 香港',
'東京 2 札幌 4 バンクーバー 3 シカゴ 2 ニューヨーク 3 ロンドン 2 パリ 2 ローマ 2 イスタンブール 2 モスクワ 3 タシケント 4 北京 2 ソウル',
'東京 4 ホノルル 4 ロサンゼルス 3 バンクーバー','ロサンゼルス 2 メキシコシティ 2 マイアミ 2 ニューヨーク','ロサンゼルス 2 シカゴ','メキシコシティ 3 リマ 3 ブエノスアイレス 2 リオデジャネイロ 3 リマ',
'リオデジャネイロ 4 ダカール 3 リスボン 2 パリ','ダカール 5 カイロ 2 イスタンブール','カイロ 3 ナイロビ 3 ケープタウン','ナイロビ 3 ドバイ 2 カイロ','ドバイ 2 デリー 2 タシケント','デリー 3 バンコク','北京 2 上海']){
 let r=row.split(' ');for(let i=0;i<r.length-1;i+=2)path(r[i],r[i+2],+r[i+1])
}
function distances(start){let d={[start]:0},q=[start];for(let id of q)for(let v of nodes[id].links)if(d[v]===undefined){d[v]=d[id]+1;q.push(v)}return d}
function routes(start,n){
 let res=new Map()
 function step(route,k){let v=route.at(-1),links=nodes[v].links
 if(!k){if(!res.has(v))res.set(v,[]);res.get(v).push(route);return}
 for(let next of links)if(next!==route.at(-2)||links.length===1)step([...route,next],k-1)}
 if(nodes[start]&&Number.isInteger(n)&&n>=1&&n<=6)step([start],n)
 return res
}
if(typeof module!=='undefined')module.exports={nodes,edges,cities,distances,routes,dx}

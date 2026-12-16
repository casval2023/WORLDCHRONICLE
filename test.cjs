const {nodes,cities,edges,distances,routes,dx}=require('./core.js'),ok=require('node:assert/strict')
let count=0
for(let id in nodes){
ok.equal(Object.keys(distances(id)).length,Object.keys(nodes).length)
for(let n=1;n<=6;n++){
let m=routes(id,n);ok(m.size)
for(let [to,paths] of m)for(let p of paths){count++;ok.equal(p.length,n+1);ok.equal(p.at(-1),to)
for(let i=1;i<p.length;i++){let prev=nodes[p[i-1]];ok(prev.links.includes(p[i]));if(i>=2&&prev.links.length>1)ok.notEqual(p[i],p[i-2])}
}}}
ok(routes('東京',2).has('大阪'));ok(!routes('東京',3).has('大阪'));ok(routes('札幌',4).has('バンクーバー'));ok(routes('ナイロビ',6).has('ナイロビ'));ok.equal(dx(-1900),100)
console.log(cities.length,Object.keys(nodes).length,count)

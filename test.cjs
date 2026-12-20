const {nodes,cities,edges,distances,routes,dx}=require('./core.js'),ok=require('node:assert/strict')
let count=0
for(let id in nodes){
ok.equal(Object.keys(distances(id)).length,Object.keys(nodes).length)
for(let n=1;n<=6;n++){
let m=routes(id,n);ok(m.size)
for(let [to,paths] of m)for(let p of paths){count++;ok.equal(p.length,n+1);ok.equal(p.at(-1),to)
for(let i=1;i<p.length;i++){let prev=nodes[p[i-1]];ok(prev.links.includes(p[i]));if(i>=2&&prev.links.length>1)ok.notEqual(p[i],p[i-2])}
}}}
ok(routes('東京',4).has('大阪'));ok(!routes('東京',3).has('大阪'));ok(routes('青森',2).has('函館')); ok(routes('札幌',4).has('稚内')); ok.equal(dx(-350),10); console.log(cities.length,Object.keys(nodes).length,count)
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path')
const {zone,nextCity,prizes,drawFactor,local}=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'economy.js'),'utf8')+'\n;({zone,nextCity,prizes,drawFactor,local})',{cities,nodes})
for(const city of cities){
 ok(zone[city])
 const hist=[...cities.filter(c=>c!==city).slice(0,3),cities.find(c=>c!==city&&zone[c]===zone[city]),city]
 const id=nextCity(hist,distances(city));ok(!hist.includes(id));ok.notEqual(zone[city],zone[id])
}
for(let n=1;n<=12;n++){
 for(const loss of [false,true]){
  const a=prizes(n,loss,'シドニー'),b=prizes((n-1+6)%12+1,loss,'東京')
  ok.deepEqual([...a],[...b])
 }
}
ok.equal(Math.min(...prizes(10,true,'東京')),-4000)
ok.equal(Math.max(...prizes(10,false,'シドニー')),2000)
ok.equal(Math.min(...prizes(10+99*12,true,'東京')),-400000)
ok.equal(drawFactor(true,.019),5);ok.equal(drawFactor(true,.02),2);ok.equal(drawFactor(true,.1),1)
console.log('destination and season checks OK')
for(const c of cities)for(let i=7;i<=12;i++){
 const m=routes(c,i);ok(m.size)
 for(const [t,paths] of m)for(const p of paths){ok.equal(p.length,i+1);ok.equal(p.at(-1),t)}
}
console.log('express OK')

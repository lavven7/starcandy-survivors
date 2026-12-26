const fs=require('fs'),assert=require('assert')
let s=fs.readFileSync('index.html','utf8')
const els={},ctx=new Proxy({},{get:()=>()=>{}})
global.Image=class{}
function el(){return {classList:{toggle(){}},style:{},children:[],set innerHTML(v){this.children=[]},setAttribute(){},blur(){},append(b){this.children.push(b)},getContext:()=>ctx}}
global.document={querySelectorAll:()=>Array.from({length:5},el),querySelector:k=>els[k]??=el(),createElement:el}
global.localStorage={getItem(k){return this[k]},setItem(k,v){this[k]=v}}
global.requestAnimationFrame=()=>{}
new Function('assert',s.split('<script>')[1].split('</script>')[0]+ `
const [idx,policy,count]=process.argv.slice(2).map(Number)
for(let i=0;i<count;i++){
 let seed=123456+i*711
 Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 chosen=i%5;selectLevel();choose(levels[idx]);start.onclick()
 let frame=0,peak=0,bl=0
 while(mode==='play'&&t<difficulty.time+650){
 if(frame++%15===0){
 let a=t*.91,dx=Math.cos(a),dy=Math.sin(a)
 if(policy===0)dx=dy=0
 if(policy>=2){
 let nearest=145
 for(let q of gems){let r=Math.hypot(q.x-x,q.y-y);if(r>148&&r<350&&r>nearest){dx=(q.x-x)/r;dy=(q.y-y)/r;break}}
 for(let q of [...foes,...rain]){
 let r=Math.hypot(q.x-x,q.y-y)||1,limit=q.b?180:110
 if(r<limit){let w=4*(limit-r)/limit;dx+=w*(x-q.x)/r;dy+=w*(y-q.y)/r}
 }
 }

 if(rage?.zone){dx=(rage.zone.x-x)/35;dy=(rage.zone.y-y)/35}
 if(rage?.stage===3&&rage.warning){dx=-rage.vy;dy=rage.vx}
 drag={dx:dx*35,dy:dy*35}
 }
 tick(1/60)
 if(boss&&!bl)bl=level
 if(mode==='level'){
 let choice=policy===3?0:policy!==5&&hp<difficulty.hp+(chosen===1?1:0)?2:policy===4?0:power<2||power<6&&rate<.24||rate<=.1?0:1
 advanceReward(.5);$('#info').children[choice].onclick();advanceReward(.7)
 }
 peak=Math.max(peak,foes.length)
 }
 console.log([idx,policy,i,chosen,mode,Math.round(t),level,hits,peak,bl,bl?Math.round(t-difficulty.time):0].join(','))
}
`)(assert)

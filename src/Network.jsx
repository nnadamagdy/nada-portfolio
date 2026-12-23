import React,{useEffect,useRef} from 'react'
// Neural-network background: nodes drift, link to neighbours and light up near the pointer
export default function Network(){
const ref=useRef(null)
useEffect(()=>{
const c=ref.current,x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches
let w,h,nodes=[],m={x:-999,y:-999},id
const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight
nodes=Array.from({length:Math.min(90,Math.floor(w*h/13000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:Math.random()*.4-.2,vy:Math.random()*.4-.2}));if(still)draw()}
const line=(a,b,max,col)=>{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<max){x.strokeStyle=`rgba(${col},${(1-d/max)*.5})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
function draw(){x.clearRect(0,0,w,h)
nodes.forEach((n,i)=>{if(!still){n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>w)n.vx*=-1;if(n.y<0||n.y>h)n.vy*=-1}
for(let j=i+1;j<nodes.length;j++)line(n,nodes[j],120,'155,107,255')
line(n,m,180,'61,123,255');x.fillStyle='#6f7dff';x.beginPath();x.arc(n.x,n.y,1.8,0,7);x.fill()})}
const loop=()=>{draw();id=requestAnimationFrame(loop)}
const move=e=>{m={x:e.clientX,y:e.clientY}}
size();if(!still)loop()
addEventListener('resize',size);addEventListener('pointermove',move);addEventListener('pointerdown',move)
return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);removeEventListener('pointermove',move);removeEventListener('pointerdown',move)}
},[])
return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none opacity-70"/>}

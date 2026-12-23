import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Menu,X,Mail,Github,Linkedin} from 'lucide-react'
import {links,projects,skills,leadership,events,certificates} from './data'
import Network from './Network'
import './index.css'
const nav=['About','Projects','Skills','Leadership','Certificates','Contact']
const Section=({id,title,children})=><section id={id} className="max-w-6xl mx-auto px-5 py-16 border-t border-white/10"><h2 className="text-3xl font-bold mb-8">{title}</h2>{children}</section>
const Btn=({href,children,solid})=><a href={href} {...(href.startsWith('http')?{target:'_blank',rel:'noreferrer'}:{})} className={'inline-flex items-center gap-2 rounded-full px-5 py-3 font-medium transition hover:-translate-y-0.5 '+(solid?'bg-gradient-to-r from-blue to-violet text-obsidian':'glass')}>{children}</a>
function App(){
const [open,setOpen]=useState(false),[zoom,setZoom]=useState(null)
return <>
<Network/>
<header className="sticky top-0 z-20 bg-obsidian/85 backdrop-blur border-b border-white/10">
<nav className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
<a href="#top" className="font-display font-bold text-lg">Nada Magdy</a>
<button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
<ul className={(open?'flex':'hidden')+' md:flex absolute md:static top-full inset-x-0 bg-obsidian md:bg-transparent flex-col md:flex-row gap-5 p-5 md:p-0 text-mist'}>
{nav.map(n=><li key={n}><a className="hover:text-white" href={'#'+n.toLowerCase()} onClick={()=>setOpen(false)}>{n}</a></li>)}</ul></nav></header>
<main id="top">
<div className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-[1.3fr_1fr] gap-10 items-center">
<div><h1 className="text-6xl md:text-8xl font-bold leading-none">Nada<br/>Magdy</h1>
<p className="mt-6 text-xl">AI student, aspiring AI engineer and frontend developer</p>
<p className="mt-3 text-mist max-w-xl">Third-level Artificial Intelligence student at Innovation University, Head of PR at GDG and Head of Organization at IEEE.</p>
<div className="mt-8 flex flex-wrap gap-3"><Btn solid href="#projects">View projects</Btn><Btn href="#contact">Contact me</Btn></div></div>
<div className="relative mx-auto w-full max-w-sm aspect-[4/5]">

<img src="./nada.jpg" alt="Nada Magdy" className="relative w-full h-full object-cover rounded-t-full rounded-b-3xl border border-violet/60"/></div></div>
<Section id="about" title="About me"><div className="grid md:grid-cols-2 gap-8 text-mist">
<p>I am passionate about artificial intelligence, machine learning, frontend development and emerging technologies. I enjoy building software projects and exploring how AI can solve real problems, and student leadership has strengthened my communication, teamwork and event management.</p>
<p><strong className="text-white">Innovation University</strong><br/>Faculty of Computers and Information Technology<br/>Department of Artificial Intelligence, Level 3<br/>2024 to 2028 (expected)</p></div></Section>
<Section id="projects" title="Projects"><div className="grid md:grid-cols-2 gap-6">{projects.map((p,i)=><article key={p.name} className={'glass rounded-3xl p-8 flex flex-col transition duration-300 hover:-translate-y-1 hover:border-blue '+(i===0?'md:col-span-2 bg-gradient-to-br from-blue/20 to-violet/20':'')}>
<h3 className={(i===0?'text-4xl':'text-2xl')+' font-bold'}>{p.name}</h3><p className="mt-2 text-violet">{p.kind}</p><p className="mt-4 text-mist max-w-2xl">{p.text}</p>
<ul className="mt-5 flex flex-wrap gap-2">{p.tags.map(t=><li key={t} className="glass rounded-full px-3 py-1 text-sm">{t}</li>)}</ul>
<div className="mt-auto pt-6 flex flex-wrap gap-3">{p.demo&&<Btn solid href={p.demo}>Live demo</Btn>}{p.github&&<Btn href={p.github}>View code</Btn>}{!p.demo&&!p.github&&<span className="text-sm text-mist">Links coming soon.</span>}</div></article>)}</div></Section>
<Section id="skills" title="Skills"><dl className="space-y-5">{Object.entries(skills).map(([k,v])=><div key={k} className="grid md:grid-cols-[14rem_1fr] gap-2"><dt className="font-display">{k}</dt><dd className="flex flex-wrap gap-2">{v.map(s=><span key={s} className="rounded-md bg-panel px-3 py-1 text-sm text-mist">{s}</span>)}</dd></div>)}</dl></Section>
<Section id="leadership" title="Leadership and activities"><div className="grid md:grid-cols-2 gap-6">{leadership.map(l=><article key={l.org} className="glass rounded-3xl p-7"><h3 className="text-2xl font-bold">{l.role}</h3><p className="text-blue mt-1">{l.org}</p><ul className="mt-4 list-disc pl-5 text-mist">{l.points.map(t=><li key={t}>{t}</li>)}</ul></article>)}</div>
<ul className="mt-10 divide-y divide-white/10">{events.map(([n,r])=><li key={n} className="py-4 grid md:grid-cols-2 gap-1"><span className="font-medium">{n}</span><span className="text-mist">{r}</span></li>)}</ul></Section>
<Section id="certificates" title="Certificates"><div className="grid sm:grid-cols-2 gap-6">{certificates.map(([f,t])=><button key={f} onClick={()=>setZoom(f)} className="group text-left"><figure><img loading="lazy" src={`./certs/${f}.jpg`} alt={t} className="rounded-xl w-full aspect-[4/3] object-contain bg-white transition group-hover:-translate-y-1"/><figcaption className="mt-3 text-mist">{t}</figcaption></figure></button>)}</div></Section>
<Section id="contact" title="Get in touch"><div className="flex flex-wrap gap-3"><Btn solid href={'mailto:'+links.email}><Mail size={18}/>{links.email}</Btn><Btn href={links.linkedin}><Linkedin size={18}/>LinkedIn</Btn><Btn href={links.github}><Github size={18}/>GitHub</Btn></div></Section>
{zoom&&<button autoFocus aria-label="Close certificate" onClick={()=>setZoom(null)} onKeyDown={e=>e.key==='Escape'&&setZoom(null)} className="fixed inset-0 z-30 bg-obsidian/95 p-4 flex items-center justify-center"><img src={`./certs/${zoom}.jpg`} alt="" className="max-w-full max-h-full"/></button>}</main><footer className="text-center text-mist text-sm py-8">© 2026 Nada Magdy</footer></>}
createRoot(document.getElementById('root')).render(<App/>)

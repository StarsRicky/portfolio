import { ArrowDown, ArrowUpRight, Award, Boxes, BrainCircuit, CodeXml, Computer, Github, Mail, Server, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile, skills } from './data/portfolio'
import { ProjectGrid, Tags } from './components/Projects'

function GitHubLink() {
  return profile.github
    ? <a className="action" href={profile.github} target="_blank" rel="noopener noreferrer"><Github />GitHub<ArrowUpRight /></a>
    : <Link to="/#github" className="action"><Github />GitHub<ArrowDown /></Link>
}

function Hero() {
  return (
    <section id="home" tabIndex={-1} className="hero">
      <div className="wrap hero-content grid items-center">
        <div className="intro">
          {profile.availability && <div className="available inline-flex items-center gap-2">{profile.availability}</div>}
          <h1>你好，我是 <span>{profile.name}</span><br />{profile.role}<i aria-hidden="true" /></h1>
          <p>{profile.intro}</p>
          <div className="flex flex-wrap gap-4">
            <Link className="action primary" to="/#projects">查看项目<ArrowDown /></Link>
            <GitHubLink />
            <Link className="action" to="/#contact"><Mail />联系我</Link>
          </div>
        </div>
        <div className="scene">
          <img className="island" src="/art/island.png" alt="漂浮在山林上方的草地小岛，上面有一台微笑的复古电脑、绿植和咖啡" width="504" height="432" />
          <i/><i/><i/><i/>
        </div>
      </div>
    </section>
  )
}

const icons = [CodeXml, Server, BrainCircuit, Boxes]

function TechStack() {
  return (
    <section id="tech" tabIndex={-1} className="wrap block-section">
      <h2 className="heading"><CodeXml />技术栈<small>TECH STACK</small></h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map(({ title, tools }, i) => {
          const Icon = icons[i]
          return <article className="panel skill" key={title}>
            <h3 className="flex items-center gap-3"><Icon />{title}</h3>
            <Tags tools={tools}/>
          </article>
        })}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" tabIndex={-1} className="wrap block-section">
      <h2 className="heading"><UserRound />关于我<small>ABOUT ME</small></h2>
      <div className="panel about grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-4">{profile.about.map(line => <p key={line}>{line}</p>)}</div>
        <ul className="space-y-4">{profile.awards.map(item => (
          <li key={item} className="flex items-center gap-3"><Award className="shrink-0"/>{item}</li>
        ))}</ul>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="wrap block-section">
      <h2 className="heading"><Mail />联系方式<small>CONTACT</small></h2>
      <div className="contacts grid gap-6 md:grid-cols-2">
        <div className="panel" id="github" tabIndex={-1}>
          <Github />GitHub
          {profile.github ? <a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github}<ArrowUpRight /></a> : <span>主页暂未公开</span>}
        </div>
        <div className="panel">
          <Mail />邮箱
          {profile.email ? <a href={'mailto:' + profile.email}>{profile.email}<ArrowUpRight /></a> : <span>邮箱暂未公开</span>}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return <footer><div className="wrap flex items-center justify-between gap-4">
    <span className="inline-flex items-center gap-2"><Computer size={18}/> © {new Date().getFullYear()} {profile.name}</span>
    <Link to="/#home">返回首页 ↑</Link>
  </div></footer>
}

export default function Home() {
  return <main><Hero /><ProjectGrid /><TechStack /><About /><Contact /></main>
}

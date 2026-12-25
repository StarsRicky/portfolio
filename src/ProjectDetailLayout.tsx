import { ArrowLeft, ArrowRight, Check, Network, Wrench, Lightbulb } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectArt, ProjectLinks, Tags } from './components/Projects'
import type { Project } from './data/portfolio'

function BackToProjects() {
  return <Link className="back inline-flex items-center gap-2" to="/#projects"><ArrowLeft size={18} />返回项目列表</Link>
}

export function ProjectDetailLayout({ project }: { project: Project }) {
  return (
    <main className="wrap detail" tabIndex={-1}>
      <BackToProjects />
      <article>
        <header className="panel detail-intro grid">
          <div>
            <h1>{project.name}</h1>
            <strong>{project.category}</strong>
            <p>{project.summary}</p>
            <div className="actions flex flex-wrap"><ProjectLinks project={project}/></div>
          </div>
          <ProjectArt project={project}/>
        </header>
        <div className="detail-pair grid gap-6 md:grid-cols-2">
          <section className="panel">
            <h2>要解决的问题</h2>
            <p>{project.problem}</p>
          </section>
          <section className="panel">
            <h2>核心功能</h2>
            <ul className="space-y-2">{project.features.map(item => (
              <li className="flex gap-2" key={item}><Check className="shrink-0 mt-1" size={18}/><p>{item}</p></li>
            ))}</ul>
          </section>
        </div>
        <section className="panel">
          <h2><Network />系统架构</h2>
          <ol className="architecture grid gap-10">
            {project.architecture.map(([title, body], i) => (
              <li key={title}>
                <h3>{title}</h3><p>{body}</p>
                {i < project.architecture.length - 1 && <ArrowRight aria-hidden="true"/>}
              </li>
            ))}
          </ol>
          <h3 className="mt-6 mb-3">技术栈</h3>
          <Tags tools={project.tools}/>
        </section>
        <section className="panel">
          <h2><Wrench />技术难点</h2><p>{project.challenge}</p>
          <h3 className="mt-5 mb-2">解决方案</h3><p>{project.solution}</p>
        </section>
        <section className="panel">
          <h2><Lightbulb />项目收获</h2>
          <p><strong className="mr-3">我的角色</strong>{project.role}</p>
          <p className="mt-4">{project.takeaway}</p>
        </section>
      </article>
      <BackToProjects />
    </main>
  )
}

export function NotFound() {
  return <main className="wrap missing grid place-items-center content-center gap-5 text-center" tabIndex={-1}>
    <img width="112" height="100" src="/art/logo.png" alt="" />
    <h1>404 · 页面未找到</h1>
    <p>这个地址没有对应的页面，你可以返回首页查看项目。</p>
    <Link className="action primary" to="/"><ArrowLeft />返回首页</Link>
  </main>
}

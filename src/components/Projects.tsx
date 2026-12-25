import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects, type Project } from '../data/portfolio'

export function Tags({ tools }: { tools: string[] }) {
  return <ul className="tags flex flex-wrap gap-2">{tools.map(item => <li key={item}>{item}</li>)}</ul>
}

export function ProjectArt({ project }: { project: Project }) {
  return (
    <div className="project-art grid place-items-center" style={{ backgroundColor: project.color }}>
      <img src={project.art} alt={project.alt} width="176" height="124" />
      <span className="status" data-online={!!project.live}>{project.live ? '已上线' : '待上线'}</span>
    </div>
  )
}

export function ProjectLinks({ project }: { project: Project }) {
  return <>
    {project.live
      ? <a className="action" href={project.live} target="_blank" rel="noopener noreferrer"><ExternalLink />在线体验</a>
      : <button className="action" disabled><ExternalLink />即将上线</button>}
    {project.repo
      ? <a className="action" href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={project.name + ' GitHub 仓库'}><Github />GitHub</a>
      : <button className="action" disabled title="仓库暂未公开" aria-label="GitHub 仓库暂未公开"><Github />GitHub</button>}
  </>
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="panel card flex flex-col">
      <ProjectArt project={project} />
      <div className="card-body flex grow flex-col">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <Tags tools={project.tools} />
        <div className="actions flex flex-wrap items-center">
          <Link to={'/projects/' + project.slug} className="action primary" aria-label={'查看详情 · ' + project.name}>查看详情<ArrowRight /></Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

export function ProjectGrid() {
  return (
    <section className="wrap block-section" id="projects" tabIndex={-1}>
      <h2 className="heading"><img src="/art/tiny-folder.png" width="36" height="30" alt=""/>精选项目<small>PROJECTS</small></h2>
      <div className="project-grid grid gap-6">
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  )
}

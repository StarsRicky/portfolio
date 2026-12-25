import { profile, projects, type Project } from './portfolio'

export const projectPages = projects.flatMap(project =>
  [project.slug, ...(project.aliases ?? [])].map(slug => ({
    path: '/projects/' + slug,
    project,
  })),
)

export function pageInfo(pathname: string, origin: string) {
  const path = pathname.replace(/\/+$/, '').replace(/\.html$/, '').toLowerCase() || '/'
  const project: Project | undefined = projectPages.find(page => page.path === path)?.project
  const name = project ? project.name + ' · ' + project.category
    : path === '/' ? profile.target + ' · 个人项目集' : '404 · 页面未找到'
  const title = name + ' | ' + profile.name
  const description = project?.summary ?? (path === '/' ? profile.intro : '页面未找到，请返回首页查看项目。')
  return {
    title,
    meta: {
      description,
      'og:title': title,
      'og:description': description,
      'og:type': 'website',
      'og:url': origin + (project ? '/projects/' + project.slug : path),
      'og:image': origin + (project?.art ?? '/art/island.png'),
    },
  }
}

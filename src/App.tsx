import { useLayoutEffect } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import Home, { Footer } from './Home'
import { pageInfo, projectPages } from './data/pages'
import { ProjectDetailLayout, NotFound } from './ProjectDetailLayout'

export default function App() {
  const location = useLocation()
  useLayoutEffect(() => {
    const origin = import.meta.env.VITE_SITE_URL || window.location.origin
    const page = pageInfo(location.pathname, new URL(origin).origin)
    document.title = page.title
    for (const [key, value] of Object.entries(page.meta)) {
      document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.setAttribute('content', value)
    }
  }, [location.pathname])

  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    } else {
      window.scrollTo(0, 0)
      document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
    }
  }, [location])

  return <>
    <Navbar key={location.key} />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      {projectPages.flatMap(({ path, project }) => [
        <Route key={path} path={path} element={<ProjectDetailLayout project={project} />} />,
        <Route key={path + '.html'} path={path + '.html'} element={<Navigate to={path} replace />} />,
      ])}
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </>
}

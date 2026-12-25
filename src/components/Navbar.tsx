import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/portfolio'

const nav = [
  ['home', '首页'], ['projects', '项目'], ['tech', '技术栈'],
  ['about', '关于我'], ['contact', '联系方式'],
]

function currentSection() {
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    const id = window.location.hash.slice(1)
    const top = document.getElementById(id)?.getBoundingClientRect().top
    if (top !== undefined && top >= 60 && top < window.innerHeight && id !== 'github') return id
    return 'contact'
  }
  return nav.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity)
    <= window.innerHeight * 0.35).at(-1)?.[0] ?? 'home'
}

export function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const [section, setSection] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  const active = pathname === '/' ? section : pathname.startsWith('/projects/') ? 'projects' : ''

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    if (pathname !== '/') return
    const update = () => setSection(currentSection())
    const id = requestAnimationFrame(update)
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return (
    <header className="topbar" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap flex items-center justify-between gap-3">
        <Link className="brand inline-flex items-center gap-3" to="/#home" onClick={() => setOpen(false)}>
          <img src="/art/logo.png" width="42" height="38" alt="" />{profile.name}
        </Link>
        <button ref={toggle} type="button" className="square menu-toggle ml-auto" aria-expanded={open}
          aria-label={open ? '收起导航' : '展开导航'} aria-controls="primary"
          onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="primary" aria-label="主导航" className={open ? 'expanded' : ''}>
          {nav.map(([id, title]) => (
            <Link key={id} to={'/#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>{title}</Link>
          ))}
        </nav>
        <button type="button" className="square" aria-label={dark ? '切换浅色模式' : '切换深色模式'}
          onClick={() => setDark(!dark)}>{dark ? <Sun size={21}/> : <Moon size={21}/>}</button>
      </div>
    </header>
  )
}

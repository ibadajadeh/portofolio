import { useCallback, useEffect, useState } from 'react'
import { projects as defaultProjects } from '../data/projects'
import { ProjectsContext } from './projectsStore'

const STORAGE_KEY = 'portfolio_projects_v1'

function readStoredProjects() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultProjects
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed
    return defaultProjects
  } catch {
    return defaultProjects
  }
}

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(readStoredProjects)

  // Persist changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
    } catch {
      // Ignore storage quota errors
    }
  }, [projects])

  // Real-time cross-tab synchronization
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setProjects(readStoredProjects())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const addProject = useCallback((project) => {
    setProjects((prev) => [project, ...prev])
  }, [])

  const removeProject = useCallback((id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const resetProjects = useCallback(() => {
    setProjects(defaultProjects)
  }, [])

  return (
    <ProjectsContext.Provider
      value={{ projects, addProject, removeProject, resetProjects }}
    >
      {children}
    </ProjectsContext.Provider>
  )
}

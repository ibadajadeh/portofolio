import { useCallback, useEffect, useRef, useState } from 'react'
import { projects as defaultProjects } from '../data/projects'
import { ProjectsContext } from './projectsStore'

const STORAGE_KEY = 'portfolio_projects_v2'
const SOURCE_SNAPSHOT = JSON.stringify(defaultProjects)

function readStoredProjects() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultProjects
    const parsed = JSON.parse(raw)
    if (
      parsed &&
      parsed.source === SOURCE_SNAPSHOT &&
      Array.isArray(parsed.items)
    ) {
      return parsed.items
    }
    return defaultProjects
  } catch {
    return defaultProjects
  }
}

async function persistProjectsToFile(nextProjects) {
  try {
    const res = await fetch('/__api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projects: nextProjects }),
    })
    if (!res.ok) return { synced: false }
    const data = await res.json()
    return { synced: Boolean(data?.ok) }
  } catch {
    return { synced: false }
  }
}

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(readStoredProjects)
  const [devSyncAvailable, setDevSyncAvailable] = useState(false)
  const [syncStatus, setSyncStatus] = useState('idle') // 'idle' | 'saving' | 'saved' | 'local-only'
  const projectsRef = useRef(projects)

  useEffect(() => {
    projectsRef.current = projects
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ source: SOURCE_SNAPSHOT, items: projects }),
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [projects])

  // Check if Vite dev file-sync middleware is active
  useEffect(() => {
    let active = true
    fetch('/__api/projects')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.devSync) {
          setDevSyncAvailable(true)
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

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

  const applyAndSync = useCallback(async (computeNext) => {
    const next = computeNext(projectsRef.current)
    projectsRef.current = next
    setProjects(next)
    setSyncStatus('saving')

    const { synced } = await persistProjectsToFile(next)
    if (synced) {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ source: JSON.stringify(next), items: next }),
        )
      } catch {
        // Ignore
      }
      setSyncStatus('saved')
    } else {
      setSyncStatus('local-only')
    }
  }, [])

  const addProject = useCallback(
    (project) => {
      applyAndSync((prev) => [project, ...prev])
    },
    [applyAndSync],
  )

  const removeProject = useCallback(
    (id) => {
      applyAndSync((prev) => prev.filter((p) => p.id !== id))
    },
    [applyAndSync],
  )

  const resetProjects = useCallback(() => {
    applyAndSync(() => defaultProjects)
  }, [applyAndSync])

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        addProject,
        removeProject,
        resetProjects,
        devSyncAvailable,
        syncStatus,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  )
}

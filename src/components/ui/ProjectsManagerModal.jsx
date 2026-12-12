import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Download, HardDrive, Trash2, X } from 'lucide-react'
import { useProjects } from '../../hooks/useProjects'
import { startLenis, stopLenis } from '../../utils/scroll'
import { EASE } from '../../utils/motion'
import ProjectForm from './ProjectForm'

function buildProjectsFileText(projects) {
  const entries = projects.map((p) => {
    const obj = {
      id: String(p.id ?? ''),
      title: String(p.title ?? ''),
      description: String(p.description ?? ''),
      image: String(p.image ?? ''),
      tech: Array.isArray(p.tech) ? p.tech.map(String) : [],
      github: String(p.github ?? ''),
      ...(p.live ? { live: String(p.live) } : {}),
      ...(p.accent ? { accent: String(p.accent) } : {}),
    }
    return `  ${JSON.stringify(obj, null, 2).replace(/\n/g, '\n  ')},`
  })
  return `export const projects = [\n${entries.join('\n')}\n]\n`
}

export default function ProjectsManagerModal({ open, onClose }) {
  const {
    projects,
    addProject,
    removeProject,
    devSyncAvailable,
    syncStatus,
  } = useProjects()

  useEffect(() => {
    if (!open) return undefined

    stopLenis()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    return () => {
      startLenis()
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const downloadProjectsFile = () => {
    const blob = new Blob([buildProjectsFileText(projects)], {
      type: 'application/javascript',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'projects.js'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="manager-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Project Manager"
        >
          <motion.div
            key="manager-dialog"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-line-strong bg-white shadow-card-hover"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-6 py-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-lg font-bold text-ink">
                    Quick Project Manager
                  </h3>
                  {devSyncAvailable ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary-tint px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                      <HardDrive className="size-3" />
                      Auto-save ke projects.js
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-white px-2.5 py-0.5 font-mono text-[10px] text-muted">
                      Session storage
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted">
                  {syncStatus === 'saved' && (
                    <span className="inline-flex items-center gap-1 font-medium text-primary">
                      <CheckCircle2 className="size-3.5" />
                      Perubahan langsung tersimpan ke src/data/projects.js
                    </span>
                  )}
                  {syncStatus === 'saving' && 'Menyimpan ke src/data/projects.js…'}
                  {syncStatus === 'local-only' &&
                    'Tersimpan di browser. Gunakan Download projects.js jika tidak sedang menjalankan npm run dev.'}
                  {syncStatus === 'idle' &&
                    'Tambah atau hapus proyek di bawah — shortcut: Alt + P'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={downloadProjectsFile}
                  title="Download file projects.js"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-white px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  <Download className="size-3.5" />
                  <span className="hidden sm:inline">projects.js</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close manager"
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white text-ink transition-colors hover:border-ink"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="mb-3 font-mono text-[10px] font-semibold tracking-widest text-primary uppercase">
                  + Tambah Project Baru
                </p>
                <ProjectForm onAdd={addProject} />
              </div>

              {/* Existing Projects List */}
              <div className="mt-6">
                <p className="mb-3 font-mono text-[10px] font-semibold tracking-widest text-muted uppercase">
                  Daftar Project ({projects.length})
                </p>

                <div className="flex flex-col gap-2.5">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-3 transition-colors hover:border-line-strong"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="size-12 shrink-0 rounded-xl border border-line bg-surface-alt object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-bold text-ink">
                            {p.title}
                          </p>
                          <p className="truncate text-xs text-muted">
                            {p.tech?.join(' · ')}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeProject(p.id)}
                        aria-label={`Hapus ${p.title}`}
                        className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

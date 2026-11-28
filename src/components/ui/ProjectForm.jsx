import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, FolderGit2, Image as ImageIcon, Plus, Tag, Type, X } from 'lucide-react'
import { EASE } from '../../utils/motion'
import Button from './Button'
import BrandIcon from './BrandIcon'

const inputClass =
  'w-full rounded-2xl border border-white/12 bg-white/6 px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors duration-300 focus:border-primary-light/60 focus:bg-white/8 focus:outline-none'

const emptyForm = {
  title: '',
  github: '',
  tech: '',
  image: '',
}

export default function ProjectForm({ onAdd, initial }) {
  const [form, setForm] = useState(initial ?? emptyForm)
  const [techList, setTechList] = useState(initial?.tech ?? [])
  const [techInput, setTechInput] = useState('')
  const [added, setAdded] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const addTech = () => {
    const value = techInput.trim()
    if (value && !techList.includes(value)) {
      setTechList((prev) => [...prev, value])
      setTechInput('')
    }
  }

  const removeTech = (t) => setTechList((prev) => prev.filter((x) => x !== t))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.github.trim() || !form.image.trim()) return

    onAdd({
      id: form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: form.title.trim(),
      github: form.github.trim(),
      image: form.image.trim(),
      tech: techList,
    })

    setForm(emptyForm)
    setTechList([])
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2200)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="mt-8 flex flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="project-title" className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60">
            <Type className="size-3.5" />
            Title
          </label>
          <input
            id="project-title"
            type="text"
            required
            value={form.title}
            onChange={set('title')}
            placeholder="Project name"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="project-image" className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60">
            <ImageIcon className="size-3.5" />
            Photo / Image
          </label>
          <input
            id="project-image"
            type="text"
            required
            value={form.image}
            onChange={set('image')}
            placeholder="/projects/my-project.png or https://…"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="project-github" className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60">
          <BrandIcon name="github" className="size-3.5" />
          GitHub link
        </label>
        <input
          id="project-github"
          type="url"
          required
          value={form.github}
          onChange={set('github')}
          placeholder="https://github.com/username/repo"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60">
          <Tag className="size-3.5" />
          Tech stack
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addTech()
              }
            }}
            placeholder="React, Tailwind, Node…"
            className={inputClass}
          />
          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={addTech}
            aria-label="Add tech"
            className="shrink-0"
          >
            <Plus className="size-4" />
          </Button>
        </div>
        {techList.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {techList.map((t) => (
              <span
                key={t}
                className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white/85"
              >
                {t}
                <button
                  type="button"
                  onClick={() => removeTech(t)}
                  aria-label={`Remove ${t}`}
                  className="text-white/40 transition-colors hover:text-white"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center gap-4">
        <Button type="submit" className="self-start">
          <FolderGit2 className="size-4" />
          {initial ? 'Update Project' : 'Add Project'}
        </Button>

        {added && (
          <motion.span
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400"
          >
            <Check className="size-4" />
            Project added
          </motion.span>
        )}
      </div>
    </motion.form>
  )
}

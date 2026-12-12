import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlignLeft,
  Check,
  FolderGit2,
  Globe,
  Image as ImageIcon,
  Plus,
  Tag,
  Type,
  Upload,
  X,
} from 'lucide-react'
import { EASE } from '../../utils/motion'
import Button from './Button'
import BrandIcon from './BrandIcon'

const inputClass =
  'w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-sm text-ink placeholder:text-faint transition-colors duration-200 focus:border-primary focus:outline-none'

const emptyForm = {
  title: '',
  description: '',
  github: '',
  live: '',
  image: '',
}

export default function ProjectForm({ onAdd, initial }) {
  const [form, setForm] = useState(initial ?? emptyForm)
  const [techList, setTechList] = useState(initial?.tech ?? [])
  const [techInput, setTechInput] = useState('')
  const [added, setAdded] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef(null)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const addTech = () => {
    const value = techInput.trim()
    if (value && !techList.includes(value)) {
      setTechList((prev) => [...prev, value])
      setTechInput('')
    }
  }

  const removeTech = (t) => setTechList((prev) => prev.filter((x) => x !== t))

  const handleImagePick = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const reader = new FileReader()
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : ''
      if (!dataUrl) {
        setUploading(false)
        return
      }
      try {
        const res = await fetch('/__api/upload-project-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name, dataUrl }),
        })
        if (res.ok) {
          const data = await res.json()
          if (data?.path) {
            setForm((f) => ({ ...f, image: data.path }))
            setUploading(false)
            return
          }
        }
      } catch {
        // Fallback to dataUrl if not running Vite dev server
      }
      setForm((f) => ({ ...f, image: dataUrl }))
      setUploading(false)
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.github.trim() || !form.image.trim()) return

    const slug = form.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    onAdd({
      id: `${slug || 'project'}-${Date.now()}`,
      title: form.title.trim(),
      description:
        form.description.trim() ||
        'A web application built with modern tools and clean architecture.',
      github: form.github.trim(),
      live: form.live.trim() || undefined,
      image: form.image.trim(),
      tech: techList,
    })

    setForm(emptyForm)
    setTechList([])
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2400)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="project-title" className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
            <Type className="size-3.5 text-primary" />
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

        <div className="flex flex-col gap-1.5">
          <label htmlFor="project-image" className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
            <ImageIcon className="size-3.5 text-primary" />
            Photo / Image
          </label>
          <div className="flex gap-2">
            <input
              id="project-image"
              type="text"
              required
              value={form.image}
              onChange={set('image')}
              placeholder="/projects/my-project.png or upload →"
              className={inputClass}
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleImagePick}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              title="Upload image file to public/projects"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-line-strong bg-white px-3.5 text-xs font-medium text-ink transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
            >
              <Upload className="size-3.5" />
              <span>{uploading ? '...' : 'Upload'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="project-description" className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
          <AlignLeft className="size-3.5 text-primary" />
          Description
        </label>
        <textarea
          id="project-description"
          rows={2}
          value={form.description}
          onChange={set('description')}
          placeholder="Short description of what this project does…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="project-github" className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
            <BrandIcon name="github" className="size-3.5 text-primary" />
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

        <div className="flex flex-col gap-1.5">
          <label htmlFor="project-live" className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
            <Globe className="size-3.5 text-primary" />
            Live URL (Optional)
          </label>
          <input
            id="project-live"
            type="url"
            value={form.live}
            onChange={set('live')}
            placeholder="https://my-project.dev"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
          <Tag className="size-3.5 text-primary" />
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
            placeholder="React, Tailwind, Laravel…"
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
          <div className="mt-1 flex flex-wrap gap-1.5">
            {techList.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink"
              >
                {t}
                <button
                  type="button"
                  onClick={() => removeTech(t)}
                  aria-label={`Remove ${t}`}
                  className="cursor-pointer text-muted transition-colors hover:text-ink"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-4">
        <Button type="submit" className="self-start">
          <FolderGit2 className="size-4" />
          {initial ? 'Update Project' : 'Save to Projects'}
        </Button>

        {added && (
          <motion.span
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary"
          >
            <Check className="size-4" />
            Project saved!
          </motion.span>
        )}
      </div>
    </motion.form>
  )
}

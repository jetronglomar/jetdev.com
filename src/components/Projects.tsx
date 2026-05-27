import { useState } from 'react'
import type { Project } from '../data/projects'
import { corporateProjects, personalProjects } from '../data/projects'
import Gallery from './Gallery'

export default function Projects() {
  const [galleryProject, setGalleryProject] = useState<Project | null>(null)
  const [galleryIndex, setGalleryIndex] = useState(0)

  const openGallery = (project: Project, index = 0) => {
    setGalleryProject(project)
    setGalleryIndex(index)
  }

  const closeGallery = () => setGalleryProject(null)

  return (
    <section className="projects" id="projects">
      <div className="projects__section">
        <h2 className="section-title">Corporate Projects</h2>
        <div className="projects__grid">
          {corporateProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onThumbnailClick={() => openGallery(project)}
            />
          ))}
        </div>
      </div>

      <div className="projects__section" id="personal-projects">
        <h2 className="section-title">Personal Projects</h2>
        <div className="projects__grid">
          {personalProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onThumbnailClick={() => openGallery(project)}
            />
          ))}
        </div>
        {personalProjects.length === 0 && (
          <p className="projects__empty">Coming soon...</p>
        )}
      </div>

      {galleryProject && (
        <Gallery
          title={galleryProject.title}
          images={galleryProject.images}
          currentIndex={galleryIndex}
          onClose={closeGallery}
          onPrev={() => setGalleryIndex((i) => Math.max(0, i - 1))}
          onNext={() =>
            setGalleryIndex((i) =>
              Math.min(galleryProject.images.length - 1, i + 1)
            )
          }
        />
      )}
    </section>
  )
}

function ProjectCard({
  project,
  onThumbnailClick,
}: {
  project: Project
  onThumbnailClick: () => void
}) {
  const handleThumbnailClick = () => {
    if (project.liveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer')
    } else {
      onThumbnailClick()
    }
  }

  return (
    <article className="project-card">
      <button
        type="button"
        className="project-card__thumbnail"
        onClick={handleThumbnailClick}
        aria-label={project.liveUrl ? `Open ${project.title} live demo` : `View ${project.title} gallery`}
      >
        <img src={project.thumbnail} alt={project.title} loading="lazy" />
        <span className="project-card__view-hint">{project.liveUrl ? 'View demo' : 'View gallery'}</span>
      </button>
      <div className="project-card__info">
        <h3 className="project-card__title">{project.title}</h3>
        <div className="project-card__content">
          <div className="project-card__block">
            <span className="project-card__label">Problem</span>
            <p>{project.problem}</p>
          </div>
          <div className="project-card__block">
            <span className="project-card__label">Solution</span>
            <p>{project.solution}</p>
          </div>
        </div>
        <div className="project-card__stack">
          {project.tech.map((t) => (
            <span key={t} className="project-card__tech">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

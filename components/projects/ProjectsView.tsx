'use client'

import PageHeader from '@/components/layout/PageHeader'
import ProjectGrid from '@/components/projects/ProjectGrid'
import { useLang, getAllProjects } from '@/lib/i18n'

export default function ProjectsView() {
  const { t, lang } = useLang()
  const projects = getAllProjects(lang)

  return (
    <div className="min-h-screen pb-20">
      <PageHeader title={t.projectsPage.title} subtitle={t.projectsPage.subtitle} />

      <div className="px-6 pt-8">
        <div className="max-w-6xl mx-auto">
          <ProjectGrid projects={projects} />
        </div>
      </div>
    </div>
  )
}

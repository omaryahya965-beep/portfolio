import { notFound } from "next/navigation"
import { CaseStudy } from "@/components/views/case-study"
import { getProject, projects } from "@/content/projects"
import { projectMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug)
  return project ? projectMetadata(project, "ar") : {}
}

export default async function Page({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  return <CaseStudy project={project} locale="ar" />
}

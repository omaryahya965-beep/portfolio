import type { Project } from "../types"
import { raqeeb } from "./raqeeb"
import { saleem } from "./saleem"
import { school } from "./school-management"
import { medsim } from "./medsim-ai"
import { wasel } from "./wasel"

/** Order here is the order on the site. */
export const projects: Project[] = [raqeeb, saleem, school, medsim, wasel]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return {
    previous: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  }
}
export { archive } from "./archive"

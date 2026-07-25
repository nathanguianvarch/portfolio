import { getProjects } from "@/lib/github-projects";
import { ProjectsGrid } from "@/components/sections/projects";

/** Server wrapper: the list comes from the GitHub API, the grid is client-side. */
export async function Projects() {
  const projects = await getProjects();
  return <ProjectsGrid projects={projects} />;
}

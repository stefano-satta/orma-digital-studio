import { getProject } from "@/content/portfolio";
import { ProjectPage } from "@/components/featured/portfolio/ProjectPage";
import { projectMetadata } from "@/components/featured/portfolio/projectSeo";

const project = getProject("rural-sardinian-retreat");

export const metadata = projectMetadata(project);

export default function Page() {
  return <ProjectPage project={project} />;
}

import { createFileRoute } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/site/ProjectDetail";

export const Route = createFileRoute("/work/$projectId")({
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { projectId } = Route.useParams();
  return <ProjectDetail projectId={projectId} />;
}

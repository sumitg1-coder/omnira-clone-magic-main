import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/work/$projectId")({
  beforeLoad: () => {
    throw redirect({ to: "/work" });
  },
  component: () => null,
});

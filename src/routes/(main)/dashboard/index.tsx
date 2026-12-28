import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/(main)/dashboard/")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/default", statusCode: 308, replace: true, search: true });
  },
});

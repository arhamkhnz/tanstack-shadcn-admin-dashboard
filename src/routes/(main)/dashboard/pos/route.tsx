import { createFileRoute } from "@tanstack/react-router";

import { Register } from "./-components/register";

export const Route = createFileRoute("/(main)/dashboard/pos")({
  head: () => ({
    meta: [
      { title: "Point of Sale Dashboard with shadcn/ui" },
      {
        name: "description",
        content:
          "Browse products, manage held orders, and preview retail checkout with card, cash, and split payments.",
      },
    ],
    links: [{ rel: "canonical", href: "/dashboard/pos" }],
  }),
  component: Page,
});

function Page() {
  return (
    <div
      data-content-padding="false"
      className="@container h-[calc(100dvh-var(--dashboard-header-height))] p-4 tabular-nums md:p-6"
    >
      <div className="flex h-full flex-col gap-3">
        <Register />
      </div>
    </div>
  );
}

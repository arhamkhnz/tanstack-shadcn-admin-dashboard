const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Studio Admin",
  repository: "https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard",
  // Set to false to disable screen guides globally. The dashboard header keeps the Editions menu.
  showScreenGuide: true as boolean,
  copyright: `© ${currentYear}, Studio Admin.`,
  meta: {
    title: "Studio Admin - Modern TanStack Start Dashboard Starter Template",
    description:
      "Studio Admin is a modern, open-source dashboard starter template built with TanStack Start, Tailwind CSS v4, and shadcn/ui. Perfect for SaaS apps, admin panels, and internal tools—fully customizable and production-ready.",
  },
};

import { createFileRoute } from "@tanstack/react-router";

import { SidebarProvider } from "@/components/ui/sidebar";
import { getValueFromCookie } from "@/server/server-actions";

import { mails } from "./-components/data";
import { MailComponent } from "./-components/mail";
import { formatMailDates } from "./-components/mail-dates";
import { getMailLayout, MAIL_LAYOUT_COOKIE } from "./-components/mail-layout-config";
import { MailSidebar } from "./-components/mail-sidebar";

export const Route = createFileRoute("/(main)/mail")({
  loader: async () => {
    const layoutCookie = await getValueFromCookie(MAIL_LAYOUT_COOKIE);

    // Share one snapshot across SSR and hydration without serializing the messages and attachment icons.
    const now = new Date();
    return {
      defaultLayout: getMailLayout(layoutCookie),
      dates: mails.map(({ receivedAt }) => ({ receivedAt, ...formatMailDates(receivedAt, now) })),
    };
  },
  component: Page,
});

function Page() {
  const { defaultLayout, dates } = Route.useLoaderData();
  const messages = mails.map((mail, index) => ({ ...mail, ...dates[index] }));

  return (
    <div className="relative h-full">
      <SidebarProvider className="h-full min-h-0">
        <MailSidebar />
        <div className="size-full">
          <div className="h-dvh min-h-0 overflow-hidden">
            <MailComponent mails={messages} defaultLayout={defaultLayout} />
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}

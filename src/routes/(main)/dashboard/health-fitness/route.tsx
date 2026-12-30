import { createFileRoute } from "@tanstack/react-router";

import { format, parseISO } from "date-fns";

import { Empty, EmptyDescription } from "@/components/ui/empty";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { DailyGoals } from "./-components/daily-goals";
import { EnergyBalance } from "./-components/energy-balance";
import { HeartRate } from "./-components/heart-rate";
import { KpiStrip } from "./-components/kpi-strip";
import { Nutrition } from "./-components/nutrition";
import { SleepStages } from "./-components/sleep-stages";
import { WorkoutToolbar } from "./-components/workout-toolbar";

export const Route = createFileRoute("/(main)/dashboard/health-fitness")({
  loader: () => format(new Date(), "yyyy-MM-dd"),
  component: Page,
});

function Page() {
  const date = Route.useLoaderData();

  return (
    <div className="@container/main flex min-h-full flex-col gap-4">
      <header className="flex flex-col gap-5 @2xl:flex-row @2xl:items-center @2xl:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl leading-none tracking-tighter">Good Afternoon, Arham</h1>
          <p className="text-muted-foreground text-sm @lg:text-base">{format(parseISO(date), "EEEE, MMMM d")}</p>
        </div>

        <DailyGoals />
      </header>

      <Tabs defaultValue="overview" className="flex-1 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList aria-label="Health and fitness" className="max-w-full justify-start gap-1 overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="sleep">Sleep</TabsTrigger>
            <TabsTrigger value="workouts">Workouts</TabsTrigger>
          </TabsList>

          <WorkoutToolbar today={date} />
        </div>

        <TabsContent value="overview" className="grid grid-cols-1 gap-4 @2xl:grid-cols-12">
          <KpiStrip />
          <div className="col-span-full min-w-0 @4xl:col-span-8">
            <HeartRate date={date} />
          </div>
          <div className="col-span-full min-w-0 @4xl:col-span-8">
            <EnergyBalance date={date} />
          </div>
          <Nutrition />
          <div className="col-span-full min-w-0">
            <SleepStages />
          </div>
        </TabsContent>

        {["Activity", "Sleep", "Workouts"].map((label) => (
          <TabsContent key={label} value={label.toLowerCase()} className="flex">
            <Empty className="border p-4">
              <EmptyDescription>{label} view coming soon.</EmptyDescription>
            </Empty>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

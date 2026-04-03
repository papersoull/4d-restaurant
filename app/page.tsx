import dynamic from "next/dynamic";
import { LeftPanel, RightPanel } from "@/components/MenuPanels";

const FoodViewer = dynamic(() => import("@/components/FoodViewer").then((m) => m.FoodViewer), {
  ssr: false,
  loading: () => <div className="h-[62vh] animate-pulse rounded-2xl bg-zinc-900 sm:h-[78vh]" />
});

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#252525_0%,_#080808_45%,_#000_100%)] p-4 sm:p-6">
      <header className="mx-auto mb-4 max-w-7xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">3D Food Menu Experience</h1>
        <p className="mt-1 text-sm text-zinc-400">Interactive gourmet menu with spotlight rendering and ingredient insights.</p>
      </header>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 lg:grid-cols-[260px_minmax(0,1fr)_320px]">
        <LeftPanel />
        <FoodViewer />
        <RightPanel />
      </section>
    </main>
  );
}

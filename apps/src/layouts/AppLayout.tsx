import { Outlet } from "react-router";
import { ActivityBar } from "../components/activitybar/page";

export function AppLayout() {
  return (
    <div className="flex w-full h-screen overflow-hidden">
      <ActivityBar />

      <main className="flex-1 min-w-0 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
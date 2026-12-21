import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCurrentUser } from "@/hooks/auth/useCurrentUser";

export function AppShell() {
  const { profile, isPending, isError, refetch } = useCurrentUser();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setDrawerOpen(false), [pathname]);
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <div className="min-h-screen bg-ivory lg:pl-56">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 border-r border-mist bg-surface lg:block">
        <Sidebar />
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-64 bg-surface shadow-xl">
            <Sidebar />
          </aside>
        </div>
      )}

      <div className="flex min-h-screen flex-col">
        <Topbar onMenuClick={() => setDrawerOpen(true)} />
        <main className="flex-1 px-5 py-8 sm:px-10">
          <div className="mx-auto w-full max-w-[1136px]">
            {isPending && <Skeleton className="h-[560px]" />}
            {isError && !profile && (
              <Card role="alert" className="text-center">
                <p className="text-ink">We couldn't load your profile.</p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-4 rounded-xl border border-mist px-4 py-2 text-sm font-medium text-primary hover:bg-ivory"
                >
                  Try again
                </button>
              </Card>
            )}
            {/* key: if the currency ever changes, the page remounts and reformats */}
            {profile && <Outlet key={profile.currency} />}
          </div>
        </main>
      </div>
    </div>
  );
}

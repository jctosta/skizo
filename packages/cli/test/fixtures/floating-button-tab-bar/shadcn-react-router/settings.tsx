import { AppSidebar } from "./app-sidebar"
import { AppTabBar } from "./app-tab-bar"

export function SettingsScreen() {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-muted/50 p-2 md:flex">
        <AppSidebar current="settings" />
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-6">
        <header className="mb-6 grid gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        </header>
        <div className="flex flex-col gap-4">
          <p className="text-sm">Nothing to set yet</p>
        </div>
        <div className="h-16 shrink-0 md:hidden">
          <AppTabBar current="settings" />
        </div>
      </main>
    </div>
  )
}

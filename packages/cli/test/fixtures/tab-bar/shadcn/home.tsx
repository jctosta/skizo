import { AppTabBar } from "./app-tab-bar"

export function HomeScreen() {
  return (
    <main className="min-h-screen p-4 md:p-6">
      <header className="mb-6 grid gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Home</h1>
      </header>
      <div className="flex flex-col gap-4">
        <p className="text-sm">Good morning</p>
      </div>
      <div className="h-16 shrink-0">
        <AppTabBar current="home" />
      </div>
    </main>
  )
}

import { AppTabBar } from "./app-tab-bar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SearchScreen() {
  return (
    <main className="min-h-screen p-4 md:p-6">
      <header className="mb-6 grid gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Search</h1>
      </header>
      <div className="flex flex-col gap-4">
        <div className="grid gap-2">
          <Label htmlFor="search">Search</Label>
          <Input id="search" type="search" placeholder="Find a place" />
        </div>
      </div>
      <div className="h-16 shrink-0">
        <AppTabBar current="search" />
      </div>
    </main>
  )
}

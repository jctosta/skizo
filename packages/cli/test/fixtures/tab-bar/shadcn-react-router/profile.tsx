import { AppTabBar } from "./app-tab-bar"
import { Button } from "@/components/ui/button"
import { Link } from "react-router"

export function ProfileScreen() {
  return (
    <main className="min-h-screen p-4 md:p-6">
      <header className="mb-6 grid gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
      </header>
      <div className="flex flex-col gap-4">
        <Button variant="outline" asChild>
          <Link to="/sign-in">Sign out</Link>
        </Button>
      </div>
      <div className="h-16 shrink-0">
        <AppTabBar current="profile" />
      </div>
    </main>
  )
}

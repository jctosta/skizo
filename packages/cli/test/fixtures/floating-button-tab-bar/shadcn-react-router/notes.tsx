import { AppSidebar } from "./app-sidebar"
import { AppTabBar } from "./app-tab-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PlusIcon } from "lucide-react"
import { Link } from "react-router"

export function NotesScreen() {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-muted/50 p-2 md:flex">
        <AppSidebar current="notes" />
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-6">
        <header className="mb-6 grid gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Notes</h1>
        </header>
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Groceries</CardTitle>
            </CardHeader>
            <CardContent>
              <Button asChild className="fixed right-4 z-40 shadow-lg bottom-20 md:bottom-4">
                <Link to="/settings">
                  <PlusIcon />
                  Add
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="h-16 shrink-0 md:hidden">
          <AppTabBar current="notes" />
        </div>
      </main>
    </div>
  )
}

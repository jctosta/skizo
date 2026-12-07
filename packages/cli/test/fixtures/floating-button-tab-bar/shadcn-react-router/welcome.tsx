import { Button } from "@/components/ui/button"
import { ArrowRightIcon } from "lucide-react"
import { Link } from "react-router"

export function WelcomeScreen() {
  return (
    <main className="min-h-screen p-4 md:p-6">
      <header className="mb-6 grid gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome</h1>
      </header>
      <div className="flex flex-col gap-4">
        <Button asChild className="fixed right-4 z-40 shadow-lg bottom-4">
          <Link to="/notes">
            <ArrowRightIcon />
            Start
          </Link>
        </Button>
      </div>
    </main>
  )
}

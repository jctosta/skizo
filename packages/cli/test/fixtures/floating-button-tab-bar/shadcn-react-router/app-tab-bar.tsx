import { NotebookIcon, SettingsIcon } from "lucide-react"
import { Link } from "react-router"

export function AppTabBar({ current }: { current: string }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t bg-background">
      <Link to="/notes" aria-current={current === "notes" ? "page" : undefined} className="flex flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground">
        <NotebookIcon className="size-5 shrink-0" />
        Notes
      </Link>
      <Link to="/settings" aria-current={current === "settings" ? "page" : undefined} className="flex flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground">
        <SettingsIcon className="size-5 shrink-0" />
        Settings
      </Link>
    </nav>
  )
}

import { NotebookIcon, SettingsIcon } from "lucide-react"
import { Link } from "react-router"

export function AppSidebar({ current }: { current: string }) {
  return (
    <nav className="flex flex-col gap-1">
      <Link to="/notes" aria-current={current === "notes" ? "page" : undefined} className="flex h-8 items-center gap-2 rounded-md px-2 text-sm hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground">
        <NotebookIcon className="size-4 shrink-0" />
        Notes
      </Link>
      <Link to="/settings" aria-current={current === "settings" ? "page" : undefined} className="flex h-8 items-center gap-2 rounded-md px-2 text-sm hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground">
        <SettingsIcon className="size-4 shrink-0" />
        Settings
      </Link>
    </nav>
  )
}

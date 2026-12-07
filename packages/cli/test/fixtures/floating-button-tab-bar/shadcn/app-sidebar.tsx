import { NotebookIcon, SettingsIcon } from "lucide-react"

export function AppSidebar({ current }: { current: string }) {
  return (
    <nav className="flex flex-col gap-1">
      <a href="/notes" aria-current={current === "notes" ? "page" : undefined} className="flex h-8 items-center gap-2 rounded-md px-2 text-sm hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground">
        <NotebookIcon className="size-4 shrink-0" />
        Notes
      </a>
      <a href="/settings" aria-current={current === "settings" ? "page" : undefined} className="flex h-8 items-center gap-2 rounded-md px-2 text-sm hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground">
        <SettingsIcon className="size-4 shrink-0" />
        Settings
      </a>
    </nav>
  )
}

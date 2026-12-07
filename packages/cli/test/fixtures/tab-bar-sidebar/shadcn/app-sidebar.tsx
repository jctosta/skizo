import { ArchiveIcon, InboxIcon } from "lucide-react"

export function AppSidebar({ current }: { current: string }) {
  return (
    <nav className="flex flex-col gap-1">
      <a href="/inbox" aria-current={current === "inbox" ? "page" : undefined} className="flex h-8 items-center gap-2 rounded-md px-2 text-sm hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground">
        <InboxIcon className="size-4 shrink-0" />
        Inbox
      </a>
      <a href="/archive" aria-current={current === "archive" ? "page" : undefined} className="flex h-8 items-center gap-2 rounded-md px-2 text-sm hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground">
        <ArchiveIcon className="size-4 shrink-0" />
        Archive
      </a>
    </nav>
  )
}

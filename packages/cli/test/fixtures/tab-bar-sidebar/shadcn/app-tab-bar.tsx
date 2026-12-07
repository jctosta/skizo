import { ArchiveIcon, InboxIcon } from "lucide-react"

export function AppTabBar({ current }: { current: string }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t bg-background">
      <a href="/inbox" aria-current={current === "inbox" ? "page" : undefined} className="flex flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground">
        <InboxIcon className="size-5 shrink-0" />
        Inbox
      </a>
      <a href="/archive" aria-current={current === "archive" ? "page" : undefined} className="flex flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground">
        <ArchiveIcon className="size-5 shrink-0" />
        Archive
      </a>
    </nav>
  )
}

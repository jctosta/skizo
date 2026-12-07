import { HouseIcon, SearchIcon, UserIcon } from "lucide-react"
import { Link } from "react-router"

export function AppTabBar({ current }: { current: string }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t bg-background">
      <Link to="/home" aria-current={current === "home" ? "page" : undefined} className="flex flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground">
        <HouseIcon className="size-5 shrink-0" />
        Home
      </Link>
      <Link to="/search" aria-current={current === "search" ? "page" : undefined} className="flex flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground">
        <SearchIcon className="size-5 shrink-0" />
        Search
      </Link>
      <Link to="/profile" aria-current={current === "profile" ? "page" : undefined} className="flex flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground">
        <UserIcon className="size-5 shrink-0" />
        Profile
      </Link>
    </nav>
  )
}

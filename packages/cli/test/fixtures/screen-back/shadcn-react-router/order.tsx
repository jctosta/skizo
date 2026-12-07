import { AppSidebar } from "./app-sidebar"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ArrowLeftIcon, MenuIcon } from "lucide-react"
import { Link } from "react-router"

export function OrderScreen() {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-muted/50 p-2 md:flex">
        <AppSidebar current="order" />
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-6">
        <header className="mb-6 grid gap-1 grid-cols-[1fr_auto] gap-x-4">
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <MenuIcon />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" aria-describedby={undefined}>
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="grid flex-1 auto-rows-min gap-4 px-4">
                  <AppSidebar current="order" />
                </div>
              </SheetContent>
            </Sheet>
            <Button variant="ghost" size="icon" asChild>
              <Link to="/orders">
                <ArrowLeftIcon />
                <span className="sr-only">Back</span>
              </Link>
            </Button>
            <h1 className="text-2xl font-semibold tracking-tight">Order #1042</h1>
          </div>
          <p className="text-sm text-muted-foreground">Placed on 2 November</p>
          <div className="col-start-2 row-span-2 row-start-1 flex items-center gap-2 self-start justify-self-end">
            <Button variant="outline">Refund</Button>
          </div>
        </header>
        <div className="flex flex-col gap-4">
          <p className="text-sm">Paid with a card ending in 4242.</p>
        </div>
      </main>
    </div>
  )
}

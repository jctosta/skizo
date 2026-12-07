import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { FunnelIcon } from "lucide-react"
import { useState } from "react"

export function OrdersScreen() {
  const [filtersOpen, setFiltersOpen] = useState(false)
  return (
    <main className="min-h-screen p-4 md:p-6">
      <header className="mb-6 grid gap-1 grid-cols-[1fr_auto] gap-x-4">
        <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
        <div className="col-start-2 row-span-2 row-start-1 flex items-center gap-2 self-start justify-self-end">
          <Button variant="outline" onClick={() => setFiltersOpen(true)}>
            <FunnelIcon />
            Filters
          </Button>
        </div>
      </header>
      <div className="flex flex-col gap-4">
        <p className="text-sm">Pick the filters for the list.</p>
        <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
          <SheetContent side="bottom" className="max-h-[80vh]">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Narrow the list of orders.</SheetDescription>
            </SheetHeader>
            <div className="grid flex-1 auto-rows-min gap-4 px-4 min-h-0 overflow-y-auto">
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select>
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="Paid">Paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <SheetFooter>
              <SheetClose asChild>
                <Button>Apply</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </main>
  )
}

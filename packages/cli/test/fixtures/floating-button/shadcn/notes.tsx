import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PlusIcon } from "lucide-react"
import { useState } from "react"

export function NotesScreen() {
  const [newNoteOpen, setNewNoteOpen] = useState(false)
  return (
    <main className="min-h-screen p-4 md:p-6">
      <header className="mb-6 grid gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Notes</h1>
      </header>
      <div className="flex flex-col gap-4">
        <ul className="ml-6 list-disc text-sm [&>li]:mt-1">
          <li>Groceries</li>
          <li>Ideas</li>
          <li>Books</li>
        </ul>
        <Button size="icon" className="fixed right-4 z-40 shadow-lg bottom-4" onClick={() => setNewNoteOpen(true)}>
          <PlusIcon />
          <span className="sr-only">New note</span>
        </Button>
        <Dialog open={newNoteOpen} onOpenChange={setNewNoteOpen}>
          <DialogContent aria-describedby={undefined}>
            <DialogHeader>
              <DialogTitle>New note</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" type="text" />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  )
}

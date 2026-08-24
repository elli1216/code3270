import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog'
import { Input } from '../ui/input'
import { Button } from '../ui/button'

interface NewFileDialogProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  fileName: string
  onFileNameChange: (name: string) => void
  onSubmit: () => void
}

export function NewFileDialog({
  isOpen,
  onOpenChange,
  fileName,
  onFileNameChange,
  onSubmit,
}: NewFileDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0a0f12] border-slate-800 text-slate-200 w-[90%] max-w-106.25 rounded-2xl">
        <DialogHeader>
          <DialogTitle>Create New File</DialogTitle>
          <DialogDescription className="text-slate-400 text-xs sm:text-sm">
            Enter a name for your new file (e.g., TEST01.CBL or BATCH01.JCL).
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Input
            value={fileName}
            onChange={(e) => onFileNameChange(e.target.value)}
            placeholder="Filename..."
            className="bg-[#0d1317] border-slate-700 text-slate-200 placeholder:text-slate-600 focus-visible:ring-emerald-500"
            onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
            autoFocus
          />
        </div>
        <DialogFooter className="flex gap-2 sm:gap-0">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-slate-400 hover:text-slate-300 hover:bg-slate-800 text-xs sm:text-sm"
          >
            Cancel
          </Button>
          <Button
            onClick={onSubmit}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm"
          >
            Create File
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

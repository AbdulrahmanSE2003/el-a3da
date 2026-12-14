"use client"

import Image from "next/image"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { useOptionalSound } from "@/lib/sounds"

type FlagModalProps = {
  flag: string
  visible: boolean
  onClose: () => void
}

const FlagModal = ({ flag, visible, onClose }: FlagModalProps) => {
  const sound = useOptionalSound()

  const handleClose = () => {
    sound?.play("uiClick")
    onClose()
  }

  return (
    <Dialog open={visible} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        showCloseButton={false}
        className="rounded-2xl border-2 border-ink bg-paper-warm p-5 text-ink"
      >
        <DialogTitle className="sr-only">العلم</DialogTitle>

        <div className="flex items-center justify-between border-b border-ink/15 pb-3">
          <DialogClose asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handleClose}
              aria-label="إغلاق العلم"
              className="ms-auto size-9 rounded-lg border-2 border-ink bg-paper text-ink shadow-[2px_2px_0_var(--color-ink)]"
            >
              <X className="size-4" />
            </Button>
          </DialogClose>
        </div>

        <div className="relative mt-4 flex max-h-[420px] min-h-52 w-full items-center justify-center overflow-hidden rounded-xl p-3">
          {flag && (
            <Image
              fill
              src={`/images/flags/${flag}.png`}
              alt="علم الدولة"
              className="object-contain p-2 select-none"
              draggable={false}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default FlagModal

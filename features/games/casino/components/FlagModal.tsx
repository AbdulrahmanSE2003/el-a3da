"use client"

import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import Image from "next/image"

type FlagModalProps = {
  flag: string
  visible: boolean
  onClose: () => void
}

const FlagModal = ({ flag, visible, onClose }: FlagModalProps) => {

  return (
    <Dialog open={visible} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="max-w-lg border-white/15 bg-zinc-950 p-6 text-white sm:max-w-xl"
      >
        <DialogTitle className="sr-only">{flag} flag</DialogTitle>

        <DialogClose asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close flag"
            className="absolute top-4 right-4 z-10 size-10 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <X className="size-5" />
          </Button>
        </DialogClose>

        <div className="flex w-full items-center justify-center overflow-hidden rounded-xl pt-6">
          {flag && (
            <Image
              src={flag}
              alt={`${flag} flag`}
              className="max-h-[70vh] w-full object-contain"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default FlagModal
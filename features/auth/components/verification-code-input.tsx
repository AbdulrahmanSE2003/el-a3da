import { Input } from "@/components/ui/input"

export function VerificationCodeInput({ disabled }: { disabled: boolean }) {
  return (
    <div className="flex justify-center gap-2" role="group" aria-label="كود التحقق" dir="ltr">
      {Array.from({ length: 6 }, (_, index) => (
        <Input
          key={index}
          name="digit"
          type="text"
          required
          pattern="[0-9]"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          onChange={({ currentTarget: input }) => {
            if (!/^\d$/.test(input.value)) input.value = ""
            if (input.value) (input.nextElementSibling as HTMLInputElement | null)?.focus()
          }}
          onKeyDown={({ key, currentTarget: input }) => {
            if (key === "Backspace" && !input.value) {
              (input.previousElementSibling as HTMLInputElement | null)?.focus()
            }
          }}
          onPaste={(event) => {
            const code = event.clipboardData.getData("text").trim()
            if (!/^\d{6}$/.test(code)) return
            event.preventDefault()
            event.currentTarget.parentElement?.querySelectorAll("input").forEach((input, i) => {
              input.value = code[i]
              if (i === 5) input.focus()
            })
          }}
          disabled={disabled}
          className="w-12 h-14 text-center text-2xl font-bold"
          aria-label={`رقم ${index + 1}`}
        />
      ))}
    </div>
  )
}

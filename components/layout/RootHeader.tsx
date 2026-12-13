import Notifications from "./Notifications"
import UserDropdown from "./UserDropdown"

interface RootHeaderProps {
  label?: string
  subtitle?: string
}

const RootHeader = ({
  label = "القعدة",
  subtitle = "كل قعدة وليها حكاية",
}: RootHeaderProps) => {
  return (
    <header className="relative z-10 mx-auto w-full max-w-xl border-b border-ink/10 bg-background">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        {/* Brand Badge + Title */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <h1 className="truncate text-base leading-tight font-black text-ink-glow">
              {label}
            </h1>
            <p className="mt-0.5 truncate text-xs font-medium text-ink-soft">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Notifications + Profile Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <Notifications unreadCount={1} />

          <UserDropdown />
        </div>
      </div>
    </header>
  )
}

export default RootHeader

"use client"

import { useState, type KeyboardEvent } from "react"
import { Plus, Users } from "lucide-react"

import EmptyQa3da from "@/features/players/EmptyQa3da"
import PlayersActions from "@/features/players/PlayersActions"
import { useOptionalSound } from "@/lib/sounds"
import { usePartyStore } from "@/store/party-store"
import PlayersList from "./PlayersList"

const MAX_NAME_LENGTH = 24

const Players = ({ redirect }: { redirect: string }) => {
  const { players, addPlayer, removePlayer, clearPlayers } = usePartyStore()
  const sound = useOptionalSound()

  const [name, setName] = useState("")
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = () => {
    const trimmedName = name.trim()

    if (!trimmedName) {
      setError("اكتب اسم اللعيب الأول.")
      return
    }

    const isDuplicate = players.some(
      (player) => player.name.trim().toLowerCase() === trimmedName.toLowerCase()
    )

    if (isDuplicate) {
      setError("الاسم ده موجود بالفعل في الشلة.")
      return
    }

    sound?.play("uiClick")
    addPlayer(trimmedName)
    setName("")
    setError(null)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault()
      handleSubmit()
    }
  }

  const handleClearPlayers = () => {
    sound?.play("uiClick")
    setError(null)
    clearPlayers()
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Add Player Card */}
      <section className="shadow-brutal mt-5 rounded-2xl border-2 border-ink bg-paper-warm p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-black tracking-wide text-copper">
            زود لعيب جديد
          </span>
          <Users className="size-4 text-ink-soft" aria-hidden="true" />
        </div>

        <div className="flex items-center gap-2">
          <input
            value={name}
            maxLength={MAX_NAME_LENGTH}
            onChange={(event) => {
              setName(event.target.value)
              if (error) setError(null)
            }}
            onKeyDown={handleKeyDown}
            placeholder="اكتب اسم اللعيب هنا.."
            aria-label="اسم اللعيب الجديد"
            aria-invalid={Boolean(error)}
            className="min-w-0 flex-1 rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-sm font-bold text-ink outline-none placeholder:text-ink-soft/50 focus:border-copper"
            autoComplete="off"
          />

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!name.trim()}
            aria-label="إضافة لعيب"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-ink bg-copper text-paper shadow-[3px_3px_0_var(--color-ink)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 disabled:pointer-events-none disabled:opacity-40 disabled:shadow-none"
          >
            <Plus className="size-5 stroke-[2.5]" />
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-2 text-xs font-bold text-danger-brand">
            {error}
          </p>
        )}
      </section>

      {/* Players List */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black text-ink">الشلة اللي في الجيم</h2>
          <span className="rounded-full border border-ink/20 bg-paper-warm px-2.5 py-0.5 font-mono text-xs font-extrabold text-ink tabular-nums">
            {players.length} لعيبة
          </span>
        </div>

        {players.length === 0 ? (
          <EmptyQa3da />
        ) : (
          <PlayersList players={players} removePlayer={removePlayer} />
        )}
      </section>

      {/* Actions */}
      {players.length > 0 && (
        <PlayersActions clearPlayers={handleClearPlayers} href={redirect} />
      )}
    </div>
  )
}

export default Players

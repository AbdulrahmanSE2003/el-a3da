"use client"

import Spinner from "@/components/ui/Spinner"
import type { PartyPlayer } from "@/store/party-store"
import { useSell } from "@/hooks/useSell"
import { RevealedPhase } from "./RevealedPhase"
import { PresentationPhase } from "./PresentationPhase"
import { ActivePresentationPhase } from "@/features/games/amir-el-zalam/ActivePresentationPhase"
import { VotingPhase } from "./VotingPhase"
import { ResultPhase } from "./ResultPhase"
import { PunishmentPhase } from "./PunishmentPhase"
import GameLoading from "@/app/loading"
import Error from "@/app/error"

interface Ekni3niSectionProps {
  players: PartyPlayer[]
}

const Ekni3niSection = ({ players }: Ekni3niSectionProps) => {
  const {
    chooseSeller,
    contentReady,
    assignSeller,
    finishSelling,
    phase,
    reset,
    result,
    finishVoting,
    seller,
    sellingPoint,
    startSelling,
    punish,
    changePunish,
    success,
  } = useSell(players)

  if (players.length === 0) return <Error />

  if (players.length < 2) {
    return (
      <Error
        title="لازم تضيف لاعب على الأقل"
        message="لعبة إقنعني تحتاج لاعبين اثنين على الأقل عشان يبدأ التصويت واللعبة."
        retryLabel="عدّل الشلّة"
      />
    );
  }

  if (!contentReady || !sellingPoint || !punish) {
    return <GameLoading />
  }

  return (
    <div className="relative z-50 flex min-h-full w-full flex-1 flex-col items-center">
      <div className="relative z-10 mx-auto flex w-full flex-1 flex-col">
        {phase === "idle" && (
          <div className="my-auto flex flex-1 items-center justify-center">
            <Spinner players={players} onChoosePlayer={chooseSeller} />
          </div>
        )}

        {phase === "revealed" && seller && (
          <RevealedPhase seller={seller} onStartQuestions={assignSeller} />
        )}

        {phase === "assign" && seller && (
          <PresentationPhase
            player={seller}
            sellingPoint={sellingPoint}
            playerCount={players.length}
            onStart={startSelling}
          />
        )}

        {phase === "sell" && seller && (
          <ActivePresentationPhase
            player={seller}
            text={sellingPoint.text}
            onFinish={finishSelling}
          />
        )}

        {phase === "voting" && seller && (
          <VotingPhase
            players={players}
            seller={seller}
            topic={sellingPoint.text}
            onComplete={finishVoting}
          />
        )}

        {phase === "result" && seller && result && success !== null && (
          <ResultPhase
            seller={seller}
            result={result}
            success={success}
            onReset={reset}
          />
        )}

        {phase === "punishment" && seller && (
          <PunishmentPhase
            onChangePunishment={changePunish}
            punishment={punish}
            seller={seller}
            onFinish={reset}
          />
        )}
      </div>
    </div>
  )
}

export default Ekni3niSection

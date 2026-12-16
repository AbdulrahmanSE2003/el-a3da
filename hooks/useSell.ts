import {
  getRequiredConvincedVoters,
  isSellPointEligible,
} from '@/features/games/ekni3ni/audience';
import { useContentSet } from '@/lib/content/use-content-set';
import type { ContentQuestion } from '@/lib/content/types';
import { createContentDeck } from '@/lib/create-content-deck';
import type { PartyPlayer } from '@/store/party-store';
import { useEffect, useRef, useState } from 'react';

type SellPhases = 'idle' | 'revealed' | 'assign' | 'sell' | 'voting' | 'result' | 'punishment';

interface SellResult {
  convinced: number;
  unconvinced: number;
}

/** أقل عدد لاعبين لازم يبدأ بيه اللعب (البائع + مصوّت واحد على الأقل). */
const MIN_PLAYERS = 2;

/**
 * يستبعد نقاط البيع اللي محتاجة مصوّتين أكتر من اللاعبين المتاحين.
 * لو الفلترة ما سابتش أي عنصر، بيرجّع القائمة الأصلية عشان ما يتقفلش الديك.
 */
function eligibleSellPoints(
  questions: ContentQuestion[],
  playerCount: number
): ContentQuestion[] {
  const eligible = questions.filter((question) =>
    isSellPointEligible(question.category, playerCount)
  );

  return eligible.length > 0 ? eligible : questions;
}

export function useSell(players: PartyPlayer[]) {

  const { snapshot, ready } = useContentSet('sell');
  const { snapshot: punishSnapshot, ready: punishReady } = useContentSet('punishments');

  const [deck] = useState(() =>
    createContentDeck(eligibleSellPoints([...snapshot.questions], players.length))
  );
  const [punishDeck] = useState(() => createContentDeck([...punishSnapshot.questions]));

  const [phase, setPhase] = useState<SellPhases>('idle');
  const [sellId, setSellId] = useState<string | null>(null);
  const [sellingPoint, setSellingPoint] = useState(() => deck.next());
  const [punish, setPunish] = useState(() => punishDeck.next());
  const [result, setResult] = useState<SellResult | null>(null);
  const [success, setSuccess] = useState<boolean | null>(null);

  const sellVersionRef = useRef<typeof snapshot.version | null>(null);
  const punishVersionRef = useRef<typeof punishSnapshot.version | null>(null);

  useEffect(() => {
    if (ready && sellVersionRef.current !== snapshot.version) {
      sellVersionRef.current = snapshot.version;
      deck.reset(eligibleSellPoints([...snapshot.questions], players.length));
      setSellingPoint(deck.next());
    }

    if (punishReady && punishVersionRef.current !== punishSnapshot.version) {
      punishVersionRef.current = punishSnapshot.version;
      punishDeck.reset([...punishSnapshot.questions]);
      setPunish(punishDeck.next());
    }
  }, [ready, snapshot, deck, punishReady, punishSnapshot, punishDeck, players.length]);

  const seller = players.find((player) => player.id === sellId);

  const chooseSeller = (player?: PartyPlayer) => {
    if (players.length < MIN_PLAYERS) return;
    const chosen = player ?? players[Math.floor(Math.random() * players.length)];
    setSellId(chosen.id);
    setPhase('revealed');
  };

  const assignSeller = () => setPhase('assign');
  const startSelling = () => setPhase('sell');
  const finishSelling = () => setPhase('voting');
  const changePunish = () => setPunish(punishDeck.next());

  const finishVoting = (voteResult: SellResult) => {
    setResult(voteResult);

    const requiredConvinced = getRequiredConvincedVoters(
      sellingPoint.category,
      players.length
    );
    const isSucceed = voteResult.convinced >= requiredConvinced;

    setSuccess(isSucceed);
    setPhase(isSucceed ? 'result' : 'punishment');
  };

  const reset = () => {
    setSellId(null);
    deck.reset();
    punishDeck.reset();
    setSellingPoint(deck.next());
    setPunish(punishDeck.next());
    setResult(null);
    setSuccess(null);
    setPhase('idle');
  };

  return {
    contentReady: ready && punishReady,
    players,
    seller,
    phase,
    sellingPoint,
    chooseSeller,
    reset,
    startSelling,
    assignSeller,
    finishSelling,
    finishVoting,
    changePunish,
    punish,
    result,
    success,
  };
}
import { Mic2, Users, Timer, Sparkles, Play, Megaphone, Zap } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { getAudienceRequirementLabel } from './audience';
import { PartyPlayer } from '@/store/party-store';
import { ContentQuestion } from '@/lib/types';

interface PresentationPhaseProps {
  player: PartyPlayer;
  sellingPoint: ContentQuestion;
  playerCount: number;
  onStart: () => void;
}

export function PresentationPhase({
  player,
  sellingPoint,
  playerCount,
  onStart,
}: PresentationPhaseProps) {
  const { category, text, badgeLabel } = sellingPoint;

  return (
    <div className="flex flex-1 flex-col px-6 pt-5 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-ink-soft/60 text-xs font-bold">تحدي جديد</p>
          <h2 className="text-ink mt-1 text-2xl font-black">اقنعهم! 🎤</h2>
        </div>

        <div className="bg-copper/10 flex h-11 w-11 items-center justify-center rounded-full">
          <Megaphone size={22} className="text-copper" />
        </div>
      </div>

      {/* Presenter */}
      <div className="bg-paper-warm border-copper/40 mt-6 flex items-center rounded border p-4">
        <div className="bg-copper/10 flex h-12 w-12 items-center justify-center rounded-full">
          <Mic2 size={23} className="text-copper" />
        </div>

        <div className="ms-3 flex-1">
          <p className="text-ink-soft/60 text-xs font-bold">المايك مع</p>
          <p className="text-ink mt-1 text-lg font-extrabold">{player.name}</p>
        </div>

        <span className="bg-copper/10 text-copper rounded-full px-3 py-1.5 text-xs font-bold">
          المتحدث
        </span>
      </div>

      {/* Main Mission */}
      <div className="bg-paper-warm border-copper/40 mt-5 overflow-hidden rounded border p-6">
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-copper" />
          <span className="text-xs font-bold">مهمتك النهارده</span>
        </div>

        <p className="mt-6 text-3xl leading-snug font-black">اقنعهم إن...</p>

        <p className="text-copper mt-3 text-4xl leading-relaxed font-black">{text}</p>

        <div className="bg-paper-warm/15 mt-7 h-px" />

        <div className="mt-5 flex items-center gap-2">
          <Users size={17} className="text-copper" />
          <span className="text-xs font-bold">مين لازم تقنع؟</span>
        </div>

        <p className="mt-2 text-lg font-bold">
          {getAudienceRequirementLabel(category, playerCount)}
        </p>
      </div>

      {/* Twist */}
      <div className="bg-paper-warm border-copper/40 mt-5 rounded border p-4">
        <div className="flex items-center gap-2">
          <Zap size={18} className="text-copper" />
          <span className="text-copper text-xs font-extrabold">بس خد بالك... عندك تحدي!</span>
        </div>

        <p className="text-ink mt-3 text-lg leading-7 font-bold">{badgeLabel ?? 'من غير حكم'}</p>
      </div>

      {/* Timer & CTA */}
      <div className="mt-auto flex flex-col gap-5 pt-5">
        <div className="flex items-center justify-center gap-2">
          <Timer size={17} className="text-ink-soft/60" />
          <span className="text-ink-soft/60 text-sm font-bold">معاك 60 ثانية تقنعهم</span>
        </div>

        <Button variant="secondary" size="lg" onClick={onStart} className="w-full gap-2">
          <Play size={19} />
          <span className="text-base font-extrabold">ابدأ المرافعة!</span>
        </Button>
      </div>
    </div>
  );
}
import { Sparkles, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { PartyPlayer } from '@/store/party-store';

interface RevealedPhaseProps {
  seller: PartyPlayer;
  onStartQuestions: () => void;
}

export function RevealedPhase({ seller, onStartQuestions }: RevealedPhaseProps) {
  return (
    <div className="flex flex-1 flex-col px-6 pt-8 pb-8">
      {/* Header */}
      <div className="flex flex-col items-center">
        <div className="bg-copper/10 mb-4 flex h-12 w-12 items-center justify-center rounded-full">
          <Sparkles size={22} className="text-copper" />
        </div>

        <p className="text-ink-soft/60 text-sm font-bold">وقع الاختيار على...</p>
      </div>

      {/* Player Card */}
      <div className="flex flex-1 flex-col justify-center">
        <div className="bg-paper-warm border-ink relative overflow-hidden rounded border-2 p-3">
          {/* Name */}
          <div className="flex flex-col items-center justify-center px-4 py-12">
            <p className="text-ink-soft/60 mb-4 text-xs font-bold">الشخص المختار هو</p>

            <h2 className="text-ink line-clamp-2 text-center text-4xl leading-relaxed font-black break-words">
              {seller.name}
            </h2>

            <div className="bg-copper mt-6 h-1 w-12 rounded-full" />
          </div>

          {/* Bottom label */}
          <div className="border-ink/10 border-t py-4">
            <p className="text-ink-soft/60 text-center text-xs font-medium">
              الليلة الأضواء كلها عليك 👀
            </p>
          </div>
        </div>

        {/* Supporting text */}
        <p className="text-ink-soft/60 mt-6 text-center text-sm leading-6">
          استعد... الدور عليك، والباقي مستني يشوف هتعمل إيه.
        </p>
      </div>

      {/* CTA */}
      <Button
        variant="secondary"
        size="lg"
        onClick={onStartQuestions}
        className="w-full gap-2">
        <ArrowRight size={20} />
        <span className="text-base font-bold">يلا نبدأ</span>
      </Button>
    </div>
  );
}
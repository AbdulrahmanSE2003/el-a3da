/** Minimal mobile mirror of the web `ContentQuestion` used by pure game engines. */
export interface ContentQuestion {
  id: string;
  text: string;
  category?: string;
  correct_answer?: string;
  badgeLabel?: string;
}

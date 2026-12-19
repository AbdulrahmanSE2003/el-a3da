## Project-specific guidance

Use the guides in `docs/ai-instructions/` as the primary reference for this repository. They take precedence over shared React and Next.js guides when conventions differ.

- Read `docs/ai-instructions/project-overview.md` before planning changes to understand the project and its conventions.
- Consult `docs/ai-instructions/architecture.md` before making architectural decisions. If it is empty, follow the project overview and existing code patterns.
- Follow `docs/ai-instructions/component-structure-rules.md` when creating or modifying React components.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## ثيمات v2 (2026)
- **الثيمات المتاحة**: `cafe` (افتراضي)، `original-green`، `night-blue`
- **التطبيق**: `data-theme` على `html` مع متغيرات CSS في `app/globals.css`
- **الحفظ**: `localStorage` مفتاح `qa3da-theme` مع التحقق من القيم
- **الإعدادات**: `/settings` مع معاينة فورية دون إعادة تحميل
- **منع الوميض**: سكريبت inline في `app/layout.tsx` يطبق الثيم قبل Hydration
- **التصميم**: استخدام متغيرات مشتركة، الحفاظ على ألوان حالة اللعب الدلالية

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

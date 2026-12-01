# Asystent w Podróży

Komunikuj się ze mną po polsku. Kod, nazwy plików i zmiennych po angielsku. Opisy PR po polsku.

## Stack

Next.js 16 (App Router), TypeScript strict, Tailwind CSS 4 (@theme w src/styles/tokens.css), shadcn/ui, Drizzle ORM + PostgreSQL 17, Better Auth, Stripe Checkout, Resend + React Email, @react-pdf/renderer, React Hook Form + Zod, Vitest, Playwright, pnpm, Docker.

## Zasady

- NIE dodawaj komentarzy w kodzie JS/TS/CSS.
- Tylko TypeScript (strict, bez any) i Tailwind (klasy + tokeny z tokens.css). Bez CSS Modules, styled-components i inline style poza PDF.
- Źródło prawdy wyglądu: folder design/ (tylko do odczytu). Nie wymyślaj kolorów ani komponentów.
- Bez badge/pigułek nad nagłówkami, gradientowego tekstu, glassmorphism. Kontrast WCAG AA.
- Realizacja zamówienia wyłącznie z webhooka Stripe, idempotentnie.
- Kwoty w groszach (integer). Daty w UTC w bazie, Europe/Warsaw w UI.
- Po zakończeniu zadania uruchom: pnpm lint && pnpm typecheck && pnpm test.
- NIE rób git add, git commit, git push ani PR – robię to sam. Po każdym zakończonym zadaniu podaj mi gotową nazwę commita w Conventional Commits (typ(zakres): opis po polsku, np. feat(checkout): obsługa płatności P24) i listę zmienionych plików. Jeśli zmiany dotyczą kilku obszarów, zaproponuj podział na kilka commitów.
- Jedna gałąź na etap (możesz ją utworzyć przez git switch -c).
- Nie czytaj plików .env, .env.local, .env.development*, .env.production*. Plik .env.example tworzysz i aktualizujesz SAM (bez wartości, z krótkim opisem w nazwie zmiennej) – nie każ mi go tworzyć.
- NIE uruchamiaj serwera deweloperskiego (pnpm dev, next dev, pnpm start). Serwer uruchamiam sam i działa na http://localhost:3000 – do weryfikacji przez Playwright MCP używaj tego adresu. Jeśli strona nie odpowiada, napisz mi, żebym uruchomił pnpm dev, i czekaj.
- Przed użyciem API biblioteki sprawdź aktualną dokumentację (Context7).
- Plan i decyzje: docs/. Po każdym etapie dopisz krótkie podsumowanie do docs/changelog.md.
- W nazwach commitów, opisach PR, kodzie i plikach repo nie wspominaj o AI, Claude ani Claude Code. Nie dodawaj stopek typu „Generated with…” ani „Co-Authored-By”.

## Komendy

pnpm dev | pnpm build | pnpm lint | pnpm typecheck | pnpm test | pnpm e2e | pnpm db:generate | pnpm db:migrate | pnpm db:seed

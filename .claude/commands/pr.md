Zasada: jeden etap = jedna gałąź = jeden commit = jeden PR. Nie wykonuj git add, git commit, git push ani gh pr – robię to sam.
- W nazwach commitów, opisach PR, kodzie i plikach repo nie wspominaj o AI, Claude ani Claude Code. Nie dodawaj stopek typu „Generated with…” ani „Co-Authored-By”.
1. Sprawdź wszystkie zmiany etapu (git status, git diff main...HEAD oraz niezacommitowane).
2. Przygotuj JEDNĄ nazwę commita dla całego etapu w Conventional Commits (typ(zakres): opis po polsku, max 72 znaki) – ta sama nazwa jest tytułem PR.
3. Przygotuj opis PR po polsku: co zrobiono (lista), jak przetestować (checklista), uwagi i rzeczy do uzupełnienia.
4. Zapisz opis PR do pliku .github/pr-body.md (ten plik jest w .gitignore).
5. Podaj komendy PowerShell do skopiowania, każda w osobnej linii, bez &&:
   git add .
   git commit -m "<nazwa commita>"
   git push -u origin <gałąź>
   gh pr create --base main --title "<nazwa commita>" --body-file .github/pr-body.md
6. Jeśli na gałęzi jest już więcej niż jeden commit, podaj komendy do połączenia ich w jeden:
   git reset --soft main
   git commit -m "<nazwa commita>"
   git push --force-with-lease
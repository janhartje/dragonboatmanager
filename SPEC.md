# Spezifikation: Drachenboot Manager

## Ziel

Progressive Web App zur Verwaltung von Drachenboot-Teams: Mitglieder mit Gewicht und Fähigkeiten, Trainings und Regatten mit Zu- und Absagen, Bootsbesetzung mit Gewichtsbalance und Trimm, Teamrollen, Pro-Funktionen über Stripe und eine MCP-Schnittstelle für KI-Assistenten.

## Nicht-Ziele

- Keine native Mobile-App; Installation erfolgt als PWA.
- Keine eigene Zahlungsabwicklung; Abrechnung läuft vollständig über Stripe.
- Keine Dokumentation von Einzelfunktionen an dieser Stelle; sie steht in `README.md` und `docs/`.

## Akzeptanzkriterien

- Captains verwalten Team, Mitglieder und Termine; Paddler bearbeiten nur das eigene Profil und ihre Zu- und Absagen.
- Die Bootsbesetzung berechnet Gesamtgewicht, Links/Rechts-Balance und Bug/Heck-Trimm nachvollziehbar.
- Die Oberfläche ist auf Deutsch und Englisch verfügbar (`src/locales`).
- Der Admin-Bereich ist nur für Adressen aus `ADMIN_EMAILS` zugänglich.
- Datenbankänderungen laufen ausschließlich über Prisma-Migrationen.

## Datenverträge

Das Datenmodell steht in `docs/data-model.md`, die MCP-Schnittstelle in `docs/mcp-guide.md`.

## Sicherheitsgrenzen

- Geheimnisse (Auth, Stripe, Resend, Cron) stehen nur in der Umgebung, nie im Repository; `.env.example` enthält ausschließlich Beispielwerte.
- Authentifizierung über NextAuth; MCP-Zugriff über gehashte API-Schlüssel.
- Zahlungsereignisse kommen über signierte Stripe-Webhooks.

## Teststrategie

Jest-Tests (`npm test`), Typprüfung (`npm run typecheck`) und Lint (`npm run lint`) laufen vor jedem Commit über den Pre-Commit-Hook und in der CI. Testfälle sind unter `docs/test_cases/` beschrieben.

# Drachenboot Manager

![App Icon](/public/icons/logo-192.png)

## Über das Projekt

Der **Drachenboot Manager** ist eine Progressive Web App (PWA) zur Verwaltung von Drachenboot-Teams. Sie ermöglicht Trainern und Teamkapitänen die effiziente Planung von Trainings und Regatten sowie die optimale Besetzung des Bootes unter Berücksichtigung von Gewichtsverteilung und individuellen Fähigkeiten.

### Features

*   **Multi-Team Management**: Verwalten mehrerer Teams mit einfachem Wechsel zwischen Teams.
*   **User Accounts**: Benutzer-Authentifizierung (Login) und Verknüpfung von Paddlern mit Benutzerkonten.
*   **Team Management**: Verwalten von Mitgliedern inkl. Gewicht und Fähigkeiten (Links, Rechts, Trommel, Steuer).
*   **Terminplanung**: Erstellen von Trainings und Regatten mit Zu-/Absage-Funktion.
*   **Magic KI**: Automatischer Algorithmus zur optimalen Bootsbesetzung (Balance & Trimm).
*   **Boots-Visualisierung**: Interaktive Drag & Drop (bzw. Click & Assign) Oberfläche für das Drachenboot.
*   **Statistiken**: Echtzeit-Berechnung von Gesamtgewicht, Balance (Links/Rechts) und Trimm (Bug/Heck).
*   **Offline-First**: Dank PWA-Technologie und PostgreSQL auch ohne Internet nutzbar (nach initialer Synchronisation).
*   **Internationalisierung**: Verfügbar in Deutsch und Englisch (automatische Erkennung).
*   **Dark Mode**: Automatische Anpassung an das System-Theme.
*   **Hilfe & Support**: Integriertes Hilfe-Center mit Anleitungen, FAQs und direktem Kontakt zum Entwickler.
*   **Erweiterte Mitgliederverwaltung**: Status-Tracking (Ausstehend), einfache Rollenvergabe und Verwaltungsoptionen.
*   **Team Branding**: Personalisierung des Teams mit Akzentfarben (10 Auswahlmöglichkeiten) und individuellem Logo-Ring (PRO).
*   **PRO Features**: Unbegrenzte Mitglieder, iCal-Integration, PDF/Bild-Export ohne Wasserzeichen, erweiterte Branding-Optionen und **MCP Server API** für AI-Integration (z.B. Claude Desktop).
*   **Admin Dashboard**: Umfassende Statistiken zu Nutzern, Teams und Events inkl. Wachstumscharts und System-Metriken (nur für Administratoren).

### Rollen & Berechtigungen

*   **Captain**: Voller Zugriff auf das eigene Team. Kann Teams erstellen (wird automatisch Captain), Einstellungen ändern, Mitglieder verwalten und Termine planen. Alle schreibenden API-Endpunkte für Team-Ressourcen sind geschützt.
*   **Paddler**: Eingeschränkter Zugriff. Kann nur das eigene Profil (Gewicht, Seite, Skills) bearbeiten und Zu/Absagen für Termine geben. Beim Bearbeiten des Profils bleiben vom Captain zugewiesene Spezialrollen (z.B. Schlag) erhalten. Kein Zugriff auf Teameinstellungen. Schreibzugriffe auf fremde Daten werden blockiert.
*   **Admin**: Zugriff auf das `/admin/dashboard`. Wird über die `ADMIN_EMAILS` Umgebungsvariable gesteuert.

## Tech Stack

*   **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Server Actions)
*   **Runtime**: [Node.js 24+](https://nodejs.org/)
*   **Language**: [TypeScript 5.x](https://www.typescriptlang.org/)
*   **Database**: [PostgreSQL](https://www.postgresql.org/) with [Prisma 7 ORM](https://www.prisma.io/)
*   **Auth**: [Auth.js v5](https://authjs.dev/) (NextAuth Beta)
*   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) & [Framer Motion](https://www.framer.com/motion/)
*   **Components**: [Radix UI](https://www.radix-ui.com/) & [Lucide Icons](https://lucide.dev/)
*   **PWA**: [@ducanh2912/next-pwa](https://github.com/ducanh2912/next-pwa)
*   **i18n**: [next-intl](https://next-intl-docs.vercel.app/)
*   **AI Integration**: [MCP SDK](https://github.com/modelcontextprotocol/sdk) (Model Context Protocol)
*   **Payments**: [Stripe](https://stripe.com/)
*   **Email**: [Resend](https://resend.com/) & [React Email](https://react.email/)
*   **SEO**: [IndexNow](https://www.indexnow.org/) (Search Engine Notification Protocol)

## Gesamtarchitektur

Das folgende Diagramm zeigt den Top-Down-Aufbau des Systems, von der Benutzerinteraktion über die fachlichen und technischen Fähigkeiten bis hin zur Datenhaltung.

```mermaid
flowchart TD
    %% --- STYLES ---
    classDef default fill:#ffffff,stroke:#334155,stroke-width:1px,color:#0f172a;
    classDef interaction fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
    classDef service fill:#fefce8,stroke:#ca8a04,stroke-width:2px,color:#713f12;
    classDef functional fill:#f0fdf4,stroke:#16a34a,stroke-width:2px,color:#14532d;
    classDef technical fill:#f3f4f6,stroke:#4b5563,stroke-width:2px,color:#374151;
    classDef base fill:#f1f5f9,stroke:#64748b,stroke-width:2px,color:#334155;
    classDef invisible fill:none,stroke:none,color:none,width:0px;

    %% --- 1. INTERACTION LAYER ---
    subgraph Interaction ["1. Interaction Layer"]
        direction LR
        PWA["<div class='node-fixed-width'><span class='node-title'>PWA / React</span><span class='node-desc'>Human UI</span></div>"]
        MCP["<div class='node-fixed-width'><span class='node-title'>MCP Server</span><span class='node-desc'>AI Agent Interface</span></div>"]
    end

    %% --- 2. SERVICE LAYER ---
    subgraph Service ["2. Service Layer"]
        API["<div class='node-fixed-width'><span class='node-title'>REST Web Services</span><span class='node-desc'>OpenAPI Gateway</span></div>"]
    end

    %% --- 3-5. CORE SYSTEM ---
    subgraph Core ["Kernsystem (Fachlich | Technisch | Basis)"]
        direction LR
        
        %% Column 3
        subgraph Functional ["3. Fachlich (Functional)"]
            direction TB
            F1["<div class='node-fixed-width'><span class='node-title'>Team- & Kader</span><span class='node-desc'>Verwaltung</span></div>"]
            F2["<div class='node-fixed-width'><span class='node-title'>Aufstellung (KI)</span><span class='node-desc'>Planungsalgorithmus</span></div>"]
            F3["<div class='node-fixed-width'><span class='node-title'>Events & Termine</span><span class='node-desc'>Management</span></div>"]
            F4["<div class='node-fixed-width'><span class='node-title'>Abos & Billing</span><span class='node-desc'>SaaS Features</span></div>"]
        end

        %% Column 4
        subgraph Technical ["4. Technisch (Infrastructure)"]
            direction TB
            T1["<div class='node-fixed-width'><span class='node-title'>Auth.js</span><span class='node-desc'>Identity Provider</span></div>"]
            T2["<div class='node-fixed-width'><span class='node-title'>Prisma 7</span><span class='node-desc'>ORM Layer</span></div>"]
            T3["<div class='node-fixed-width'><span class='node-title'>Stripe Integration</span><span class='node-desc'>Payment Service</span></div>"]
            T4["<div class='node-fixed-width'><span class='node-title'>Resend</span><span class='node-desc'>Email Engine</span></div>"]
        end

        %% Column 5
        subgraph Base ["5. Basis (Storage/Ext)"]
            direction TB
            DB["<div class='node-fixed-width'><span class='node-title'>PostgreSQL</span><span class='node-desc'>Database Cluster</span></div>"]
            DB_Dummy["<div class='node-fixed-width' style='opacity:0; height:0;'>Spacer</div>"]:::invisible
            Ext_Stripe["<div class='node-fixed-width'><span class='node-title'>Stripe API</span><span class='node-desc'>External System</span></div>"]
            Ext_Resend["<div class='node-fixed-width'><span class='node-title'>Resend API</span><span class='node-desc'>External System</span></div>"]
            Logs["<div class='node-fixed-width'><span class='node-title'>Logging</span><span class='node-desc'>Audit Trail</span></div>"]
        end
    end

    %% --- CONNECTIONS ---
    PWA <--> API
    MCP <--> API

    API <--> F1
    API <--> F2
    API <--> F3
    API <--> F4

    %% Horizontal Alignment
    F1 <--> T1
    F1 <--> T2
    F2 <--> T2
    F3 <--> T2
    F4 <--> T3

    %% Technical Down
    T1 -.-> DB
    T2 <--> DB
    T3 <--> Ext_Stripe
    T4 --> Ext_Resend
    
    %% Log Connections (Subtle)
    API -.-> Logs
    T2 -.-> Logs

    %% Webhook Loop
    Ext_Stripe -.-> API

    %% --- CLASS ASSIGNMENTS ---
    class Interaction interaction;
    class Service service;
    class Functional functional;
    class Technical technical;
    class Base base;
    class PWA,MCP,API,F1,F2,F3,F4,T1,T2,T3,T4,DB,Ext_Stripe,Ext_Resend,Logs default;
    class DB_Dummy invisible;
```

## Projektstruktur

```
src/
├── app/                 # Next.js App Router Pages (TSX)
│   ├── [locale]/       # Internationalized Routes
│   │   ├── layout.tsx   # Root Layout & Providers
│   │   ├── page.tsx     # Landing Page
│   │   ├── app/         # Main Application
│   │   └── ...
│   └── api/             # API Routes (Prisma)
├── components/
├── context/             # Global State (Daten, Tour, Preferences)
├── i18n/                # next-intl Konfiguration & Routing
├── locales/             # Übersetzungsdateien (de.json, en.json)
├── types/               # TypeScript Definitionen (index.ts)
└── utils/               # Hilfsfunktionen (Algorithmus)
prisma/
└── schema.prisma        # Prisma Schema (Datenmodell)
```

## Getting Started

### Voraussetzungen

*   Node.js 18.17+
*   npm oder yarn

### Konfiguration

#### Lokale Entwicklung (empfohlen)

Für die lokale Entwicklung wird Docker für die PostgreSQL-Datenbank verwendet:

1. Docker Desktop installieren (falls nicht vorhanden)
2. `.env` Datei erstellen basierend auf `.env.example`:
   ```bash
   cp .env.example .env
   ```
3. **Admin Konfiguration (Optional):**
   Füge deine E-Mail-Adresse zu `ADMIN_EMAILS` in der `.env` hinzu, um Zugriff auf das Dashboard zu erhalten:
   ```bash
   ADMIN_EMAILS="deine@email.de,admin@drachenboot.app"
   ```
4. Datenbank starten:
   ```bash
   npm run db:up
   ```

**Verfügbare Datenbank-Befehle:**
*   `npm run db:up` - Startet die PostgreSQL-Datenbank
*   `npm run db:down` - Stoppt die Datenbank
*   `npm run db:reset` - Setzt die Datenbank zurück (löscht alle Daten!)
*   `npm run db:studio` - Öffnet Prisma Studio (Web-UI zur Datenbank-Inspektion)

#### Database Seeding (Testdaten)

Um die Datenbank mit initialen Testdaten (Nutzern, PRO-Teams, Paddlern) zu füllen:

1.  **SEED_EMAILS konfigurieren:**
    Füge in deiner `.env` die E-Mail-Adressen hinzu, für die Testdaten generiert werden sollen:
    ```bash
    SEED_EMAILS="test1@dragonboatmanager.com,test2@dragonboatmanager.com"
    ```
2.  **Seed ausführen:**
    ```bash
    npx prisma db seed
    ```
    *Hinweis: Wenn du `npm run db:reset` ausführst, wird der Seed automatisch im Anschluss ausgeführt.*

#### Produktion (Vercel)

Erstelle eine `.env` Datei im Hauptverzeichnis (siehe `.env.example`):

```bash
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
POSTGRES_URL="postgresql://user:password@localhost:5432/drachenboot"
ADMIN_EMAILS="admin@example.com"
```

#### Self-Hosting (Docker / Coolify)

Das Projekt ist für den Betrieb als **Docker-Container** vorbereitet (z.B. für Coolify).

**Voraussetzungen:**
- Eine PostgreSQL Datenbank (kann auch in Docker laufen)
- Ein S3-kompatibler Storage oder ähnliches ist *nicht* zwingend erforderlich (Daten liegen in PostgreSQL).

**Docker Compose (Lokal / Einfach):**
Du kannst die Anwendung und eine Datenbank direkt mit `docker compose` starten:

```bash
# Startet App (Port 3000) und DB (Port 5432)
docker compose up -d --build
```
Die App ist dann unter `http://localhost:3000` erreichbar. Die Datenbank-Migrationen werden beim Start automatisch ausgeführt.

**GitHub Container Registry (GHCR):**
Wir erstellen automatisch Docker Images bei jedem Push auf den `main`-Branch und für Releases (Tags).

-   **Image:** `ghcr.io/<dein-username>/drachenbootplan:latest`

**Coolify Setup:**
1.  Wähle "Docker Image" als Deployment-Source.
2.  Image: `ghcr.io/janhartje/drachenbootplan:latest` (oder deine Fork-URL).
3.  **Environment Variables:** Kopiere die Inhalte aus `.env.example` und passe sie an.
    -   `POSTGRES_URL`: Interne URL zur Postres-Datenbank (z.B. `postgresql://user:pass@db-host:5432/db`).
    -   `AUTH_SECRET`: Ein zufälliger String (`openssl rand -base64 32`).
    -   `NEXT_PUBLIC_APP_URL`: Die Domain deiner Coolify-Instanz (z.B. `https://mein-drachenboot.de`).

### Installation

1.  Repository klonen:
    ```bash
    git clone <repo-url>
    cd drachenbootplan
    ```

2.  Abhängigkeiten installieren:
    ```bash
    npm install
    ```

3.  Datenbank aufsetzen:
    ```bash
    npx prisma migrate dev
    npx prisma generate
    ```

4.  Development Server starten:
    ```bash
    npm run dev
    ```

5.  App öffnen: [http://localhost:3000](http://localhost:3000)

## PWA Installation

Die App kann als Progressive Web App (PWA) installiert werden:

1. Öffne die App im Browser (Chrome, Edge, Safari)
2. Navigiere zur App-Seite (`/app`)
3. Klicke auf den **"App installieren"** Button im Header
4. Bestätige die Installation
5. Die App wird als eigenständige Anwendung auf deinem Gerät installiert

**Vorteile der PWA-Installation:**
- Direkter Zugriff vom Home-Screen/Desktop
- Schnellere Ladezeiten durch Caching
- Offline-Funktionalität
- Native App-Erfahrung ohne App Store

## Testing

Das Projekt verwendet **Jest** und **React Testing Library** für Unit- und Integrationstests.

### Tests ausführen

```bash
npm test
```

### CI/CD

Tests werden automatisch bei jedem Push und Pull Request auf den `main` Branch via **GitHub Actions** ausgeführt.

- **Unit Tests**: `src/utils/__tests__` (Algorithmus-Logik)
- **Component Tests**: `src/components/**/__tests__` (UI-Komponenten wie `SeatBox`, `Stats`, `Header`)

### Test User (Automated Testing)

For automated testing (e.g. E2E tests) or local development without email magic links, a **Test User** is available.

*   **Email**: `test@drachenbootmanager.de`
*   **Password**: `testuser123` (or set via `TEST_USER_PASSWORD` env var)
*   **Provider**: `credentials`

**Note:** This login method is **only available** in `development` and `test` environments (Node.env). It creates the user in the database if it doesn't exist.

To use the Test User in a **production** environment (e.g. `npm run start`), you must explicitly enable it by setting the environment variable in your `.env`:
```bash
ENABLE_TEST_USER="true"
```

## Dokumentation

Die vollständige Dokumentation findest du im **[docs/ Ordner](docs/README.md)**.

*   **[Gesamtüberblick & Navigation](docs/README.md)** - Startpunkt für die gesamte technische Dokumentation.
*   **[API Dokumentation (OpenAPI)](http://localhost:3000/docs)** - Interaktive Swagger UI (lokal).
*   **[Datenmodell](docs/data-model.md)** - Detaillierte Erklärung der Datenbankstruktur.
*   **[MCP Server Guide](docs/mcp-guide.md)** - Anleitung zur Anbindung an KI-Modelle.
*   **[Testfall-Katalog](docs/test_cases/README.md)** - Übersicht über alle funktionalen Testfälle.

## Development Guidelines

### Localization
Wir nutzen **next-intl** für die Internationalisierung. 
*   **Best Practice**: Nutze den `useTranslations()` Hook in Client-Komponenten oder die standardmäßige `t()` Funktion.
*   **Dateien**: Bitte aktualisiere immer beide Sprachdateien:
    *   `src/locales/de.json`
    *   `src/locales/en.json`
*   **Routing**: Verwende den `Link` aus `@/i18n/routing` anstelle von `next/link`.

### Testing
Jedes neue Feature und jeder Bugfix sollte von Tests begleitet werden.
*   **Logik**: Unit Tests in `src/utils/__tests__`
*   **UI**: Component Tests in `src/components/**/__tests__`

### E-Mail System
Wir nutzen **Resend** und **React Email** für den Versand von transaktionalen E-Mails.

*   **Templates**: Zu finden in `src/emails/templates`.
*   **Komponenten**: Wiederverwendbare E-Mail-Komponenten in `src/emails/components`.
*   **Layout**: Neue Templates immer mit `<EmailLayout>` umschließen, um ein einheitliches Branding und den rechtlichen Footer sicherzustellen.
*   **i18n**: Alle Templates unterstützen Deutsch und Englisch via `lang` Prop (`'de'` | `'en'`).
*   **Versand**: Nutze die Helper-Funktion `src/lib/email.ts`.
*   **Logging**: Alle E-Mails werden in der `SentEmail`-Tabelle gespeichert (inkl. Status, Fehler, Props).

#### Entwicklung & Testing
Du kannst E-Mail-Templates lokal im Browser entwickeln und testen, ohne sie versenden zu müssen:

```bash
npm run email
```

Dies startet einen lokalen Server unter `http://localhost:3010`, auf dem du alle Templates live sehen und bearbeiten kannst. Änderungen am Code werden sofort reflektiert.

Benötigte Node.js Version: **18+** (nutze `nvm use`, falls nötig).

### Stripe Integration (Payments & Subscriptions)

Wir nutzen **Stripe** für die Zahlungsabwicklung des PRO-Abos.

#### Umgebungsvariablen

Folgende Variablen müssen in `.env` gesetzt werden:

```bash
STRIPE_SECRET_KEY=sk_test_...           # Stripe Secret Key (Test Mode)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...  # Stripe Publishable Key (Test Mode)
STRIPE_PRO_PRICE_ID=price_...           # Preis-ID des PRO-Produkts (monthly oder yearly)
STRIPE_WEBHOOK_SECRET=whsec_...         # Webhook Secret (siehe unten)
```

#### Stripe CLI für lokale Entwicklung

1. **Installation (macOS):**
   ```bash
   brew install stripe/stripe-cli/stripe
   ```

2. **Login:**
   ```bash
   stripe login
   ```
   Folge den Anweisungen im Browser, um den Pairing-Code zu bestätigen.

3. **Webhook-Listener starten:**
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
   Dieser Befehl gibt dir den `STRIPE_WEBHOOK_SECRET` aus (beginnt mit `whsec_...`). Trage diesen in deine `.env` ein.

4. **Events testen:**
   ```bash
   stripe trigger invoice.payment_succeeded
   ```

#### Test-Kreditkarten

| Szenario | Kartennummer | CVC | Ablaufdatum |
|----------|--------------|-----|-------------|
| **Erfolgreiche Zahlung** | `4242 4242 4242 4242` | Beliebig | Beliebig in der Zukunft |
| **3D Secure erforderlich** | `4000 0025 0000 3155` | Beliebig | Beliebig |
| **Zahlung abgelehnt** | `4000 0000 0000 0002` | Beliebig | Beliebig |
| **Unzureichende Deckung** | `4000 0000 0000 9995` | Beliebig | Beliebig |

**SEPA-Lastschrift (Test):** `DE89 3704 0044 0532 0130 00`

👉 Vollständige Liste: [Stripe Testing Docs](https://docs.stripe.com/testing)

### IndexNow Integration (SEO)

Die App nutzt **IndexNow** um Suchmaschinen (Bing, Yandex, etc.) automatisch über Inhaltsänderungen zu benachrichtigen.

*   **Funktion**: `submitToIndexNow()` in `src/lib/indexnow.ts`
*   **API Endpoint**: `/api/indexnow/key` - Dient den IndexNow Key (nur in Production)
*   **Automatische Benachrichtigung**: Wird ausgelöst, wenn ein Team auf "Öffentlich sichtbar" gesetzt wird
*   **Konfiguration**: Setze `INDEXNOW_KEY` in `.env` (siehe `.env.example`)
*   **Verhalten**: Nur aktiv in Production (`NODE_ENV=production`)

#### Umgebungsvariable

```bash
INDEXNOW_KEY="your_indexnow_key_here"
```

**Hinweis**: Der IndexNow Key kann kostenlos generiert werden und wird von mehreren Suchmaschinen unterstützt (Microsoft Bing, Yandex, Seznam.cz, Naver). Google unterstützt IndexNow nicht, crawlt aber URLs basierend auf herkömmlichen Sitemaps.

### InfoCards System

Ein generisches System für dauerhaft ausblendbare Hinweise (Dismissible Info Cards), das den Status pro User in der Datenbank speichert.

*   **Datenbank**: `DismissedInfoCard` Model speichert `userId` + `cardId`.
*   **Frontend**: `<InfoCard id="my-card-id">...</InfoCard>` Komponente.
*   **Backend**: `dismissInfoCard` Server Action.
*   **Verwendung**: Nutze dies für Onboarding-Elemente oder einmalige Hinweise, die nicht wiederkehren sollen.

### PRO Subscription Model

Das PRO-Abo erweitert Teams um Premium-Features:

#### Pläne

| Plan | Mitglieder | Features |
|------|------------|----------|
| **FREE** | Max. 25 | Basis-Features, Magic KI, Terminplanung |
| **PRO** | Unbegrenzt | + PDF/Bild Export, iCal Integration, bevorzugter Support |

#### Preisgestaltung

- **Jährlich:** €48/Jahr (€4/Monat, -20% Rabatt)
- **Monatlich:** €5/Monat

#### Technische Umsetzung

- **Kauf:** `/app/teams/[id]/upgrade` - Custom Checkout mit Stripe Elements
- **Webhook:** `/api/webhooks/stripe` - Updates `team.plan` auf `'PRO'` bei erfolgreicher Zahlung
- **Portal:** `/api/stripe/create-portal-session` - Öffnet Stripe Customer Portal für Abo-Verwaltung
- **Preis-Auswahl:** Backend wählt dynamisch zwischen Monthly/Yearly Price-ID basierend auf Frontend-Auswahl

#### Datenbank-Felder (Team-Modell)

```prisma
plan               String   @default("FREE")  // 'FREE' | 'PRO'
subscriptionStatus String?                    // 'active' | 'canceled' | 'past_due'
stripeCustomerId   String?                    // Stripe Customer ID
maxMembers         Int      @default(25)      // Mitglieder-Limit
```

#### Wichtige Events (Webhooks)

- `charge.refunded`
- `checkout.session.completed`
- `customer.updated`
- `customer.subscription.created`
- `customer.subscription.deleted`
- `customer.subscription.trial_will_end`
- `customer.subscription.updated`
- `invoice.payment_action_required`
- `invoice.payment_failed`
- `invoice.payment_succeeded`

### MCP Server (PRO)

Der **Model Context Protocol (MCP) Server** ermöglicht es AI-Assistenten wie Claude Desktop, programmatisch mit der Drachenboot Manager API zu interagieren. Dies ist ein exklusives Feature für PRO-Teams.

#### Features

- **Team Management**: Teams auflisten und Details abrufen
- **Paddler Management**: Paddler auflisten, erstellen, **Gäste hinzufügen/entfernen**
- **Event Management**: Events auflisten, **erstellen**, **bearbeiten**, **löschen** und verwalten
- **Assignments**: Bootsbesetzung abrufen, **Sitze leeren** und **komplette Sitzpläne speichern**

#### Quick Start

1. **API Key generieren**:
   - Navigiere zu **Team Settings** → **API Access**
   - Klicke auf "Generate New Key"
   - Kopiere den generierten Key (wird nur einmal angezeigt!)

2. **Claude Desktop konfigurieren**:
   ```json
   // ~/Library/Application Support/Claude/claude_desktop_config.json (macOS)
   {
     "mcpServers": {
       "drachenboot": {
         "command": "npx",
         "args": [
           "-y",
           "@mcpwizard/sse-bridge",
           "https://dragonboatmanager.com/api/mcp",
           "--header",
           "X-API-KEY:dbm_live_xxx..."
         ]
       }
     }
   }
   ```

3. **Claude Desktop neustarten** und loslegen!

#### Beispiel-Prompts

- "Welche Teams habe ich im Drachenboot Manager?"
- "Liste alle Paddler in meinem Team auf"
- "Erstelle einen neuen Paddler namens 'Max Mustermann' mit 80kg"
- "Zeige mir die nächsten 10 Events"

**Ausführliche Dokumentation**: [docs/mcp-guide.md](docs/mcp-guide.md)

## Key Concepts

*   **Team**: Eine Gruppe mit eigenem Kader und Terminkalender. Mehrere Teams können parallel verwaltet werden.
*   **Paddler**: Ein Teammitglied mit Eigenschaften wie Gewicht und bevorzugter Seite.
*   **Event**: Ein Training oder eine Regatta mit einer Liste von `attendance` (Zu/Absagen).
*   **Assignment**: Die Zuordnung eines Paddlers zu einem Sitzplatz (`row-1-left`, `drummer`, etc.) für ein spezifisches Event.
*   **Canister**: Ein Ersatzobjekt (25kg), das wie ein Paddler behandelt wird, um Lücken zu füllen oder Gewicht auszugleichen.

## Contributing

Verbesserungsvorschläge und Pull Requests sind willkommen! Bitte achte auf sauberen Code und aktualisiere Tests/Doku bei Änderungen.

## License

**Proprietary / All Rights Reserved**

Copyright (c) 2025 Jan Hartje.
Dieses Projekt ist urheberrechtlich geschützt. Jegliche kommerzielle Nutzung, Vervielfältigung oder Verbreitung ohne ausdrückliche schriftliche Genehmigung ist untersagt.

---
Made with ❤️ in Hannover.

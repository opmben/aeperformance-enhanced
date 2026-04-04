# Product Requirements Document
## AE Performance — Neue Website
**Version:** 1.0  
**Datum:** April 2026  
**Auftraggeber:** Eduard Model / AE Performance, Koblenz  
**Erstellt für:** Claude Code Handoff

---

## 1. Projektübersicht

### Unternehmen
**AE Performance** ist ein professioneller Chiptuning- und Fahrzeugoptimierungsbetrieb mit Sitz in Koblenz, Rheinland-Pfalz. Inhaber Eduard Model betreibt den Betrieb mit über 12 Jahren Erfahrung und bietet Leistungssteigerung, ECO-Tuning, Getriebeoptimierung und Abgasanlagen für alle gängigen Marken an. Starke Google- und Facebook-Bewertungen (90+ Reviews) sowie ca. 1.600 Instagram-Follower belegen die regionale Bekanntheit.

**Adresse:** Im Sinderfeld 11, 56072 Koblenz  
**Telefon:** 0176 840 768 07  
**E-Mail:** info@ae-performance.de  
**Social:** [@aeperformance_](https://www.instagram.com/aeperformance_/) (Instagram), Facebook  
**Öffnungszeiten:** Mo–Sa, 10:00–15:00 Uhr

### Projektziel
Erstellung einer modernen, hochperformanten Website, die:
- Leads/Anfragen über ein Kontakt-/Anfrageformular generiert
- Vertrauen und Expertise kommuniziert
- Alle Dienstleistungen klar präsentiert
- Auf Mobilgeräten exzellent funktioniert
- Lighthouse-Score ≥ 90 erreicht

### Technologie-Stack
- **Framework:** Next.js 14 (App Router, React)
- **Design-System:** 21st.dev Magic Components
- **Animationen:** Framer Motion
- **Styling:** Tailwind CSS + CSS-Variablen
- **Sprache:** Deutsch (ausschließlich)
- **Deployment:** Vercel

---

## 2. Brand Identity

### 2.1 Markenpersönlichkeit

| Dimension | Ausprägung |
|---|---|
| Ton | Selbstbewusst, direkt, technisch kompetent |
| Energie | Roh, präzise, leidenschaftlich |
| Stil | Industrial-Performance — dunkel, kontrastreich, maskulin |
| Vertrauen | Expertise durch Erfahrung, echte Reviews, Garantie |
| Differenzierung | Lokaler Spezialist mit regionalem Vertrauensvorsprung |

**Designdirektion:** Industrial Motorsport — dunkel und kraftvoll wie ein gedrosselter Motor, der Kraft zurückhält bis sie gebraucht wird. Kein generisches Autotuning-Klischee. Stattdessen: typografische Präzision, harte Kontraste, subtile Bewegung.

### 2.2 Farbpalette

```
Primär     #0A0A0A    Tiefschwarz (Hintergrund)
Sekundär   #1A1A1A    Anthrazit (Cards, Panels)
Akzent     #E8181E    Racing Rot (CTAs, Highlights, Hover)
Akzent 2   #FF6B00    Performance Orange (Badges, Sekundär-CTAs)
Neutral    #2C2C2C    Mittelgrau (Trennlinien, Subtext-BG)
Text Hell  #F5F5F5    Off-White (Headlines, Primary Text)
Text Muted #8A8A8A    Grau (Subtext, Meta)
Overlay    #FFFFFF08  Glasmorphism-Schicht
```

### 2.3 Typografie

```
Display / Headline:  Archivo (Google Fonts, Black / ExtraBold weight)
                     — Scharf, technisch-präzise, Helvetica-verwandt
                     — Horizontale Terminals wie Helvetica Neue, aber mit
                       mehr Charakter und industrieller Kante
                     — Für Hero, Section Titles, Zahlen, Großbuchstaben-Labels
                     — letter-spacing: -0.02em bis -0.04em bei großen Größen

Subheadlines:        DM Sans (700, 600)
                     — Modern, klar, technisch

Body / Fließtext:    DM Sans (400, 500)
                     — Hervorragende Lesbarkeit, zeitlos

Mono / Daten:        JetBrains Mono
                     — Für technische Werte, Stage-Bezeichnungen, Badges
```

**Schriftgrößen-Skala (rem):**
```
xs: 0.75   sm: 0.875   base: 1   lg: 1.125   xl: 1.25
2xl: 1.5   3xl: 1.875   4xl: 2.25   5xl: 3   6xl: 3.75
Hero: 7–10rem (Archivo Black, fluid, letter-spacing: -0.03em)
```

### 2.4 Design-Token (CSS-Variablen)

```css
:root {
  --color-bg:        #0A0A0A;
  --color-surface:   #1A1A1A;
  --color-border:    #2C2C2C;
  --color-accent:    #E8181E;
  --color-accent-2:  #FF6B00;
  --color-text:      #F5F5F5;
  --color-muted:     #8A8A8A;

  --font-display:    'Archivo', sans-serif;
  --font-body:       'DM Sans', sans-serif;
  --font-mono:       'JetBrains Mono', monospace;

  --radius-sm:  4px;
  --radius-md:  8px;
  --radius-lg:  16px;
  --radius-xl:  24px;

  --shadow-accent: 0 0 40px rgba(232, 24, 30, 0.15);
  --shadow-card:   0 4px 24px rgba(0, 0, 0, 0.6);
  --glow-red:      0 0 80px rgba(232, 24, 30, 0.08);
}
```

---

## 3. Seitenarchitektur

```
/                     → Homepage
/leistungen           → Alle Services (mit Filter)
/chiptuning           → Chiptuning Detail
/eco-tuning           → ECO-Tuning Detail
/dsg-optimierung      → DSG/Getriebe Detail
/abgasanlagen         → Abgasanlagen + Downpipes Detail
/leistungsmessungen   → Leistungsprüfstand Detail
/codierungen          → BMW & VAG Codierungen
/lkw-agrar            → LKW & Agrar
/fahrzeuge            → Unterstützte Marken
/bewertungen          → Alle Reviews
/kontakt              → Kontaktformular + Karte
/impressum            → Pflichtseite
/datenschutz          → DSGVO
```

---

## 4. Homepage — Alle Sektionen mit Copywriting

### 4.1 Hero-Sektion

**Layout:** Full-viewport. Dunkler Overlay über einem Hintergrundbild/-video (Motorraum-Close-up oder Chiptuning am Steuergerät, dynamisch beleuchtet). Roter Licht-Akzent von links. Parallax-Scroll-Effekt via Framer Motion.

```
HEADLINE (Archivo, ~8–10rem, fluid):
"MEHR LEISTUNG. WENIGER VERBRAUCH."

SUBHEADLINE (DM Sans 500, 1.25rem, --color-muted):
Professionelles Chiptuning & Kennfeldoptimierung in Koblenz —
über 12 Jahre Erfahrung, 90+ Bewertungen, Tuning-Garantie inklusive.

CTA PRIMÄR (Akzent-Rot, Archivo):
[ JETZT ANFRAGEN ]

CTA SEKUNDÄR (Ghost-Button):
[ LEISTUNGEN ENTDECKEN ]

HERO-META (unten links, JetBrains Mono, klein):
Im Sinderfeld 11 · 56072 Koblenz · 0176 840 768 07

STAT-LEISTE (unten, 3 Spalten, horizontale Linie oben):
12+          90+          100%
Jahre Erfahrung   Bewertungen   Marken
```

**Hintergrundbeschreibung:** Dramatisches Foto oder kurzes, stummgeschaltetes Video — Nahaufnahme eines Motorsteuergeräts mit Laptop und Diagnose-Interface, beleuchtet durch eine einzelne warme Lichtquelle. Alternativ: Motorraum-Detailaufnahme eines getunten Fahrzeugs. Overlay: `linear-gradient(135deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.5) 100%)`.

**Framer Motion:** Hero-Text mit `staggerChildren` einblenden (0.1s Versatz pro Element). Stat-Leiste mit `slideUp + fadeIn` bei Scroll-Sichtbarkeit.

---

### 4.2 Trust Badges

**Layout:** 4-spaltige Leiste, dunkelgrauer Hintergrund (`--color-surface`), dünne rote Trennlinie oben. Icons: Lucide React oder benutzerdefinierte SVGs.

```
BADGE 1
Icon: Shield (rot)
Titel: Tuning-Garantie
Text: Motorgarantie in Kooperation mit VDAT & ATDS Schweiz

BADGE 2
Icon: Zap (rot)
Titel: Bis zu +55% Leistung
Text: Messbare Ergebnisse bei Turbomotoren — ohne Motoröffnung

BADGE 3
Icon: Leaf (rot)
Titel: ECO-Tuning
Text: Bis zu 15% Kraftstoffersparnis bei gleichem Fahrverhalten

BADGE 4
Icon: Wrench (rot)
Titel: 12+ Jahre Expertise
Text: Hunderte optimierte Fahrzeuge — alle Marken, alle Motortypen
```

---

### 4.3 Features / About (Bento Grid)

**Layout:** Asymmetrisches CSS-Grid (Bento-Style). 1 großes visuelles Panel links, 3 Feature-Cards rechts gestapelt. Framer Motion: Cards tauchen beim Scroll mit `whileInView` + `y: 40 → 0` auf.

#### Großes visuelles Panel (links, 60% Breite)
```
Hintergrundbild: Fahrzeug auf dem Leistungsprüfstand oder
                 Technik-Close-up (Turbolader / ECU)
Overlay-Card (unten links, glasmorphism):

  "DEIN TUNER IN KOBLENZ"   ← JetBrains Mono, rot, klein
  Über AE Performance        ← DM Sans 700
  
  Eduard Model und sein Team optimieren seit über 12 Jahren
  die Software-DNA von Fahrzeugen aller Klassen. Vom täglichen
  Pendlerauto bis zum Sportwagen — individuelle Kennfeldoptimierung
  direkt am Steuergerät, ohne Hardware-Eingriff.
  
  [ Über uns ]  ← Ghost-CTA
```

#### Feature Card 1
```
Icon: Cpu (rot)
Titel: Softwareoptimierung direkt am ECU
Text: Alle relevanten Kennfelder — Ladedruck, Einspritzzeit,
      Zündzeitpunkt — werden präzise auf Ihr Fahrzeug abgestimmt.
      Kein Chip-Tausch. Keine Hardware-Modifikation.
Badge: [STAGE 1 / 2 / 3]
```

#### Feature Card 2
```
Icon: BarChart2 (rot)
Titel: Mobiler Leistungsprüfstand
Text: Vor und nach der Optimierung messen wir die tatsächliche
      Motorleistung — transparent, nachvollziehbar, dokumentiert.
Badge: [MESSTECHNIK]
```

#### Feature Card 3
```
Icon: Car (rot)
Titel: 50+ unterstützte Marken
Text: Von Audi über BMW und Mercedes bis VW — AE Performance
      kennt die Eigenheiten jedes Steuergeräts. Für PKW, LKW
      und Landmaschinen.
Badge: [ALLE MARKEN]
```

---

### 4.4 Services-Grid

**Layout:** 3-4 Spalten Grid, Card-Style mit dunkelgrauem Hintergrund, rotem Hover-Glow, Kategorie-Badge oben rechts. Framer Motion: `staggerChildren` auf dem Grid-Container.

```
SERVICE 1
Name:        Chiptuning Stage 1
Beschreibung: Softwareoptimierung ab Werk ohne Hardwareänderung.
              Bis zu +30% Leistung und +35% Drehmoment.
Preis:       ab 299 €
Kategorie:   Chiptuning
Badge:       BESTSELLER

SERVICE 2
Name:        Chiptuning Stage 2
Beschreibung: Kombiniert mit Ansaug- und Abgasoptimierung für
              maximale Effektivität. Ideal nach Hardwareumbau.
Preis:       ab 499 €
Kategorie:   Chiptuning
Badge:       EMPFOHLEN

SERVICE 3
Name:        Chiptuning Stage 3
Beschreibung: Volloptimierung mit neuen Motorkomponenten.
              Für Hochleistungsanwendungen im Motorsport-Bereich.
Preis:       Auf Anfrage
Kategorie:   Chiptuning
Badge:       PREMIUM

SERVICE 4
Name:        ECO-Tuning
Beschreibung: Mehr Effizienz, weniger Verbrauch. Bis zu 15%
              Kraftstoffersparnis ohne Leistungseinbußen.
Preis:       ab 249 €
Kategorie:   ECO
Badge:       UMWELT

SERVICE 5
Name:        DSG-Optimierung
Beschreibung: Perfektes Schaltverhalten für Audi, VW, Seat,
              Skoda. Schnellere Schaltvorgänge, bessere Response.
Preis:       ab 199 €
Kategorie:   Getriebe
Badge:       VAG SPEZIAL

SERVICE 6
Name:        Mercedes Getriebeoptimierung
Beschreibung: Individuelle Abstimmung der 7G-Tronic und
              9G-Tronic Getriebe für mehr Fahrdynamik.
Preis:       ab 249 €
Kategorie:   Getriebe
Badge:       MERCEDES

SERVICE 7
Name:        BMW Getriebeoptimierung
Beschreibung: Optimierung der ZF-Automatik in BMW-Modellen.
              Sportlicheres Schaltprogramm, weniger Kriechverlust.
Preis:       ab 249 €
Kategorie:   Getriebe
Badge:       BMW

SERVICE 8
Name:        Leistungsmessungen
Beschreibung: Mobiler Leistungsprüfstand — genaue Ermittlung
              von PS und Nm vor und nach dem Tuning.
Preis:       ab 99 €
Kategorie:   Diagnose
Badge:       MESSTECHNIK

SERVICE 9
Name:        Abgasanlagen
Beschreibung: Umbau auf Performance-Auspuff. Mehr Durchfluss,
              besserer Sound, optionales Soundmodul nachrüstbar.
Preis:       Auf Anfrage
Kategorie:   Abgasanlage
Badge:       SOUND

SERVICE 10
Name:        Downpipes
Beschreibung: Downpipe-Upgrade für spürbare Mehrleistung,
              verbesserten Turbo-Response und satten Klang.
Preis:       Auf Anfrage
Kategorie:   Abgasanlage
Badge:       UPGRADE

SERVICE 11
Name:        BMW & VAG Codierungen
Beschreibung: Freischaltung werksseitig gesperrter Funktionen.
              Komfortblinker, Sitzheizung, Video in Motion uvm.
Preis:       ab 79 €
Kategorie:   Codierung
Badge:       SOFTWARE

SERVICE 12
Name:        Deaktivierungen (AGR / DPF / EGR)
Beschreibung: AGR-Ventil, DPF, Saugrohrklappen, Lambdasonde,
              Drallklappen — fachgerechte Softwaredeaktivierung.
Preis:       Auf Anfrage
Kategorie:   Deaktivierung
Badge:       SPEZIALIST
```

---

### 4.5 Testimonials

**Layout:** 3×3 Grid (Desktop), Carousel (Mobile). Cards mit dunklem Hintergrund, rotem Akzent-Rand links (3px), Sterne in Orange. Framer Motion: horizontales Scrollen auf Mobile, Fade-In auf Desktop.

```
REVIEW 1
Name:    Fabian K.
Stadt:   Koblenz
Rating:  ⭐⭐⭐⭐⭐
Quote:   "Ich bin positiv überrascht — das merkt man so geil!
          Übertrieben geil, vielen Dank! Kann ich nur weiterempfehlen."
Service: Stage 1 Chiptuning

REVIEW 2
Name:    E.K.
Stadt:   Koblenz
Rating:  ⭐⭐⭐⭐⭐
Quote:   "Man merkt den Unterschied sofort. Der Wagen spricht schnell
          an, ist spritzig und zügig. Gute Arbeit, bin positiv überrascht."
Service: Stage 2 Tuning

REVIEW 3
Name:    Maik S.
Stadt:   Koblenz
Rating:  ⭐⭐⭐⭐⭐
Quote:   "Alles hat perfekt funktioniert — vom ersten Treffen bis zur
          Abholung. Unkomplizierte Beratung. Mein Vertrauen habt ihr!"
Service: Chiptuning

REVIEW 4
Name:    Michael B.
Stadt:   Hamburg
Rating:  ⭐⭐⭐⭐⭐
Quote:   "Habe meinen Passat B8 2.0 TDI chipen lassen — Stage 1+.
          Das Auto läuft wie die Sau. Top Arbeit, bin mehr als zufrieden!"
Service: VW Chiptuning Stage 1+

REVIEW 5
Name:    Thomas R.
Stadt:   Koblenz
Rating:  ⭐⭐⭐⭐⭐
Quote:   "Wer spürbar mehr Leistung braucht und eine 1A-Beratung möchte,
          ist aufgefordert AE Performance aufzusuchen. Super Preis-Leistung."
Service: Mercedes Chiptuning

REVIEW 6
Name:    Markus F.
Stadt:   Bonn
Rating:  ⭐⭐⭐⭐⭐
Quote:   "War anfangs skeptisch, aber die Ergebnisse auf dem
          Prüfstand haben mich überzeugt. Exakt das, was versprochen wurde."
Service: Leistungsmessung + Stage 1

REVIEW 7
Name:    Alex D.
Stadt:   Trier
Rating:  ⭐⭐⭐⭐⭐
Quote:   "DSG-Optimierung am Audi A4 — Schaltverhalten ist jetzt
          komplett anders. Spürbar direkter, macht viel mehr Spaß."
Service: DSG-Optimierung Audi

REVIEW 8
Name:    Sven K.
Stadt:   Mainz
Rating:  ⭐⭐⭐⭐⭐
Quote:   "Für mich gibt es nur eine Tuning-Firma in der Region:
          AE Performance. Professionell, ehrlich, fair. Danke nochmals!"
Service: BMW Chiptuning

REVIEW 9
Name:    Julia M.
Stadt:   Koblenz
Rating:  ⭐⭐⭐⭐⭐
Quote:   "ECO-Tuning am Diesel — tatsächlich weniger Verbrauch auf
          der Langstrecke. Freundliche Beratung, schnelle Abwicklung."
Service: ECO-Tuning
```

**Unterhalb des Grids:**
```
[→ Alle Bewertungen auf Google lesen]  ← Link zu Google Maps
```

---

### 4.6 CTA-Banner

**Layout:** Volle Breite, roter Hintergrund (`--color-accent`), weißer Text. Diagonaler Clip-Path oben und unten. Framer Motion: leichtes Pulsieren auf dem CTA-Button.

```
HEADLINE (Archivo, groß, weiß):
"BEREIT FÜR MEHR LEISTUNG?"

SUBTEXT (DM Sans, mittel, rgba(255,255,255,0.85)):
Kostenlose Erstberatung — kein Risiko, keine versteckten Kosten.

VALUE PROPS (3 Spalten, Icons weiß):

  ✓ Checkmark   Kostenlose Beratung
                Unverbindlich und persönlich — vor Ort oder telefonisch.

  ⚡ Zap         Schnelle Umsetzung
                Software-Optimierung in 2–3 Stunden abgeschlossen.

  🛡  Shield      Tuning-Garantie
                Motor- und Antriebsstranggarantie als optionaler Schutz.

CTA-BUTTON (weiß, Text rot, Archivo):
[ JETZT TERMIN ANFRAGEN ]
```

---

### 4.7 Newsletter-Sektion

**Layout:** Zentriert, schmaler Container, dunkler Hintergrund mit dezenter Textur. Einfaches E-Mail-Eingabefeld.

```
HEADLINE (Archivo, groß):
"TUNING-NEWS & ANGEBOTE"

SUBTEXT (DM Sans, --color-muted):
Erhalte exklusive Angebote, neue Fahrzeug-Projekte und Tipps direkt
in dein Postfach. Kein Spam — nur echte Performance-News.

FORMULAR:
[  Deine E-Mail-Adresse          ] [ ANMELDEN → ]

DATENSCHUTZ-HINWEIS (sehr klein, --color-muted):
Mit der Anmeldung stimmst du unserer Datenschutzerklärung zu.
Du kannst dich jederzeit abmelden.
```

---

### 4.8 Footer

**Layout:** 4-spaltig auf Desktop, gestapelt auf Mobile. Dunkelster Hintergrund (`#050505`). Dünne rote Trennlinie oben.

```
SPALTE 1 — Marke
Logo (SVG)
"AE Performance"  ← Archivo
TAGLINE:
"Dein Tuner in Koblenz — seit über 12 Jahren."

Adresse:
Im Sinderfeld 11
56072 Koblenz

Kontakt:
0176 840 768 07
info@ae-performance.de

Social Icons: Instagram | Facebook

SPALTE 2 — Leistungen
Chiptuning
ECO-Tuning
DSG-Optimierung
Abgasanlagen & Downpipes
Leistungsmessungen
BMW & VAG Codierungen
Deaktivierungen
LKW & Agrar

SPALTE 3 — Unternehmen
Über uns
Fahrzeuge & Marken
Bewertungen
Projekte / Instagram
Tuning-Garantie

SPALTE 4 — Support
Kontakt
Terminanfrage
FAQ / Häufige Fragen
Impressum
Datenschutz
Cookie-Richtlinie

FOOTER-BOTTOM (Trennlinie + 1 Zeile):
© 2026 AE Performance · Im Sinderfeld 11, 56072 Koblenz
· Impressum · Datenschutz
```

---

## 5. Zusätzliche Seiten

### 5.1 Leistungsübersicht — /leistungen

**Zweck:** Übersichtsseite aller Services mit Kategorie-Filter-Tabs.

**Seitenstruktur:**

```
HERO (schmal, 40vh):
Headline: "ALLE LEISTUNGEN"
Subtext: Professionelles Chiptuning & Fahrzeugoptimierung in Koblenz

FILTER-TABS (sticky, mit Framer Motion underline-Animation):
[ Alle ] [ Chiptuning ] [ ECO ] [ Getriebe ] [ Abgasanlage ]
[ Codierung ] [ Diagnose ] [ Deaktivierung ] [ LKW & Agrar ]

SERVICES-GRID:
Gleiche Cards wie Homepage Services-Grid (12 Items),
gefiltert nach aktivem Tab. Filterwechsel animiert mit
Framer Motion layoutId für smooth Reflow.

Jede Card enthält:
- Kategorie-Badge (farbcodiert nach Kategorie)
- Service-Name (DM Sans 700)
- Kurzbeschreibung
- Preis / "Auf Anfrage"
- CTA: [ Mehr erfahren ] → Detail-Seite
        [ Anfragen ]     → Kontakt mit vorausgefülltem Service

BOTTOM CTA:
"Deinen Service nicht gefunden? Ruf uns einfach an."
[ 0176 840 768 07 ] [ Kontakt ]
```

**Kategorie-Farbcodes (Badge-Hintergründe):**
```
Chiptuning:   #E8181E (rot)
ECO:          #22C55E (grün)
Getriebe:     #3B82F6 (blau)
Abgasanlage:  #F97316 (orange)
Codierung:    #A855F7 (lila)
Diagnose:     #EAB308 (gelb)
Deaktivierung:#6B7280 (grau)
LKW & Agrar:  #78716C (braun)
```

---

### 5.2 Kontaktseite — /kontakt

```
HERO (schmal):
Headline: "TERMIN ANFRAGEN"
Subtext: Kostenlose Erstberatung — unverbindlich, persönlich, schnell.

LAYOUT: 2-spaltig
Links:  Kontaktformular
Rechts: Kontaktdaten + Google Maps Embed

FORMULAR-FELDER:
- Vorname + Nachname (2-spaltig)
- E-Mail-Adresse
- Telefonnummer
- Fahrzeug (Marke, Modell, Baujahr, Motorisierung)
- Gewünschte Leistung [Dropdown: alle Services]
- Nachricht / Beschreibung [Textarea]
- DSGVO-Checkbox: "Ich habe die Datenschutzerklärung gelesen..."
- [ ANFRAGE ABSENDEN ]

KONTAKTBOX (rechts):
Adresse, Telefon, E-Mail, Öffnungszeiten
Google Maps Embed (Im Sinderfeld 11, Koblenz)
```

---

## 6. Technische Anforderungen

### 6.1 Performance
- Lighthouse Score ≥ 90 (Performance, Accessibility, SEO)
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms
- Bilder: WebP-Format, `next/image` mit Lazy Loading
- Fonts: `next/font` mit `display: swap`

### 6.2 SEO
- Structured Data: `LocalBusiness` + `AutoRepair` Schema
- Meta-Tags: eindeutige Title/Description pro Seite
- Open Graph Tags für Social Sharing
- Sitemap.xml automatisch generiert
- robots.txt konfiguriert

### 6.3 DSGVO
- Cookie-Consent-Banner (opt-in für Analytics)
- Datenschutzerklärung und Impressum (Pflichtseiten)
- Google Analytics / Plausible nur nach Consent
- Kontaktformular: Datenspeicherung nur nach Einwilligung

### 6.4 Framer Motion — Animationsplan

| Element | Animation | Trigger |
|---|---|---|
| Hero Headline | `y: -20 → 0, opacity: 0 → 1` | Page load |
| Hero Subtext | `y: 20 → 0`, 0.2s delay | Page load |
| Hero CTAs | `scale: 0.95 → 1`, 0.4s delay | Page load |
| Trust Badges | `staggerChildren: 0.1s` | InView |
| Bento Cards | `y: 40 → 0, opacity: 0 → 1` | InView |
| Service Cards | `staggerChildren: 0.08s` | InView |
| Testimonials | Horizontal drag/scroll (mobile) | — |
| CTA Button | `scale: 1 → 1.04` | Hover |
| Nav Links | Underline `scaleX: 0 → 1` | Hover |
| Filter Tabs | `layoutId` shared element | Click |
| Page transitions | `opacity: 0 → 1` | Route change |

### 6.5 Komponenten-Struktur (Next.js)

```
src/
├── app/
│   ├── layout.tsx           ← Root Layout, Fonts, Meta
│   ├── page.tsx             ← Homepage
│   ├── leistungen/
│   │   └── page.tsx
│   ├── kontakt/
│   │   └── page.tsx
│   ├── chiptuning/
│   │   └── page.tsx
│   └── ... (weitere Detail-Seiten)
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── TrustBadges.tsx
│   │   ├── BentoFeatures.tsx
│   │   ├── ServicesGrid.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTABanner.tsx
│   │   ├── Newsletter.tsx
│   │   └── FilteredServices.tsx
│   └── ui/
│       ├── ServiceCard.tsx
│       ├── TestimonialCard.tsx
│       ├── Badge.tsx
│       ├── Button.tsx
│       └── SectionTitle.tsx
├── data/
│   ├── services.ts          ← Alle 12 Services als Array
│   ├── testimonials.ts      ← Alle 9 Reviews als Array
│   └── brands.ts            ← Alle unterstützten Marken
└── styles/
    └── globals.css          ← CSS-Variablen, Resets
```

---

## 7. Offene Punkte & Handoff-Notes

| Thema | Status | Verantwortlich |
|---|---|---|
| Echte Fotos (Werkstatt, Fahrzeuge, Eduard) | ⏳ Offen | Kunde liefert |
| Video für Hero-Hintergrund | ⏳ Optional | Kunde / Stock |
| Preise bestätigen | ⏳ Offen | Kunde bestätigt |
| Backend Formular (Resend / Nodemailer) | 🔧 Zu implementieren | Entwickler |
| Google Analytics / Plausible ID | ⏳ Offen | Kunde |
| Domain-Weiterleitung ae-performance.de | ⏳ Abstimmen | Kunde + Entwickler |
| Google Maps API Key für Kontaktseite | ⏳ Offen | Entwickler |
| Cookie-Consent-Lösung (z.B. Cookiebot) | 🔧 Zu konfigurieren | Entwickler |

---

## 8. Referenz-URLs

- **Instagram:** https://www.instagram.com/aeperformance_/
- **Facebook:** https://www.facebook.com/AEPerformance.de
- **Google Maps:** https://maps.app.goo.gl/fvRQa7KPJofkpjpi8
- **Aktuelle Website:** https://ae-performance.de
- **21st.dev:** https://21st.dev (Design-Komponenten)

---

*PRD erstellt April 2026 — bereit für Claude Code Handoff*

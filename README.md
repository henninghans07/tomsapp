# Konter-Trainer

Eine Lern-App, um Konter-Wissen für Videospiele zu üben: Welche Karte/Aktion setzt du,
wenn dein Gegner eine bestimmte Karte spielt oder einen bestimmten Zug macht?

Vorinstalliert sind Beispiel-Daten für **Clash Royale** (Karten-Konter) und
**Street Fighter 6** (Antworten auf gegnerische Angriffe/Setups) – das Prinzip lässt
sich aber auf beliebige Handyspiele, PC-Spiele, PlayStation/Xbox-Spiele etc. übertragen.

## Features

- **Spieleübersicht** – vorbereitete Spiele plus eigene Spiele anlegen
- **Karten-Browser** – pro Spiel alle gegnerischen Karten/Situationen mit den passenden
  Kontern, jeweils bewertet als harter Konter / gute Option / situativ
- **Übungsmodus (Quiz)** – zufällige gegnerische Karte, Mehrfachauswahl der richtigen
  Antwort, sofortiges Feedback inkl. Begründung
- Eigene Karten/Situationen und Konter lassen sich jederzeit ergänzen
- Fortschritt wird lokal gespeichert (localStorage); häufig falsch beantwortete Karten
  tauchen im Quiz häufiger auf

## Entwicklung

```bash
npm install
npm run dev      # Dev-Server
npm run build    # Produktions-Build
```

Tech-Stack: React, TypeScript, Vite, Tailwind CSS, React Router.

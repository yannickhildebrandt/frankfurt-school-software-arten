# Spec: software-arten

> **Status:** Draft
> **Folien-Bezug:** materials/Digitale Technologien II-2 - Software.pptx, Slides 10, 13, 23 (+ Recap-Bezug auf 1. Sem.)
> **Erstellt:** 2026-05-03

---

## 1. Vision & Lernziel

**Worum geht's?**
Eine kleine interaktive Seite, die den Unterschied zwischen **Systemsoftware**, **Unterstützungssoftware** und **Anwendungssoftware** in einem Schichtendiagramm zeigt — von der Hardware unten bis zum Nutzer oben.

**Konzept aus der Vorlesung:** Folie 10 nennt explizit „Software mit Betriebssystemen, Unterstützungssoftware und Anwendungsprogrammen". Folie 23 fragt: „Nennen Sie Beispiele für Systemsoftware und Anwendungssoftware." Diese App beantwortet die Frage visuell und ergänzt die mittlere Schicht (Unterstützungssoftware), die Studierende oft mit Systemsoftware verwechseln.

**Lernziele (Bloom):**
- **Erkennen:** Studierende können Beispiele den drei Software-Arten zuordnen
- **Erklären:** Studierende können benennen, mit wem jede Schicht „interagiert" (Hardware ↔ Entwickler/IT ↔ Endnutzer)
- **Abgrenzen:** Studierende verstehen, warum Antivirus oder Compiler keine Anwendungssoftware ist

## 2. Zielgruppe & Kontext

- **Primär:** Studierende Fachwirt Digitalisierung, 2. Semester
- **Einsatz:** ✅ Live in der Vorlesung als 60-Sekunden-Erklär-Visualisierung  ✅ Selbststudium  ✅ Klausurvorbereitung (Folie 23)
- **Vorwissen:** Hardware/Software-Recap aus 1. Semester (Folie 10)

## 3. Funktionale Anforderungen

- Die Seite zeigt einen **isometrisch-3D-gerenderten Schichtenstack** mit 4 Ebenen (von oben nach unten):
  1. Anwendungssoftware
  2. Unterstützungssoftware
  3. Systemsoftware
  4. Hardware (Kontext)
- **Aktions-Auswahl** oben: 4 reale Nutzer-Szenarien als Buttons:
  - 📄 „Datei in Word speichern"
  - 🌐 „Webseite im Browser laden"
  - 🎵 „Spotify-Song abspielen"
  - 🖼️ „Foto-Filter in Photoshop"
- Beim Klick auf eine Aktion wird die **Daten-Reise animiert**:
  - Ein Paket-Glyph wandert von „Nutzer" oben sequenziell durch jede Schicht bis zur Hardware
  - Jede aktuell aktive Schicht **pulst / glüht**
  - Im Step-Panel rechts wird der aktuelle Schritt textuell erklärt („Word verpackt deinen Text als .docx-Datei …")
- Klick auf eine Schicht (statt Aktion) zeigt deren **statische Definition + Aufgabe + Beispielliste**
- Bei der Schicht **Anwendungssoftware** werden die drei Unterkategorien aus Folie 13 als eigene Karten dargestellt:
  - 💼 **Betriebswirtschaftliche Software** (Finanz-/Rechnungswesen, HR, Materialwirtschaft) — z. B. SAP, DATEV, Personio, Salesforce
  - ⚙️ **Technische Software** (CAD, Mathematik, Statistik, Foto/Video/Audio) — z. B. AutoCAD, MATLAB, SPSS, Photoshop
  - 🤝 **Querschnittssysteme** (Office, Kommunikation, DMS) — z. B. Office 365, Teams, Confluence
- Animations-Status: Play / Pause / Reset / Geschwindigkeit (Standard: 1×, optional 0.5× und 2×)
- Die Schicht-Reihenfolge mit Pfeilen „Nähe zum Nutzer ↑" und „Nähe zur Hardware ↓" bleibt sichtbar

## 4. Nicht-funktionale Anforderungen

- **Bedienbarkeit:** ohne Anleitung in < 10 Sekunden verstehbar (Schichten = visuell sofort lesbar)
- **Effizienz:** Wechsel zwischen Schichten unter 100 ms, keine Netzwerk-Calls
- **Übertragbarkeit:** läuft als reine Static Page auf Cloudflare Pages, keine Build-Pipeline nötig
- **Bedienbarkeit / Barrierefreiheit:** Tastatur-navigierbar (Tab/Enter), Farben mit ausreichendem Kontrast

## 4a. Tech-Stack

- ✅ **Static Web (HTML/CSS/Vanilla-JS)** — single `index.html`, optional separate `style.css` und `script.js`
- ☐ ~~Streamlit~~ — overkill für eine reine Erklär-Visualisierung
- ☐ ~~Vite/Astro~~ — kein Build-Step nötig

**Begründung:** Das ist eine kleine Erklär-Visualisierung mit minimaler Logik (Schicht aktivieren). Ein Static-File-Layout ist am leichtgewichtigsten, sofort auf Cloudflare Pages deploybar (drag & drop), und der Quellcode bleibt für Studierende lesbar — sie sehen pures HTML/CSS/JS.

**Deploy-Ziel:** Cloudflare Pages (oder lokal per `python -m http.server`)

## 5. UX-Flow

1. Studierender öffnet die Seite → sieht den Titel **„Software-Arten — Wer macht was?"** und das Schichtendiagramm
2. Default-Aktivität: oberste Schicht **Anwendungssoftware** ist hervorgehoben, Detail-Panel zeigt Definition + Beispiele
3. Studierender klickt auf **Unterstützungssoftware** → Highlight wandert, Detail-Panel wechselt
4. Studierender klickt auf **Systemsoftware** → dasselbe
5. Pfeil/Label rechts vom Diagramm zeigt: „Nähe zur Hardware" oben mit Pfeil nach unten
6. Pfeil/Label links vom Diagramm zeigt: „Nähe zum Nutzer" oben mit Pfeil nach oben

**ASCII-Mockup:**

```
+---------------------------------------------------------+
|  Software-Arten — Wer macht was?                         |
|                                                          |
|   [Nutzer 👤]                                            |
|     ↓                                                    |
|   ┌──────────────────────────────┐   ┌─────────────────┐ |
|   │ Anwendungssoftware  [aktiv]  │   │ Definition      │ |
|   ├──────────────────────────────┤   │ ...             │ |
|   │ Unterstützungssoftware       │   │ Aufgabe         │ |
|   ├──────────────────────────────┤   │ ...             │ |
|   │ Systemsoftware               │   │ Beispiele       │ |
|   ├──────────────────────────────┤   │ • Word          │ |
|   │ Hardware                     │   │ • SAP           │ |
|   └──────────────────────────────┘   │ • Browser       │ |
|     ↑                                └─────────────────┘ |
|   [Hardware-Nähe]                                        |
+---------------------------------------------------------+
```

## 6. Akzeptanzkriterien

- [ ] Seite öffnet im Browser ohne Konsole-Fehler
- [ ] Drei Software-Schichten sind klickbar, Hardware nicht
- [ ] Klick wechselt Highlight + Detail-Panel
- [ ] Jede Schicht hat: Definition, Aufgabe, ≥ 4 Beispiele
- [ ] Tastatur-Navigation funktioniert (Tab + Enter/Space)
- [ ] Layout funktioniert auf Desktop (≥ 1024 px) und Tablet (≥ 768 px)
- [ ] Beispiele entsprechen den Quellen (Abts/Mülder 2017, Kaufmann/Mülder 2023, Kaufmann/Meier 2023)
- [ ] Ein Folien-Verweis ist im Footer sichtbar

## 7. Out of Scope

- Kein Quiz / keine Selbsttest-Funktionalität (das wäre eine separate App)
- Keine vertiefende OS-/Compiler-Erklärung
- Keine Persistenz, kein Score, kein Login
- Keine Animationen über einfache Hover/Aktiv-Übergänge hinaus
- Keine mobile-First-Optimierung unter 768 px (Vorlesungsbeamer + Laptop reichen)

## 8. Quellen

- Slide 10: „Software mit Betriebssystemen, Unterstützungssoftware und Anwendungsprogrammen" (Kaufmann/Mülder 2023, S. 29)
- Slide 13: Anwendungssoftware-Definition (Abts/Mülder 2017, S. 57ff.)
- Slide 23: Klausurfrage „Systemsoftware vs. Anwendungssoftware"

## 9. Inhalt der drei Schichten

### Systemsoftware
- **Definition:** Software, die den Computer betriebsbereit macht und Hardware-Zugriff steuert
- **Aufgabe:** vermittelt zwischen Hardware und allen anderen Programmen; verwaltet Ressourcen (CPU, Speicher, Geräte)
- **Beispiele:** Betriebssystem (Windows, macOS, Linux, Android), Gerätetreiber (Drucker, Grafikkarte), Firmware/BIOS/UEFI

### Unterstützungssoftware
- **Definition:** Werkzeuge, die nicht direkt eine Endnutzer-Aufgabe lösen, sondern Entwicklung, Betrieb und Schutz von Systemen unterstützen
- **Aufgabe:** dient IT-Profis und im Hintergrund auch Endnutzern (z.B. beim Schutz vor Schadsoftware); ergänzt das Betriebssystem um nützliche Dienste
- **Beispiele:** Compiler/Interpreter (z.B. Python), Datenbanksysteme (DBMS — z.B. PostgreSQL), Antivirus/Firewall, Backup-Tools, Pack-/Komprimierungs-Tools (z.B. 7-Zip), Editoren/IDEs (z.B. VS Code)

### Anwendungssoftware
- **Definition:** Programme, die direkt vom Anwender für eine konkrete fachliche Aufgabe genutzt werden
- **Aufgabe:** löst eine inhaltliche Aufgabe der Nutzer:in (kaufmännisch, technisch, kommunikativ)
- **Beispiele:** Microsoft Word / Excel, SAP (ERP), Browser (Chrome, Firefox), Photoshop, WhatsApp / Teams, CAD-Software, Spiele

## 10. Offene Fragen

- Soll die mittlere Schicht „Unterstützungssoftware" oder „Systemnahe Software" heißen? (Beide Begriffe sind in der Wirtschaftsinformatik gängig — Folie 10 nutzt „Unterstützungssoftware", daher diesen Begriff verwenden.)

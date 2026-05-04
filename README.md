# software-arten

Kleine interaktive Seite, die den Unterschied zwischen **Systemsoftware**, **Unterstützungssoftware** und **Anwendungssoftware** als Schichtendiagramm zeigt.

→ Spec: [`spec.md`](./spec.md)

## Lokal starten

Einfachster Weg (kein Build):

```bash
cd apps/software-arten
python -m http.server 8000
```

Dann im Browser: http://localhost:8000

Oder einfach `index.html` direkt im Browser öffnen.

## Deploy auf Cloudflare Pages

1. Auf [pages.cloudflare.com](https://pages.cloudflare.com/) → Projekt anlegen
2. Direkt-Upload: den Inhalt dieses Ordners (`index.html`, `style.css`, `script.js`) hochladen
3. Oder per Git: Repo connecten, Build-Command leer lassen, Output-Verzeichnis: `/`

## Vorlesungsbezug

Slides 10, 13, 23 aus `materials/Digitale Technologien II-2 - Software.pptx`.

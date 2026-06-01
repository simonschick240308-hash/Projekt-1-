# Tennisclub Sattledt – Website

Eine moderne, responsive Website für den Tennisclub Sattledt. Reines HTML, CSS
und JavaScript – ohne Build-Schritt, sofort im Browser lauffähig.

## Seiten

| Datei                  | Inhalt                                            |
|------------------------|---------------------------------------------------|
| `index.html`           | Startseite mit Hero, Highlights, Statistiken, News |
| `verein.html`          | Über den Verein, Werte und Vorstand                |
| `training.html`        | Trainingsangebot und Trainingszeiten               |
| `anlage.html`          | Tennisanlage, Ausstattung und Öffnungszeiten       |
| `mitglied-werden.html` | Mitgliedsbeiträge und Anmeldeformular              |
| `kontakt.html`         | Kontakt, Anfahrt (Karte) und Impressum             |

## Aufbau

```
.
├── index.html
├── verein.html
├── training.html
├── anlage.html
├── mitglied-werden.html
├── kontakt.html
├── css/
│   └── style.css      # zentrales Stylesheet
├── js/
│   └── main.js        # Mobilmenü, Zähler-Animation, Formular-Demo
└── images/            # Platz für eigene Bilder
```

## Lokal ansehen

Einfach `index.html` im Browser öffnen – oder einen kleinen lokalen Server starten:

```bash
python3 -m http.server 8000
# danach http://localhost:8000 im Browser öffnen
```

## Hinweise

- Die verwendeten Bilder werden von [Unsplash](https://unsplash.com) geladen
  (Internetverbindung nötig). Eigene Bilder können in `images/` abgelegt und
  in den HTML-Dateien referenziert werden.
- Das Kontakt-/Anmeldeformular ist eine reine Frontend-Demo ohne Backend.
  Für echten Versand wird ein Server bzw. ein Formular-Dienst benötigt.
- Alle Vereinsdaten (Adresse, Namen, Beiträge) sind Beispieldaten und sollten
  durch die echten Angaben ersetzt werden.

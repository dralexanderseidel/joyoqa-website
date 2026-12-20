# Checkliste: joyoqa Website live schalten

Vor dem Upload zu IONOS alle Punkte abhaken. Ohne die rechtlichen Pflichtangaben sollte die Seite in Deutschland nicht öffentlich erreichbar sein.

---

## 1. Rechtliches (Pflicht in DE)

### Impressum (`impressum.html`)

- [ ] Platzhalter-Text und gelbe Hinweis-Box entfernen
- [ ] **Name oder Firma** eintragen
- [ ] **Vollständige Postanschrift** (Straße, PLZ, Ort, Land)
- [ ] **Kontakt:** E-Mail (und optional Telefon)
- [ ] **Verantwortlich für den Inhalt** (§ 55 RStV) — Name + Adresse
- [ ] Falls gewerblich: **USt-IdNr.** oder **Wirtschafts-ID** (falls vorhanden)
- [ ] Falls Handelsregister: Registergericht + Registernummer

### Datenschutz (`datenschutz.html`)

- [ ] Platzhalter-Text und Hinweis-Box entfernen
- [ ] Vollständige **Datenschutzerklärung** einfügen (Generator z. B. e-recht24.de, activeMind, oder Anwalt)
- [ ] **Hosting-Anbieter** benennen: IONOS SE, Elgendorfer Str. 57, 56410 Montabaur
- [ ] **Kontakt per E-Mail** beschreiben (welche Daten, Zweck, Speicherdauer)
- [ ] **Server-Logfiles** erwähnen (IP, Zeitpunkt, Browsertyp — Standard bei Webhosting)
- [ ] Falls später Analytics/Cookies kommen: entsprechende Abschnitte ergänzen

### E-Mail-Adresse

- [ ] Finale Adresse festlegen (`info@joyoqa.com` oder `info@joyoqa.de`)
- [ ] In `index.html` (Kontaktbereich) anpassen
- [ ] In `impressum.html` anpassen
- [ ] E-Mail-Postfach bei IONOS einrichten und testen

---

## 2. Inhalte & Texte

- [ ] Alle Texte auf Deutsch noch einmal Korrektur lesen
- [ ] Englische Übersetzungen prüfen (Sprachumschalter DE/EN testen)
- [ ] Katalog-Apps, bestehende Begleiter und Miniaturen: Entwicklungsstand und Texte vor Veröffentlichung bestätigen.
- [ ] Philosophie-Zitat final?
- [ ] Kontakt-Text final?

---

## 3. Technik & Dateien

### Lokal testen

- [ ] Seite lokal öffnen: `index.html` oder `npx serve .`
- [ ] Navigation: Über uns, Apps, Miniaturen, Philosophie, Kontakt
- [ ] Impressum und Datenschutz erreichbar
- [ ] Sprachumschalter funktioniert, Wahl wird gespeichert
- [ ] Mobilansicht prüfen (Smartphone oder Browser DevTools)

### Upload-Dateien vollständig?

- [ ] `index.html`
- [ ] `impressum.html`
- [ ] `datenschutz.html`
- [ ] Ordner `css/` (mit `style.css`)
- [ ] Ordner `js/` (`i18n.js`, `main.js`, `legal.js`)
- [ ] Ordner `assets/` (`favicon.svg`, `logo-mark.svg`, `fonts/`, `contemplation/` mit fünf WebP-Bildern, ggf. PNG-Dateien)

---

## 4. IONOS einrichten

### Domain & Hosting

- [ ] Domain registriert (`joyoqa.de` / `joyoqa.com`)
- [ ] Webhosting gebucht und Domain zugewiesen
- [ ] Optional: zweite Domain als Weiterleitung zur Hauptdomain

### Upload

- [ ] FTP-Zugangsdaten aus IONOS notiert
- [ ] Alle Dateien ins **Root-Verzeichnis** hochgeladen (`/`, `htdocs/` oder `public_html/`)
- [ ] Ordnerstruktur auf dem Server = Ordnerstruktur lokal
- [ ] IONOS-Standard-`index.html` überschrieben

### SSL & Domain

- [ ] SSL-Zertifikat (Let's Encrypt) in IONOS aktiviert
- [ ] `https://` funktioniert
- [ ] HTTP leitet auf HTTPS um (IONOS-Einstellung prüfen)

---

## 5. Nach dem Live-Gang testen

- [ ] `https://joyoqa.de` (oder `.com`) lädt korrekt
- [ ] Keine fehlenden Styles (CSS geladen?)
- [ ] Keine fehlenden Bilder/Icons
- [ ] Favicon im Browser-Tab sichtbar
- [ ] `mailto:`-Link öffnet E-Mail-Programm mit richtiger Adresse
- [ ] Impressum und Datenschutz von der Startseite erreichbar
- [ ] Seite auf echtem Smartphone testen

---

## 6. Optional (empfohlen)

- [ ] **Google Search Console** — Domain verifizieren, Sitemap einreichen (falls später relevant)
- [ ] **Open Graph / Social Preview** — Titel, Beschreibung, Vorschaubild für Links in Social Media
- [ ] **Backup** — lokalen Projektordner sichern oder in Git versionieren
- [ ] **App-Links** — sobald Apps in Stores sind: Links in den Karten ergänzen

---

## Schnellreferenz: Was noch Platzhalter ist

| Datei | Was fehlt |
|-------|-----------|
| `impressum.html` | Name, Adresse, verantwortliche Person |
| `datenschutz.html` | Vollständige Datenschutzerklärung |
| `index.html` | E-Mail ggf. an finale Domain anpassen |

---

*Stand: Projekt joyoqa HP — statische Website, kein CMS, kein Tracking (aktuell).*

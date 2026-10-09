# Jan Fonseka — persönliches Portfolio

Mobile-first Website ohne Framework oder Build-Schritt. HTML, CSS und Vanilla JavaScript. Editorial-Gestaltung in Papierweiß, Bordeaux und Terrakotta; Schrift und Porträt liegen lokal.

## Lokal starten

Im Projektordner `python -m http.server 8080 --bind 127.0.0.1` starten und http://127.0.0.1:8080 öffnen. Alternativ `index.html` direkt im Browser öffnen (Clipboard-Funktion steht nur in sicheren Browserkontexten bereit).

## Inhalte

- `index.html`: Vorstellung, Fonseka Digital, GitHub, Bewerbung und Kontakt.
- `styles.css`: mobile Grundgestaltung und Erweiterungen ab 600, 900 und 1200 px.
- `script.js`: zugängliche mobile Navigation, Code-Tabs mit Pfeiltasten, E-Mail kopieren, Jahreszahl.
- `impressum.html`, `datenschutz.html`: Anbieterangaben und technische Datenschutzhinweise. Vor Veröffentlichung Hosting-Angaben vervollständigen und Angaben prüfen.
- `assets/`: Porträt, lokal eingebundene Schrift und Favicon.

## Bewerbung später hinzufügen

Die Bewerbung wird vorerst per E-Mail angefragt. Sobald sie vorliegt:

1. PDF in `assets/bewerbung-jan-fonseka.pdf` ablegen.
2. Den Bewerbungslink in `index.html` auf diese Datei setzen und Text, Absatz und Hinweis auf „Bewerbung ansehen“ umstellen. So bleibt der Link auch ohne JavaScript nutzbar.
3. Optional `applicationUrl` am Anfang von `script.js` setzen. Die HTML-Inhalte bleiben die Grundlage für Betrieb ohne JavaScript.

Keine Lebenslaufdaten oder Qualifikationen wurden erfunden. Der Vorstellungstext beruht auf dem vorhandenen Fonseka-Digital-Auftritt; bitte vor Veröffentlichung persönlich prüfen.

## Kontakt

- GitHub: https://github.com/fonsekajan93-pixel
- E-Mail: fonsekajan93@gmail.com
- WhatsApp: +49 174 3279098 (vom Eigentümer bestätigt)

WhatsApp verwendet einen `wa.me`-Link mit vorbereiteter Nachricht. Es werden keine Nachrichten automatisch versendet, keine Daten auf dem eigenen Server verarbeitet und kein PHP benötigt. Externe Verbindungen entstehen erst beim Öffnen eines Links. Keine Analyse-Skripte, Drittanbieter-Schriften, Cookies oder externen Einbettungen.

## Veröffentlichung

Die Dateien können unverändert auf einem statischen Webserver bereitgestellt werden. HTTPS verwenden. Ein Git-Push veröffentlicht die Website nicht automatisch. Private GitHub-Repositories und öffentliches Webhosting sind getrennte Dinge.

### Gehostete Vorschau mit Sites

Die bestehende Sites-Zuordnung steht in `.openai/hosting.json`. Diese Projekt-ID bei weiteren Veröffentlichungen wiederverwenden. Die Vorschau ist zunächst nur für den Eigentümer freigegeben.

`node build.mjs` kopiert ausschließlich Website-Dateien in das ignorierte Verzeichnis `dist/`. Das Sites-Veröffentlichungsverfahren synchronisiert den Git-Stand, verpackt `dist/` und veröffentlicht die gespeicherte Version. Das GitHub-Remote `origin` bleibt bestehen und erhält weiterhin alle Änderungen.

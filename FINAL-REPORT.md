# Abschlusscheck: jan-fonseka.de

Stand: 10.10.2026. Lokale Umsetzung im bestehenden Branch `codex/website-audit`. Ausgangspunkt `2d0cfe3`; vorhandene Textänderung und bereitgestellte PDF vor Umsetzung mit `6eb8794` gesichert. Kein Push, Upload, Deployment oder Versand einer E-Mail. Die ältere Live-Version wurde ausschließlich lesend geprüft.

## A. Änderungen

| Dateien | Änderung |
| --- | --- |
| `index.html` | Direkte PDF-Links, Download, direkter E-Mail-Kontakt, Bewerbungsmail mit Betreff, gewünschte Hero-Bezeichnung und persönlicher Satz, belegte Cisco-Beschreibung, klare Projektstände und zusammengehörige Praktikumsblöcke. |
| `site.config.js`, `script.js` | PDF aktiviert, Kontakt ohne Aufklappen, öffentliche Adresse konsistent, vorhandene Betreff-Unterstützung verwendet, Kopierrückmeldung erhalten. |
| `styles.css` | Lange Ausbildungsbezeichnung sinnvoll verteilt, mobile Abschnittsabstände von 64 auf 52 px verkürzt, Kontaktaktionen umbrechen, Projektplan nur im Akkordeon. Navy, Bernstein, Monogramm, Porträt, lokale Schrift, technische Illustrationen und Abschnittsstruktur erhalten. |
| `assets/lebenslauf-jan-fonseka.pdf` | Eigentümerdatei unverändert aufgenommen und geprüft. |
| `assets/cisco-netzwerkplan.png` | Bestehender Plan aus dem öffentlichen Cisco-Repository lokal eingebunden. Kein erfundener Packet-Tracer-Screenshot. |
| `datenschutz.html` | Kurze Erklärung zur HTTPS-/TLS-Übertragung und Abgrenzung zur E-Mail ergänzt. Persönliche Angaben und Impressum unverändert. |
| `.htaccess`, `preview.mjs` | PDF-spezifische CSP/Inline-Auslieferung und entsprechende Vorschau; strenge HTML-CSP bleibt bestehen. Netzwerkplan im lokalen Server erlaubt. |
| `build.mjs`, `test.mjs`, `audit-live.mjs` | Enge Build-Allowlist ergänzt, PDF/Betreff/No-JS-Funktion und PDF-Header geprüft, reproduzierbaren rein lesenden Live-Check ergänzt. |
| `release.config.mjs` | Offene Rechts-/Vertragsfragen wieder als nicht bestätigt erfasst. Keine technischen oder Veröffentlichungsfreigaben pauschal aktiviert. |
| `README.md`, `AGENTS.md`, `LEGAL-NOTES.md`, `STRATO-CHECKLIST.md`, `AUDIT-REPORT.md`, `QUALITY-CHECK.md`, `FINAL-REPORT.md` | Aktueller Ablauf, neue Ergebnisse und historische Prüfstände nachvollziehbar getrennt. |

## B. Lebenslauf

- Konfiguration und statische HTML-Links zeigen direkt auf `assets/lebenslauf-jan-fonseka.pdf`. Beschriftung „Lebenslauf ansehen“, mit zugänglichem PDF-Hinweis; zusätzlich Download im Kontaktbereich.
- Beide Seiten mit Poppler gerendert und visuell geprüft. Keine Wohnanschrift, private Telefonnummer oder Geburtsdatum im sichtbaren Dokument bzw. extrahierten Text gefunden. Öffentliche Kontaktadresse korrekt. Metadaten und URI-Links überprüft, keine OpenAction-/AA-Aktion am Dokument. Ein binärer „Content Credentials“-Anhang ist vorhanden; keine Zeugnisse oder weiteren Bewerbungspapiere enthalten. Die Eigentümerdatei wurde nicht umgeschrieben.
- Lokale Auslieferung: HTTP 200, `application/pdf`, `%PDF-`-Dateikopf, vollständige Datei. Browserdownload per SHA-256 mit der Quelle verglichen: identisch.
- Browserlink erreicht die PDF direkt. Der Codex-In-App-Browser stellt den nativen Viewer weiterhin als graue Fläche dar. Die visuelle Browseranzeige ist deshalb nicht als bestanden ausgewiesen. Poppler und der Download funktionieren. Ein Test in normalem Desktop-Chrome/Firefox/Safari sowie auf physischem Android und iOS ist noch erforderlich.
- Chromium dokumentiert Konflikte zwischen globaler HTML-CSP und dem PDF-Viewer: [Chromium-Issue 40213536](https://issuetracker.google.com/issues/40213536). Deshalb ist die öffentliche PDF ausdrücklich von `object-src 'none'` und der HTML-Skript-/Stilrichtlinie ausgenommen. Nur für diesen Dateinamen gilt die eigene CSP mit `base-uri`, `frame-ancestors` und `form-action`; die HTML-Regeln bleiben streng. Der Codex-Viewer lieferte auch danach keine sichtbare PDF, weshalb die Ursache dort nicht abschließend nachgewiesen ist.

## C. Kontakt

Direkte `mailto:kontakt@jan-fonseka.de`-Links im Hero, Kontaktbereich, Praktikumsbereich und Footer. Impressum und Datenschutz führen dieselbe bestätigte Adresse. Die Mailadresse und alle Mailaktionen sind ohne JavaScript nutzbar. „Weitere Bewerbungsunterlagen anfordern“ übergibt exakt den Betreff „Anfrage Bewerbungsunterlagen Jan Fonseka“. Es wurden keine privaten Unterlagen öffentlich ergänzt.

Kopierfunktion im Browser mit sichtbarer und vorgelesener Statusmeldung geprüft. Automatisierte Tests decken Erfolg, verweigerten Clipboard-Zugriff, unsicheren Kontext und ungültige Konfiguration ab. Der vorhandene Inhalt der Zwischenablage wird nicht ausgelesen. Die externe Mail-App wurde nicht geöffnet und keine Nachricht versendet; die geprüften Links übergeben Empfänger und Betreff korrekt. Empfang/Versand hat der Eigentümer zuvor bestätigt.

Kein Formular, CAPTCHA, PHP-Endpunkt oder WhatsApp. Nach ausdrücklicher Betreiberfreigabe steht ausschließlich im Impressum die Telefonnummer `0174 3279098` als antippbarer Link `tel:+491743279098`. Der übrige Kontaktbereich bleibt E-Mail-basiert. STRATO-Spamfilter im Kundenkonto beibehalten. Ein späteres Formular würde serverseitige Eingabevalidierung, Bot-Prüfung, Rate Limiting, Größenbegrenzung und Schutz vor Header-Injection brauchen; es ist nicht implementiert.

## D. Design, Inhalte und Funktionstest

Browseransichten bei 320, 360, 390 und 1440 CSS-Pixeln geprüft: kein horizontaler Überlauf. Hero, Kontakt und Desktop als Screenshots gespeichert. Menü geöffnet, Navigationsziel mit Fokusübergabe erreicht, Escape schließt das Menü. Alle drei Projekt-Akkordeons öffnen, schließen und laden den tatsächlichen Netzwerkplan. Kontakt auf der kleinsten Breite lesbar, Buttons und Links umbrechen. Rechtsseiten, Footer, PDF-Link und Download kontrolliert. Keine unerwarteten JavaScript-Warnungen/Fehler auf der normalen lokalen Website beobachtet. Beim No-JS-Test sind die absichtlich blockierten Skripte erwartbar.

Fokusmarkierungen, Skip-Link, native Details-Elemente, Live-Status und PDF-Labels vorhanden. `prefers-reduced-motion` deaktiviert sanftes Scrollen und Übergänge; Inhalte benötigen keine Animation. Die geprüften Textkontraste liegen zwischen 8,13:1 und 17,09:1. Kein vollständiger WCAG- oder Screenreader-Audit behauptet.

Projekt 1 beruht auf [dem öffentlichen Cisco-Teamprojekt](https://github.com/fonsekajan93-pixel/cisco-vlan-netzwerkprojekt): Geräte, Konfigurationsumfang, eigener Beitrag und Funktionstests sind dort beschrieben. ACL/VPN werden ausdrücklich als geplante Erweiterungen bezeichnet. Der Plan ist eine Dokumentationsabbildung, kein originaler Packet-Tracer-Screenshot. Für Raspberry-Pi-Monitoring und die geplante virtuelle Serverumgebung war in der öffentlichen Repository-Liste kein passend belegtes Projekt vorhanden; deshalb wurden dafür keine beliebigen Links ergänzt. Status „Planung / Umsetzung“ bzw. „In Planung“ erhalten.

## E. Rechtliches

Abschließende Betreiberbestätigungen vom 10.10.2026: `DE463760275` ist als Wirtschafts-Identifikationsnummer ergänzt, ohne eine zusätzliche USt-IdNr.-Zuteilung oder ein nicht genanntes Unterscheidungsmerkmal zu behaupten. STRATO-Zielpostfach und vorhandene AVV sind bestätigt. Die Archivierung von E-Mails auch auf dem eigenen Rechner und die bestätigte regelmäßige Prüfung/Löschung einschließlich lokaler Archivkopien stehen im Datenschutz. Eine feste Frist oder automatische technische Löschung wird nicht erfunden.

Name, bestätigte ladungsfähige Anschrift und E-Mail sind unverändert im Impressum; Links aus allen vier Seiten vorhanden. Nach ausdrücklicher Freigabe ist die Telefonnummer ausschließlich dort ergänzt. Keine persönliche Steuer-ID oder Steuernummer ergänzt und keine Rechtssicherheit behauptet.

Erledigte Freigabepunkte:

1. Die Anbieterangaben werden vorsorglich nach [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html) bereitgehalten. Der zusätzliche Telefonkontakt ist vom Betreiber ausdrücklich genehmigt; eine Ausnahme für ein rein privates Portfolio wird nicht behauptet. Name/Anschrift sind auch mit Blick auf [§ 18 MStV](https://www.gesetze-bayern.de/Content/Document/MStV-18) vorhanden.
2. Die mitgeteilte Wirtschafts-ID ist eingebunden. Die zuvor beschriebenen elfstelligen privaten Nummern werden nicht veröffentlicht. Die amtliche Zuteilung wurde nicht durch eine Einzelabfrage überprüft.
3. Zielpostfach bei STRATO, AVV und Löschverfahren einschließlich eigener Mailarchive sind vom Betreiber bestätigt. Vertrag und Rechner wurden nicht eingesehen; keine erfundenen Empfänger oder Zusicherung ausschließlich deutscher Verarbeitung ergänzt.
4. Die nicht bestätigte Aussage, dass keine Serverlogs dauerhaft heruntergeladen werden, ist entfernt. Zusätzliche künftige Protokollarchive müssten gesondert bewertet werden.

Die Datenschutzerklärung passt zum geprüften statischen Code: lokale Ressourcen, keine externen Widgets, kein Code-Tracking oder Browserspeicher. STRATO nennt für Sicherheits-IP-Protokolle [maximal sieben Tage](https://www.strato.de/faq/vertrag/fragen-zur-auftragsverarbeitungsvertrag-avv-und-der-neuen-eu-datenschutzgrundverordnung-dsgvo/) und für Kundenlogfiles [sechs Wochen Abruf mit anonymisierten IP-Adressen](https://www.strato.de/faq/hosting/wo-finde-ich-eine-statistik-ueber-die-zugriffe-auf-meine-internetseite/). Diese Anbieterangaben sind im konkreten Vertrag zu bestätigen; sie sind keine erfundene einheitliche Speicherfrist für alle Daten.

## F. Sicherheit und Live-Prüfung

`node audit-live.mjs`: 23/23 lesende HEAD-Prüfungen bestanden. HTTPS für `jan-fonseka.de` und `www.jan-fonseka.de` liefert 200 mit regulärer Zertifikatsprüfung. Beide HTTP-Varianten leiten mit 301 auf HTTPS um. CSP, nosniff, Referrer-Policy, X-Frame-Options und Permissions-Policy vorhanden, auch auf den geprüften Fehlerantworten. Unbekannter Pfad 404; `.git/config`, `.env`, interne Dokumentation/Builddateien, `/assets/` und Backup-Pfade 403. Die Prüfungen belegen Zugriffssperren, nicht die Abwesenheit aller denkbaren Dateien.

Live-Startseite per GET: kein Set-Cookie und keine unverschlüsselten HTTP-Ressourcen im HTML gefunden. Lokaler Code ohne Credentials, externe Skripte, Formulare oder Tracking. `.htaccess` verhindert Directory Listing und sperrt Entwicklungs-/Backupdateien. HSTS ist ungesetzt; langfristiges HSTS mit Subdomains/Preload wird nicht automatisch aktiviert. Der Test beweist weder sämtliche Webspace-Pfade noch künftige Zertifikatserneuerungen.

`node test.mjs http://127.0.0.1:8088/` bestanden: statische Links/IDs/Assets, Kontaktzustände, Betreff, PDF-Datei/HTTP-Header, Kontrast, 404 sowie gesperrte interne Dateien. Vorschau und Apache sind unterschiedliche Server; die neue PDF-Headerregel muss nach Freigabe am Zielhost geprüft werden.

## G. STRATO und FileZilla

Alle Prüfpunkte in `release.config.mjs` sind nach den dokumentierten Tests und Betreiberfreigaben bestätigt. `node build.mjs` erstellt das Uploadpaket mit exakt 13 Dateien. Per FileZilla nur den Inhalt von `dist/` in das für die Domain bestätigte Webverzeichnis übertragen:

```text
.htaccess
404.html
datenschutz.html
impressum.html
index.html
script.js
site.config.js
styles.css
assets/favicon.svg
assets/inter-latin.woff2
assets/jan-fonseka.webp
assets/cisco-netzwerkplan.png
assets/lebenslauf-jan-fonseka.pdf
```

`.htaccess` muss als versteckte Datei mit übertragen werden. Die neue PDF-Regel gehört zum neuen Stand. Den Ordner `dist` nicht als zusätzlichen Unterordner hochladen. Vorhandenen Serverstand außerhalb der öffentlichen Webwurzel sichern; den durch STRATO konfigurierten HTTPS-Zwang erhalten. Nach Upload normalen Chrome/Safari, Android/iOS, PDF-Anzeige, Download, Kontakt, 404 und tatsächliche Header erneut prüfen.

Ignorieren: `.git`, `.gitignore`, `.preview`, `.openai`, alle Markdown-Dateien, alle `.mjs`-Dateien einschließlich `audit-live.mjs`, Original-JPEG, `node_modules`, `.env`, Logs, Screenshots und Backups. Sie sind Entwicklungsdaten, interne Dokumentation, Zugangsdaten oder ungenutzte Originale. `site.config.js` dagegen ist eine benötigte öffentliche Laufzeitdatei.

## H. Offene Punkte und Release

Die Betreiberfreigabe liegt vor, zuletzt ausdrücklich für die Telefonnummer im Impressum und die Fertigstellung. Alle fünf Release-Flags sind `true`; keine noch offene Betreiberangabe wird pauschal als geprüft ausgegeben. Die technischen Flags beruhen auf den dokumentierten Live-Prüfungen unter F, die Anbieter-/Mailangaben auf Quellenprüfung und ausdrücklichen Betreiberbestätigungen unter E. Es wurden keine E-Mails oder Archivdateien gelöscht.

Vorschau und Release enthalten jeweils exakt 13 öffentliche Dateien. Der Release-Build ist für den manuellen FileZilla-Upload vorbereitet. Die Prüfung des Uploadpakets umfasst Dateiliste und bytegleichen Inhalt gegenüber den erlaubten Quelldateien, einschließlich `.htaccess` und PDF. Interne Dokumentation, Entwicklungsdateien und Git-Daten sind ausgeschlossen. Kein Upload oder Push wurde durchgeführt.

Nach manuellem Upload noch prüfen: native PDF-Anzeige auf echten Zielgeräten, neue PDF-Regel und tatsächliche Antwortheader auf STRATO sowie QR-Code-Aufruf über Mobilfunk. Die weiterhin graue native PDF-Ansicht im Codex-Browser bleibt eine dokumentierte Prüfgrenze, kein als bestanden ausgegebener Android-/iOS-Test. Keine anwaltliche Rechtsprüfung behauptet.

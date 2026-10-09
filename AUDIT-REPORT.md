# Website-Audit: Kontakt, Rechtstexte und Sicherheit

Stand: 10.10.2026. Ausgangspunkt: `e6efe0d760048627d0a3e444fd9b02dc16c4db8b`. Bestehendes Design erhalten. Kein Push, kein Deployment, keine DNS-Änderung und keine E-Mail versendet.

## A. Durchgeführte Änderungen

| Dateien | Änderung und Grund |
| --- | --- |
| `index.html`, `script.js`, `site.config.js` | Einheitlicher öffentlicher Alias; private E-Mail/Telefon/WhatsApp entfernt. Bestätigungsstatus verhindert aktive ungeprüfte E-Mail-Links. Kontaktanzeige erst nach Interaktion, Schreiben/Kopieren vorbereitet. Lebenslauf nicht als vorhandener Download ausgegeben. |
| `styles.css` | Kleine Ergänzungen für lesbaren Kontaktstatus, Kopierrückmeldung und lange Adressen; Gestaltung unverändert. |
| `impressum.html`, `datenschutz.html` | Neu strukturierte, recherchierte Arbeitsfassungen. Bestätigte Anschrift, nachvollziehbare Datenverarbeitung und sichtbare Freigabeblocker. Rechtliche Seiten aus allen Footern erreichbar. |
| Alle HTML-Seiten | Hauptinhalt explizit fokussierbar für den Skip-Link; Datumsbereiche ohne doppelte sichtbare/versteckte „bis“-Texte. |
| `404.html`, `.htaccess` | Gestaltete Fehlerseite, restriktive CSP, Sicherheitsheader, Verzeichnisschutz und Sperren für interne Dateien vorbereitet. Kein voreiliges HSTS. |
| `build.mjs`, `release.config.mjs` | Feste Release-Prüfpunkte, sichere Quell-/Ausgabepfade, elf explizit erlaubte Dateien. Kein freigegebenes Uploadpaket bei offenen Angaben. |
| `preview.mjs`, `test.mjs` | Lokal auf Loopback begrenzte Vorschau nur aus dem geprüften Paket; wiederholbare statische, Kontakt-, Kontrast- und HTTP-Tests. |
| `README.md`, `AGENTS.md`, `QUALITY-CHECK.md`, `STRATO-CHECKLIST.md`, `LEGAL-NOTES.md` | Aktueller Ablauf, Grenzen, Quellen und kundenseitige Aufgaben dokumentiert; alten Redesign-Bericht als historischen Stand eingeordnet. |

Ein veraltetes, rein erzeugtes `dist/` wird beim Vorschaubuild entfernt, damit frühere private Kontaktangaben nicht versehentlich hochgeladen werden. Quellcode und bisherige Git-Historie bleiben erhalten. Frühere Commits und die bestehende gehostete Vorschau wurden nicht umgeschrieben oder neu veröffentlicht; dort können die alten Angaben weiterhin enthalten sein.

## B. Rechtliche Seiten

Der Eigentümer hat die Anschrift ausdrücklich für das Impressum freigegeben. Die Adresse steht auch bei den Angaben zum Datenschutz-Verantwortlichen. Die beschriebenen persönlichen Steuer-/Identifikationsnummern wurden weder angefordert noch übernommen. Aus ihrer Beschreibung lässt sich keine bestätigte USt-IdNr. oder W-IdNr. ableiten; solche Nummern werden nur bei tatsächlicher Zuteilung und einschlägiger Angabepflicht benötigt.

Die Datenschutzerklärung beschreibt Hosting, Zugriffsdaten, belegte STRATO-Protokollfristen, E-Mail-Verarbeitung, lokale Assets, externe Links, Zwischenablage, fehlendes Code-Tracking und Betroffenenrechte. Zuständigkeit des BayLDA anhand des Standorts geprüft. Kundenprotokolle mit längerem Abrufzeitraum werden nicht mit vollständigen IP-Sicherheitsprotokollen gleichgesetzt.

Offen sind insbesondere die tatsächlichen Hosting-/Mailverträge und Verfahren, die Einordnung der Verbindung zur selbstständigen Tätigkeit und gegebenenfalls eine zusätzliche schnelle Kontaktmöglichkeit. Daher **Arbeitsfassungen, keine rechtsverbindliche oder anwaltliche Freigabe**. Quellen und genaue Abgrenzung: [LEGAL-NOTES.md](LEGAL-NOTES.md).

## C. Kontaktschutz

- Nach Freigabe zeigt eine native Aufklappfunktion die Adresse. „E-Mail schreiben“ öffnet einen `mailto:`-Link; kein Serverformular und kein PHP-Mail-Endpunkt.
- „E-Mail kopieren“ schreibt auf ausdrückliche Betätigung, ohne die bestehende Zwischenablage auszulesen. Sichtbare, über `role=status` angesagte Rückmeldung; bei Fehler manuelle Kopieralternative.
- Der Alias ist laut Eigentümer eingerichtet, aber noch nicht vollständig getestet. Daher `emailVerified: false`, keine aktiven E-Mail-Links und ein sichtbarer Hinweis. Die interne Zieladresse wird nicht veröffentlicht.
- Das Impressum bleibt ohne JavaScript und CAPTCHA erreichbar. Der Arbeitswert ist klar als ungeprüft bezeichnet. Nach Bestätigung ist dort eine statische anklickbare Adresse erforderlich.
- Verzögerte Anzeige ist nur eine kleine Hürde für einfache Scraper. Adresse im Impressum und öffentliche Konfiguration bleiben auslesbar. Kein Menschennachweis und keine Anti-Spam-Garantie.

## D. Technische Sicherheit und Tests

### Bestanden

- Startseite, Impressum, Datenschutz und Fehlerseite bei **360, 390, 768 und 1440 CSS-Pixeln** ohne horizontalen Überlauf. Screenshots im Browser aufgenommen und geprüft. Smartphonegrößen emuliert, kein physisches Gerät getestet.
- Mobile Navigation öffnen/schließen, Escape mit Fokus zurück auf Menü, Abschnittssprung mit Fokusübergabe; native Projektdetails und Footerlinks geprüft.
- Skip-Link mit Tastatur. Hauptinhalt jetzt `tabindex=-1`; statische Navigation bleibt ohne ausgeführtes JavaScript zugänglich.
- Kein JavaScript über die lokale `?nojs=1`-Test-CSP: Navigation, Inhalt und Rechtsseiten bleiben vorhanden. Dies simuliert blockierte Skriptausführung; kein global deaktiviertes Browserprofil.
- Lokale Ressourcen und Sprungziele geprüft; keine fehlenden Dateien im erlaubten Paket. GitHub-Profil und Fonseka-Digital antworteten beim HTTPS-Test mit 200.
- Kontaktlogik automatisiert mit unbestätigtem und bestätigtem Testzustand geprüft, einschließlich Anzeigen, `mailto:`, Kopiererfolg, verweigerter Zwischenablage und unsicherem Kontext. Der reale Alias wurde dadurch nicht als bestätigt markiert und nicht angeschrieben.
- Primäre Textfarben auf allen drei Hintergrundflächen mindestens **8,13:1**, somit über 4,5:1. Fokusmarkierungen und reduzierte Bewegung vorhanden. Kein vollständiges WCAG-Konformitätszertifikat.
- `node --check` für Skripte; automatisierte Tests erfolgreich. Reguläre Browseransichten ohne beobachtete JavaScript-/CSP-Fehler. Bei absichtlich blockierten Skripten ist die CSP-Meldung erwartetes Testverhalten.
- Beobachtetes Browser-Assetinventar: nur eigene Schrift, CSS, JavaScript, öffentliche Konfiguration, Porträt und Favicon. Keine aktiven Fremdassets, Bibliotheken, Analytics oder Einbettungen. Fremde Ziele sind Links und werden erst nach Klick geöffnet.
- Codeprüfung: keine Cookie-/Local-Storage-/Session-Storage-Zugriffe, keine unsicheren HTML-Injektionen, kein `eval`, keine externen Skripte, kein Formular oder Mail-Endpunkt. HTTP-Prüfung aller öffentlichen Dateien ohne `Set-Cookie`.
- Lokale Sicherheitsheader und restriktive CSP getestet. Interne Pfade, Original-JPEG, nicht vorhandenes PDF und unbekannte URLs liefern eine gestaltete 404. Kein Directory Listing, keine Auslieferung von `.git`, `.env`, internen Notizen oder Entwicklungsdateien. POST wird mit 405 abgewiesen.
- Release ohne Freigaben bricht vor Erzeugung von `dist/` ab; Preview-Allowlist und Symlink-/Junction-Prüfungen bleiben aktiv. Fehlende Pflichtflags können die Prüfung nicht umgehen.

### Grenzen und echte Befunde außerhalb der Vorschau

- Der vorhandene Python-Server bot zuvor den Projektordner als lokale Webwurzel an. Die neue Vorschau beschränkt sich auf explizit freigegebene Dateien. Das ist eine lokale Härtung, kein Nachweis eines früheren öffentlichen Datenlecks.
- Die Browserwerkzeuge liefern kein vollständiges HAR-/Storage-Audit. Aussagen über fehlende Speicherung beruhen auf dem geprüften Code, HTTP-Antworten und beobachtetem Assetinventar. Hostingbedingte Zusatzfunktionen sind im tatsächlichen Betrieb erneut zu prüfen.
- Kein verfügbarer laufender Apache-/Docker-Dienst für einen nativen `.htaccess`-Laufzeittest. Der Vorschauserver bildet Header nach; er validiert keine Apache-Module oder STRATO-AllowOverride-Rechte. Diese Prüfung bleibt offen.
- Öffentliche Live-Prüfung: TLS-Verbindungsaufbau für Hauptdomain und `www` fehlgeschlagen; HTTP lieferte 200 ohne HTTPS-Weiterleitung und ohne die vorbereiteten Sicherheitsheader. Ursache nicht abschließend bestimmt, keine Live-Änderung vorgenommen.
- MX vorhanden, DMARC `p=reject`, kein Apex-SPF bei den ausgeführten DNS-Abfragen gefunden. DKIM/DMARC-Übereinstimmung des Aliasversands benötigt echte Testnachricht. Einzelheiten: [STRATO-CHECKLIST.md](STRATO-CHECKLIST.md).
- Kein Lebenslauf-PDF vorhanden. Download, PDF-Metadaten und eingebettete Anhänge konnten deshalb nicht geprüft werden. Zeugnisse sind nicht im öffentlichen Paket.

## E. Aufgaben im STRATO-Kundenbereich

1. Alias-Empfang von einer externen Adresse und Antwort mit dem Alias als sichtbarem Absender testen; DKIM-/DMARC-Ergebnis prüfen. Erst danach Kontakt freigeben.
2. Versanddienste und SPF, vorhandene DMARC-Regel sowie MX kontrollieren. Keine pauschalen DNS-Änderungen; kein ungeprüftes Herabsetzen von `p=reject`.
3. Postfach-Spamfilter, deaktiviertes unnötiges Catch-all, verschlüsselte IMAP-/SMTP-Verbindungen, starke einzigartige Passwörter und verfügbare zusätzliche Kontosicherung prüfen.
4. Domain-Ziel und Zertifikate für beide tatsächlich verwendeten Hostnamen klären. HTTPS erfolgreich testen, anschließend SSL erzwingen. Kein HSTS mit Subdomain-/Preload-Festlegung ohne gesonderte Prüfung.
5. Tarif, AVV, Unterauftragnehmer, Log-/Mail-Aufbewahrung und tatsächliche Zugriffsberechtigungen mit der Datenschutzerklärung abgleichen.

Schrittweise Anleitung und offizielle Anbieterquellen stehen in der STRATO-Checkliste. Es wurden keine Kontozugänge verwendet.

## F. Zwingende Punkte vor dem Livegang

- [ ] Aliasempfang und Antwortversand erfolgreich bestätigt; statische Rechts-/Kontaktseiten aktualisiert.
- [ ] Rechtliche Einordnung, gegebenenfalls USt-/W-IdNr. und zusätzlicher Kommunikationsweg geklärt; alle tatsächlichen Datenschutzangaben bestätigt.
- [ ] Hostingkonfiguration, HTTPS-Weiterleitung, echte Header, Fehlerseiten und Zugriffsschutz auf dem vorgesehenen Server erfolgreich geprüft.
- [ ] Falls ein Lebenslauf veröffentlicht werden soll: separate PDF-Freigabe und Inhalts-/Metadatenprüfung. Andernfalls kein Download erforderlich und keinen vortäuschen.
- [ ] Alle relevanten `data-legal-blocker` durch bestätigte Angaben ersetzt, Freigabechecks belegt und ausdrückliche Veröffentlichungsfreigabe erhalten.
- [ ] Erst dann freigegebenes `dist/` bauen und nach gesonderter Zustimmung hochladen. Git-Push ist ebenfalls noch nicht genehmigt.

## G. Weitere Verbesserungen, nach Priorität

1. Nach dem Livegang einmal auf einem echten Smartphone über Mobilfunk prüfen, einschließlich QR-Code und Standard-Mailprogramm.
2. Eine datensparsame öffentliche Lebenslaufversion bereitstellen, wenn gewünscht; Zeugnisse nur individuell versenden.
3. Falls rechtlich bzw. organisatorisch nötig, separate geschäftliche Kontaktmöglichkeit mit Spamfilter statt privater Telefonnummer verwenden.
4. Nach stabiler HTTPS-Konfiguration HSTS mit zunächst kurzer Laufzeit separat prüfen, ohne pauschale Subdomain- oder Preload-Freigabe.

Eine spätere Formularlösung mit serverseitiger Bot-Tokenprüfung, Rate Limiting, Validierung und Datenschutzprüfung ist nur dokumentiert, nicht implementiert.

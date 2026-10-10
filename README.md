# Jan Fonseka: persönliches IT-Portfolio

Mobile-first mit HTML, CSS und Vanilla JavaScript. Keine Laufzeitbibliotheken, kein Kontaktformular, kein PHP-Endpunkt, kein Tracking. Schrift und Bilder werden lokal ausgeliefert.

## Aktueller Freigabestand

Die Anschrift und der getestete Kontaktalias `kontakt@jan-fonseka.de` sind eingetragen. Am 10.10.2026 hat der Eigentümer seine Telefonnummer ausdrücklich für das Impressum freigegeben; sie steht ausschließlich dort als antippbarer Telefonlink. WhatsApp und private E-Mail-Adressen bleiben entfernt. Wirtschafts-ID, STRATO-Zielpostfach, AVV und Löschverfahren einschließlich lokaler Mailarchive sind vom Betreiber bestätigt. Der Stand ist zur lokalen Release-Vorbereitung freigegeben; alle Release-Checks sind aktiviert.

Aktueller Abschlusscheck vom 10.10.2026: HTTPS, HTTP-Weiterleitungen und Sicherheitsheader der bereits veröffentlichten Version wurden erfolgreich geprüft. Der lokale neue Stand bietet direkten E-Mail-Kontakt und den öffentlichen Lebenslauf. Maßgeblich ist [FINAL-REPORT.md](FINAL-REPORT.md); der ältere Auditbericht bleibt als historischer Stand erhalten. Das Uploadpaket wird mit `node build.mjs` in `dist/` erstellt. Keine anwaltliche Rechtsprüfung behauptet. Native PDF-Anzeige auf echten Zielgeräten und die neue PDF-Headerregel sind nach manuellem Upload noch zu prüfen. Kein automatischer Push oder Upload.

- [Auditbericht](AUDIT-REPORT.md): Änderungen, Tests und Grenzen.
- [STRATO-Checkliste](STRATO-CHECKLIST.md): DNS, Mail, HTTPS, Serverkonfiguration und Veröffentlichung.
- [Rechtliche Arbeitsnotizen](LEGAL-NOTES.md): Quellen, Einordnung und Freigabeblocker.

## Lokal prüfen

```powershell
node build.mjs --preview
node preview.mjs 8088
```

Dann [lokale Vorschau](http://127.0.0.1:8088/index.html) öffnen. Sie funktioniert nur auf diesem Rechner, nicht automatisch auf dem Smartphone. `Strg+C` beendet den Server. Nach Dateiänderungen den Vorschaubuild erneut ausführen und den Browser neu laden; bei Änderungen am Vorschauserver diesen neu starten.

Der Server bindet nur an `127.0.0.1` und liefert ausschließlich freigegebene Pfade aus `.preview/site/` aus. Repository, Dokumentation und Originalfoto werden nicht ausgeliefert. Nicht mehr den Projektordner über `python -m http.server` als Webwurzel anbieten.

Sicherheitsheader aus `.htaccess` werden für Browsertests nachgebildet. Der Node-Server führt keine Apache-Direktiven aus und beweist nicht deren Unterstützung bei STRATO. `?nojs=1` sperrt Skriptausführung durch eine lokale Test-CSP; das prüft statische Fallbacks, nicht eine globale Browsereinstellung.

```powershell
node --check script.js
node test.mjs
node test.mjs http://127.0.0.1:8088/
```

Zusätzlich Ansichten bei 360, 390, 768 und 1440 Pixeln sowie Tastaturbedienung prüfen. Der automatisierte Test prüft Links, Sprungziele, lokale Ressourcen, Kontaktzustände, Kopieren einschließlich Fehlerfall, Sicherheitsinvarianten, Textkontraste und optional HTTP-/Zugriffstests.

## Dateien

| Datei | Aufgabe |
| --- | --- |
| `index.html` | Vorstellung, Projekte, Praktikumszeiten und Kontakt |
| `styles.css`, `script.js` | Bestehendes Design, Menü und progressive Kontaktfunktionen |
| `site.config.js` | Ausschließlich öffentliche Werte und bestätigter Kontaktstatus |
| `impressum.html`, `datenschutz.html` | Anbieter- und Datenschutzinformationen |
| `404.html`, `.htaccess` | Fehlerseite und vorbereitete Apache-Sicherheit |
| `build.mjs`, `release.config.mjs` | Datei-Allowlist und Freigabesperre |
| `preview.mjs`, `test.mjs` | Lokale Entwicklung, nicht für den Webspace |

Lokale Assets: `favicon.svg`, `inter-latin.woff2`, `jan-fonseka.webp`. Das Original-JPEG wird nicht ausgeliefert. `.openai/hosting.json` und die bestehende Sites-Vorschau bleiben unverändert.

## Kontakt

Der Eigentümer hat Empfang und Versand für `kontakt@jan-fonseka.de` bestätigt. Die Adresse ist im Impressum und in der Datenschutzerklärung ohne JavaScript anklickbar. Passwörter und die interne Zieladresse gehören nicht in das Projekt.

Der Kontaktbereich zeigt die Adresse unmittelbar und bietet „E-Mail schreiben“, „E-Mail-Adresse kopieren“ sowie „Weitere Bewerbungsunterlagen anfordern“ mit vorausgefülltem Betreff. Alle E-Mail-Links funktionieren ohne JavaScript. Kopieren schreibt nur nach Klick und meldet Erfolg oder eine manuelle Alternative. In unsicheren Browserkontexten bleibt der Kopierknopf verborgen; die Adresse bleibt manuell kopierbar.

Die öffentliche Adresse bleibt für Bots lesbar. Spamschutz erfolgt über den Mailanbieter; die Website verspricht keine Bot-Sperre.

## Lebenslauf

Die vom Eigentümer bereitgestellte öffentliche PDF `assets/lebenslauf-jan-fonseka.pdf` ist eingebunden. Beide Seiten wurden gerendert und auf private Anschrift, Telefonnummer und Geburtsdatum geprüft. Metadaten, Links und ein Content-Credentials-Anhang wurden eingesehen; keine zusätzlichen Bewerbungsunterlagen sind enthalten. Öffnen und Download haben statische HTML-Links. Der Build erlaubt nur diesen PDF-Pfad. Der Browserdownload stimmt per SHA-256 mit der Quelle überein. Der Codex-Browser zeigt den eingebauten PDF-Viewer nicht an; native Android-/iOS- und Desktop-Viewer bleiben separat zu prüfen. Die PDF-spezifischen Header erhalten eine eigene, auf diese Datei begrenzte CSP, damit die HTML-Regeln den nativen Viewer nicht blockieren.

## Uploadpaket

`node build.mjs` erstellt `dist/` erst, wenn alle fest vorgegebenen Prüfungen in `release.config.mjs` belegt sind, die E-Mail bestätigt ist und Rechts-/Kontaktseiten keine offenen Markierungen enthalten. Flags nicht zur Umgehung setzen. Vorher nur `node build.mjs --preview` verwenden.

Der Vorschaubuild aktualisiert ausschließlich die freigegebenen Dateien in `.preview/site/` und entfernt ein veraltetes erzeugtes `dist/`, damit alte Kontaktangaben nicht versehentlich hochgeladen werden. Der Vorschauserver liefert nur seine feste Allowlist aus; sonstige Dateien im Ordner bleiben unerreichbar. Symlinks/Junctions in Quell- und Ausgabewegen führen zum Abbruch. Andere Projektdateien bleiben erhalten.

Das spätere Uploadpaket enthält 13 Dateien: vier HTML-Seiten, CSS, JavaScript, öffentliche Konfiguration, `.htaccess` und fünf Assets einschließlich Lebenslauf und geprüftem Netzwerkplan. Keine Git-Daten, privaten Unterlagen, Originalbilder, Zugangsdaten oder internen Notizen. Die genaue FileZilla-Liste steht im Abschlussbericht.

Die STRATO-Unterstützung muss vor produktiver Aktivierung getestet werden. Nach gesonderter Freigabe kann dafür ein getrennter, zugriffsgeschützter Testbereich genutzt werden. Eine lokale Vorschaudatei ist keine Veröffentlichungsgenehmigung. Erst nach erfolgreicher Prüfung und ausdrücklicher Freigabe den Inhalt von `dist/` per SFTP ins bestätigte Domainverzeichnis übertragen. Vorher sichern und keine fremden Websites überschreiben. Details: STRATO-Checkliste.

## Git

Ausgangsstand: `e6efe0d760048627d0a3e444fd9b02dc16c4db8b`. Nur zugehörige Änderungen sinnvoll lokal committen. **Für diesen Auftrag kein automatischer Push und kein Deployment.** Dafür jeweils ausdrückliche Freigabe einholen. Kein Force-Push und keine Umschreibung der Historie. Aus aktuellen Dateien entfernte Kontakte können noch in älteren Commits oder bestehenden Vorschauen stehen.

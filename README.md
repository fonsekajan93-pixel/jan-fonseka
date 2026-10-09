# Jan Fonseka: persönliches IT-Portfolio

Mobile-first mit HTML, CSS und Vanilla JavaScript. Keine Laufzeitbibliotheken, kein Kontaktformular, kein PHP-Endpunkt, kein Tracking. Schrift und Bilder werden lokal ausgeliefert.

## Aktueller Freigabestand

**Noch nicht veröffentlichen.** Die Anschrift wurde bestätigt. Der Alias `kontakt@jan-fonseka.de` besteht, ist aber noch nicht vollständig auf Empfang und Antwortversand getestet. Rechtliche und hostingbezogene Prüfungen sind offen. Private Telefonnummer, WhatsApp und private E-Mail-Adresse wurden aus der aktuellen Website entfernt.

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
| `site.config.js` | Ausschließlich öffentliche Werte und Alias-Prüfstatus |
| `impressum.html`, `datenschutz.html` | Rechtliche Arbeitsfassungen und offene Punkte |
| `404.html`, `.htaccess` | Fehlerseite und vorbereitete Apache-Sicherheit |
| `build.mjs`, `release.config.mjs` | Datei-Allowlist und Freigabesperre |
| `preview.mjs`, `test.mjs` | Lokale Entwicklung, nicht für den Webspace |

Lokale Assets: `favicon.svg`, `inter-latin.woff2`, `jan-fonseka.webp`. Das Original-JPEG wird nicht ausgeliefert. `.openai/hosting.json` und die bestehende Sites-Vorschau bleiben unverändert.

## Kontakt freigeben

Nach dokumentiertem externem Empfangs- und Antworttest mit korrektem Alias-Absender:

1. `emailVerified: true` in `site.config.js` setzen. Niemals Passwörter oder die interne Zieladresse eintragen.
2. In beiden Rechteseiten die ausstehenden Angaben durch bestätigte Verarbeitung ersetzen. Im Impressum muss die Adresse statisch als Klartext mit `mailto:kontakt@jan-fonseka.de` verfügbar sein, ohne JavaScript und CAPTCHA.
3. In `index.html` den Absatz `data-contact-status` entfernen und die statischen Lebenslauf-/Kontakt-Hinweise anpassen. Solange kein PDF vorliegt, führen Anfragen zum Kontakt im Impressum. Auch ohne JavaScript darf kein überholter Sperrhinweis stehen bleiben.
4. Tests wiederholen. Die Release-Prüfung kontrolliert auch die statischen Kontaktangaben und offenen Hinweise.

Der Kontaktbereich bietet danach die per Tastatur bedienbare Aufklappfunktion „E-Mail-Adresse anzeigen“. Erst beim Öffnen werden Adresse und „E-Mail schreiben“-Link gesetzt. „E-Mail kopieren“ schreibt nur nach Klick und meldet Erfolg oder eine manuelle Alternative. In unsicheren Browserkontexten bleibt der Kopierknopf verborgen; die sichtbare Adresse bleibt manuell kopierbar.

Das erschwert höchstens einfache Scraping-Muster. Öffentliche Konfiguration und gesetzlich zugängliches Impressum bleiben lesbar. Keine zuverlässige Bot-Erkennung oder Anti-Spam-Garantie.

## Lebenslauf

Noch kein PDF vorhanden, daher kein Download angeboten. Später nur eine freigegebene Datei als `assets/lebenslauf-jan-fonseka.pdf` aufnehmen. Inhalt, Metadaten und eingebettete Anhänge vorher prüfen; Zeugnisse nicht veröffentlichen. `resumeUrl` setzen und statische HTML-Links/Hinweise für Besucher ohne JavaScript aktualisieren. Der Build erlaubt keinen anderen PDF-Pfad und übernimmt keine weiteren Unterlagen automatisch.

## Uploadpaket

`node build.mjs` erstellt `dist/` erst, wenn alle fest vorgegebenen Prüfungen in `release.config.mjs` belegt sind, die E-Mail bestätigt ist und Rechts-/Kontaktseiten keine offenen Markierungen enthalten. Flags nicht zur Umgehung setzen. Vorher nur `node build.mjs --preview` verwenden.

Der Vorschaubuild ersetzt ausschließlich `.preview/site/` und entfernt ein veraltetes erzeugtes `dist/`, damit alte Kontaktangaben nicht versehentlich hochgeladen werden. Symlinks/Junctions in Quell- und Ausgabewegen führen zum Abbruch. Andere Projektdateien bleiben erhalten.

Das spätere Uploadpaket enthält elf Dateien, gegebenenfalls zusätzlich das freigegebene PDF: vier HTML-Seiten, CSS, JavaScript, öffentliche Konfiguration, `.htaccess` und drei Assets. Keine Git-Daten, privaten Unterlagen, Originalbilder, Zugangsdaten oder internen Notizen.

Die STRATO-Unterstützung muss vor produktiver Aktivierung getestet werden. Nach gesonderter Freigabe kann dafür ein getrennter, zugriffsgeschützter Testbereich genutzt werden. Eine lokale Vorschaudatei ist keine Veröffentlichungsgenehmigung. Erst nach erfolgreicher Prüfung und ausdrücklicher Freigabe den Inhalt von `dist/` per SFTP ins bestätigte Domainverzeichnis übertragen. Vorher sichern und keine fremden Websites überschreiben. Details: STRATO-Checkliste.

## Git

Ausgangsstand: `e6efe0d760048627d0a3e444fd9b02dc16c4db8b`. Nur zugehörige Änderungen sinnvoll lokal committen. **Für diesen Auftrag kein automatischer Push und kein Deployment.** Dafür jeweils ausdrückliche Freigabe einholen. Kein Force-Push und keine Umschreibung der Historie. Aus aktuellen Dateien entfernte Kontakte können noch in älteren Commits oder bestehenden Vorschauen stehen.

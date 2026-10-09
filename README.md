# Jan Fonseka — persönliches IT-Portfolio

Mobile-first One-Page-Website für Jan Fonseka, angehender Fachinformatiker für Systemintegration am BSZ Wiesau. Der aktuelle Schwerpunkt ist die Suche nach einem Betrieb für das Pflichtpraktikum 2027; die Seite bleibt langfristig als IT-Portfolio nutzbar.

HTML5, CSS und Vanilla JavaScript ohne Framework, Paketinstallation oder externe Laufzeitbibliotheken. Das Redesign verbindet Midnight-Navy, warmes Bernstein und eine zurückhaltende Netzwerk-/Sternenzeichnung mit klarer Editorial-Typografie. Schriften und Bilder werden lokal ausgeliefert.

## Projektstruktur

```text
index.html                 Vorstellung, Kenntnisse, Projekte, Praktikum, Kontakt
styles.css                 Mobile Basis, responsive Layouts, Fokus und Reduced Motion
script.js                  Navigation und progressive Erweiterungen
site.config.js             Öffentliche Kontaktwerte und optionaler Lebenslaufpfad
impressum.html              Vorbereitete Anbieterangaben; vor Veröffentlichung prüfen
datenschutz.html            Technische Hinweise und offene Angaben zur Veröffentlichung
assets/favicon.svg         JF-Monogramm
assets/inter-latin.woff2    Lokal ausgelieferte Schrift
assets/jan-fonseka.webp     Komprimiertes Porträt (640 × 960), verzögert geladen
build.mjs                  Explizite Allowlist für den Webspace-Upload
dist/                      Erzeugtes Uploadpaket, nicht in Git
.openai/hosting.json        Bestehende Sites-Zuordnung; nicht auf den Webspace laden
```

## Lokal starten

Im Projektordner einen lokalen HTTP-Server starten, zum Beispiel mit Python:

```powershell
python -m http.server 8088 --bind 127.0.0.1
```

Dann [http://127.0.0.1:8088](http://127.0.0.1:8088) öffnen. Mit `Strg+C` wird der Server beendet. Für JavaScript-Module bitte den HTTP-Server verwenden und nicht die HTML-Datei per Doppelklick öffnen. Die Adresse `127.0.0.1` funktioniert nur auf dem Rechner, auf dem der Server läuft.

## Inhalte ändern

- Texte, Projektstatus und Praktikumszeiträume stehen in `index.html`. Die beiden Blöcke sind **11.01.–12.02.2027** und **22.03.–27.07.2027**.
- Farben, Typografie und Abstände werden über CSS Custom Properties in `styles.css` gepflegt. Die Basis ist für Smartphones ausgelegt, größere Ansichten werden durch Media Queries ergänzt.
- Kontaktwerte und Lebenslaufpfad stehen in `site.config.js`. Diese Datei ist öffentlich: keine Passwörter, Tokens oder sonstigen Geheimnisse darin ablegen. Kontaktlinks im HTML bleiben die Grundlage ohne JavaScript und müssen bei geänderten Kontaktdaten ebenfalls angepasst werden.
- Projekte in Planung oder Umsetzung dürfen erst nach tatsächlichem Abschluss entsprechend umbenannt werden. Es gibt keine erfundenen Ergebnisse, Messwerte oder Kompetenzstufen.
- Die Website benötigt kein PHP und kein Kontaktformular. E-Mail und der freigegebene WhatsApp-Kontakt funktionieren über Links.

Nach Änderungen mindestens Navigation, Tastaturfokus, Kontaktlinks und Darstellung bei 320, 360, 390, 768, 1024 und 1440 Pixeln prüfen. Animationen müssen auch mit aktivierter reduzierter Bewegung entfallen können. JavaScript kann mit `node --check script.js` auf Syntax geprüft werden.

## Lebenslauf ergänzen

Der Lebenslauf wurde noch nicht bereitgestellt. Bis dahin führt die Anfrage zur vorhandenen E-Mail-Adresse; es wird kein funktionierender PDF-Download vorgetäuscht.

1. Die ausdrücklich für die öffentliche Website freigegebene PDF als `assets/lebenslauf-jan-fonseka.pdf` ablegen.
2. Vorher Inhalt und PDF-Metadaten prüfen: keine Zeugnisse, keine vollständige Privatanschrift und kein Geburtsdatum ohne Freigabe. Nur bewusst veröffentlichte Kontaktdaten aufnehmen.
3. In `site.config.js` `resumeUrl: 'assets/lebenslauf-jan-fonseka.pdf'` setzen. `resumeLabel` bestimmt die Beschriftung der von JavaScript aktualisierten Lebenslauflinks.
4. Für den gleichen direkten Zugang ohne JavaScript die Lebenslauflinks und zugehörigen Hinweise in `index.html` anpassen.
5. Build ausführen und PDF aus `dist/` sowie die Links im Browser kontrollieren.

Der Build erlaubt genau diesen optionalen PDF-Pfad. Andere Bewerbungsunterlagen oder Dateien im Assetordner werden nicht automatisch übernommen. Ein öffentlicher PDF-Link ist für alle erreichbar, die ihn kennen; ein privates GitHub-Repository ändert daran nichts.

## Uploadpaket bauen

Mit einer aktuellen Node.js-LTS-Version im Projektordner ausführen:

```powershell
node build.mjs
```

`build.mjs` prüft zuerst die Quelldateien, kontrolliert das auf dieses Projekt begrenzte Verzeichnis `dist/` und erstellt es neu. Es bricht bei Symlinks oder Junctions im Buildziel beziehungsweise in den freigegebenen Quellpfaden ab. So bleiben keine veralteten Dateien eines früheren Builds im Paket.

Kopiert werden ausschließlich die drei HTML-Seiten, CSS, JavaScript, die öffentliche Konfiguration, die drei einzeln freigegebenen Assets und gegebenenfalls der konfigurierte Lebenslauf. Git-Metadaten, Zugangsdaten, `.openai/`, README, Notizen und sonstige Dokumente gehören nicht zum Uploadpaket. Der Build veröffentlicht nichts.

## Veröffentlichung auf STRATO vorbereiten

Die Live-Veröffentlichung ist ein eigener Schritt und erfolgt erst nach ausdrücklicher Freigabe. Die vorhandene Sites-Vorschau und `.openai/hosting.json` bleiben unverändert. Ein Git-Commit oder Push veröffentlicht dieses Redesign nicht auf STRATO und löst hier keinen automatischen Deploy aus.

Vor dem ersten Upload:

- Anbieterangaben im Impressum bestätigen und erforderliche Angaben anhand der tatsächlichen Nutzung prüfen. Die vorhandene Anschrift nicht ungeprüft als aktuell behandeln.
- Datenschutzangaben vervollständigen: tatsächlicher Hosting-Anbieter, Serverprotokollierung und Aufbewahrung, E-Mail-Verarbeitung und beteiligte Dienstleister sowie erforderliche Rechtsgrundlagen und Betroffeneninformationen. Offene Werte dürfen nicht durch vermutete Fristen oder erfundene Rechtstexte ersetzt werden.
- Lebenslauf freigeben oder die ehrliche E-Mail-Anfrage beibehalten. Alle sichtbaren Links müssen zum beschrifteten Ziel führen.
- Prüfen, dass das STRATO-Paket Webspace umfasst und welches Verzeichnis `jan-fonseka.de` ausliefert. Domain und `www` können über die STRATO-Domainverwaltung auf ein internes Verzeichnis zeigen. Siehe [STRATO: Domainverwaltung und interne Weiterleitung](https://www.strato.de/faq/domains/alles-zur-domainumleitung/).
- Das gekaufte SSL-Zertifikat der Domain zuweisen, Aktivierung und HTTPS-Aufruf ohne Zertifikatswarnung prüfen. Die Abdeckung von `www` ebenfalls kontrollieren. Erst danach **SSL erzwingen** aktivieren; STRATO stellt darüber die HTTP-zu-HTTPS-Weiterleitung bereit. Siehe [STRATO: SSL-Zertifikat zuweisen und SSL erzwingen](https://www.strato.de/faq/domains/so-nutzen-sie-strato-ssl/).

Nach Freigabe bereitstellen:

1. Bestehenden Webstand und vorhandene Serverkonfiguration sichern; Zielverzeichnis eindeutig bestätigen.
2. Lokal `node build.mjs` ausführen und das erzeugte Paket prüfen.
3. Per SFTP verbinden. STRATO zeigt Server und Benutzer im Kundenkonto unter **Paket → Datenbanken und Webspace → SFTP & SSH**; der SFTP-Port ist **22**. Keine Zugangsdaten im Repository speichern. Siehe [STRATO: Dateien per SFTP hochladen](https://www.strato.de/faq/hosting/dateien-per-sftp-hochladen-welche-einstellungen-sind-noetig/).
4. Nur den **Inhalt von `dist/`** in das zugewiesene Webverzeichnis laden, nicht den Projektordner. Keine Dateien anderer Websites überschreiben. Bereits vorhandene private oder veraltete Dateien separat prüfen; der lokale Build entfernt keine Dateien auf dem Server.
5. `https://jan-fonseka.de` auf Smartphone und Desktop prüfen: Menü, Schriften/Bilder, Projekttexte, beide Praktikumsblöcke, E-Mail/GitHub, gegebenenfalls PDF sowie Impressum und Datenschutz. HTTP-Weiterleitung und das gewünschte Verhalten der `www`-Adresse prüfen.
6. Den für die Messe verwendeten QR-Code über ein Smartphone mit Mobilfunk testen. Die Zieladresse muss ohne Anmeldung funktionieren.

Der Website-Code bindet keine Analytics, externen Schriftanbieter oder fremden Widgets ein. Das ersetzt nicht die Prüfung der tatsächlichen Einstellungen und Verarbeitung beim Hosting- und E-Mail-Anbieter. Die vorbereiteten rechtlichen Seiten sind keine bestätigte vollständige Datenschutzerklärung oder Rechtsberatung.

Das ursprüngliche JPEG bleibt im Repository erhalten, wird aber nicht in das Uploadpaket kopiert. Die Website lädt ausschließlich die verkleinerte WebP-Version ohne übernommene Fotometadaten.

## Git-Workflow

Der Ausgangsstand bleibt in der Git-Historie erhalten; das Redesign wird in einem eigenen Branch erarbeitet. Nach abgeschlossenen Änderungen geeignete Prüfungen durchführen, einen verständlichen Commit erstellen und zum vorhandenen privaten GitHub-Remote pushen. Kein Force-Push. Vor dem Commit `git diff` und danach den lokalen sowie Remote-Stand prüfen. Die Zustimmung zu Git-Commits und Pushs ist keine Freigabe für eine Live-Veröffentlichung.

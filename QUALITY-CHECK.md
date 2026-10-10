# Redesign-Prüfung — 10.10.2026

Historischer Prüfstand vor dem Kontakt-/Sicherheitsaudit. Für den aktuellen Zustand gilt [FINAL-REPORT.md](FINAL-REPORT.md). Der Alias ist inzwischen bestätigt, der öffentliche Lebenslauf eingebunden und der direkte E-Mail-Kontakt aktiv.

## Umgesetzt und geprüft

- Visueller Neubau mit Midnight-Navy, Bernstein, lokalem Sans-Serif-Font und einer zurückhaltenden Netzwerk-/Sternenzeichnung. Webdesign ist Zusatzpraxis; Ausbildung und Systemintegration sind der Schwerpunkt.
- Name, Ausbildungsrichtung, BSZ Wiesau, Praktikumssuche und beide Praktikumsblöcke stehen im kompakten Einstieg.
- Inhalte und Projektstatus gegen den vollständigen Redesign-Auftrag geprüft. Keine prozentualen Kompetenzangaben, erfundenen Messergebnisse oder vorgetäuschten Projektscreenshots.
- Browseransichten/Screenshots bei 320, 360, 390, 768, 1024 und 1440 CSS-Pixeln geprüft. Dokumentbreite überschreitet bei keiner dieser Breiten den verfügbaren Inhaltsbereich. Android-typische Abmessungen wurden emuliert; kein Test auf einem physischen Smartphone.
- Mobile Navigation: Öffnen/Schließen, Escape mit Fokus zurück zum Menüknopf, Sprung zum Praktikumsabschnitt und Fokusübergabe erfolgreich geprüft.
- Native Projektdetails öffnen; E-Mail-Kopieren zeigt Erfolg; alle vier Lebenslauflinks führen ehrlich bezeichnet zur E-Mail-Anfrage. Praktikumsanfrage behält ihren Betreff.
- Alle lokalen Sprungziele vorhanden. Alle neun Dateien des Uploadpakets per HTTP mit Status 200 geprüft. JavaScript-Syntaxprüfung erfolgreich, keine beobachteten Browserfehler oder Warnungen.
- Deutliche Fokusmarkierungen, Skip-Link, semantische Überschriften und `prefers-reduced-motion` vorhanden. Textkontraste der primären Palette liegen über AA-Anforderungen. Keine Behauptung eines vollständigen WCAG-Audits.
- Porträt als WebP (640 × 960, 36.584 Bytes) statt JPEG (944.099 Bytes); lokale Schrift; Bild verzögert geladen. Keine neuen Laufzeitabhängigkeiten.
- Build wiederholt erfolgreich: ausschließlich neun freigegebene öffentliche Dateien. Kein `.git`, `.openai`, Originalfoto, README oder privates Dokument im Uploadpaket.

## Bewusste Designentscheidungen

- Die Netzwerkzeichnung ist eine statische, zurückhaltende Identität auf großen Bildschirmen. Auf Smartphones hat die Information Vorrang vor Dekoration; dort entfällt die Hero-Zeichnung.
- Kenntnisse sind als durchgehendes Themenverzeichnis aufgebaut. Das Netzwerkprojekt erhält ein größeres Layout, die laufenden Vorhaben kompaktere Abschnitte und zusätzliche Webpraxis nur eine Randnotiz.
- Das vorhandene echte Porträt steht im persönlichen Abschnitt. Keine Stockbilder oder generierten Personen.
- Bewegung beschränkt sich auf Interaktionen und sanftes Scrollen; bei reduzierter Bewegung sind diese Übergänge deaktiviert.

## Vor einer öffentlichen Veröffentlichung offen

1. Öffentlich freigegebenen Lebenslauf liefern. Bis dahin gibt es bewusst keinen Download; das Ein-Klick-PDF-Ziel ist noch nicht erfüllt.
2. Anbieterangaben im Impressum bestätigen und Datenschutzerklärung anhand der tatsächlichen STRATO-/E-Mail-Nutzung vervollständigen. Die Seiten sind als Prüfentwurf bezeichnet.
3. STRATO-Zielverzeichnis, Zertifikatsaktivierung, HTTPS und Domainzuordnung prüfen. Es wurde kein Zugang zum STRATO-Konto verwendet und keine SSL-Aktivierung behauptet.
4. Finale Inhalts-/Designfreigabe und ausdrückliche Freigabe zum Upload einholen. Dann echte Smartphoneprüfung inklusive QR-Code über Mobilfunk.

Die vorhandene gehostete Vorschau bleibt auf ihrem bisherigen Stand. Das Redesign wurde lokal geprüft, nicht auf einen Live-Webspace übertragen.

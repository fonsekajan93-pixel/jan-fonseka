# STRATO — Prüfstand und Veröffentlichung

## Aktueller Abschlusscheck vom 10.10.2026

Die frühere TLS-Störung in der folgenden historischen Tabelle ist behoben: Ein lesender Check mit `node audit-live.mjs` hat 23/23 Prüfungen bestanden. HTTPS für beide Hostnamen liefert 200; HTTP leitet für beide mit 301 auf HTTPS weiter. Zertifikatsprüfung wurde nicht umgangen. CSP, nosniff, Referrer-Policy, X-Frame-Options und Permissions-Policy sind auch auf den geprüften Fehlerantworten vorhanden. Interne Dateien, Backup-Pfade und `/assets/` sind mit 403 gesperrt; ein unbekannter Pfad liefert 404. Es wurden keine Cookies in den geprüften HEAD-/Startseitenantworten gesetzt und keine HTTP-Ressourcen im Startseiten-HTML gefunden. Kein Upload wurde durchgeführt; der Check betrifft den vom Eigentümer veröffentlichten älteren Stand.

Der neue Stand enthält eine eng auf die öffentliche Lebenslauf-PDF beschränkte Headerregel für den nativen PDF-Viewer. Diese Regel ist lokal geprüft, muss nach manueller Veröffentlichung auf STRATO nochmals geprüft werden. Ein 403 beweist keinen fehlenden Dateibestand: der Webspace sollte weiterhin nur die Allowlist enthalten. HSTS bleibt optional und ungesetzt; keine Subdomain-/Preload-Festlegung. Der Betreiber hat den Stand, die Mail-/Archivangaben und zuletzt seine Telefonnummer ausschließlich für das Impressum freigegeben. Die Release-Sperre ist aufgehoben; `node build.mjs` erstellt das 13-Dateien-Uploadpaket. Kein Upload oder Push erfolgt automatisch. Einzelheiten und FileZilla-Liste: [FINAL-REPORT.md](FINAL-REPORT.md). Die nachfolgenden offenen Kästchen gehören zur historischen Erstprüfung.

## Historische Erstprüfung

Stand: **10.10.2026, 00:42 Uhr Europe/Berlin** (09.10.2026, 22:42 UTC). Diese interne Checkliste gehört nicht in das öffentliche Uploadpaket. Sie enthält keine Zugangsdaten. Es wurden nur öffentliche DNS-Abfragen und einzelne HTTP-/HTTPS-HEAD-Abfragen ausgeführt. Keine DNS-Einstellung, kein Postfach und kein Live-Webspace wurde verändert; es wurde keine Nachricht verschickt.

## Belegt und noch offen

| Prüfpunkt | Festgestellter Stand | Aussagegrenze / nächster Schritt |
| --- | --- | --- |
| Kontaktalias | Der Eigentümer bestätigt `kontakt@jan-fonseka.de` als eingerichteten und funktionsfähigen Alias. | Die nichtöffentliche Zieladresse gehört nicht in Website oder Dokumentation. |
| MX | `jan-fonseka.de → smtpin.rzone.de`, Priorität `5`. | Belegt Mailrouting, nicht die Existenz oder Erreichbarkeit eines einzelnen Alias. |
| SPF | Bei der TXT-Abfrage für `jan-fonseka.de` wurde kein TXT-/SPF-Record geliefert; die Antwort enthielt nur den SOA-Verweis. Auch bei direkter Abfrage des autoritativen Servers `shades20.rzone.de`. | Kein SPF am abgefragten Domainnamen nachgewiesen. Daraus folgt nicht automatisch, dass DMARC scheitert: passend ausgerichtetes DKIM kann genügen. Tatsächlichen Versandweg prüfen. |
| DMARC | `_dmarc.jan-fonseka.de`: `v=DMARC1;p=reject;` | Eine strenge Richtlinie ist veröffentlicht. Erfolgreiche Authentifizierung und Domain-Übereinstimmung beim Aliasversand sind noch offen. |
| DKIM | Ohne tatsächliche Testnachricht und deren DKIM-Selektor nicht überprüft. | STRATO beschreibt DKIM für Versand über seine SMTP-Server als automatisch aktiv; das ersetzt keinen Test dieses konkreten Alias. |
| A / AAAA | `217.160.0.14` / `2001:8d8:100f:f000::200` | Öffentlich beobachtete Werte; nicht eigenständig geändert oder allein daraus eine Hosting-Konfiguration abgeleitet. |
| HTTPS | HEAD-Abfragen für `https://jan-fonseka.de/` und `https://www.jan-fonseka.de/` scheiterten mit TLS-Handshake-Fehler `tlsv1 alert internal error` / Alert 80. | Zertifikat, Ablaufdatum, HTTPS-Inhalt und HTTPS-Header nicht verifiziert. Der genaue Grund muss im Hosting-/SSL-Status geprüft werden. |
| HTTP-Weiterleitung | `http://jan-fonseka.de/` antwortete `200`, nicht mit einer HTTPS-Weiterleitung. | HTTPS-Zwang war bei dieser Abfrage nicht aktiv. |
| HTTP-Sicherheitsheader | Die Antwort meldete `Server: Apache`; CSP, X-Content-Type-Options, Referrer-Policy, X-Frame-Options und Permissions-Policy fehlten in dieser HEAD-Antwort. | Gilt für diese Antwort, nicht als Nachweis über alle Pfade oder den noch nicht erreichbaren HTTPS-Dienst. |
| `.htaccess` | Konfiguration lokal vorbereitet, noch nicht auf dem STRATO-Zielserver getestet. | Die benötigten Module und Rechte sowie echte Antwortheader müssen vor Aktivierung geprüft werden. Ein einfacher Python-/Node-Vorschauserver wertet `.htaccess` nicht aus. |
| Spamfilter, Catch-all, Clientverschlüsselung, Kontoschutz | Ohne Kundenkonto bzw. tatsächliche Mailprogramme nicht überprüfbar. | Einstellungen im Kundenkonto weiterhin kontrollieren. |

Die DNS-Beobachtungen stammen aus `Resolve-DnsName` für MX, TXT, A, AAAA und `_dmarc` sowie aus den ergänzenden autoritativen MX-/TXT-Abfragen. Es wurden keine DKIM-Selektoren geraten und keine SMTP-Empfängerabfragen oder Portscans durchgeführt.

## E-Mail-Konfiguration im Kundenkonto

1. Unter **Paket → E-Mail → E-Mail-Verwaltung** das vorhandene Postfach öffnen. In **Weitere Namen / Aliasse** die exakte Zuordnung von `kontakt@jan-fonseka.de` prüfen. Ein Alias nimmt Nachrichten im zugehörigen Postfach entgegen; zusätzliche Weiterleitungen und Antwortregeln ebenfalls kontrollieren. Kein neues Postfach anlegen, falls der bestätigte Alias bereits korrekt existiert. [STRATO: Postfächer und Aliasse verwalten](https://www.strato.de/faq/mail/e-mail-adressen-einrichten-und-bearbeiten/)
2. Von einer externen Adresse eine normale Testnachricht an den Alias schicken. Eingang im richtigen Postfach und ggf. Spamordner prüfen. Danach antworten: Das sichtbare **Von** muss `kontakt@jan-fonseka.de` sein, sofern die persönliche Website diese Absenderidentität nutzen soll. In Webmail bzw. Mailprogramm eine unterstützte Absenderidentität auswählen; nicht nur den Anzeigenamen ändern. Der Agent hat diesen Test nicht durchgeführt.
3. Beim externen Empfänger die Originalheader der Antwort prüfen: `Authentication-Results`, `DKIM-Signature`, `Return-Path`, sichtbares `From`. Erwartet wird `dmarc=pass`; ein bloßes `dkim=pass` für eine andere, nicht zu `jan-fonseka.de` passende Domain reicht nicht als Nachweis. Den Selektor `s=` und die Signaturdomain `d=` aus der echten Nachricht für eine gezielte DNS-Prüfung verwenden. STRATO dokumentiert automatische DKIM-Signaturen beim Versand über seine Mailserver. [STRATO: DKIM](https://www.strato.de/faq/mail/wie-kann-ich-fuer-meine-domain-die-dkim-einstellungen-aendern/)
4. Unter **Domains → Domainverwaltung → Zahnrad → DNS** MX, TXT/SPF und DMARC prüfen. MX nur ändern, wenn das gewünschte Ziel und bestehende Dienste geklärt sind. Für SPF zuerst sämtliche tatsächlich verwendeten Absenderdienste erfassen. Nicht ungeprüft einen Beispielrecord kopieren und nicht mehrere SPF-Records für denselben Domainnamen anlegen. Der fehlende Apex-SPF ist ein Prüfpunkt, kein Grund, die bestehende DMARC-Richtlinie automatisch zu ändern. [STRATO: DNS-Einträge verwalten](https://www.strato.de/faq/domains/wie-kann-ich-bei-strato-meine-dns-eintraege-verwalten/)
5. Die vorhandene DMARC-Richtlinie `p=reject` beibehalten, bis eine konkrete Prüfung Änderungen begründet. Gerade beim Alias auf einem Postfach einer anderen Domain muss der tatsächliche Versand passend authentifiziert werden. Eine Änderung auf `none`, `quarantine` oder andere Werte wäre eine gesonderte DNS-Änderung und benötigt Freigabe. [STRATO: DMARC-Konfiguration](https://www.strato.de/faq/hosting/dmarc-bei-strato-aktivieren/)
6. **Spamschutz** des empfangenden Postfachs aktivieren bzw. kontrollieren. Für Bewerbungsanfragen ist die überprüfbare Ablage im Spamordner zweckmäßig; den Ordner regelmäßig ansehen, weil legitime Nachrichten falsch einsortiert werden können. Webmail: **Zahnrad → Alle Einstellungen → Mail → Spam-Einstellungen**; alternativ im Kundenkonto das Postfach und **Spamschutz** öffnen. [STRATO: Spamschutz](https://www.strato.de/faq/mail/wie-aktiviere-ich-den-spamschutz-in-strato-webmail/)
7. Unter den weiteren Postfacheinstellungen prüfen, ob **Catch-all** benötigt wird. Falls nicht, die Annahme für undefinierte Adressen deaktivieren; benannte Aliasse bleiben gezielte Kontaktadressen. Vor Änderung andere tatsächlich genutzte Domainadressen beachten. [STRATO: Catch-all-Einstellung](https://www.strato.de/faq/mail/e-mail-adressen-einrichten-und-bearbeiten/)
8. Mailprogramme verschlüsselt konfigurieren: **IMAP `imap.strato.de`, Port 993, SSL/TLS**; **SMTP `smtp.strato.de`, Port 465, SSL/TLS**; Authentifizierung mit den vom Anbieter vorgesehenen Postfachdaten. Der Alias muss nicht zugleich der Loginname sein. STRATO nennt Port 587/STARTTLS gesondert für serverseitige Relay-Szenarien, nicht als Standard für normale Mailprogramme. [STRATO: Server und Ports](https://www.strato.de/faq/mail/e-mailserver-adressen-ports-ssl-tls/)
9. Für Postfach und Kundenkonto unterschiedliche, lange Passwörter verwenden und im Passwortmanager verwalten. Verfügbare zusätzliche Kontoschutzfunktionen im jeweiligen Konto prüfen. Ihr Aktivierungsstatus wurde nicht eingesehen. Keine Zugangsdaten oder vollständigen privaten Mailheader in Git oder die öffentliche Website übernehmen.

## HTTPS und vorbereitete Webserver-Regeln

**Freigabeblocker:** HTTPS ist noch nicht erfolgreich geprüft; bei den öffentlichen Abfragen war weder ein gültiger TLS-Verbindungsaufbau noch die HTTP-Weiterleitung belegt.

Im STRATO-Konto **SSL verwalten** bzw. **Sicherheit → STRATO SSL** öffnen. Zertifikatszuordnung zu `jan-fonseka.de`, Aktivierungsstatus und die gewünschte `www`-Variante prüfen. Bei einer abweichenden Domain-/DNS-Zuordnung nicht blind Einstellungen zurücksetzen. Erst nach erfolgreichem HTTPS-Aufruf die permanente Weiterleitung über **SSL erzwingen** aktivieren und erneut testen. Diese STRATO-Funktion benötigt keine zusätzliche HTTPS-Rewrite-Regel in der mitgelieferten Datei. [STRATO: SSL zuweisen und erzwingen](https://www.strato.de/faq/domains/so-nutzen-sie-strato-ssl/)

Die vorbereitete `.htaccess` ist für die Wurzel des Domain-Webverzeichnisses bestimmt:

- `Options -Indexes` verhindert Verzeichnisauflistungen. `DirectoryIndex index.html` legt die Startdatei fest. `ErrorDocument 404 /404.html` verwendet eine echte Fehlerseite mit HTTP-Status 404. Für deren Assets müssen absolute Website-Pfade funktionieren.
- Rewrite-Regeln sperren versteckte Dateien/Verzeichnisse außer `.well-known`, Entwicklungs-/Backupverzeichnisse und typische interne Dateien. Das ersetzt die enge Build-Allowlist nicht. Ein öffentlicher `site.config.js` darf ausschließlich öffentliche Werte enthalten.
- CSP erlaubt Skripte, CSS, Bilder und Schriften nur vom eigenen Ursprung. Sie untersagt Netzwerkanfragen durch Skripte, Objekte, Frames, Formularziele, Worker und Medien. `base-uri 'none'` verhindert ein manipuliertes Basisziel. Es gibt weder `unsafe-inline` noch `unsafe-eval`.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, Framing-Schutz und eine eingeschränkte Permissions-Policy ergänzen die CSP. Kamera, Mikrofon und Standort werden nicht benötigt; Schreiben der Zwischenablage bleibt für die E-Mail-Kopierfunktion im eigenen Ursprung erlaubt.
- **HSTS ist nicht gesetzt.** Keine Subdomain- oder Preload-Festlegung ohne vollständigen HTTPS-Nachweis. Auch ein späteres HSTS verlangt eine bewusste separate Entscheidung.

STRATO dokumentiert `.htaccess`, Fehlerseiten, Verzeichnisoptionen und das Setzen eines Headers. Das belegt grundsätzlich mögliche Konfigurationen, aber nicht aktivierte Module oder `AllowOverride`-Rechte im konkreten Vertrag. Die Datei setzt `mod_headers` und `mod_rewrite` voraus und lässt deren Fehlen absichtlich nicht stillschweigend durch `IfModule` unbemerkt. Fehlende Unterstützung kann einen Fehler 500 auslösen und muss vor produktiver Aktivierung geklärt werden. [STRATO: `.htaccess`-Direktiven](https://www.strato.de/faq/hosting/wie-kann-ich-die-htaccess-anpassen/), [STRATO: Rewrite und HTTPS](https://www.strato.de/faq/hosting/warum-wird-meine-website-trotz-ssl-zertifikat-als-unsicher-angezeigt/)

## Tests vor Freigabe

- [x] Eigentümer bestätigt funktionierenden Alias-Empfang und -Versand. Eine separate Headerprüfung von DKIM-/DMARC-Alignment bleibt als technische Härtung sinnvoll.
- [ ] Anbieterangaben und rechtliche Freigabepunkte der Website vollständig geklärt; keine private Telefonnummer, keine ungeprüften personenbezogenen Dokumente im Uploadpaket.
- [ ] `.htaccess` mit Apache und den vorgesehenen Modulen getestet. Wenn kein Apache-Test möglich ist, bleibt dies ausdrücklich offen; eine Browserprüfung am einfachen Vorschauserver ersetzt den Test nicht.
- [ ] Auf dem tatsächlichen STRATO-Ziel nach gesonderter Upload-Freigabe alle Seiten mit HTTP 200 laden; CSS/Modul-JavaScript/Schrift korrekt; Browserkonsole ohne CSP-Verletzungen; E-Mail-Kopieren funktioniert unter HTTPS.
- [ ] Ein nicht vorhandener Testpfad liefert echte **404** und die gestaltete Fehlerseite. `/assets/` listet keine Dateien. Gezielte Zugriffe auf `.git/config`, `.env`, interne Dokumentation und Builddateien liefern 403 oder 404, niemals ihren Inhalt. Dafür keine sensiblen Testdateien hochladen.
- [ ] In den echten Antwortheadern CSP, nosniff, Referrer-Policy, Framing-Schutz und Permissions-Policy prüfen, auch auf Fehlerantworten. Die bloße Existenz der Datei beweist keine Headerwirkung.
- [ ] Zertifikat für jeden verwendeten Hostnamen gültig; HTTP wird auf HTTPS weitergeleitet; keine Mixed-Content-Requests. Smartphone zusätzlich über Mobilfunk testen.
- [ ] Nur freigegebenes Uploadpaket übertragen, bestehende Serverdateien vorher sichern und veraltete Dateien gezielt prüfen. Keine pauschalen 777-Rechte setzen; vorhandene Hosterrechte beibehalten und notwendige Leserechte prüfen.
- [ ] Aktueller Auftrag: **kein automatischer Git-Push und kein Deployment**. Beides erst nach ausdrücklicher Freigabe. Die bestehende Sites-Vorschau bleibt unverändert.

## Optionale spätere Kontaktlösung — nicht implementiert

Ein Formular ist für diese Version nicht vorgesehen. Eine spätere Umsetzung würde eine gesonderte Entscheidung benötigen: serverseitig validiertes CAPTCHA-/Turnstile-Token, Rate Limiting, Honeypot nur als Zusatzsignal, serverseitige Eingabevalidierung, maximale Nachrichtenlänge, Schutz vor Mail-Header-Injection, CSRF-Schutz passend zur Architektur sowie sparsame, zeitlich begrenzte Protokollierung. Dienstleister und Datenübermittlungen wären vorab zu prüfen. Ein clientseitiger Anzeigen-Button reduziert höchstens einfache Scraper; er beweist weder Menschlichkeit noch schützt er zuverlässig vor Spam.

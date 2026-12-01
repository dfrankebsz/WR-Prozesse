# CampusPrint – Unternehmensabteilungen-Adventure (V10 – aktuelle Raumbilder)

**GitHub-/Netlify-Projekt mit fünf deutlich unterschiedlich gestalteten Abteilungen** für Wirtschaftslehre/Recht (Berufliches Gymnasium). Die Schülerinnen und Schüler erkunden ihre zugewiesene Abteilung zunächst allein und vervollständigen parallel das Arbeitsblatt `WR-Betriebliche Grundfunktionen_Ablatt.pptx`.

## Spielinhalt

| Raum | Skriptfolie | Interviews | Untersuchbare Dokumente | Mini-Missionen |
|---|---:|---:|---:|---:|
| Einkauf | 6 | 4 Personen | Lieferantenvergleich, Bestandsplanung | 6 |
| Vertrieb | 7 | 4 Personen | Auftragsbriefing, Reklamationsnotiz | 6 |
| Personal | 8 | 4 Personen | Teamübersicht, Weiterbildungsplan | 6 |
| Buchhaltung | 9 | 4 Personen | Rechnungsmappe, Liquiditätsübersicht | 6 |
| Produktion und Qualitätsmanagement | 10 | 4 Personen | Produktionsplan, Prüfprotokoll | 6 |

**Ablauf:** Erst Gerätemodus (Handy / PC/Tablet) und zugewiesene Expertenabteilung auswählen. In dieser Abteilung mit Beschäftigten sprechen und die fünf möglichen Fragen gezielt stellen: Hauptaufgabe, Kernaufgaben, Beruf, Ziele und aktuelle Schwierigkeiten im Arbeitsalltag. Die Antworten sind auf unterschiedliche Personen verteilt. Bereits gestellte Fragen werden **violett mit Häkchen** markiert. Daneben können **genau zwei Dokumente pro Raum** für vertiefende Informationen untersucht werden. Die **sechs eigenständigen Mini-Missionen pro Raum** prüfen das Wissen unabhängig von den Interviews. Die freiwillige Skripthilfe blendet auf Knopfdruck die exakten Fachformulierungen ein.

Vorzeitiger Raumwechsel ist trotz noch unvollständiger Expertenarbeit möglich (nur eine Warnung). Der Fortschritt wird pro Abteilung geführt und im Lehrerbereich pro Raum angezeigt. XP, Coins, Level und Outfit-Auswahl gelten übergreifend für alle fünf Räume.

Die Gesprächsbeispiele beziehen sich auf das fiktive Textildruckunternehmen **CampusPrint**. Konflikte zwischen Einkauf/Produktion, Vertrieb/Produktion, Personal/Produktion, Einkauf/Buchhaltung sowie Buchhaltung/Vertrieb werden im Kontext angebahnt.

**Fachliche Prüfung:** In der bereitgestellten Lösungs-PowerPoint sind auf den Folien 6 und 7 die Texte zu den **Hauptaufgaben von Einkauf und Vertrieb vertauscht**. Im Lernspiel wurden diese fachlich korrekt zugeordnet. Die Klassenunterlagen sollten vor Unterrichtseinsatz entsprechend korrigiert werden. Produktion und Qualitätsmanagement sind hier aus didaktischen Gründen zu einer Expertengruppe zusammengefasst; organisatorisch kann das Qualitätsmanagement abteilungsübergreifend sein.


## Die fünf Raumwelten aus Version 8 – unverändert

**Alle fünf Raumbilder sind die zuletzt erstellten neuen Fotoraum-Illustrationen.** Die ältere, weichgezeichnete Bildserie aus V5/V7 und die einander sehr ähnlichen Bürobilder aus V6 sind **nicht** mehr enthalten. Die Grafiken wurden in gleichwertiger Qualität als WebP eingebettet und werden ohne Verzerrung im natürlichen Seitenverhältnis (1672 × 941) angezeigt.

| Raum | Bildszene | Zwei untersuchbare Stellen |
|---|---|---|
| Einkauf | Textilbeschaffung mit Beständen, Lieferantenvergleich und Arbeitsplätzen | Lieferantenvergleich und Bestandsplanung |
| Vertrieb | Kundenberatung, Muster-Hoodies und Showroom | Auftragsübersicht und Muster-/Angebotsmappe |
| Personal | Bewerbungs-/Beratungsgespräch und HR-Arbeitsplätze | Onboarding-Plan und Personalentwicklungsmappe |
| Buchhaltung | Offene-Posten-Bearbeitung, Rechnungen und Finanzarbeitsplätze | Rechnungsablauf und Offene-Posten-Übersicht |
| Produktion und Qualität | Maschinenhalle mit Druckanlagen, Fertigungsplanung und Qualitätskontrolle | Produktionsplanung und Prüfprotokoll |

Die **20 Personen-Klickpunkte und zehn Dokument-Klickpunkte** sind an den jeweiligen neuen Bildern ausgerichtet. In der neuen Darstellung werden keine fremden Ganzkörperfiguren oder nicht zum Raum passenden Porträtköpfe über die Mitarbeiter gemalt. Personen und Dokumente sind weiterhin als kleine, gut erkennbare Symbole markiert. Bild-Hotspots öffnen das zugehörige Interview oder Dokument **direkt**; das verhindert, dass die Steuerung in den perspektivischen Bildern an Möbeln hängen bleibt. Die Figur kann sich weiterhin über WASD, Pfeiltasten bzw. Touch-Steuerkreuz bewegen.

**Unverändert:** fünf auswählbare Expertenabteilungen, vier Interviewpartner mit je fünf auswählbaren Fragen und sechs Mini-Missionen je Raum, optional zwei Dokumente, die violette Markierung schon gestellter Fragen, Skripthilfen, Gastmodus, Schülerkonten, Netlify Functions/Blobs und Lehrerbereich.

### Prüfung und Einschränkungen

- `npm run build` und `node --check` der relevanten JavaScript-Dateien wurden erfolgreich ausgeführt.
- Statische Prüfungen für fünf Räume, 20 Gesprächspartner, zehn Objekte, 30 Mini-Missionen, neue Grafikdateien und deren Koordinaten bestanden.
- Die Raumgrafiken und die positionierten Klickpunkte stammen aus Version 8 und wurden unverändert übernommen.
- **Browserprüfung:** Die Interviewdialoge und die Markierung der fünften Frage wurden mit der echten Client-Logik in Chromium für Desktop- und Handy-Bildschirmgrößen erfolgreich geprüft (ohne Servernavigation; diese ist in der Testumgebung blockiert). Ein produktiver Netlify-Test sowie Tests auf realen Apple-/Android-Geräten stehen weiterhin aus.
- Die Raumgrafiken sind KI-generiert und können kleinere Ungenauigkeiten in aufgedrucktem Text enthalten. Lehrkräfte sollten die abgebildeten Dokumente sowie die Fachinhalte vor Einsatz prüfen.


## Neu in Version 11 – Konflikte in Gesprächen vorbereiten

- In **jeder Abteilung** können alle vier Interviewpartner zusätzlich gefragt werden: **„Was bereitet Ihnen bei Ihrer Arbeit zurzeit die größten Schwierigkeiten?“**
- Einige Personen berichten dabei von einem **konkreten Zielkonflikt mit einer anderen Abteilung**; andere erzählen von alltäglichen organisatorischen Problemen. Die Aussagen sind bewusst **keine fertigen Tabellenlösungen**.
- Berücksichtigt werden exakt die **fünf Konfliktpaare aus der Aufgaben-Tabelle des WR-Skripts, Folien 11–12**: Einkauf–Produktion/Qualität, Vertrieb–Produktion/Qualität, Personal–Produktion, Einkauf–Buchhaltung sowie Vertrieb–Buchhaltung.
- Bereits gestellte Fragen werden auch bei der fünften Frage **violett hervorgehoben**. Ihr Status wird lokal und bei Anmeldung zusätzlich in Netlify Blobs gespeichert.
- Bestehende Mini-Missionen, Skripthilfen, zwei untersuchbare Dokumente pro Raum, Bilder und Lehrerbereich bleiben unverändert.

Die Lehrkräfte können die Gesprächsaussagen mithilfe von `docs/Zielkonflikte_Interviewhinweise.md` gezielt prüfen.

## In GitHub hochladen und mit Netlify bereitstellen

1. ZIP entpacken und die **enthaltenen Projektdateien direkt ins Stammverzeichnis** eines GitHub-Repositories hochladen. **Nicht die ZIP-Datei als eine einzige Datei** hochladen. Der Ordner `dist/` und lokale `node_modules/` sind bewusst nicht enthalten.
2. In Netlify **Add new project → Import an existing project → GitHub** wählen und das Repository verbinden.
3. Build-Vorgaben sind in `netlify.toml` eingerichtet: `npm run build`, Veröffentlichungsordner `dist`, Netlify Functions aus `netlify/functions`.
4. In Netlify unter **Project configuration → Environment variables** die Variable `TEACHER_ACCESS_CODE` als geheimen Wert von **mindestens 12 Zeichen** setzen. Den Code nicht in GitHub schreiben.
5. Neu deployen. Erst danach Schülerregistrierungen und Lehrerdashboard auf der echten Netlify-Seite testen.

**Kein Supabase, kein SQL-Editor, kein allgemeiner AUTH-Schlüssel.** Die serverseitige Speicherung nutzt `@netlify/blobs` innerhalb der Netlify Functions. Anmeldedaten und Sitzungen liegen serverseitig in Blobs; Passwörter werden mit `scrypt` und individuellen Salts geprüft. Sitzungen verwenden HttpOnly-Cookies. Der Lehrercode wird nur als Netlify-Umgebungsvariable benötigt.

## Rollen und Fortschritt

- **Gast:** Lokaler Fortschritt nur in diesem Browser, keine geräteübergreifende Speicherung.
- **Schülerkonto:** Klasse + Nickname + Passwort (mindestens acht Zeichen). Fortsetzen auf anderen Geräten ist nach Anmeldung möglich.
- **Lehrerzugang:** Über Profil → Lehrerzugang, mit dem Netlify-Code. Überblick je Klasse und Nutzer mit Fortschritt pro Raum; Fortschritt eines Nutzers oder aller Nutzer zurücksetzen, Konto entfernen, neues einmalig angezeigtes Passwort vergeben.
- Beim Wechsel von Gast zu neuem Schülerkonto bleiben Fortschritt, Interviews, bearbeitete Missionen und Auswahl der Expertenabteilung erhalten.
- Eine Lehrkraft sollte vor einer Kursdurchführung Testkonten und Testfortschritte zurücksetzen.

**Datenschutz-Hinweis:** Ausschließlich pseudonyme Nicknames verwenden, keine Klarnamen oder sensiblen personenbezogenen Angaben in Nicknames/Passwörtern. Vor realem Schuleinsatz müssen die organisatorischen Datenschutz- und Nutzungsanforderungen geklärt sein. Das Projekt ist ein Unterrichtsprototyp, kein geprüftes Schulverwaltungssystem.

## Steuerung

- PC/Mac: Pfeiltasten oder WASD, **E** für nahe Stationen, Klick auf Person/Dokument öffnet die betreffende Interaktion direkt; alle Gespräche und Missionen auch direkt über die Seitenleiste erreichbar.
- Android/iOS: Geräteauswahl „Handy“, sichtbares Touch-Steuerkreuz, Aktionstaste und klickbare Hotspots. Die Seitenleiste liegt unter dem Raum, Raumwechsel horizontal scrollbar.
- Über „? Hilfe“ kann die Darstellung jederzeit geändert werden.

## Technische Tests

- `npm run build` – kopiert `public/` in `dist/`.
- `npm test` – prüft fünf Räume, 20 Personen, zehn Dokumente, 30 Missionen sowie die akzeptierten Spielstände und Netlify-Konfiguration.
- Die neue Interviewfrage wurde in Chromium in allen fünf Räumen auf Desktop- und Handy-Bildschirmgröße getestet; Seiten-Navigation und Netlify-Funktionen konnten in dieser Browserprüfung nicht live getestet werden.
- Registrierung, Anmeldung, Netlify-Blobs-Fortschritt und Lehreraktionen in simuliertem Backend geprüft. **Ein produktiver Netlify-Test sowie ein Test auf realen Apple-/Android-Geräten stehen noch aus.**

## Projektstruktur

```text
public/
  index.html                Browseroberfläche
  app.js                    Spiellogik, Interviews, Navigation, Benutzerbereich
  rooms-data.js             Alle fünf Räume, Gespräche, Missionsaufgaben, Hinweise
  workplace-problems.js     Neue fünfte Interviewfrage: Alltagsschwierigkeiten und Zielkonflikte
  adventure-data.js         Bestehende Einkauf-Missionen und Kleidung
  interviews.js             Bestehende Einkauf-Interviews
  mission-data.js           Einkaufsberufe für Zuordnungsaufgabe
  styles.css                Responsives Styling
  assets/                   Raumbilder und Icon
netlify/functions/          Auth, Fortschritt, Lehrerbereich
netlify/lib/shared.mjs      Validierung, Netlify Blobs, Sicherheit
scripts/build.mjs          Netlify-Build
netlify.toml                Deploy-Konfiguration
docs/Lehrkraft_Testpfad.md  Vorgehensweise für Inhaltsabnahme
docs/Zielkonflikte_Interviewhinweise.md Lehrkraft-Übersicht der fünf Konflikte
```

**Redaktion und fachliche Abnahme:** Die Inhalte wurden aus den bereitgestellten CampusPrint/WR-Skriptfolien und der zuvor abgestimmten Abteilungsauswahl übernommen bzw. für Spielhandlungen didaktisch erweitert. Vor dem Unterricht mit den Lernenden prüfen. Entwicklung mit Unterstützung durch GPT-6, 27.11.2026.


## Korrektur V10 – Lesbarkeit der fünften Interviewfrage

Die neue Frage nach aktuellen Schwierigkeiten war in V9 vor dem ersten Anklicken wegen einer hellen Fläche mit weißer Schrift schwer lesbar. Die Frage besitzt jetzt einen hellgoldenen Hintergrund mit dunkelblauer Schrift; bereits gestellte Fragen bleiben violett mit Häkchen markiert. Auf kleinen Handys wurden Zeilenumbruch, Abstände und Scrollverhalten im Gesprächsfenster verbessert. Vorhandene Spielstände bleiben kompatibel.


## Änderung V11 – Einheitliche Interviewfragen

Alle fünf Interviewfragen, einschließlich der abschließenden Frage zu Schwierigkeiten
im Arbeitsalltag, besitzen nun exakt die gleichen Farben und Abstände.
**Noch nicht gefragt:** dunkelblauer Hintergrund, helle Schrift.
**Bereits gefragt:** violett mit Häkchen. Die in V10 eingeführte
Handy-Scrollfunktion und der automatische Zeilenumbruch bleiben erhalten.
Bestehende Lernstände sind weiterhin verwendbar.

---

## Neu in Version 0.12.0 · WR UE 2 · EINKAUF (Pilot zum Testen)

**Unveränderte UE 1:** `index.html` öffnet weiterhin das bestehende Fünf-Abteilungen-Adventure (Interviews, Mini-Missionen, Avatar, Netlify-Blobs-Konten und Lehrerdashboard).
In der Kopfzeile steht neu **„WR UE 2 · Einkauf testen“**, das `ue2.html` aufruft.

**Neue UE-2-Lernroute (spielbar, nicht nur Mock-up):**

1. Fünf Wiederholungsfragen zu Aufgaben, Berufen und Zielen des Einkaufs aus UE 1. Falsche Antworten müssen korrigiert werden.
2. **E1: Materialbedarf für 180 Hoodies ermitteln.** In vier begehbaren Stationen Auftragsmenge 180, Bestand 60, Fehlmenge 120 und Bedarfsliste bearbeiten.
3. **E1-BPMN-Puzzle:** fünf Tätigkeitskarten in Start, linearen Ablauf, XOR-Entscheidung (Ja/Nein), Zusammenführung und Ende ziehen. Auf dem Handy Karten zuerst antippen und dann das Zielfeld. Die vorgegebene Struktur wird nicht von den Schülern erfunden.
4. **E2: Bestellung mit Lieferproblemen bearbeiten.** Acht interaktive Arbeitsstationen von der Bedarfsliste bis zur bestätigten Alternative; konkrete Angebotsdaten, Korrekturschleife für falsche Bestellmenge, verspätete Lieferbestätigung und Rücksprung zur Datenprüfung.
5. **Eigene BPMN-Zeichnung auf Papier.** Spielchronik statt Komplettlösung; zwei Bestätigungsdialoge vor der freiwilligen BPMN-Strukturhilfe. Die Hilfe enthält eine sortierbare 11-Tätigkeiten-Vorlage, jedoch keine ausgefüllte Musterlösung.

**Spielbarkeit:** Dasselbe hochwertige Einkaufs-Raumbild von V11, begehbarer Foto-Raum, Avatar und Kleidungsfarbe aus UE 1; Maus/Touch und WASD/Pfeiltasten, Taste E, Touch-Steuerkreuz, Touch-Alternative zu Drag-and-drop, Schaltfläche „Zur Station“, mobil anpassbare Dialoge. Ein Fortschritt kann im Gastmodus lokal oder über dieselben bestehenden Netlify-Schülerkonten geräteübergreifend gespeichert werden. Die UE-2-Details werden in den bereits unterstützen `progress.choices`-Einträgen abgelegt (20 zusätzliche Einträge; der bestehende Bestand von bis zu 100 Interviewfragen bleibt erhalten). Die Unterrichts-UE-1-Daten werden nicht überschrieben; im Lehrer-Dashboard ist der UE-2-Fortschritt noch nicht separat als Spalte ausgewiesen.

**Fachliche Anmerkung:** Für die didaktische Wahl von TextilNord als zunächst günstigere, taugliche Option wird in der Spielhandlung *ergänzend angenommen*, dass TextilNords Druckeignung bereits freigegeben wurde. Diese Information stand für TextilNord in der Falltabelle nicht ausdrücklich; die Spielvariante macht sie deshalb transparent. FairWear erfüllt Termin und Qualitätsvorgaben (120 × 16,10 € = 1.932 €) und kostet gegenüber TextilNord (120 × 15,40 € = 1.848 €) 84 € mehr. Ohne diese Zusatzannahme wäre TextilNord nicht ohne Weiteres als druckgeeignet einzustufen.

**Testen:** `npm run build`, Netlify Publish Directory `dist`, Netlify Functions `netlify/functions`. Kein fertiges `dist` in der GitHub-ZIP. In Netlify weiterhin die bestehende Variable `TEACHER_ACCESS_CODE` (mindestens 12 Zeichen) setzen. Nach Deployment `https://<ihre-site>/ue2.html` oder die Schaltfläche im ursprünglichen Adventure öffnen. Ohne Netlify-Funktionen kann das Spiel im Gastmodus spielen; Cloud-Anmeldung erfordert die echte Netlify-Umgebung.

**Noch kein vollständiger UE-2-Ausbau:** Vertrieb, Personal, Buchhaltung, Produktion/Qualität und die fünf Transferfälle aus dem Materialpaket sind für UE 2 nicht programmiert. Es wird bewusst nur die Einkaufsabteilung als Testversion bereitgestellt. Die Papiermodelle und die Unterrichtsmaterialien bleiben in den zuvor gelieferten Word- und Draw.io-Unterlagen.

**Lehrkraft-Diagramme:** Die vollständigen BPMN-Musterlösungen für E1/E2 sind im gesonderten UE-2-Unterrichtsmaterial enthalten. Lösungen bitte nicht im öffentlichen GitHub-Repository ablegen. Die Online-Lernhilfe enthält nur eine unbeschriftete Struktur.

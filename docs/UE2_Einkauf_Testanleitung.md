# CampusPrint WR UE 2 – Lehrkraft-Testanleitung für den Einkaufspiloten V12

## Öffnen und Gerätewahl

1. ZIP-Inhalt ins GitHub-Repository hochladen (Dateien ins Repository-Stammverzeichnis, nicht die ZIP selbst). Die bisherige UE 1 bleibt unter `index.html` erreichbar.
2. In Netlify wie bisher **Build command `npm run build`**, **Publish directory `dist`** und **Functions directory `netlify/functions`** verwenden. `TEACHER_ACCESS_CODE` als Umgebungsvariable weiterhin setzen (mindestens 12 Zeichen). Cloud-Anmeldung funktioniert nur auf der Netlify-Website mit aktiven Functions und Blobs.
3. Nach dem Deployment `https://IHRE-DOMAIN/ue2.html` aufrufen oder im bisherigen UE-1-Spiel die Schaltfläche **„WR UE 2 · Einkauf testen“** wählen.
4. „Handy / Touch-Steuerkreuz“ beziehungsweise „PC / Tablet“ auswählen. Die vier Bewegungstasten, die E-Taste, die Aktionstaste und die Schaltfläche „Zur Station“ testen.

## Sollablauf und Lösungsfolge

| Etappe | Prüfschritt | Richtige Antworten / erwartetes Ergebnis |
|---|---|---|
| 1: Wissenscheck | 5 Fragen nacheinander | **B, C, A, C, B** |
| 2: E1 – Materialbedarf | Vier begehbare Stationen | **C, A, B, A**. Bedarf: 180 − 60 = **120 Hoodies** |
| 3: BPMN-Werkbank | Tätigkeitskarten auf die fünf Platzhalter ziehen oder Karte tippen → Platzhalter tippen | 1 Auftragsmenge erfassen; 2 Lagerbestand prüfen; bei **Ja** „Keinen Nachkauf vermerken“; bei **Nein** „Fehlmenge berechnen“; danach „Bedarfsliste abschließen“. |
| 4: E2 – Lieferproblem | Acht begehbare Stationen | **B, B, C, A, B, A, B, C** |
| 5: Papiersicherung | Prozesschronik öffnen, E2 zunächst selbst vollständig als BPMN zeichnen | Alle Tätigkeiten, XOR-Verzweigungen, Rückschleifen und Endereignisse; Papierzeichnung wird technisch nicht automatisch geprüft. |

### Inhaltliche Anker für E2

- Zunächst 120 geeignete Hoodies spätestens Mittwoch um 14 Uhr bestellen.
- TextilNord bietet 15,40 €/Stück und kündigt zunächst Mittwoch an. **Zusatzannahme des Spiels:** TextilNords Druckeignung ist bereits freigegeben.
- Im ersten Bestellentwurf die **falsche Menge 102** erkennen, auf 120 korrigieren, erneut prüfen und die Bestellung absenden.
- TextilNord bestätigt **Donnerstag**: Das erfüllt die Frist nicht.
- **FairWear** für 16,10 €/Stück erfüllt **Mittwoch** und hat bestandenen Drucktest. **BudgetTex** ist mit 14,90 €/Stück zwar günstiger, aber nicht auf Druckeignung geprüft.
- Mehrkosten FairWear gegenüber TextilNord: **120 × (16,10 € − 15,40 €) = 84 €**.
- Bestellung auf FairWear ändern; erneut prüfen und freigeben. Neue Bestätigung: **Mittwoch, 13 Uhr**; Termin einhalten und dokumentieren.

### Freiwillige E2-BPMN-Hilfe prüfen

1. Erst **nach E2** den Papierauftrag öffnen und „Freiwillige BPMN-Hilfe“ wählen.
2. Den ersten Hinweis „Sind Sie wirklich sicher?“ und dann die zweite ausdrückliche Bestätigung prüfen. „Selbst versuchen“ muss jeweils zurück zur Modellierungsaufgabe führen.
3. Nur nach zweimaligem Bestätigen erscheint ein **unbeschriftetes BPMN-Strukturdiagramm** mit Rückschleifen und die **Zuordnung von elf Tätigkeitskarten**.
4. PC: Drag-and-drop. Smartphone: Erst Tätigkeitskarte antippen, dann das Zielfeld. Durch Antippen eines belegten Feldes ohne ausgewählte Karte wird es wieder geleert.
5. Eine falsche Zuordnung muss als noch nicht richtig gemeldet werden; die Hilfe darf nicht die komplett ausgefüllte Musterlösung anzeigen.

Die vollständigen Musterlösungen **E1** und **E2** werden als **separates Lehrkraft-Paket** bereitgestellt und gehören nicht in das öffentliche GitHub-Repository. Der Browser erhält nur die unbeschriftete SVG-Strukturhilfe.

## Fortschritt und Konten

- Im **Gastmodus** Lernstand sammeln, Seite aktualisieren und prüfen, ob alle bereits erledigten Etappen erhalten bleiben.
- Mit bestehendem **Schülerkonto** anmelden, nach einem Reload erneut prüfen. Ein geräteübergreifender Test muss auf der echten Netlify-Seite durchgeführt werden.
- Im **Lehrerdashboard** des UE-1-Spiels die Fortschrittsanzeige **„WR UE 2 · Einkauf: x/5 Etappen“** prüfen.
- Ein Lehrkraft-Reset löscht den betreffenden Schülerfortschritt einschließlich der UE-2-Etappen.

## Reichweite dieses Piloten

- **Spielbar ist ausschließlich WR UE 2 Einkauf.** UE 2 für Vertrieb, Personal, Buchhaltung und Produktion/Qualität ist noch nicht implementiert.
- Die fünf abteilungsübergreifenden Transferfälle werden später **auf Papier in gemischten Gruppen** bearbeitet und sind nicht Bestandteil dieses Piloten.
- Die 8 E2-Stationen prüfen eine nachvollziehbare **Fallvariante** mit fachlichen Entscheidungen; eine frei verzweigende Unternehmenssimulation aller möglichen Lieferantenverläufe ist nicht implementiert.
- Der Papiernachweis erfolgt bewusst **ohne automatische BPMN-Abgabe oder KI-Korrektur**.
- Der Netlify-Build und die automatisierten Ablaufprüfungen sind lokal prüfbar; grafische Darstellung und Cloud-Anmeldung sind auf dem tatsächlichen Zielgerät und in der produktiven Netlify-Umgebung abschließend zu prüfen.

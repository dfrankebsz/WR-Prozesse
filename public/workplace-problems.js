/**
 * WR UE 1 – Gesprächsfrage „Was bereitet Ihnen ... Schwierigkeiten?“
 * Didaktisches Foreshadowing der fünf Zielkonflikte auf den Seiten 11–12 des
 * WR-Betriebliche Grundfunktionen_Skript.pptx.
 * Die Personen sprechen aus ihrer Rolle, ohne eine fertige Tabellenlösung zu liefern.
 * null als conflict bedeutet eine betriebsinterne Alltagsschwierigkeit.
 */
export const WORKPLACE_PROBLEMS = {
  // Einkauf: preiswerte Beschaffung / Produktqualität sowie Mengenrabatt / Liquidität
  kaya: {
    conflict: 'einkauf-produktion',
    text: '„Gerade beschäftigen mich die Angebote für unsere neuen Hoodies. Ein Anbieter ist deutlich günstiger als die anderen. Aus der Qualitätssicherung kam allerdings die Rückmeldung, dass sich dieser Stoff möglicherweise schlechter bedrucken lässt. Ich möchte beim Preis etwas herausholen, aber eine Reklamationswelle wäre für CampusPrint auch nicht gut.“'
  },
  roth: {
    conflict: 'einkauf-buchhaltung',
    text: '„Ein Lieferant bietet uns einen guten Stückpreis, wenn wir gleich 1.000 Hoodies abnehmen. Für die Bedarfsplanung klingt das erst einmal attraktiv. Die Buchhaltung hat aber gefragt, wie wir eine so große Bestellung bezahlen und wie lange die Ware im Lager liegen würde. Da müssen wir unsere Mengen noch einmal genau prüfen.“'
  },
  neumann: {
    conflict: null,
    text: '„Im Moment fehlen bei einigen Bestellungen die verbindlichen Lieferbestätigungen. Ich muss nachtelefonieren, die Unterlagen aktualisieren und die Termine nachhalten. Das ist nicht besonders spektakulär, kostet aber viel Zeit und ist wichtig, damit später niemand mit falschen Daten plant.“'
  },
  jule: {
    conflict: 'einkauf-produktion',
    text: '„Wir haben gerade Muster von einem sehr günstigen Hoodie-Stoff auf dem Tisch. Bei einem Probedruck sah das Motiv nicht so sauber aus wie gewohnt. Der Einkauf schaut verständlicherweise auf die Preise, wir auf möglichst wenig Ausschuss. Beides muss am Ende zusammenpassen.“'
  },

  // Vertrieb: Terminzusage / Produktionsqualität sowie Kundengewinnung / Forderungsausfall
  'v-stern': {
    conflict: 'vertrieb-produktion',
    text: '„Eine Schulklasse möchte 200 Hoodies schon in wenigen Tagen. Für uns wäre der Auftrag natürlich interessant. Die Produktionsplanung hat aber signalisiert, dass die Maschinen ausgelastet sind und auch die Qualitätskontrolle Zeit braucht. Ich kann dem Kunden keine Lieferung versprechen, die wir vermutlich nicht schaffen.“'
  },
  'v-berger': {
    conflict: null,
    text: '„Viele Anfragen kommen unvollständig an: mal fehlt die Größenverteilung, mal ist das Druckmotiv noch gar nicht freigegeben. Ohne diese Angaben kann ich kein verlässliches Angebot erstellen. Ich verbringe deshalb gerade viel Zeit mit Rückfragen, statt die Aufträge abschließen zu können.“'
  },
  'v-weiss': {
    conflict: 'vertrieb-buchhaltung',
    text: '„Ein größerer Kunde würde gern bestellen, möchte aber erst 90 Tage nach der Lieferung bezahlen. Das könnte eine langfristig gute Kundenbeziehung werden. In der Buchhaltung ist man wegen des möglichen Zahlungsausfalls und der späten Einnahmen weniger begeistert. Wir suchen noch nach einer tragfähigen Vereinbarung.“'
  },
  'v-linde': {
    conflict: 'vertrieb-produktion',
    text: '„Der Vertrieb hat gerade nachgefragt, ob wir 200 Hoodies in wenigen Tagen fertig bekommen. Im Produktionsplan stehen aber schon andere Aufträge. Wenn wir die Kontrolle überspringen oder zu hastig arbeiten, riskieren wir Fehler. Deshalb brauche ich realistische Zusagen und frühzeitige Absprachen.“'
  },

  // Personal: Leistungsdruck / Gesundheit und Zufriedenheit der Mitarbeitenden
  'p-hoff': {
    conflict: 'personal-produktion',
    text: '„Die Produktion hat wegen der vielen Aufträge zusätzliche Schichten vorgeschlagen. Ich verstehe den Zeitdruck. Gleichzeitig muss ich auf Arbeitszeitregelungen, Erholung und die Belastung der Beschäftigten achten. Nicht alle können einfach immer länger arbeiten.“'
  },
  'p-ylmaz': {
    conflict: null,
    text: '„Für zwei offene Stellen gehen viele Bewerbungen ein, aber nur wenige passen zu den Anforderungen an die Drucktechnik. Ich möchte die Plätze nicht einfach möglichst schnell besetzen. Wir brauchen Leute, die gut eingearbeitet werden können und langfristig zum Team passen.“'
  },
  'p-fischer': {
    conflict: null,
    text: '„Bei mehreren neuen Beschäftigten fehlen noch Unterlagen und Rückmeldungen zu den Einführungsterminen. Wenn die Einarbeitung nicht sauber vorbereitet ist, müssen wir am ersten Arbeitstag improvisieren. Ich versuche deshalb gerade, die offenen Punkte rechtzeitig zu klären.“'
  },
  'p-otto': {
    conflict: 'personal-produktion',
    text: '„Bei uns in der Fertigung stehen einige Eilaufträge an. Die Leitung überlegt, noch mehr Schichten einzuplanen. Manche Kolleginnen und Kollegen sind aber schon stark belastet. Wir möchten die Termine schaffen, ohne dass jemand dauerhaft über seine Grenzen geht.“'
  },

  // Buchhaltung: Liquidität / Einkaufsrabatt sowie Forderungsrisiko / Kundengewinnung
  'b-koch': {
    conflict: 'einkauf-buchhaltung',
    text: '„Der Einkauf würde gern 1.000 Hoodies bestellen, um einen Mengenrabatt zu nutzen. Der Stückpreis wäre tatsächlich günstiger. Aber das Geld fehlt uns zunächst für andere laufende Zahlungen. Ich muss deshalb deutlich machen, was eine große Vorratsbestellung für unsere Liquidität bedeutet.“'
  },
  'b-reuter': {
    conflict: 'vertrieb-buchhaltung',
    text: '„Aus dem Vertrieb kam die Frage, ob ein Neukunde erst nach 90 Tagen zahlen darf. Ich sehe auf meiner Liste schon mehrere offene Forderungen. Wir müssen aufpassen, dass attraktive Aufträge nicht dazu führen, dass uns das Geld für fällige Rechnungen fehlt.“'
  },
  'b-nguyen': {
    conflict: null,
    text: '„Gerade sind die Planungszahlen aus mehreren Bereichen noch nicht vollständig. Ich kann erst dann eine brauchbare Auswertung erstellen, wenn die Daten zusammenpassen. Das ist manchmal mühsam, weil die Zahlen in unterschiedlichen Tabellen und Systemen liegen.“'
  },
  'b-sommer': {
    conflict: 'vertrieb-buchhaltung',
    text: '„Ich komme wegen eines größeren Kundenauftrags aus dem Vertrieb herüber. Der Kunde wünscht sich 90 Tage Zahlungsfrist. Aus Vertriebssicht würde uns das vielleicht den Auftrag sichern; die Kolleginnen und Kollegen hier fragen verständlicherweise nach dem Risiko und den Auswirkungen auf die Zahlungseingänge.“'
  },

  // Produktion/Qualität: Produktqualität / Einkauf, Liefertermine / Vertrieb,
  // Leistungsdruck / Gesundheit und Arbeitsbedingungen
  'q-meier': {
    conflict: 'vertrieb-produktion',
    text: '„Für einen neuen Auftrag wurden dem Kunden sehr kurze Lieferzeiten in Aussicht gestellt. Unsere Maschinen sind aber teilweise schon belegt. Ich muss die Fertigung vernünftig planen und Zeit für die Qualitätsprüfung lassen. Sonst halten wir vielleicht einen Termin ein, liefern aber fehlerhafte Ware.“'
  },
  'q-lehmann': {
    conflict: 'personal-produktion',
    text: '„Wir haben gerade viele Bestellungen und sollen möglichst viel schaffen. Manchmal steht dann schnell die Frage nach zusätzlichen Schichten im Raum. Bei uns an den Maschinen braucht man aber Konzentration und Pausen. Zu viel Druck kann auch zu Fehlern oder Unfällen führen.“'
  },
  'q-brandt': {
    conflict: 'einkauf-produktion',
    text: '„Der Einkauf hat einen günstigeren Hoodie-Stoff vorgeschlagen. Bei unseren ersten Druckversuchen gab es allerdings mehr unsaubere Ergebnisse. Wenn dadurch Ausschuss entsteht, ist die vermeintliche Ersparnis schnell weg. Ich brauche vor einer größeren Bestellung zuverlässige Materialproben.“'
  },
  'q-krause': {
    conflict: 'vertrieb-produktion',
    text: '„Ich betreue im Vertrieb einen Kunden, der seine 200 Hoodies sehr kurzfristig haben möchte. Natürlich möchte ich den Auftrag gewinnen. Hier in der Produktion hat man mir aber erklärt, dass Zeit für Fertigung und Prüfung notwendig ist. Ich muss mit dem Kunden einen realistischen Termin abstimmen.“'
  }
};

export const SCRIPT_CONFLICTS = {
  'einkauf-produktion': 'Einkauf ↔ Produktion/Qualität: niedrige Einkaufspreise und hohe Produktqualität',
  'vertrieb-produktion': 'Vertrieb ↔ Produktion/Qualität: Umsatz und kurze Lieferzeiten sowie sorgfältige Fertigung und Qualitätskontrolle',
  'personal-produktion': 'Personal ↔ Produktion: hohe Produktionsleistung sowie Gesundheit und Zufriedenheit der Beschäftigten',
  'einkauf-buchhaltung': 'Einkauf ↔ Buchhaltung: Mengenrabatte und Liquidität',
  'vertrieb-buchhaltung': 'Vertrieb ↔ Buchhaltung: Kundengewinnung und Zahlungsausfallrisiko'
};

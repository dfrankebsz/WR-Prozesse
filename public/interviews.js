/** Jede Person verfügt über begrenztes Expertenwissen; Fragen sind jederzeit freiwillig wiederholbar. */
export const INTERVIEWS={
 kaya:{name:'Frau Kaya',role:'Einkäuferin',intro:'„Gut, dass Sie da sind. Ich vergleiche gerade zwei Textillieferanten. Beim Einkauf geht es nicht nur darum, irgendwo billig einzukaufen – wir müssen auf Termin, Qualität und faire Bedingungen achten.“',
  answers:{
   main:{text:'„Unsere Abteilung sorgt dafür, dass CampusPrint alles bekommt, was für die Aufträge gebraucht wird: zum Beispiel Hoodies, Druckfarben, Verpackungen oder auch Dienstleistungen wie Wartung. Ohne Einkauf fehlen der Produktion die Grundlagen.“',clues:['script-main']},
   job:{text:'„Ich bin Einkäuferin. Ich spreche mit Lieferanten, hole Informationen ein, vergleiche Konditionen und entscheide mit, welcher Anbieter fachlich sinnvoll ist.“',clues:['script-job-kaya']},
   tasks:{text:'„Zu meinen Kernaufgaben gehört der Lieferantenvergleich. Ich schaue nicht nur auf den Preis, sondern auch auf Stoffqualität, Liefertermine, Reklamationsquote und darauf, ob der Anbieter verlässlich arbeitet.“',clues:['script-taskanbieter']},
   goals:{text:'„Wirtschaftlich wollen wir gute Einkaufspreise erzielen. Gleichzeitig verfolgen wir auch nichtwirtschaftliche Ziele: faire Lieferbedingungen, möglichst umweltschonende Materialien und nachvollziehbare Standards.“',clues:['script-goal-cost','script-goal-fair']}
  }},
 roth:{name:'Herr Roth',role:'Einkaufsdisponent',intro:'„Ich rechne gerade einen Bedarf nach. Wenn wir falsch planen, bestellen wir entweder zu viel – oder die Produktion steht plötzlich ohne Ware da.“',
  answers:{
   job:{text:'„Ich arbeite als Einkaufsdisponent. Ich plane Mengen und Termine so, dass Material rechtzeitig bereitsteht.“',clues:['script-job-roth']},
   tasks:{text:'„Ich ermittle zuerst den Material- und Warenbedarf. Wenn 180 Hoodies gebraucht werden, aber nur 60 auf Lager sind, muss ich 120 Stück zusätzlich einplanen. Erst dann kann der Einkauf sinnvoll bestellen.“',clues:['script-taskbedarf']},
   goals:{text:'„Ein wichtiges wirtschaftliches Ziel ist die zuverlässige Materialversorgung. Ein günstiger Einkauf hilft wenig, wenn die Ware zu spät kommt und die Druckmaschinen deshalb stillstehen.“',clues:['script-goal-supply']}
  },missing:{main:'„Die Hauptaufgabe des gesamten Einkaufs erklärt Ihnen Frau Kaya am besten.“'}},
 neumann:{name:'Frau Neumann',role:'Sachbearbeiterin Einkauf',intro:'„Ich habe die Bestellungen und Liefertermine im Blick. Gerade warte ich noch auf eine Eingangsbestätigung für einen größeren Hoodie-Auftrag.“',
  answers:{
   job:{text:'„Ich bin Sachbearbeiterin im Einkauf. Ich bearbeite Angebote und Bestellungen und kontrolliere, ob Lieferungen vollständig und pünktlich eintreffen.“',clues:['script-job-neumann']},
   tasks:{text:'„Zu meinen Aufgaben gehört, Angebote einzuholen, Bestellungen anzulegen und Lieferungen nachzuverfolgen. Wenn etwas fehlt oder verspätet ist, kümmere ich mich direkt um die Rückmeldung an den Lieferanten.“',clues:['script-taskbestellung']},
   goals:{text:'„Wir müssen Kosten und Versorgung zusammen denken. Ein niedriger Preis klingt gut – aber wenn dadurch Termine kippen, entstehen an anderer Stelle schnell größere Probleme.“',clues:['script-goal-cost','script-goal-supply']}
  },missing:{main:'„Für die Gesamtaufgabe des Einkaufs wenden Sie sich bitte an Frau Kaya.“'}},
 jule:{name:'Herr Brandt',role:'Qualitätssicherung · zu Besuch',intro:'„Ich komme aus der Qualitätssicherung. Ich prüfe gerade, ob die neuen Hoodies sauber verarbeitet sind und sich gut bedrucken lassen.“',
  answers:{
   job:{text:'„Ich arbeite nicht im Einkauf, sondern in der Qualitätssicherung. Meine eigentliche Aufgabe ist es, Material und Endprodukte auf Mängel zu prüfen.“',clues:['talk-jule']},
   goals:{text:'„Zwischen Einkauf und Qualität gibt es manchmal einen Zielkonflikt: Sehr günstige Textilien können später mehr Ausschuss verursachen. Dann spart man zunächst Geld, verliert aber Zeit, Material und am Ende auch Kundenzufriedenheit.“',clues:['quality']}
  },missing:{main:'„Die Hauptaufgabe des Einkaufs können die Kolleginnen und Kollegen hier besser erklären als ich.“',tasks:'„Für die Kernaufgaben des Einkaufs sprechen Sie am besten mit Frau Kaya, Herrn Roth und Frau Neumann.“'}}
};
export const QUESTIONS=[['main','Was ist die Hauptaufgabe Ihrer Abteilung?'],['tasks','Was sind die Kernaufgaben?'],['job','Wie heißt Ihre Jobbezeichnung?'],['goals','Welche Ziele verfolgt Ihre Abteilung?'],['problems','Was bereitet Ihnen bei Ihrer Arbeit zurzeit die größten Schwierigkeiten?']];

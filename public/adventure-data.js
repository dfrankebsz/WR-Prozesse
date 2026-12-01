/** Fachgrundlage: WR-Betriebliche Grundfunktionen_Skript.pptx, Folie 6.
 * Auf Folie 6/7 waren die Hauptaufgaben von Einkauf und Vertrieb vertauscht;
 * die Einkaufshauptaufgabe wird hier fachlich korrekt verwendet. */
export const STATIONS=[
 {id:'regal',icon:'📦',label:'Was gehört zum Einkauf?',type:'multi',topic:'Hauptaufgabe',question:'Welche Leistungen kann der Einkauf für CampusPrint beschaffen? Wählen Sie alle passenden Antworten.',options:['Leere Hoodies','Druckfarben','Wartung einer Druckmaschine','Kundenaufträge verkaufen'],correct:[0,1,2],success:'Richtig: Der Einkauf beschafft Waren, Materialien und benötigte Dienstleistungen.'},
 {id:'plan',icon:'🗂️',label:'Ein Auftrag muss geplant werden',type:'order',topic:'Kernaufgaben',question:'Ordnen Sie die drei Kernaufgaben in eine sinnvolle Reihenfolge.',options:['Material- und Warenbedarf ermitteln','Lieferanten vergleichen und auswählen','Angebote einholen, Bestellungen auslösen und Lieferungen überwachen'],success:'Der Ablauf ist sinnvoll: Erst Bedarf feststellen, dann Angebote und Lieferanten prüfen und anschließend Bestellung und Lieferung organisieren.'},
 {id:'gespraech',icon:'🤝',label:'Die Lieferantenentscheidung',type:'single',topic:'Zielkonflikt',question:'Ein Lieferant ist sehr günstig, ein anderer bietet nachvollziehbare Qualitäts- und Sozialstandards. Was ist fachlich sinnvoll?',options:['Nur den niedrigsten Preis berücksichtigen.','Preis, Qualität, Lieferzeit und faire Bedingungen gemeinsam prüfen.','Ohne Vergleich grundsätzlich jeden Auftrag ablehnen.'],correct:1,success:'Gut entschieden: Zielkonflikte erfordern die Abwägung mehrerer Kriterien.'},
 {id:'terminal',icon:'👥',label:'Wer macht welchen Job?',type:'match',topic:'Berufe',question:'Ordnen Sie die drei typischen Berufsbezeichnungen den Tätigkeiten zu.',success:'Alle Jobbezeichnungen richtig zugeordnet. Die genaue Zuständigkeit variiert je nach Betrieb.'},
 {id:'budget',icon:'💶',label:'Rabatt oder Lieferfähigkeit?',type:'single',topic:'Wirtschaftliche Ziele',question:'Ein sehr günstiger Lieferant kann erst nach dem Produktionstermin liefern. Was ist die sinnvollste Entscheidung?',options:['Nur wegen des Preises trotzdem dort bestellen.','Kosten und zuverlässige Materialversorgung gemeinsam berücksichtigen.','Bestellungen grundsätzlich bis zum letzten Tag verschieben.'],correct:1,success:'Richtig: Niedrige Kosten und sichere Materialversorgung müssen zusammenpassen.'},
 {id:'umwelt',icon:'🌿',label:'Verantwortung beim Einkauf',type:'multi',topic:'Nichtwirtschaftliche Ziele',question:'Welche Maßnahmen unterstützen die sozialen und ökologischen Ziele des Einkaufs?',options:['Bei Materialien die Umweltauswirkungen berücksichtigen.','Auf Informationen zu Arbeitsbedingungen verzichten.','Faire Lieferbedingungen mit Nachweisen überprüfen.','Ausschließlich nach dem niedrigsten Preis entscheiden.'],correct:[0,2],success:'Richtig: Umweltschonende Materialien und faire Lieferbedingungen gehören zu den nichtwirtschaftlichen Zielen.'}
];
/** Bildkoordinaten beziehen sich auf das verwendete Raumbild (1586 × 992).
 * x/y: Symbol- und Namensschild, face: Kopfposition im Bild, approach: Laufziel, hit: Klickbereich.
 */
export const PEOPLE=[
 {id:'kaya',name:'Frau Kaya',job:'Einkäuferin',icon:'💬',x:300,y:548,face:{x:175,y:624},approach:{x:470,y:735},hit:{x:60,y:505,w:270,h:330}},
 {id:'roth',name:'Herr Roth',job:'Einkaufsdisponent',icon:'💬',x:630,y:212,face:{x:520,y:258},approach:{x:620,y:585},hit:{x:455,y:160,w:175,h:390}},
 {id:'neumann',name:'Frau Neumann',job:'Sachbearbeiterin Einkauf',icon:'💬',x:1100,y:250,face:{x:1170,y:325},approach:{x:975,y:585},hit:{x:1045,y:225,w:190,h:255}},
 {id:'jule',name:'Herr Brandt',job:'Qualitätssicherung (Gast)',icon:'💬',x:1340,y:195,face:{x:1435,y:260},approach:{x:1015,y:565},hit:{x:1360,y:150,w:180,h:250}}
];
export const HOTSPOTS=PEOPLE.map(p=>({...p,kind:'person',label:p.name}));
export const CATEGORIES=[['haupt','Hauptaufgabe des Einkaufs'],['aufgaben','Drei Kernaufgaben'],['jobs','Drei typische Jobs'],['oekonomisch','Zwei wirtschaftliche Ziele'],['nachhaltig','Soziale / ökologische Ziele']];
export const SCRIPT_HINTS={
 haupt:[['Hauptaufgabe der Abteilung','Der Einkauf sorgt dafür, dass das Unternehmen benötigte Materialien, Waren und Dienstleistungen zur richtigen Zeit und in geeigneter Qualität erhält.']],
 aufgaben:[['Kernaufgabe 1','Material- und Warenbedarf ermitteln'],['Kernaufgabe 2','Lieferanten vergleichen und auswählen'],['Kernaufgabe 3','Angebote einholen, Bestellungen auslösen und Lieferungen überwachen']],
 jobs:[['Typischer Job 1','Einkäufer/in'],['Typischer Job 2','Sachbearbeiter/in Einkauf'],['Typischer Job 3','Einkaufsdisponent/in']],
 oekonomisch:[['Wirtschaftliches Ziel 1','Einkaufskosten möglichst gering halten'],['Wirtschaftliches Ziel 2','Materialversorgung zuverlässig sicherstellen']],
 nachhaltig:[['Soziales / ökologisches Ziel','Umweltfreundliche Materialien und faire Lieferbedingungen fördern']]
};
/** Nur Interview-/Skriptinformationen; keine Gegenstandsfunde. */
export const CLUE_NAMES={
 'talk-kaya':'Interview: Frau Kaya','talk-roth':'Interview: Herr Roth','talk-neumann':'Interview: Frau Neumann','talk-jule':'Interview: Herr Brandt',
 'script-main':'Hauptaufgabe erfahren','script-taskbedarf':'Bedarfsplanung erfahren','script-taskanbieter':'Lieferantenvergleich erfahren','script-taskbestellung':'Bestellablauf erfahren',
 'script-job-kaya':'Beruf: Einkäufer/in','script-job-roth':'Beruf: Einkaufsdisponent/in','script-job-neumann':'Beruf: Sachbearbeiter/in',
 'script-goal-cost':'Ziel: Kosten','script-goal-supply':'Ziel: Versorgung','script-goal-fair':'Ziel: Fairness & Umwelt','quality':'Zielkonflikt mit Qualität',
};
export const OUTFITS={classic:{name:'Classic',color:'#5fb9fe',cost:0},mint:{name:'Mint',color:'#54dba5',cost:24},sunset:{name:'Sunset',color:'#f68f8b',cost:48},violet:{name:'Violet',color:'#aa8dff',cost:72}};

import {STATIONS as EinkaufMissions, PEOPLE as EinkaufPeople, SCRIPT_HINTS as EinkaufHints, CATEGORIES as EinkaufCats} from './adventure-data.js';
import {INTERVIEWS as EinkaufInterviews, QUESTIONS} from './interviews.js';
import {JOB_ROLES as EinkaufJobs, JOB_TASKS as EinkaufJobTasks} from './mission-data.js';
import {WORKPLACE_PROBLEMS} from './workplace-problems.js';
export {QUESTIONS};

/** V8: Koordinaten beziehen sich exakt auf die fünf neuen Fotoraumgrafiken (1672 × 941).
 * Es gibt keine künstlich über die Fotos gemalten Mitarbeitenden. Alle vier Marker führen
 * zu im Bild sichtbaren Personen. hit = klickbare Fläche, approach = begehbares Ziel. */
const layouts={
 "einkauf": [
  {
   "x": 248,
   "y": 467,
   "face": {
    "x": 331,
    "y": 526
   },
   "approach": {
    "x": 450,
    "y": 735
   },
   "hit": {
    "x": 210,
    "y": 455,
    "w": 232,
    "h": 330
   }
  },
  {
   "x": 620,
   "y": 395,
   "face": {
    "x": 560,
    "y": 490
   },
   "approach": {
    "x": 650,
    "y": 650
   },
   "hit": {
    "x": 478,
    "y": 404,
    "w": 205,
    "h": 256
   }
  },
  {
   "x": 1400,
   "y": 435,
   "face": {
    "x": 1318,
    "y": 480
   },
   "approach": {
    "x": 1185,
    "y": 674
   },
   "hit": {
    "x": 1244,
    "y": 393,
    "w": 195,
    "h": 245
   }
  },
  {
   "x": 1025,
   "y": 332,
   "face": {
    "x": 984,
    "y": 393
   },
   "approach": {
    "x": 1012,
    "y": 572
   },
   "hit": {
    "x": 900,
    "y": 326,
    "w": 168,
    "h": 250
   }
  }
 ],
 "vertrieb": [
  {
   "x": 1200,
   "y": 365,
   "face": {
    "x": 1117,
    "y": 412
   },
   "approach": {
    "x": 1110,
    "y": 640
   },
   "hit": {
    "x": 1040,
    "y": 353,
    "w": 194,
    "h": 225
   }
  },
  {
   "x": 616,
   "y": 413,
   "face": {
    "x": 564,
    "y": 440
   },
   "approach": {
    "x": 670,
    "y": 695
   },
   "hit": {
    "x": 475,
    "y": 385,
    "w": 210,
    "h": 270
   }
  },
  {
   "x": 228,
   "y": 460,
   "face": {
    "x": 315,
    "y": 515
   },
   "approach": {
    "x": 485,
    "y": 725
   },
   "hit": {
    "x": 198,
    "y": 430,
    "w": 200,
    "h": 280
   }
  },
  {
   "x": 763,
   "y": 298,
   "face": {
    "x": 740,
    "y": 372
   },
   "approach": {
    "x": 755,
    "y": 573
   },
   "hit": {
    "x": 665,
    "y": 320,
    "w": 170,
    "h": 215
   }
  }
 ],
 "personal": [
  {
   "x": 676,
   "y": 437,
   "face": {
    "x": 555,
    "y": 492
   },
   "approach": {
    "x": 660,
    "y": 700
   },
   "hit": {
    "x": 460,
    "y": 408,
    "w": 204,
    "h": 258
   }
  },
  {
   "x": 1515,
   "y": 381,
   "face": {
    "x": 1485,
    "y": 453
   },
   "approach": {
    "x": 1170,
    "y": 735
   },
   "hit": {
    "x": 1390,
    "y": 380,
    "w": 215,
    "h": 305
   }
  },
  {
   "x": 1154,
   "y": 320,
   "face": {
    "x": 1049,
    "y": 390
   },
   "approach": {
    "x": 985,
    "y": 636
   },
   "hit": {
    "x": 970,
    "y": 319,
    "w": 184,
    "h": 232
   }
  },
  {
   "x": 204,
   "y": 339,
   "face": {
    "x": 174,
    "y": 438
   },
   "approach": {
    "x": 480,
    "y": 675
   },
   "hit": {
    "x": 85,
    "y": 365,
    "w": 205,
    "h": 290
   }
  }
 ],
 "buchhaltung": [
  {
   "x": 755,
   "y": 385,
   "face": {
    "x": 660,
    "y": 440
   },
   "approach": {
    "x": 780,
    "y": 735
   },
   "hit": {
    "x": 561,
    "y": 372,
    "w": 203,
    "h": 300
   }
  },
  {
   "x": 345,
   "y": 353,
   "face": {
    "x": 259,
    "y": 440
   },
   "approach": {
    "x": 520,
    "y": 650
   },
   "hit": {
    "x": 163,
    "y": 355,
    "w": 185,
    "h": 225
   }
  },
  {
   "x": 1027,
   "y": 324,
   "face": {
    "x": 940,
    "y": 398
   },
   "approach": {
    "x": 970,
    "y": 638
   },
   "hit": {
    "x": 860,
    "y": 324,
    "w": 162,
    "h": 210
   }
  },
  {
   "x": 1542,
   "y": 298,
   "face": {
    "x": 1474,
    "y": 390
   },
   "approach": {
    "x": 1180,
    "y": 615
   },
   "hit": {
    "x": 1370,
    "y": 305,
    "w": 220,
    "h": 218
   }
  }
 ],
 "produktion": [
  {
   "x": 410,
   "y": 291,
   "face": {
    "x": 485,
    "y": 347
   },
   "approach": {
    "x": 650,
    "y": 720
   },
   "hit": {
    "x": 385,
    "y": 280,
    "w": 170,
    "h": 235
   }
  },
  {
   "x": 957,
   "y": 252,
   "face": {
    "x": 858,
    "y": 310
   },
   "approach": {
    "x": 900,
    "y": 650
   },
   "hit": {
    "x": 780,
    "y": 255,
    "w": 170,
    "h": 258
   }
  },
  {
   "x": 1210,
   "y": 350,
   "face": {
    "x": 1198,
    "y": 440
   },
   "approach": {
    "x": 1080,
    "y": 728
   },
   "hit": {
    "x": 1142,
    "y": 349,
    "w": 177,
    "h": 260
   }
  },
  {
   "x": 1539,
   "y": 285,
   "face": {
    "x": 1419,
    "y": 330
   },
   "approach": {
    "x": 1160,
    "y": 630
   },
   "hit": {
    "x": 1350,
    "y": 258,
    "w": 172,
    "h": 244
   }
  }
 ]
};
const createPeople=(prefix,people)=>people.map((p,i)=>({
 id:prefix+'-'+p[0],name:p[1],job:p[2],guest:i===3,...layouts[{v:'vertrieb',p:'personal',b:'buchhaltung',q:'produktion'}[prefix]][i],sprite:false
}));
const placeImportedPeople=people=>people.map((p,i)=>({...p,...layouts.einkauf[i],guest:i===3,sprite:false}));
const answer=(text,hints=[])=>({text,hints});
const mission=(prefix,index,label,type,topic,question,options,correct,success)=>({id:prefix+'-'+index,icon:['🧭','🗂️','⚖️','👥','🎯','🌱'][index-1],label,type,topic,question,...(options?{options}:{}),...(correct!==null?{correct}:{}),success});
const cats=(dept)=>[['haupt','Hauptaufgabe '+dept],['aufgaben','Drei Kernaufgaben'],['jobs','Drei typische Jobs'],['oekonomisch','Zwei wirtschaftliche Ziele'],['nachhaltig','Soziale / ökologische Ziele']];
const object=(room,id,name,x,y,text,tip)=>({id:room+'-'+id,name,x,y,icon:'🔎',kind:'object',approach:{x:Math.max(500,Math.min(x,1140)),y:Math.max(470,Math.min(y+190,790))},text,tip});

export const ROOMS={
 einkauf:{id:'einkauf',name:'Einkauf',short:'Beschaffung & Materialversorgung',image:'assets/einkauf-raum.webp',slide:6,color:'#b17cff',start:{x:790,y:780},people:placeImportedPeople(EinkaufPeople),interviews:EinkaufInterviews,hints:EinkaufHints,categories:EinkaufCats,missions:EinkaufMissions,jobRoles:EinkaufJobs,jobTasks:EinkaufJobTasks,
  objects:[
   object('einkauf','lieferanten','Lieferantenvergleich',278,260,'Auf der Tafel werden vier Lieferanten nach Preis, Qualität, Nachhaltigkeit und Lieferzeit verglichen. Man erkennt schnell: Der günstigste Anbieter ist nicht automatisch die beste Wahl, wenn Stoffqualität oder Terminzuverlässigkeit schwächer ausfallen.','Zusatzinformation: Beim Lieferantenvergleich werden mehrere Kriterien gleichzeitig berücksichtigt – zum Beispiel Preis, Qualität, Lieferzeit und faire Bedingungen.'),
   object('einkauf','lager','Bestandsplanung',1412,270,'Auf dem Bestandsblatt stehen aktuelle Lagerbestände, Zielmengen und Nachbestellmengen für mehrere Hoodie-Varianten. So wird sichtbar, wie aus dem vorhandenen Bestand ein konkreter Bestellbedarf abgeleitet wird.','Zusatzinformation: Vor einer Bestellung wird zuerst der Material- und Warenbedarf ermittelt.')
  ]
 },
 vertrieb:{id:'vertrieb',name:'Vertrieb',short:'Kunden & Aufträge',image:'assets/vertrieb-raum.webp',slide:7,color:'#ff768e',start:{x:790,y:780},people:createPeople('v',[['stern','Frau Stern','Vertriebsmitarbeiterin'],['berger','Herr Berger','Kundenberater'],['weiss','Frau Weiß','Key-Account-Managerin'],['linde','Herr Linde','Produktionsplanung · Gast']]),categories:cats('des Vertriebs'),
 hints:{haupt:[['Hauptaufgabe der Abteilung','Der Vertrieb verkauft Produkte oder Dienstleistungen des Unternehmens und betreut die Kunden.']],aufgaben:[['Kernaufgabe 1','Kunden gewinnen und beraten'],['Kernaufgabe 2','Angebote erstellen und Aufträge bearbeiten'],['Kernaufgabe 3','Kundenbeziehungen pflegen und Reklamationen betreuen']],jobs:[['Typischer Job 1','Vertriebsmitarbeiter/in'],['Typischer Job 2','Kundenberater/in'],['Typischer Job 3','Key-Account-Manager/in']],oekonomisch:[['Wirtschaftliches Ziel 1','Umsatz und Absatz steigern'],['Wirtschaftliches Ziel 2','Langfristige Kundenbindung sichern']],nachhaltig:[['Soziales / ethisches Ziel','Kunden ehrlich, transparent und fair beraten']]},
 interviews:{'v-stern':{intro:'„Bei uns ist gerade viel los – mehrere Schulklassen fragen gleichzeitig Abschluss-Hoodies an. Gute Beratung ist wichtig, sonst verkauft man am Kunden vorbei.“',answers:{main:answer('„Der Vertrieb verkauft unsere Produkte und betreut die Kunden. Wir begleiten den Weg von der ersten Anfrage bis oft noch nach der Auslieferung.“',[['haupt',0]]),job:answer('„Ich arbeite als Vertriebsmitarbeiterin. Ich führe Erstgespräche, kläre Wünsche und versuche, passende Lösungen für die Kunden zu finden.“',[['jobs',0]]),tasks:answer('„Eine Kernaufgabe ist die Kundenberatung. Wir hören genau zu, fragen nach Stückzahl, Motiv, Termin und Budget – erst dann lässt sich ein Auftrag vernünftig anbahnen.“',[['aufgaben',0]]),goals:answer('„Natürlich wollen wir Umsatz machen und neue Aufträge gewinnen. Gleichzeitig dürfen wir nur zusagen, was das Unternehmen auch zuverlässig leisten kann.“',[['oekonomisch',0]])}},
 'v-berger':{intro:'„Ich bereite gerade ein Angebot für 120 Hoodies vor. Der Kunde möchte einen Preis, aber auch wissen, ob der Liefertermin realistisch ist.“',answers:{job:answer('„Ich bin Kundenberater. Ich erstelle Angebote und begleite die Auftragsbearbeitung.“',[['jobs',1]]),tasks:answer('„Zu meinen Aufgaben gehört, Angebote zu kalkulieren und aus einer Kundenanfrage einen konkreten Auftrag zu machen. Dafür stimmen wir uns eng mit Einkauf und Produktion ab.“',[['aufgaben',1]]),goals:answer('„Ein gutes Angebot muss verständlich und fair sein. Es bringt nichts, wenn der Preis attraktiv aussieht, aber wichtige Bedingungen oder Risiken verschwiegen werden.“',[['nachhaltig',0]])},missing:{main:'„Die Hauptaufgabe des Vertriebs fasst Frau Stern am besten zusammen.“'}},
 'v-weiss':{intro:'„Viele denken, nach dem Verkauf ist unsere Arbeit erledigt. In Wirklichkeit beginnt dann oft die eigentliche Beziehungspflege.“',answers:{job:answer('„Ich bin Key-Account-Managerin. Ich betreue wichtige Bestandskunden über längere Zeit.“',[['jobs',2]]),tasks:answer('„Ich pflege Kundenbeziehungen und kümmere mich auch um Reklamationen. Wenn es Probleme mit einem Druck oder Termin gibt, brauche ich eine saubere Abstimmung mit den anderen Abteilungen.“',[['aufgaben',2]]),goals:answer('„Ein wirtschaftliches Ziel ist die langfristige Kundenbindung. Ein Kunde, der sich gut betreut fühlt, bestellt eher wieder – selbst dann, wenn einmal etwas schiefläuft und wir professionell damit umgehen.“',[['oekonomisch',1]])},missing:{main:'„Bitte fragen Sie Frau Stern zur Hauptaufgabe des Vertriebs.“'}},
 'v-linde':{intro:'„Ich komme aus der Produktionsplanung. Der Vertrieb hätte am liebsten immer den frühesten Termin – ich muss prüfen, ob das im Betrieb überhaupt machbar ist.“',answers:{job:answer('„Ich bin kein Vertriebsmitarbeiter, sondern Produktionsplaner. Zu den typischen Vertriebsberufen fragen Sie bitte das Team hier im Raum.“'),goals:answer('„Hier entsteht oft ein Zielkonflikt: Der Vertrieb möchte schnelle Zusagen machen, die Produktion braucht aber realistische Zeitfenster. Gute Zusammenarbeit heißt, Kundenwünsche ernst zu nehmen und trotzdem ehrlich zu bleiben.“')},missing:{main:'„Die Hauptaufgabe des Vertriebs erklärt Ihnen Frau Stern.“',tasks:'„Die Kernaufgaben des Vertriebs kennen die Kolleginnen und Kollegen hier besser.“'}}},
 jobRoles:['Vertriebsmitarbeiter/in','Kundenberater/in','Key-Account-Manager/in'],jobTasks:['Gewinnt Kunden und führt Erstgespräche.','Berät zu Angeboten und bearbeitet Aufträge.','Betreut wichtige Bestandskunden langfristig.'],
 missions:[mission('v',1,'Wer gehört zum Vertrieb?','multi','Hauptaufgabe','Welche Tätigkeiten gehören zum Vertrieb von CampusPrint?',['Kunden beraten','Bestellungen von Kunden bearbeiten','Maschinen warten','Reklamationen betreuen'],[0,1,3],'Richtig: Vertrieb bedeutet Verkauf, Kundenbetreuung und Auftragsbearbeitung.'),mission('v',2,'Vom Interesse zum Auftrag','order','Kernaufgaben','Ordnen Sie die Schritte einer typischen Kundenanfrage.', ['Kundenwunsch aufnehmen und beraten','Angebot erstellen','Auftrag nach Zustimmung bearbeiten'],null,'Genau: Auf eine gute Beratung folgen Angebot und anschließend die Auftragsbearbeitung.'),mission('v',3,'Der knappe Liefertermin','single','Zielkonflikt','Ein Kunde verlangt 200 Hoodies binnen zwei Tagen, die Produktion benötigt fünf. Wie handeln Sie?', ['Lieferung in zwei Tagen verbindlich zusagen.','Realistischen Termin mit Produktion abstimmen und offen kommunizieren.','Den Kunden ohne Gespräch abweisen.'],1,'Richtig: Guter Vertrieb berücksichtigt Kundenerwartungen und Produktionsmöglichkeiten.'),mission('v',4,'Drei Jobs im Vertrieb','match','Berufe','Ordnen Sie die Berufsbezeichnungen ihren Aufgaben zu.',null,null,'Die drei Vertriebsberufe sind fachlich richtig zugeordnet.'),mission('v',5,'Kunden gewinnen und halten','single','Wirtschaftliche Ziele','Welche Maßnahme unterstützt Umsatz und langfristige Kundenbindung?', ['Nach einem Verkauf nicht mehr erreichbar sein.','Beraten, zuverlässig liefern und Reklamationen ernst nehmen.','Ungeprüfte Sonderzusagen machen.'],1,'Gut erkannt: Verlässlichkeit und gute Betreuung fördern Umsatz und Kundenbindung.'),mission('v',6,'Fair beraten','multi','Nichtwirtschaftliche Ziele','Was gehört zu einer ehrlichen und fairen Kundenberatung?', ['Über Druckrisiken informieren','Liefertermin ohne Prüfung garantieren','Preise und Leistungen verständlich erklären','Reklamationen verschweigen'],[0,2],'Genau: Transparente Beratung ist ein wichtiges soziales und ethisches Ziel.')],
 objects:[object('vertrieb','auftrag','Auftragsübersicht',270,225,'Die Auftragsübersicht an der Wand zeigt Kundenaufträge und deren Bearbeitungsstände: Anfrage, Angebot, Freigabe und Produktion. Ein Angebot setzt voraus, dass Stückzahlen, Motiv und ein realistischer Termin geklärt sind.','Zusatzinformation: Der Vertrieb nimmt Kundenwünsche auf, erstellt Angebote und bearbeitet daraus konkrete Aufträge.'),object('vertrieb','reklamation','Muster- und Angebotsmappe',1120,712,'In der digitalen Reklamationsnotiz auf dem Vertriebsmonitor ist eine Kundenrückmeldung hinterlegt. Der Kunde meldet einen unscharfen Druck. Solche Fälle landen nicht einfach im Papierkorb – sie müssen aufgenommen, intern geklärt und sauber beantwortet werden.','Zusatzinformation: Reklamationen und die Pflege von Kundenbeziehungen gehören ebenfalls zu den Aufgaben des Vertriebs.')]},
 personal:{id:'personal',name:'Personal',short:'Mitarbeitende & Entwicklung',image:'assets/personal-raum.webp',slide:8,color:'#70d6a0',start:{x:790,y:780},people:createPeople('p',[['hoff','Frau Hoffmann','Personalreferentin'],['ylmaz','Herr Yilmaz','Recruiter'],['fischer','Frau Fischer','Personalsachbearbeiterin'],['otto','Herr Otto','Produktion · Gast']]),categories:cats('der Personalabteilung'),
 hints:{haupt:[['Hauptaufgabe der Abteilung','Die Personalabteilung sorgt dafür, dass das Unternehmen geeignete Mitarbeiterinnen und Mitarbeiter gewinnt, betreut und weiterentwickelt.']],aufgaben:[['Kernaufgabe 1','Personalbedarf planen'],['Kernaufgabe 2','Personal gewinnen und auswählen'],['Kernaufgabe 3','Mitarbeitende betreuen und weiterentwickeln']],jobs:[['Typischer Job 1','Personalreferent/in'],['Typischer Job 2','Recruiter/in'],['Typischer Job 3','Personalsachbearbeiter/in']],oekonomisch:[['Wirtschaftliches Ziel 1','Geeignete Mitarbeitende rechtzeitig einsetzen'],['Wirtschaftliches Ziel 2','Personalkosten planbar halten']],nachhaltig:[['Soziales / ethisches Ziel','Faire Arbeitsbedingungen und Entwicklungsmöglichkeiten sichern']]},
 interviews:{'p-hoff':{intro:'„Gute Personalarbeit merkt man oft erst dann, wenn sie fehlt. Wenn wir zu wenig oder ungeeignete Mitarbeitende haben, geraten viele Abläufe im Unternehmen ins Stocken.“',answers:{main:answer('„Die Personalabteilung sorgt dafür, dass CampusPrint die passenden Mitarbeitenden hat – und dass diese fair betreut, eingesetzt und weiterentwickelt werden.“',[['haupt',0]]),job:answer('„Ich bin Personalreferentin. Ich begleite Personalthemen übergreifend – von Bedarf und Gesprächen bis zur Weiterentwicklung im Betrieb.“',[['jobs',0]]),tasks:answer('„Eine wichtige Aufgabe ist die Personalbedarfsplanung. Wir überlegen, wie viele Mitarbeitende mit welchen Qualifikationen in welchem Bereich gebraucht werden.“',[['aufgaben',0]]),goals:answer('„Wirtschaftlich geht es darum, Personal passend und planbar einzusetzen. Gleichzeitig verfolgen wir soziale Ziele: gute Arbeitsbedingungen, faire Behandlung und Entwicklungsmöglichkeiten.“',[['oekonomisch',0],['nachhaltig',0]])}},
 'p-ylmaz':{intro:'„Ich habe heute zwei Bewerbungen und einen Termin für ein kurzes Vorstellungsgespräch. Ohne geeignete Auswahl wird aus einem freien Arbeitsplatz schnell ein dauerhaftes Problem.“',answers:{job:answer('„Ich arbeite als Recruiter. Ich kümmere mich um Stellenausschreibungen, Bewerbungen und Auswahlgespräche.“',[['jobs',1]]),tasks:answer('„Zu meinen Kernaufgaben gehört die Personalgewinnung und -auswahl. Wir suchen passende Bewerberinnen und Bewerber und prüfen, wer fachlich und menschlich zum Unternehmen passt.“',[['aufgaben',1]]),goals:answer('„Ein wirtschaftliches Ziel ist, offene Stellen rechtzeitig zu besetzen. Wenn wichtige Funktionen unbesetzt bleiben, sinkt die Leistungsfähigkeit des Betriebs.“',[['oekonomisch',0]])},missing:{main:'„Die Hauptaufgabe der Personalabteilung erklärt Frau Hoffmann am besten.“'}},
 'p-fischer':{intro:'„Bei mir laufen viele organisatorische Fäden zusammen – vom Eintritt in den Betrieb bis zu Unterlagen, Gesprächen oder Weiterbildungen.“',answers:{job:answer('„Ich bin Personalsachbearbeiterin. Ich bearbeite Personalunterlagen und unterstütze die Betreuung der Mitarbeitenden im Alltag.“',[['jobs',2]]),tasks:answer('„Wir betreuen Mitarbeitende und organisieren zum Beispiel Unterlagen, Onboarding und Weiterbildungen. Personalentwicklung gehört dazu, weil gute Mitarbeitende nicht nur eingestellt, sondern auch gehalten werden sollen.“',[['aufgaben',2]]),goals:answer('„Ein wichtiges soziales Ziel ist, faire Arbeitsbedingungen zu schaffen und Entwicklung zu ermöglichen. Wer sich wertgeschätzt fühlt, bleibt eher motiviert und dem Unternehmen verbunden.“',[['nachhaltig',0],['oekonomisch',1]])},missing:{main:'„Für die Hauptaufgabe sprechen Sie bitte mit Frau Hoffmann.“'}},
 'p-otto':{intro:'„Ich komme aus der Produktion. Wenn neue Aufträge hereinkommen, merken wir schnell, wie wichtig genug qualifiziertes Personal ist.“',answers:{job:answer('„Ich arbeite nicht im Personalbereich, sondern in der Produktion.“'),goals:answer('„Hier sieht man einen typischen Zielkonflikt: Die Fachabteilung wünscht sich schnell mehr Personal, die Personalabteilung muss trotzdem sorgfältig auswählen und das Budget im Blick behalten.“')},missing:{main:'„Die Hauptaufgabe des Personalbereichs kann Frau Hoffmann erklären.“',tasks:'„Die Kernaufgaben des Personalbereichs kennt das HR-Team hier genauer.“'}}},
 jobRoles:['Personalreferent/in','Recruiter/in','Personalsachbearbeiter/in'],jobTasks:['Plant Personalbedarf und begleitet Personalthemen.','Gewinnt Bewerber/innen und führt Auswahlprozesse durch.','Bearbeitet Personalunterlagen und betreut Mitarbeitende.'],
 missions:[mission('p',1,'Wofür ist Personal zuständig?','multi','Hauptaufgabe','Welche Aufgaben gehören zur Personalabteilung?',['Personalbedarf planen','Bewerber auswählen','Maschinen reparieren','Mitarbeitende betreuen'],[0,1,3],'Richtig: Die Personalabteilung plant, gewinnt und betreut Mitarbeitende.'),mission('p',2,'Vom Bedarf zur Besetzung','order','Kernaufgaben','Ordnen Sie einen typischen Ablauf im Personalbereich.', ['Personalbedarf feststellen','Bewerbungen prüfen und Auswahl treffen','Mitarbeitende einarbeiten und entwickeln'],null,'Genau: Auf Bedarf und Auswahl folgen Einarbeitung und Entwicklung.'),mission('p',3,'Schnell besetzen oder sorgfältig auswählen?','single','Zielkonflikt','In der Produktion fehlt dringend eine Person. Wie sollte HR handeln?', ['Sofort die erstbeste Bewerbung einstellen.','Geeignete Bewerber zügig, aber sorgfältig auswählen.','Die Stelle monatelang unbearbeitet lassen.'],1,'Richtig: Personal muss rechtzeitig, aber auch passend besetzt werden.'),mission('p',4,'Jobs im Personalbereich','match','Berufe','Ordnen Sie die Berufsbezeichnungen ihren Aufgaben zu.',null,null,'Die typischen Berufe der Personalabteilung sind richtig zugeordnet.'),mission('p',5,'Personal wirtschaftlich planen','single','Wirtschaftliche Ziele','Welche Entscheidung passt zu den wirtschaftlichen Zielen von HR?', ['Personalbedarf passend planen und Stellen rechtzeitig besetzen.','Beliebig viele Personen ohne Aufgabe einstellen.','Weiterbildungen nie dokumentieren.'],0,'Gut erkannt: Passender Personaleinsatz und planbare Kosten sind wichtige wirtschaftliche Ziele.'),mission('p',6,'Faire Arbeit ermöglichen','multi','Soziale / ethische Ziele','Was gehört zu verantwortungsvoller Personalarbeit?', ['Faire Arbeitsbedingungen schaffen','Entwicklungsmöglichkeiten anbieten','Mitarbeitende willkürlich behandeln','Gespräche und Betreuung ernst nehmen'],[0,1,3],'Genau: Faire Bedingungen, Betreuung und Entwicklung sind zentrale soziale Ziele.')],
 objects:[object('personal','team','Onboarding-Plan',398,282,'Der Onboarding-Plan zeigt die Schritte vor dem ersten Arbeitstag, am ersten Tag und während der Einarbeitung. Neue Mitarbeitende brauchen vorbereitete Arbeitsplätze, Ansprechpersonen und passende Einweisungen.','Zusatzinformation: Die Personalabteilung plant Personalbedarf, gewinnt Mitarbeitende und betreut bzw. entwickelt sie weiter.'),object('personal','weiterbildung','Personalentwicklungsmappe',1293,765,'In der Mappe zur Personalentwicklung werden Qualifikationen, Gespräche und Weiterbildungsmaßnahmen geplant. Auch nach der Einstellung unterstützt die Personalabteilung die Entwicklung von Beschäftigten.','Zusatzinformation: Mitarbeitende betreuen und weiterentwickeln gehört zu den Kernaufgaben der Personalabteilung.')]},
 buchhaltung:{id:'buchhaltung',name:'Buchhaltung',short:'Zahlen, Zahlungen & Übersicht',image:'assets/buchhaltung-raum.webp',slide:9,color:'#ffd166',start:{x:790,y:780},people:createPeople('b',[['koch','Frau Koch','Buchhalterin'],['reuter','Herr Reuter','Sachbearbeiter Rechnungswesen'],['nguyen','Frau Nguyen','Controllerin'],['sommer','Herr Sommer','Vertrieb · Gast']]),categories:cats('der Buchhaltung'),
 hints:{haupt:[['Hauptaufgabe der Abteilung','Die Buchhaltung erfasst Geschäftsvorfälle, überwacht Zahlungen und liefert einen Überblick über die finanzielle Lage des Unternehmens.']],aufgaben:[['Kernaufgabe 1','Rechnungen und Belege erfassen'],['Kernaufgabe 2','Zahlungen überwachen und abwickeln'],['Kernaufgabe 3','Finanzdaten auswerten und Überblick sichern']],jobs:[['Typischer Job 1','Buchhalter/in'],['Typischer Job 2','Sachbearbeiter/in Rechnungswesen'],['Typischer Job 3','Controller/in']],oekonomisch:[['Wirtschaftliches Ziel 1','Liquidität sichern'],['Wirtschaftliches Ziel 2','Kosten transparent machen']],nachhaltig:[['Soziales / ethisches Ziel','Sorgfältig, korrekt und nachvollziehbar arbeiten']]},
 interviews:{'b-koch':{intro:'„Ohne saubere Buchhaltung wirkt ein Betrieb nach außen schnell chaotisch. Wir sorgen dafür, dass Zahlen stimmen und finanzielle Vorgänge nachvollziehbar bleiben.“',answers:{main:answer('„Die Buchhaltung erfasst Geschäftsvorfälle, verarbeitet Belege und hält fest, welche Zahlungen eingehen oder ausgehen. So behält das Unternehmen den Überblick über seine finanzielle Lage.“',[['haupt',0]]),job:answer('„Ich arbeite als Buchhalterin. Ich verbuche Geschäftsvorfälle und prüfe, ob Unterlagen vollständig und korrekt sind.“',[['jobs',0]]),tasks:answer('„Eine Kernaufgabe ist das Erfassen von Rechnungen und Belegen. Nur wenn alles ordentlich gebucht ist, lassen sich Zahlungen und Ergebnisse richtig auswerten.“',[['aufgaben',0]]),goals:answer('„Wirtschaftlich möchten wir die Liquidität sichern und Kosten transparent machen. Gleichzeitig ist sorgfältiges und korrektes Arbeiten ein wichtiges fachliches und ethisches Ziel.“',[['oekonomisch',0],['nachhaltig',0]])}},
 'b-reuter':{intro:'„Ich prüfe gerade mehrere Eingangsrechnungen. Jede Rechnung muss kontrolliert werden, bevor sie bezahlt wird.“',answers:{job:answer('„Ich bin Sachbearbeiter im Rechnungswesen. Ich bearbeite Rechnungen und habe den Zahlungsverkehr im Blick.“',[['jobs',1]]),tasks:answer('„Zu meinen Aufgaben gehört, Zahlungen zu überwachen und abzuwickeln. Wir kontrollieren, welche Rechnungen fällig sind und ob Forderungen pünktlich eingehen.“',[['aufgaben',1]]),goals:answer('„Ein wichtiges Ziel ist, zahlungsfähig zu bleiben. Wenn offene Forderungen nicht verfolgt oder Rechnungen ungeplant bezahlt werden, gerät die Liquidität schnell unter Druck.“',[['oekonomisch',0]])},missing:{main:'„Die Hauptaufgabe der Buchhaltung kann Frau Koch am besten erklären.“'}},
 'b-nguyen':{intro:'„Ich werte Zahlen aus und schaue, welche Entwicklungen im Betrieb auffallen. Zahlen sollen nicht nur gesammelt, sondern auch verstanden werden.“',answers:{job:answer('„Ich arbeite als Controllerin. Ich bereite Finanzdaten so auf, dass Entscheidungen im Unternehmen besser getroffen werden können.“',[['jobs',2]]),tasks:answer('„Eine weitere Kernaufgabe ist, Finanzdaten auszuwerten und den Überblick über Kosten, Erlöse und Entwicklungen zu sichern.“',[['aufgaben',2]]),goals:answer('„Kosten transparent zu machen ist ein wirtschaftliches Ziel. Wenn Abweichungen früh erkannt werden, kann der Betrieb besser reagieren.“',[['oekonomisch',1]])},missing:{main:'„Zur Hauptaufgabe des gesamten Bereichs fragen Sie bitte Frau Koch.“'}},
 'b-sommer':{intro:'„Ich komme aus dem Vertrieb. Wir würden einem Kunden gern noch etwas Zahlungsaufschub geben – für die Buchhaltung ist das natürlich nicht nur nett, sondern auch ein Liquiditätsthema.“',answers:{job:answer('„Ich arbeite nicht in der Buchhaltung, sondern im Vertrieb.“'),goals:answer('„Zwischen Vertrieb und Buchhaltung entsteht leicht ein Zielkonflikt: Der Vertrieb will Kundenbeziehungen stärken, die Buchhaltung muss darauf achten, dass Geld rechtzeitig eingeht und der Betrieb zahlungsfähig bleibt.“')},missing:{main:'„Die Hauptaufgabe der Buchhaltung erklären Ihnen die Kolleginnen und Kollegen hier besser.“',tasks:'„Für die Kernaufgaben des Rechnungswesens fragen Sie bitte das Team im Raum.“'}}},
 jobRoles:['Buchhalter/in','Sachbearbeiter/in Rechnungswesen','Controller/in'],jobTasks:['Verarbeitet Geschäftsvorfälle und Belege.','Bearbeitet Rechnungen und überwacht Zahlungen.','Wertet Finanzdaten aus und schafft Transparenz.'],
 missions:[mission('b',1,'Was macht die Buchhaltung?','multi','Hauptaufgabe','Welche Tätigkeiten gehören zur Buchhaltung?',['Rechnungen erfassen','Zahlungen überwachen','Kunden beraten','Finanzdaten auswerten'],[0,1,3],'Richtig: Buchhaltung erfasst, überwacht und wertet finanzielle Vorgänge aus.'),mission('b',2,'Vom Beleg zur Übersicht','order','Kernaufgaben','Ordnen Sie die Schritte einer typischen Arbeit im Rechnungswesen.', ['Rechnung oder Beleg erfassen','Zahlung prüfen bzw. auslösen','Finanzdaten auswerten und Überblick sichern'],null,'Genau: Auf die Erfassung folgen Zahlungsüberwachung und finanzielle Auswertung.'),mission('b',3,'Zahlungsziel oder Kundenwunsch?','single','Zielkonflikt','Ein Stammkunde möchte seine Rechnung deutlich später zahlen. Wie handelt die Buchhaltung fachlich sinnvoll?', ['Zahlungsfristen grundsätzlich ignorieren.','Zahlungsfähigkeit des Unternehmens beachten und die Entscheidung abstimmen.','Jede Rechnung sofort stornieren.'],1,'Richtig: Kundenerwartungen und Liquidität müssen gemeinsam betrachtet werden.'),mission('b',4,'Berufe im Rechnungswesen','match','Berufe','Ordnen Sie die Berufsbezeichnungen ihren Aufgaben zu.',null,null,'Die typischen Berufe im Rechnungswesen sind richtig zugeordnet.'),mission('b',5,'Liquidität sichern','single','Wirtschaftliche Ziele','Welche Maßnahme hilft, die Liquidität zu sichern?', ['Offene Forderungen im Blick behalten.','Zahlungseingänge nicht dokumentieren.','Rechnungen ohne Prüfung doppelt bezahlen.'],0,'Gut erkannt: Die Buchhaltung sichert Liquidität, indem sie Zahlungen sauber überwacht.'),mission('b',6,'Sorgfältig arbeiten','multi','Nichtwirtschaftliche Ziele','Was gehört zu verantwortungsvoller Buchhaltungsarbeit?', ['Belege korrekt erfassen','Vorgänge nachvollziehbar dokumentieren','Zahlen absichtlich verändern','Sorgfältig prüfen'],[0,1,3],'Genau: Korrektheit, Nachvollziehbarkeit und Sorgfalt sind zentrale Anforderungen.')],
 objects:[object('buchhaltung','rechnungen','Rechnungsablauf',270,220,'Die Prozessübersicht zeigt den Weg einer Rechnung: Eingang, Prüfung, Buchung, Zahlung und Ablage. Das Unternehmen benötigt dafür nachvollziehbare Belege und klare Zuständigkeiten.','Zusatzinformation: Rechnungen und Belege erfassen ist eine zentrale Kernaufgabe der Buchhaltung.'),object('buchhaltung','liquiditaet','Offene-Posten-Übersicht',1455,599,'Die Ablage für offene Posten trennt unbezahlte Kundenrechnungen, Lieferantenforderungen, Mahnungen und Klärfälle. So bleibt sichtbar, welche Zahlungen noch ausstehen und wann Geld eingehen oder ausgehen soll.','Zusatzinformation: Die Buchhaltung überwacht Zahlungen und liefert einen Überblick über die finanzielle Situation des Unternehmens.')]},
 produktion:{id:'produktion',name:'Produktion & Qualität',short:'Herstellung, Planung & Kontrolle',image:'assets/produktion-raum.webp',slide:10,color:'#6fb1ff',start:{x:790,y:780},people:createPeople('q',[['meier','Frau Meier','Produktionsplanerin'],['lehmann','Herr Lehmann','Maschinen- und Anlagenführer'],['brandt','Frau Brandt','Qualitätsprüferin'],['krause','Herr Krause','Vertrieb · Gast']]),categories:cats('der Produktion und Qualität'),
 hints:{haupt:[['Hauptaufgabe der Abteilung','Die Abteilung Produktion und Qualität plant, stellt Produkte her und kontrolliert, ob diese die geforderte Qualität erfüllen.']],aufgaben:[['Kernaufgabe 1','Produktionsabläufe und Materialeinsatz planen'],['Kernaufgabe 2','Produkte herstellen und Maschinen steuern'],['Kernaufgabe 3','Qualität prüfen und Fehler auswerten']],jobs:[['Typischer Job 1','Produktionsplaner/in'],['Typischer Job 2','Maschinen- und Anlagenführer/in'],['Typischer Job 3','Qualitätsprüfer/in']],oekonomisch:[['Wirtschaftliches Ziel 1','Produktiv arbeiten und Termine einhalten'],['Wirtschaftliches Ziel 2','Ausschuss und Kosten verringern']],nachhaltig:[['Soziales / ökologisches Ziel','Sichere Arbeit und ressourcenschonende Produktion sichern']]},
 interviews:{'q-meier':{intro:'„Sobald ein Auftrag freigegeben ist, müssen wir Material, Maschinen und Zeit sinnvoll zusammenbringen. Produktion heißt nicht nur machen – Produktion heißt auch planen.“',answers:{main:answer('„Unsere Abteilung plant die Herstellung, produziert die Artikel und kontrolliert anschließend, ob die geforderte Qualität erreicht wurde.“',[['haupt',0]]),job:answer('„Ich bin Produktionsplanerin. Ich koordiniere Abläufe, Maschinenbelegung und Zeitfenster.“',[['jobs',0]]),tasks:answer('„Eine Kernaufgabe ist die Produktionsplanung: Welche Maschine läuft wann? Welches Material wird benötigt? Und wie lassen sich Termine realistisch einhalten?“',[['aufgaben',0]]),goals:answer('„Wirtschaftlich wollen wir produktiv arbeiten, Termine einhalten und Ausschuss vermeiden. Gleichzeitig müssen Arbeitssicherheit und ein verantwortungsvoller Umgang mit Ressourcen gewährleistet bleiben.“',[['oekonomisch',0],['nachhaltig',0]])}},
 'q-lehmann':{intro:'„Ich stehe direkt an den Anlagen. Wenn Einstellungen nicht stimmen oder Material fehlt, merkt man das hier sofort.“',answers:{job:answer('„Ich arbeite als Maschinen- und Anlagenführer. Ich bediene die Produktionsanlagen und überwache den Ablauf.“',[['jobs',1]]),tasks:answer('„Zu meinen Aufgaben gehört die eigentliche Herstellung. Ich richte Maschinen ein, überwache den Druckprozess und achte darauf, dass die Produktion stabil läuft.“',[['aufgaben',1]]),goals:answer('„Ein wirtschaftliches Ziel ist ein reibungsloser Ablauf mit möglichst wenig Stillstand. Aber Tempo darf nie wichtiger werden als sichere Arbeit.“',[['oekonomisch',0],['nachhaltig',0]])},missing:{main:'„Die Hauptaufgabe der Abteilung fasst Frau Meier am besten zusammen.“'}},
 'q-brandt':{intro:'„Ich prüfe gerade eine Serie von Hoodies. Ein kleiner Fehler kann sonst am Ende zu einer Reklamation oder sogar zu einer kompletten Neuproduktion führen.“',answers:{job:answer('„Ich bin Qualitätsprüferin. Ich kontrolliere, ob Produkte den vereinbarten Anforderungen entsprechen.“',[['jobs',2]]),tasks:answer('„Meine Kernaufgabe ist die Qualitätsprüfung. Ich kontrolliere Druck, Farbe, Material und mögliche Fehler und gebe Rückmeldung, wenn etwas nachgebessert werden muss.“',[['aufgaben',2]]),goals:answer('„Wir wollen Ausschuss verringern und Fehler früh erkennen. Das spart Material und Kosten – und schützt gleichzeitig die Kundenzufriedenheit.“',[['oekonomisch',1],['nachhaltig',0]])},missing:{main:'„Zur Hauptaufgabe der Abteilung fragen Sie bitte Frau Meier.“'}},
 'q-krause':{intro:'„Ich komme aus dem Vertrieb. Mein Kunde fragt gerade nach einem früheren Liefertermin – aber ohne eure Rückmeldung kann ich den nicht einfach versprechen.“',answers:{job:answer('„Ich arbeite nicht in der Produktion, sondern im Vertrieb.“'),goals:answer('„Hier zeigt sich ein typischer Zielkonflikt: Der Vertrieb möchte schnelle Zusagen machen, die Produktion und Qualität müssen aber sicherstellen, dass Termin und Qualität wirklich zusammenpassen.“')},missing:{main:'„Die Hauptaufgabe von Produktion und Qualität erklärt Frau Meier.“',tasks:'„Die Kernaufgaben der Abteilung kennen die Kolleginnen und Kollegen hier genauer.“'}}},
 jobRoles:['Produktionsplaner/in','Maschinen- und Anlagenführer/in','Qualitätsprüfer/in'],jobTasks:['Plant Abläufe und Maschinenbelegung.','Bedient und steuert Produktionsanlagen.','Prüft Produkte und erkennt Qualitätsfehler.'],
 missions:[mission('q',1,'Was ist Produktion?','multi','Hauptaufgabe','Welche Tätigkeiten gehören zu Produktion und Qualität?', ['Hoodies bedrucken','Druckqualität prüfen','Kundenkredite vergeben','Maschinenabläufe planen'],[0,1,3],'Richtig: Die Abteilung plant, stellt her und kontrolliert die Qualität.'),mission('q',2,'Vom Plan zum fertigen Hoodie','order','Kernaufgaben','Ordnen Sie die zentralen Arbeitsschritte.', ['Produktionsablauf und Materialeinsatz planen','Hoodies herstellen und Maschinen steuern','Qualität kontrollieren und Fehler auswerten'],null,'Genau: Planung, Herstellung und Kontrolle greifen in der Produktion eng ineinander.'),mission('q',3,'Qualität unter Termindruck','single','Zielkonflikt','Der Vertrieb verlangt eine sofortige Lieferung. Die Qualitätsprüfung ist noch nicht fertig. Was tun?', ['Ungeprüft ausliefern.','Realistischen Termin vereinbaren und Prüfung abschließen.','Alle Aufträge ohne Begründung stoppen.'],1,'Richtig: Termintreue darf nicht auf Kosten der vereinbarten Qualität erzwungen werden.'),mission('q',4,'Jobs in Produktion und Qualität','match','Berufe','Ordnen Sie die Berufsbezeichnungen den Tätigkeiten zu.',null,null,'Die drei wichtigen Rollen dieser Abteilung sind richtig zugeordnet.'),mission('q',5,'Gute Produktionsplanung','single','Wirtschaftliche Ziele','Was hilft, die Kosten zu begrenzen und Termine einzuhalten?', ['Maschinen ohne Planung dauernd umrüsten.','Material, Personal und Maschinen auf Aufträge abstimmen.','Fehlerhafte Teile ungeprüft versenden.'],1,'Gut erkannt: Gute Planung hilft, Kosten und Durchlaufzeiten zu begrenzen.'),mission('q',6,'Ressourcen und Arbeitsschutz','multi','Soziale / ökologische Ziele','Was fördert verantwortungsvolle Produktion?', ['Materialausschuss verringern','Schutzeinrichtungen außer Betrieb setzen','Sichere Arbeitsbedingungen schaffen','Druckfarbenreste fachgerecht entsorgen'],[0,2,3],'Genau: Ressourcenschonung und Arbeitsschutz sind wichtige nichtwirtschaftliche Ziele.')],
 objects:[object('produktion','plan','Produktionsplanung',225,236,'Die Produktionsplanung zeigt Aufträge, Stückzahlen, Fertigstellungstermine und Bearbeitungsstände. Material, Maschine und Personal müssen so eingeplant werden, dass Qualitätsprüfung und Liefertermin zusammenpassen.','Zusatzinformation: Produktionsabläufe und Materialeinsatz planen ist eine zentrale Kernaufgabe der Abteilung.'),object('produktion','pruefung','Prüfprotokoll',1530,550,'Das Prüfprotokoll dokumentiert kontrollierte Stückzahlen und Qualitätsmerkmale wie Druckbild, Farbtreue, Positionierung und Verarbeitung. Erkannte Fehler müssen vor einer Freigabe geklärt werden.','Zusatzinformation: Qualität prüfen und Fehler auswerten gehört zum Qualitätsmanagement.')]
 }
};
/** Zusätzliche Interviewfrage in allen fünf Räumen; Hinweise bleiben bewusst implizit. */
for(const r of Object.values(ROOMS)){
 for(const [personId,interview] of Object.entries(r.interviews)){
  const item=WORKPLACE_PROBLEMS[personId];
  if(!item || typeof item.text!=='string') throw Error('Fehlender Arbeitsalltagsdialog für '+personId);
  interview.answers.problems={text:item.text};
 }
}
export const ROOM_ORDER=['einkauf','vertrieb','personal','buchhaltung','produktion'];
export const ALL_MISSION_IDS=Object.values(ROOMS).flatMap(r=>r.missions.map(m=>m.id));
export const ALL_PEOPLE=Object.values(ROOMS).flatMap(r=>r.people);
export const ALL_OBJECTS=Object.values(ROOMS).flatMap(r=>r.objects);
export const ALL_CLUES=Object.fromEntries([...ALL_PEOPLE.map(p=>['talk-'+p.id,`Interview: ${p.name}`]),...ALL_OBJECTS.map(o=>['object-'+o.id,o.name])]);
export const ALL_CHECK_IDS=Object.values(ROOMS).flatMap(r=>r.categories.map(([id])=>r.id==='einkauf'?id:r.id+'-'+id));

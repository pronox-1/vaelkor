# VAELKOR 186 – geplante, abwechselnde Kampfzüge

Karten werden während der Planung vorgemerkt. Energie und Karten beziehungsweise Synchro-Material werden reserviert; Effekte finden erst nach „Zug beenden · Abrechnen“ statt. Vorher kann jede vorgemerkte Karte über × zurückgenommen werden. Die Auswahlreihenfolge bestimmt die eigene Abrechnung.

Die höhere Geschwindigkeit (GES) beginnt. Danach wechseln sich beide Seiten karteweise ab. Bei Gleichstand beginnt in ungeraden Runden der Spieler, in geraden der Gegner. Hat eine Seite keine Aktionen mehr, führt die andere ihre verbleibenden aus. GES wird zu Beginn der Abrechnung aus den aktiven Kreaturen ermittelt. Eine besiegte oder ausgewechselte Kreatur führt ihre übrigen Aktionen nicht aus.

Energie wird beim Vormerken bezahlt. Karten, die durch späteres Festsetzen oder Betäuben nicht mehr ausführbar sind, werden ohne Effekt abgelegt; ihre Energie bleibt verbraucht. Späterer Energieentzug betrifft freie Energie und folgende Runden, keine bereits bezahlten Aktionen. Gezogene Karten werden für die nächste Planung behalten. Ein freiwilliger Wechsel kostet weiterhin die maximale Energie der aktiven Kreatur und beendet die Planung.

GES ist ein eigener, art- und elementabhängiger Wert mit Levelwachstum und begrenzter Vererbung. Frühere AP-, SP-, H-, LP- und Energiewerte werden dadurch nicht umgerechnet. Alte Kreaturen erhalten GES automatisch. Dieselben Regeln gelten für Spieler, wilde Kreaturen, Trainer und Arenagegner. Die Trainingskämpfe erklären die neue Planung.

Alle 15 Elemente und Neutral besitzen eine Projektilfarbe. Angriffe fliegen zum Gegner; Unterstützung pulsiert am eigenen Monster. Die Animation verwendet nur kurzlebige DOM-Elemente, Transform und Deckkraft, ohne Bilddownloads oder neue Dauerschleife. Die Einstellung für reduzierte Bewegung wird berücksichtigt.

Abrechnung und Cursor sind im Arenakampf serialisierbar. Eine Animation wird vor dem Effekt gespielt; Effekt und Cursorfortschritt werden anschließend synchron ausgeführt. Versteckte Tabs und offene Dialoge pausieren die Abrechnung. Mehrfache Bestätigung startet keine zweite Abrechnung.

Prüfung: vollständige automatische Regression; echte Kartenfunktionen in VM-Integration; alle normalen Karten und sämtliche Effekttypen durch die Planung/Abrechnung; Materialreservierung, Rücknahme, Kontrolleffekte, K.-o., GES, Gleichstand, ungleiche Aktionszahlen, Wiederaufnahme, Trainingsabläufe und begrenzte Animationslebensdauer. Alte direkte Kartentests prüfen weiterhin die unveränderte Effektberechnung, während die neuen Tests ausdrücklich das Produktionsmodul laden. Kein verfügbarer interaktiver Browser/GPU-Test; Darstellung und Timing auf einem echten Smartphone bleiben vor Ort zu prüfen.

Die vorhandenen Monster-, NPC-, Spieler- und Reittierbilder sowie ihre Bewegungen bleiben erhalten.

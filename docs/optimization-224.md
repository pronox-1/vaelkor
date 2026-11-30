# Stabilisierung und Ladeoptimierung 224

Keine neuen Spielfunktionen. Die freigegebenen Grafiken, Größen, Laufzyklen, Kampfregeln, Preise und Speicherformate bleiben erhalten.

## Reproduzierte und behobene Ladeprobleme

- Sichtbare Bilder wurden innerhalb ihrer Priorität rückwärts abgearbeitet. Neue Bilder konnten bereits wartende ältere Bilder ständig überholen. Jetzt gilt FIFO innerhalb der dringenden Warteschlange; optionale Bilder bleiben dahinter.
- Ein zuerst vorgeladenes und dann sichtbar gewordenes Bild verlor bei einer automatischen Wiederholung seine dringende Priorität. Diese bleibt jetzt erhalten; die Zählung paralleler optionaler Downloads bleibt korrekt.
- Ein voller Monsterbild-Cache konnte laufende sichtbare Bilder abbrechen, obwohl fertige Reservebilder freigegeben werden konnten. Jetzt werden zuerst abgeschlossene Reserven ersetzt. Sind nur sichtbare laufende Bilder vorhanden, wird der optionale Auftrag ausgelassen.
- Eine Ausnahme im Anzeige-Callback konnte die geteilte Portrait-Vorladefolge abbrechen. Die nächste Anfrage wird jetzt trotzdem bearbeitet.

Die fünf Regressionstests schlugen vor der Änderung fehl und bestehen danach. Der synthetische Lastvergleich mit 100 Cache-Druckfällen ergab vorher 100 Abbrüche sichtbarer Portraits, danach 0. Bei 24 wartenden sichtbaren Bildern kam die erste Anfrage vorher als letzte und danach als erste an die Reihe. Das sind reproduzierbare Warteschlangenmessungen, keine gemessenen Handy-Ladezeiten oder FPS.

## Prüfungen

Vollständige Spieltests, zusätzliche Ladefehler-Tests, wiederholte Welt-/Gebäudewechsel, Tagespläne und Reittieraktionen, Karten und Kämpfe, Generator-Routen einschließlich Höhlen und Nebenwegen, Bilderdekodierung und unveränderte Grafikprüfsummen. Getrennte Prüfung der online bereitgestellten ZIP-Dateien und des neuen Veröffentlichungspakets.

Die Belastungsläufe verwenden den echten Spielcode mit simulierten Canvas-, Bild- und DOM-Adaptern. Beschleunigte Spielzeit ist keine entsprechend lange reale Spielsitzung. Eine Browser-/Smartphone-Prüfung mit echter GPU und Mobilfunk ist in dieser Umgebung nicht verfügbar. Die genauen Ergebnisse und Grenzen stehen in reports/release-224.json.

## Übersetzungsinitialisierung

Ein zusätzlicher Zeitgrenzenfehler beim Start mit gespeicherter englischer Sprache führte zu einer weiteren Optimierung: Gemeinsame Wortanfänge werden vor dem Kompilieren des Suchausdrucks zusammengefasst. Längste passende Formulierungen und Unicode-Wortgrenzen bleiben erhalten. Die Ausdruckslänge sinkt von 239.857 auf 137.551 Zeichen. 24.413 Vergleiche mit der bisherigen Übersetzung ergaben keine Abweichung. Eine einzelne native Messung war schneller; daraus folgt keine pauschale Beschleunigungsangabe für echte Geräte.

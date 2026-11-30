# VAELKOR 198 – Ruhige Kampfansicht und stabile Weltgrafik

## Kampfansicht
Die Anpassung an den Bildschirm setzte die vertikale Scrollposition bei jedem eingeklappten Kampf erneut auf null. Zusätzlich wurde der Maßstab bei wechselnder Kartenanzahl jeweils neu berechnet. Der Patch behält Scrollposition und Maßstab über die Neuzeichnung hinweg bei. Die horizontale Position der Hand bleibt erhalten. Eine echte Änderung des sichtbaren Bildschirms, etwa durch Drehen oder Vollbild, darf weiterhin neu einpassen. Wenn Inhalt zusätzlichen Platz benötigt, ist eine begrenzte Verkleinerung möglich; ein kleiner werdender Handinhalt führt innerhalb desselben Bildschirms nicht zum Zurückvergrößern.

Die Hand erhält einen gleichbleibenden Mindestplatz, auch wenn sie leer wird. Browser-Scrollverankerung ist im Kampf ausgeschaltet, damit entfernte und neu eingefügte Karten keine zusätzliche automatische Verschiebung auslösen. Kartenformat, Kampflogik, Effekte und die beabsichtigten Angriffs-/Trefferanimationen bleiben erhalten.

## Weltansicht
Das zwischengespeicherte Weltbild enthält bereits Bäume und andere Objekte. Die frühere Tiefensortierung zeichnete ein ausgewähltes Vordergrundobjekt bei Annäherung nochmals über dieses Bild. Halbtransparente Blätter, Schatten und Konturen wurden dadurch sichtbar kräftiger, obwohl sich die Quelle nicht geändert hatte.

Draußen werden die Figuren jetzt auf einer einzigen wiederverwendeten transparenten Ebene gezeichnet. Die Alphaform eines Vordergrundobjekts entfernt dort nur die zu verdeckenden Figurenpixel. Das Objekt selbst wird nicht erneut über sein bereits gezeichnetes Weltbild gemalt. Der Spieler, NPCs und Reittiere werden weiterhin entsprechend ihrer Tiefe verdeckt. Die bestehende Innenraum-Sortierung bleibt erhalten.

Es gibt eine Figurenebene pro Weltansicht; sie wird pro Bild geleert und nur bei geänderter Canvasgröße angepasst. Der geschätzte Speicher wird im vorhandenen Grafikbudget registriert. Es werden keine neuen Objektbilder angefordert und keine ursprünglichen Bild- oder Bewegungsdateien verändert.

## Prüfungen
- 637 automatisierte Spieltests bestanden.
- 17 gezielte Prüfungen bestanden, darunter drei neue Regressionstests.
- Native Rasterprüfung bei einfacher und doppelter Auflösung: gleiche Baum-Pixelwerte vor und nach Auswahl als nahes Vordergrundobjekt, korrekte Überdeckung durch ein undurchsichtiges Objekt sowie sichtbare Vordergrundfiguren.
- Nach dem Aufwärmen entstehen in 100 weiteren Zeichnungen keine zusätzlichen Figuren-Canvasflächen.
- Die Prüfung des Kampf-Layouts simuliert schrumpfende und wieder anwachsende Handinhalte, Scrollpositionen, einen neu erzeugten Kampf-DOM sowie einen echten Wechsel der Bildschirmbreite.
- Belastungslauf: 120.2 Sekunden, 11427 Prüfungen, 810 Weltzeichnungen und 7 Szenenwechsel ohne aufgezeichneten Laufzeitfehler. Kartenwechsel-Fehler werden wie seit Update 197 separat geprüft.

## Grenzen
Die Rastertests verwenden echte native Canvas-Pixel mit einer synthetischen halbtransparenten Baumform. Layout und Spielfunktionen werden ergänzend in der simulierten Laufzeit geprüft. Ein interaktiver Browser-/Smartphone-Test und reale GPU-FPS-Messungen waren hier nicht verfügbar. Die Fälle sind automatisiert reproduziert; die endgültige Sichtkontrolle auf dem betroffenen Gerät bleibt offen.

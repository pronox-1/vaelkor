# VAELKOR 196 – Qualitäts- und Leistungsprüfung

## Änderungen
- Bereits geladene oder anderweitig angeforderte Monsterportraits werden beim regionalen Vorladen übersprungen. Der Status wird beim tatsächlichen Start erneut geprüft, auch nach Wartezeit hinter Weltgrafiken.
- Die gemeinsame optionale Ladequeue startet die Decodierung jedes Bildes nur einmal. Gleichzeitige Meldungen „bereits verfügbar“ und „geladen“ lösen keine zweite Arbeit aus.
- Im gemeinsamen Bildcache weichen vorgeladene Grafiken vor sichtbaren Grafiken. Sobald eine vorgeladene Grafik sichtbar wird, erhält sie den passenden Vorrang. Die bisherigen Grenzen für parallele Anfragen, Warteschlange und decodierten Speicher bleiben erhalten.
- Bei einer Evolution mit unveränderter Monster-UID wird die neue Bildadresse zum Vorladen erkannt.

## Nachgemessene Wirkung
Kontrollierte Szenarien mit dem echten Ladecode, simulierten Bildern und unverändertem Speicherbudget:

| Prüfung | Vorher | Nachher |
| --- | ---: | ---: |
| Anfragen für ein eigenes Startportrait | 2 | 1 |
| Decodierungen für ein bereits verfügbares Bild | 2 | 1 |
| Erneute Anfragen für vier sichtbare Bilder nach 32 optionalen Bildern | 4 | 0 |
| Geschätzter decodierter Speicher im Drucktest | 6 MiB | 6 MiB |

Diese Zahlen sind keine Messungen von Netzwerkgeschwindigkeit oder Handy-FPS.

## Geprüfte letzte Updates
626 automatisierte Tests bestanden; zusätzlich 57 gezielte Tests für Ladeverhalten, Fehlerbehandlung und die letzten Änderungen. Dazu gehören Joes Originalbilder, unveränderte Reittierbewegungen und saubere Verkaufsansichten, Heilungszeichen, Schildwerte, Ziehkarten im nächsten Zug, einheitliche ausklappbare Statuswerte, Lagerverkauf, versteckte Basis-Kategorie und Teamwechsel in der Zucht bei Nacht. Die Spielregeln und Zufallsfolgen werden durch den Ladepatch nicht verändert.

## Stabilitätsprüfung
- 300.0 Sekunden gemessener Belastungslauf über fünf Biome.
- 437 Zyklen, 30306 Prüfungen, 2185 Weltzeichnungen und 17 Szenenwechsel.
- Keine aufgezeichneten Laufzeitfehler; Bild-, Pose- und Weg-Caches blieben innerhalb der geprüften Grenzen.
- Zusätzlich sechs gezielt gemessene Kartenübergänge, 24 neue Karten und vier beschleunigte Spieltage.
- 1588 statische Grafikverweise und 92 Startskripte geprüft: keine fehlenden Dateien. Dynamische Pfade werden ergänzend in den Laufzeittests geprüft.
- Die Kartenwechsel-Simulation lässt Testbilder absichtlich unvollständig und prüft damit Timeout und Wiederaufnahme. Ihre Fehlerzähler stehen nicht für kaputte Spieldateien.

## Grenzen und nächste Prüfung
Kein interaktiver Browser-/Smartphone-Test und keine GPU-FPS oder Mobilfunk-Ladezeit gemessen. Die Canvas-Prüfung ist simuliert. Die Quellbilder, Zuschnitte und akzeptierten Bewegungen wurden nicht verändert; die Paketprüfung vergleicht außerdem alle bisherigen Bilder per SHA-256.

Bei der Erzeugung mancher Siedlungen bleiben größere synchrone Arbeitsschritte: im gleichzeitig laufenden VM-Test bis 270.2 ms. Das ist keine Handy-Messung und kein kontrollierter Vorher-Nachher-Vergleich. Als nächster gezielter Schritt sind ein Ablauf auf dem tatsächlichen Vorführgerät mit kaltem und warmem Cache sowie eine getrennte Profilierung dieser Generator-Schritte sinnvoll. Nicht pauschal alle Spielbilder vorladen: das würde Bandbreite und Speicher unnötig erhöhen. Bereits vorhanden: optionale lokale Messung mit ?perf=1, ohne Telemetrie.

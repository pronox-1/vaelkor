# VAELKOR 197 – Zuverlässige Kartenwechsel und optimiertes Laden

## 1. Kartenwechsel
Die Wegsuche schloss bisher die äußerste begehbare Kartenreihe aus. Der gespeicherte Stand bei x=29,5 / y=37,5 konnte deshalb als isoliert gelten, obwohl die Bewegung dort erlaubt war. Die Wegsuche verwendet nun die echten Kartengrenzen und weiterhin die unveränderte Kollisionsprüfung. Der frühere Fehler ist als Regressionstest festgehalten. Erfolgreiche, fehlgeschlagene und wegen eines laufenden Wechsels zurückgestellte Anfragen werden getrennt gezählt; die Fehlerhistorie bleibt auf 16 Einträge begrenzt und wird nicht in den Spielstand geschrieben.

## 2. Gemeinsame Bildaufträge
Auch ein während des Vorladens plötzlich benötigtes Monsterportrait verwendet denselben Bildauftrag und dieselbe Decodierung. Die optionale Ladequeue wartet dabei auf den bestehenden Besitzer. Wegen einer vollen Queue zurückgestellte Kartenbilder werden mit begrenzten Wiederholungen und Vorrang für sichtbare Bilder erneut eingeplant. Versteckte Seiten erzeugen keine Wiederholungsschleife. Eine Evolution mit derselben UID wird weiterhin anhand der geänderten Bildadresse erkannt.

## 3. Laufzeitbilder für Karten
41 Laufzeitkopien im WebP-Format ersetzen die bisherigen Karten-PNGs in der ausgelieferten Version. Die 41 unveränderten Original-PNGs bleiben im Quellarchiv unter source-current/assets/cards erhalten. 35 Kopien behalten sämtliche sichtbaren Pixel exakt; sechs übergroße Quellen erhalten eine kleinere, für die Anzeige geeignete Auflösung. Die SVG-Koordinaten, Rahmen, Beschriftungen und Zuschnitte bleiben unverändert.

| Messung | Vorher | Nachher |
| --- | ---: | ---: |
| Dateigröße dieser Kartenbilder | 19.37 MB | 8.29 MB |
| Decodierte Quellbilder: vier Effektkarten plus eine Synchro | 36.27 MiB | 19.10 MiB |
| Ladeaufträge für das bereits vorladende Beispielportrait bei Vordergrundbedarf | 2 | 1 |
| Wiederholte Deck-Bildaufträge nach Rückkehr freier Kapazität im Test | 0 | 5 |

Der gemischte Kartenfall bleibt damit unter dem 24-MiB-Limit des Karten-Vorlade-Caches. Das ist eine rechnerische Bildspeichermessung, keine Messung des gesamten Browser-/GPU-Speichers. Eine native Vorher-/Nachher-Ansicht liegt unter reports/card-review-197.webp; sie ist kein Browser-Screenshot.

## 4. Kartenaufbau
Qualitäts- und Siedlungsnachbearbeitung geben zwischen den Arbeitsschritten die Kontrolle zurück. Unnötige Wiederholungen der Wegsuche entfallen; ihr Cache berücksichtigt zusätzlich Objekt- und Gebäudeanzahl. Der asynchrone Aufbau behält dieselbe Reihenfolge für Questobjekte, Siedlungen, Stall, Wiesen und eingesammelte Truhen. Drei Referenzkarten wurden vor und nach der Aufteilung tatsächlich erzeugt und vollständig per SHA-256 verglichen: gleiche gespeicherte Kartendaten.

Im gepaarten VM-Experiment lag der Median der größten gemessenen Arbeitsspitze bei 337.6 ms vorher und 62.5 ms nachher. Der Median des Übergangs lag bei 607.1 / 513.3 ms. Diese Werte enthalten Laufzeit-/Scheduler-Einflüsse; Canvas und Bilder sind simuliert. Sie sind weder Handy-FPS noch Netzwerk-Ladezeiten. Einzelne Spitzen oberhalb 50 ms bleiben in dieser Umgebung messbar; das Ziel von 4–8 ms ist damit nicht für jeden Arbeitsschritt nachgewiesen.

## 5. Start und Paket
Die Startseite fordert 47 statt 92 Skripte an. Nur direkt aufeinanderfolgende, in sich geschlossene IIFEs werden gebündelt. AST-Prüfung, Reihenfolge, Originaltext und Checksummen werden geprüft. Skripte mit eigener ID, currentScript-Abhängigkeit oder document.write bleiben eigenständig. Die ursprünglichen Quellen bleiben zur Wartung erhalten.

Das Paket verwendet vorhandene Laufzeitdateien auch als bytegenau geprüfte ZIP-Teile. Weitere Dateien ab 128 KiB werden dafür wiederverwendet, statt sie doppelt im Hosting-Paket zu speichern. Der ZIP-Downloader lädt höchstens zwei Teile parallel, setzt sie in ursprünglicher Reihenfolge zusammen und prüft jeden Teil per SHA-256. Die Original-Karten-PNGs liegen im Quellarchiv; das spielbare ZIP enthält die passenden Laufzeitkopien.

## 6. Abnahme
- 634 automatisierte Spieltests bestanden, darunter acht neue gezielte Fälle.
- 100 verschiedene Seeds; 168 Szenenprüfungen und 26 Rückwege ohne Fehler.
- Gemessener Belastungslauf: 602.5 Sekunden, 826 Zyklen, 59042 Prüfungen, 4130 Weltzeichnungen und 32 Szenenwechsel.
- Keine aufgezeichneten Laufzeitfehler und keine fehlgeschlagenen Kartenwechsel. Die früher übersehenen Abbrüche werden nun ausdrücklich mitgeprüft.
- Quellbilder und Bewegungsdaten von Spieler, NPCs und Reittieren bleiben unverändert. Die akzeptierte Bewegungsdarstellung wird nicht neu aufgebaut.
- Prüfungen für Speichern, Kampfablauf, Arena, Quests, Lager und die letzten Menüänderungen sind enthalten.

## Offene Geräteprüfung
Die interaktive Smartphone-/Browser-Abnahme konnte mangels verfügbarer Browser-Testwerkzeuge nicht ausgeführt werden. Dafür liegt docs/device-acceptance-197.md bereit. Die lokale optionale Diagnose mit ?perf=1 erfasst jetzt zusätzlich lange Browseraufgaben, die Karten- und Portrait-Caches, das Grafikbudget und tatsächlich fehlgeschlagene Kartenwechsel. Sie sendet keine Telemetrie. VM-Tests und native Pixelkontrolle ersetzen keine Prüfung von GPU-FPS, Mobilfunk-Ladezeit und der Bedienung auf einem physischen Smartphone.

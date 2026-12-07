# Patch238 · Kampfposen Variante B

271 aktive Arten erhalten je einen Angriffs- und Trefferframe, auch als Shiny:1084 neue transparente WebP-Dateien. Die bestehenden542 Standbilder bleiben bytegleich. Menüs und Ausrichtung bleiben unverändert.

Angriff erscheint beim Projektilstart. Tatsächlicher LP- oder Schildverlust löst den Trefferframe auf dem sichtbaren Ziel aus, auch bei K.o. vor dem Wechsel. Ohne Schaden und bei Heilung kein Trefferframe. Abbruch, Tabwechsel und Zeitlimit stellen das Standbild wieder her.

Nur die vier Zusatzbilder der zwei aktiven Monster werden vorgewärmt, höchstens zwei gleichzeitig. Ein fehlgeschlagenes Bild blockiert die Kampfberechnung nicht. Alle Frames nutzen die bisherigen Bildmaße und einen gemeinsamen Bodenpunkt. Vorlagen/Generierungsoriginale bleiben außerhalb der Laufzeitdateien.

Automatisierte Laufzeit-, Asset- und Regressionstests; kein direkter Browser- oder Smartphone-Sichttest in dieser Sitzung.

Auch beitretende Multiplayer-Clients spielen Abschuss und Treffer vor der nächsten Darstellung ab. Veraltete Pakete oder ein beendetes Duell können die Ansicht nicht nachträglich überschreiben.

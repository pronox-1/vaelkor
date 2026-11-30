# VAELKOR 204 – Deutlich sandige Flussufer

Alle Uferfelder erhalten denselben warmen, hellen Sanduntergrund – auch Felder mit Schilf. Ein schmaler, dunklerer Nasssaum grenzt das Wasser ab; die trockene Sandfläche ist breiter und geht am äußeren Rand im vorhandenen 2-Pixel-Raster ins Gras über. Schilf steht in kleineren, lückigen Gruppen, sodass die Sandfarbe darunter sichtbar bleibt.

Die Änderung betrifft ausschließlich den Ufer-Zeichner. Flussanschlüsse, Verlauf, Brücken, Hindernisse, gespeicherte Objektdaten und Begegnungsregeln bleiben erhalten. Alte Flusskarten verwenden beim nächsten Laden automatisch die neue Darstellung.

Der aktualisierte transparente Atlas liegt unter assets/river-204. Die vorherigen Bilddateien bleiben unverändert. Die 132 logischen Kachelteile und ihre gespeicherten Kennungen bleiben kompatibel. Neue Skript-Hashes erneuern den Browsercache.

Native Pixeltests prüfen den sichtbaren Sandanteil in allen vier Uferausrichtungen und Varianten, einschließlich Schilf. Bestehende Fluss-, Übergangs-, Spielstand-, Begegnungs- und Sockeltests werden gezielt wiederholt. Die Vorschau stammt vom tatsächlichen Gelände-Zeichner auf Native Canvas, nicht von einem Smartphone-Browser.

# Leuchtende Schildkugel · Release 194

Reiner Darstellungspatch. Bei aktivem Kartenschild umgibt eine transparente, kreisrunde, bläulich leuchtende Hülle die Kreatur. Die Hülle richtet sich am bestehenden Figurenmittelpunkt und Sockel aus, für beide Kampfseiten separat. Ihr Durchmesser wird durch die Figur, die halbe Feldbreite und die Bildfeldhöhe begrenzt. Figuren und Monstermenüs werden nicht verändert.

Die bisherige rechteckige Schildanzeige erhält weder Hintergrund noch Rahmen; das große Schildsymbol wird ausgeblendet. Der aktuelle Schildwert bleibt klein und leuchtend am unteren Rand der Kugel sichtbar und über die vorhandene Statusbeschriftung zugänglich. Bei Schildwert 0 entfallen Kugel und Zahl über die bestehende vkHasShield-/Markup-Logik.

Keine neue Bilddatei, kein Filterdownload und keine laufende Animation. Nur zwei mögliche statische CSS-Schutzhüllen. Schildhöhe, Verbrauch, Schaden, LP und alle Kampfregeln bleiben unverändert.

30 bestehende gezielte Prüfungen für Kampfansicht, Schild-/LP-Erhalt, Animationen und Grundebene bestanden. Zusätzlich 3.824 Begrenzungsfälle für die 478 Normal-/Shiny-Ansichten und beide Kampfseiten bei vier Breiten geprüft. Native Canvas-Geometrieansicht mit echten Bildern, kein Browser-Screenshot. Echter Browser-/Handytest nicht verfügbar.

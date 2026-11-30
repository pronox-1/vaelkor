# Größenabgleich – Patch 212

## Spieler in der Welt
Alle zwölf spielbaren Figuren wurden in vier Richtungen und vier Laufphasen geprüft. Die horizontale Darstellung verwendet einen festen Faktor je Figur, gemessen an der sichtbaren Kopf-bis-Fuß-Höhe des neutralen vertikalen Bildes. Der Prinz wird seitlich um 7,89 %, der Ritter um 2,08 % und Abenteurer, Raufbold und Gelehrter um 0,71 % verkleinert. Bereits passende Figuren bleiben unverändert. Die vertikalen Ansichten, Originalgrafiken, Fußanker und Laufabfolge bleiben erhalten. Der gleiche Faktor gilt für die Spielfigur beim Reiten; die Reittiergrafik wird nicht geändert.

384 Ansichten wurden mit dem tatsächlichen Renderer auf nativem Canvas gezeichnet: 12 Figuren × 2 Ansichten × 4 Richtungen × 4 Phasen. Keine Zeichenfehler. Zusätzliche Prüfungen kontrollieren den tatsächlich an den Renderer übergebenen Maßstab.

## Innenräume – nur geprüft
Bei den zwölf Figuren entspricht die sichtbare Standhöhe in allen vier Richtungen derselben Größe (60 Basiseinheiten vor der jeweiligen Raumskalierung). Die geprüften Standhöhen weisen keine Richtungsabweichung auf. Schrittstellungen haben natürliche leichte Silhouettenänderungen. Die Innenansicht bleibt unverändert.

## Reittiere – nur geprüft
Pferde, Bulle, Kamel und Zebra sind frontal/vertikal gegenwärtig rund 8 % höher als seitlich: etwa 44,3 statt 41,1 Einheiten außen sowie 75,6 statt 70,2 innen. Diese frühere bewusste Perspektivkorrektur bleibt erhalten. Der Esel ist bereits weitgehend angeglichen (außen etwa 44,3–44,6, innen etwa 75,6–76,1). Das ist kein wechselnder Maßstab zwischen Laufbildern; verschiedene Richtungen haben unterschiedliche Referenzen. Die akzeptierten Reittierbilder und Bewegungen wurden nicht geändert.

## Zelte
Stadtzelte sind gegenüber dem bisherigen Stadtmaßstab exakt 10 % größer. Wildniszelte und Grundstücksobjekte behalten ihren Maßstab. Darstellung und Zeichen-/Tiefengrenzen verwenden dieselbe Größenfunktion. Speicherobjekte und Türpositionen werden nicht umgeschrieben; damit gilt dies auch für bestehende Karten.

## Grenzen der Prüfung
Engine- und Regressionstests sowie native Canvas-Darstellung. Keine Browser-, GPU- oder Handyaufnahme. Der Größenvergleich ist daher kein Nachweis über gerätespezifische Bildqualität oder Bildrate.

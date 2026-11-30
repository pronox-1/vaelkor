# Kampfmonster und Bildladen – Release 211

- Kampfmonster nochmals exakt 5 % kleiner (Faktor 0,7695 statt 0,81). Fußlinie 6 px höher; Schildkugel entsprechend mitversetzt. Kampfbereich, Statuswerte und Handkarten behalten ihre Maße.
- Dornenix: Der fehlende vierte Fuß war bereits in der gelieferten Originalvorlage beschädigt. Normale und Shiny-Grafik wurden mit Bildbearbeitung ergänzt. Laufzeitbilder behalten 292 × 261 px, Blickrichtung und bestehende Bodenanker. Frühere Originaldateien bleiben erhalten.
- Moosdrache: Beide Kampfdateien vorhanden und nativ dekodierbar. Fehlgeschlagene Hintergrundladungen werden bei einer tatsächlichen Begegnung erneut angefordert; bei erneutem Fehler wird die erhaltene Originalgrafik statt einer leeren Kampfansicht verwendet.
- Vorladen beginnt erneut sobald die Kampf-Grafikzuordnung bereitsteht. Die Warteschlange umfasst bis zu 128 regionale Bilder statt nur 32 und erreicht damit auch seltenere normale Gegner. Höchstens zwei optionale Anfragen gleichzeitig; bestehendes Pixelbudget und Schutz sichtbarer Bilder bleiben aktiv.
- Fehler eines Kampfderivats verbergen keine funktionierenden Menüporträts mehr. Kampfbeginn, Zufallsauswahl und Regeln bleiben synchron.

Prüfung: automatisierte Engine-/Regressionstests, 478 normale/Shiny-Bilder mit nativem Decoder, zusätzliche SVG-/Canvas-Darstellung. Keine Browser-, Mobiltelefon- oder GPU-Messung möglich; Netzwerkgeschwindigkeit bleibt geräteabhängig. Die beigefügte Abbildung ist eine native Darstellungsprüfung und kein Browser-Screenshot.

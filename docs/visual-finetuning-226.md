# Patch 226

- Reiterposition: Die bisherigen, für alle Posen identischen Sattelkoordinaten stimmten nicht mit dem Bildinhalt überein. Beim Esel lag der sichtbare Sattel des Standbildes 31 Quellpixel weiter rechts als im ersten Laufbild. Für alle sechs Reittiere sind die tatsächlichen Sattelpunkte pro Pose registriert. Vollständige Tierbilder werden an diesem Punkt ausgerichtet; der Reiter bleibt daran befestigt. Die Spiegelberechnung gilt jetzt auch innen. Keine Texturen, Gangfolge oder Gliedmaßen verändert.
- Kartenkatalog: Kompakte, responsive Spalten mit 156 px Mindestbreite und 210 px maximaler Kartenbreite. Karten im Kampf behalten ihre eigenen Größenregeln. Vollständige Effekte, Symbole und Zwei-/Drei-Sockel-Templates bleiben erhalten. Die kompakten Effekttexte sind mit nativen Schriftmetriken für alle 934 Katalogkarten geprüft.
- Bäume und größere Sträucher: außen 15 % größer, am unveränderten Fußpunkt verankert. Sicht-/Verdeckungsgrenzen folgen der Darstellung; Kollisionsdaten, Wege, Gebäude, Gras, Blumen und Innenräume behalten ihre Maße.
- Kein neues Speicherformat. Vorhandene Spielstände profitieren nach dem Neuladen von den Darstellungsänderungen.

Prüfgrenzen: Native Canvas-/SVG-Vergleiche führen den echten Zeichencode mit den vorhandenen Grafiken aus. Sie ersetzen keinen Test auf einem physischen Smartphone und messen keine Browser-GPU-FPS. Kein zusätzlicher einstündiger Gerätetest wird behauptet.

Für spätere Reittiere: In `seatRegistration226` je Ganzkörperpose den sichtbaren Sattelpunkt in Quellpixeln eintragen. Anker und Fuß werden daraus abgeleitet. Nicht erneut nach der Gesamtbreite einschließlich gestreckter Beine zentrieren. Die Texturkorrelation in `tools/measure-saddles-226.py` unterstützt das Messen; Ergebnisse optisch kontrollieren.

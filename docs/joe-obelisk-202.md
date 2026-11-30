# VAELKOR 202 – Joe läuft wieder, kleinere Obelisken

Die alte Joe-Sonderregel behandelte die früheren Einzelbilder direkt als Bildquelle. Seit Joe ein gemeinsames Bildblatt verwendet, übersprang sie den Ausschnitt der jeweiligen Laufpose. Joe nutzt jetzt den identischen Ausschnitt- und Cache-Pfad wie die übrigen NPCs.

Die Vorlagen sind auf Stand, linken Schritt und rechten Schritt zugeordnet: innen sowie außen nach oben/unten 0/1/2, außen seitlich 2/0/1. Ganze ursprüngliche Figuren werden neu in zwei abgeleitete Bildblätter gepackt. Kopf- und Bodenanker, Zielhöhe, Animationsuhr und übrige NPC-/Reittiergrafiken bleiben erhalten. Alle bisherigen Bilddateien bleiben unverändert; die neuen Joe-Blätter liegen unter assets/human-202.

Außenobjekte mit Obelisk-Kennung werden einmalig mit halber Breite und Höhe dargestellt. Dieselbe Funktion bestimmt ihre Überdeckungsgrenzen. Gespeicherte Größen werden nicht verändert oder wiederholt halbiert. Andere Dekorationen und die Gebäudegrößen aus 201 bleiben unverändert.

Native Canvas prüft den tatsächlichen Joe-Bildpfad in beiden Ansichten, vier Blickrichtungen und drei Posen: kein vollständiges Bildblatt an den Zeichner, unterschiedliche Schritt-Pixel und wiederverwendete Standgrafik. Der Obelisk-Test prüft Halbierung, Überdeckungsgröße und unveränderte gespeicherte Daten. Smartphone-/Browser-GPU-Prüfung hier nicht verfügbar.

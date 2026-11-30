# Höherer Ausschnitt der Kampfhintergründe – Patch 214

Die vorhandenen Bilder werden im Kampffenster höher eingerahmt. Untere Vordergrund-Ecken mit Steinen, Pflanzen und Wurzeln werden dadurch stärker abgeschnitten. Es werden keine Ersatzbilder erzeugt und keine Monster verschoben.

- Schmale Ansichten verwenden die obere Bildkante als Bezug.
- Bei ähnlichen Bild-/Fensterproportionen sorgt eine Mindest-Coverhöhe von 122 % dafür, dass der untere Rand ausgeblendet werden kann; das Seitenverhältnis bleibt erhalten.
- Breite Ansichten ab 760 px verwenden 25 % statt bisher 58 % als vertikalen Bezug. So bleibt neben dem höheren Ausschnitt ausreichend Boden sichtbar.
- Alle acht bebilderten Gebiete sowie deren Nachtansicht verwenden denselben Ausschnittmechanismus. Die Höhlengradienten bleiben unverändert.
- Monstergröße, Fußanker, Positionen, Statusbereich, Kartenhand und Spielregeln bleiben erhalten. Die Originalgrafiken werden weder zugeschnitten gespeichert noch neu komprimiert; es entstehen keine zusätzlichen Grafikdownloads.

Prüfung: 40 Quell-Ausschnitte für acht Gebiete bei 320, 390, 760, 1024 und 1440 px. Vorher-/Nachherdarstellung mit nativem Canvas und unveränderter Monstergeometrie. 23 bestehende gezielte Tests prüfen Hintergrundauswahl, Tag/Nacht-Zustand, Monstergeometrie und Layoutstabilität.

Der vollständige vorangegangene Spieltest umfasste 708 erfolgreiche Tests. Für diesen reinen CSS-Patch sind alle Spiel-JavaScriptdateien bytegleich. Es werden nur index.html (Cachekennung) und css/areas-208.css verändert. Die Originalbilder werden beim Paketbau erneut auf Bytegleichheit geprüft.

Keine Browser- oder Handyaufnahme; die Vergleichsgrafik ist eine native Darstellungsprüfung.

# VAELKOR 200 – Platzgrafiken und Gebäudegröße

## Grafikreste
Die große Anschlagtafel und der Marktstand am Brunnenplatz nutzen andere Bilder als die bereits in 199 geprüfte kleine Anschlagtafel. Deren Ausschnitte enthielten Teile eines Steinbogens. Straßenlaternen besitzen einen zusätzlichen Sockelrest.

Die vorbereitete Darstellung entfernt Fremdkomponenten nun nach der Greenscreen-Reinigung. Zusätzlich begrenzt der direkte Zeichenpfad die drei geprüften Platzgrafiken auf die bestätigten Hauptobjektbereiche – auch wenn die aufwändigere Pixelvorbereitung ausfällt. Bildmaße, Fußpunkte und Quellbilder bleiben erhalten. Andere Grafiken werden nicht pauschal beschnitten.

## Maßstab
Außenzelte haben mindestens 5,5 Kacheln Breite, Hütten 5 Kacheln, Generatorgebäude und Wildnishäuser mindestens 6 Kacheln. Bereits größere Gebäude bleiben größer; Brunnen, Arena, Stall, Zuchtanlage und kleine Dekorationen werden nicht durch dieses Profil skaliert. Das Seitenverhältnis bleibt erhalten.

Neue Biomzelte/Hütten erhalten den Maßstab vor den vorhandenen Gelände- und Wegprüfungen. Bei alten Karten nutzen Grafik und Überdeckungsgrenzen denselben neuen Maßstab. Gespeicherte Koordinaten, Kollisionen, Türen, Beute-IDs und Wege werden nicht umgeschrieben.

## Prüfung
Native Canvas prüft die tatsächliche Zeichenfunktion und deren Rohbild-Fallback. Die drei Fremdteile bleiben transparent; Hauptobjekte bleiben sichtbar. Wiederholtes Zeichnen erzeugt keine zusätzlichen Vorbereitungs-Canvases. Maßstab, Überdeckungsgrenzen, bestehende gespeicherte Objektgeometrie und die Platzierungsprüfung neuer Zelte sind durch Regressionstests abgedeckt.

Die Bildvorschau ist mit Native Canvas erzeugt; sie ersetzt keine Prüfung auf einem Smartphone oder mit dessen Browser-GPU.

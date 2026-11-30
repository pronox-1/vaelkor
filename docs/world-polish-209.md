# Update 209 – Natürlichere Wege, Höhlengröße und Kampfhintergründe

## Wege

Die zielgerichtete Wegeplanung bleibt erhalten. Lange freie Abschnitte können nun einen einzelnen, nur eine Kachel breiten Versatz bekommen. Höchstens zwei solcher Abweichungen sind pro Karte erlaubt. Dafür werden ausschließlich freie Nachbarzellen verwendet. Abzweigungen, Zielpunkte, die letzten drei Kacheln vor einem Ziel und die feste Brücke bleiben geschützt. Bereits belegte Nachbarstrecken werden nicht als Umweg verwendet; dadurch entstehen keine neuen Wegschleifen oder bedeutungslosen Enden. Die Abweichungen sind vom Karten-Seed abhängig und bleiben beim erneuten Laden gleich.

Die zugrunde liegende Funktion behält ihre gerade Variante für technische Aufrufer; der eigentliche Wildnisgenerator fordert die natürliche Variante an. Ein eigener Stilmarker löst die Anpassung gespeicherter Wege einmalig aus. Städte werden nicht umgebaut. Die Entfernung optionaler Pflanzen an den Wegen, das Freihalten der Ufer und die echte Erreichbarkeitsprüfung bleiben aktiv.

## Höhlenfiguren

Die gemeinsame Figurenhöhe in Höhlen beträgt nun 65 Prozent der normalen Innenraumhöhe, ungefähr 39 statt 60 native Pixel. Das gilt über die vorhandene gemeinsame Größenfunktion auch für dortige Begleiter. Außenwelt, Stall, Monsterzucht, normale Häuser und die akzeptierten Bewegungsgrafiken behalten ihre bisherigen Größen bzw. Frames. Physische Lauf- und Kollisionskoordinaten werden nicht geändert.

## Kampfansicht

Die Gebietsgrafik wird direkt als Hintergrund der eigenen, ausdrücklich sichtbaren gemeinsamen Ebene gesetzt. Die Ebene hat eine feste, mit dem Kreaturenfenster gekoppelte Höhe sowie einen eigenständigen Stapelkontext. Alte Regeln für deckende dunkelblaue Portrait-Untergründe und die Aufhellen-Mischung werden ausschließlich innerhalb dieses Kampffensters aufgehoben. Die transparenten Kampfableitungen liegen dadurch direkt über der Landschaft. Menüs behalten ihre bisherigen Portraitflächen.

Die tatsächliche Kampffunktion wird für alle acht gelieferten Gebiete und jeweils Tag/Nacht getestet. Dabei wird geprüft, dass genau eine Landschaftsebene erscheint, die richtige lokale Bildadresse gebunden ist, beide Kreaturenseiten erhalten bleiben und nur Kampfporträts die transparenten Ableitungen verwenden. Tageszeit und Standort bleiben an den beim Kampfbeginn gespeicherten Zustand gebunden. Handkarten und Werteberechnung bleiben unverändert.

## Prüfungen

Gezielte Tests prüfen deterministische natürliche Wege ohne Schleifen, freie Versatzkacheln, unveränderte Brückenzellen, echte Kampfausgabe für die acht Hintergründe und die Höhlenskalierung. Der breite Kartenlauf prüft alle vorhandenen Biome, beide Nebenwegrichtungen sowie Höhlenein- und -austritte. Die nativen Canvas-Vorschauen stammen aus dem tatsächlichen Welt-/Höhlenrenderer.

Die Ausführungsumgebung bietet weiterhin keinen interaktiven Browser-/Handy-/GPU-Test. Der konkrete CSS- und Rendererfehler wird im Quellstand korrigiert; die optische Darstellung auf dem Handy kann hier nicht direkt beobachtet werden.

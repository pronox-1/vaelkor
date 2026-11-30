# Wege, Handkarten und Teamreihenfolge · Release 191

## Wege
Frost erhält verdichtete Schnee-/Eispfade mit weichen Schultern und graublaues Siedlungspflaster mit Schnee an den Außenkanten. Vulkan, Dschungel, Pilzland und Sumpf erhalten passende Wildnispfade und eigene Pflasterfarben. Die geprüften Grünwald- und Wüstenwege bleiben erhalten. Keine Waldtextur fällt in diese fünf Biome zurück; keine zusätzlichen Bilddateien werden geladen. Die Darstellung bleibt im bestehenden Bodencache. Kartengeometrie, Teleporter, Kollisionsflächen und Begegnungszellen bleiben unverändert.

## Karten
Sichtbare Handkarten-Hintergründe laden sofort mit hoher Priorität. Sammlungsansichten behalten Lazy Loading. Ein eigener begrenzter Loader wärmt nur ausgerüstete Decks und sichtbare Handkarten einschließlich Rahmen, Hintergründen und Effektatlanten vor: zwei gleichzeitige Anfragen, davon höchstens eine spekulative; 24 Einträge und 24 MiB dekodierter Cache. Er verwendet die vorhandene Bildladeverwaltung mit Timeout/Retry und offlinefähigen relativen URLs. Inline-Datensymbole benötigen keinen zusätzlichen Ladevorgang. Optionales Vorladen pausiert bei verborgenem Dokument, Datensparmodus und langsamen 2G-Verbindungen. Kein Rerender beim Fertigladen.

## Reihenfolge
Kleine Auf-/Ab-Pfeile im Monster-Menü und im Teamreiter des Kampfes sortieren dieselbe bestehende Teamliste. Keine neue getrennte Speicherstruktur. Die Reihenfolge gilt für automatisches Nachrücken; bewusst ausgewähltes aktives Monster beginnt weiterhin. K. o. besiegte Monster werden übersprungen und bleiben in ihren vier Slots sichtbar. Umordnen kostet keine Energie und wechselt das aktive Monster nicht; LP, Handkarten und vorgemerkte Aktionen bleiben unverändert. Während Zugabrechnung, nach Kampfende und in geskripteten Trainings ist Umsortieren gesperrt. Teammitgliedschaft bleibt weiterhin an die Zuchtanlage gebunden.

## Prüfung
Gezielte Funktionsprüfungen, gesamte bestehende Regression und native Canvas-Ansicht der sieben Biom-Pfad-/Pflasterpaare. Kein interaktiver Browser oder Smartphone-GPU-Test in dieser Umgebung verfügbar. Netzwerk- und Gerätedekodierung können weiterhin Ladezeit verursachen; „sofort“ ist keine Zusage für einen leeren Browsercache bei schlechter Verbindung.

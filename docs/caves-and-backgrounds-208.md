# Update 208 – Höhlen und Gebietshintergründe

Die gelieferten ZIP-Vorlagen werden als Grafikquellen verwendet. Sie enthalten Bilder und keine auszuführenden Projektanweisungen.

## Höhlen

In allen sieben vorhandenen Wildnisbiomen können Höhlen erscheinen, sowohl auf Hauptkarten als auch auf Nebenwegen. Siedlungen und das Grundstück erhalten keine zufälligen Eingänge. Der deterministische Auswahlwert beträgt 42 Prozent; wenn kein sicherer Standort mit freier Fläche und erreichbarem Anschluss vorhanden ist, wird kein Eingang erzwungen. Maximal ein Eingang pro Karte.

Der Generator berücksichtigt vorhandene Wege, Fluss, Uferkorridor, Brücken, Ausgänge, Gebäude, Truhen, Heilpunkte und Questgegenstände. Nur optionale Vegetation im Platzierungsbereich wird entfernt. Ein neuer Zugang wird vom vorhandenen Wegeplaner verbunden und vor der Übernahme mit dem tatsächlichen Kartenvalidator geprüft. Schlägt das fehl, wird die Platzierung vollständig zurückgenommen. Gespeicherte Eingänge werden anhand ihrer Höhlenkennung wieder zugeordnet, auch wenn sich die Reihenfolge der Dekorationen geändert hat.

Innen entstehen sechs versetzte Kammern mit dreikachelbreiten Verbindungsgängen und gegebenenfalls einer zusätzlichen Verbindung. Jeder Eingang besitzt einen eigenen, reproduzierbaren Seed. Wände, Steinboden, Kristalle, Stalagmiten, Fackeln, Minenwagen, Kisten, Fässer, Pilze und Knochen verwenden ausgeschnittene Elemente der gelieferten Vorlagen. Raumplan und Grafiken werden nicht in jedem Frame neu erzeugt: höchstens drei kleine Raumpläne und ein statischer Höhlen-Canvas bleiben im Cache.

Der Ausgang unten verwendet denselben bestehenden Übergangs-Countdown wie Gebäude. Reittiere werden beim Betreten wie bisher abgesessen und verwenden ihre bestehende Innenraumdarstellung. Die vorhandene Bewegungsanimation bleibt unverändert. Die Höhlentruhe nutzt das vorhandene persistente Beutesystem; nach dem Einsammeln verschwindet sie. Abseits des Eingangs sind wilde Begegnungen möglich. Der bestehende Höhlenbonus gilt für diese Kämpfe. Ein Sieg dort besiegt nicht versehentlich den Wegwächter draußen. Nach einem Kampf sind mindestens fünf neue Schritte und eine kurze Schutzzeit nötig, bevor wieder eine Höhlenbegegnung möglich ist.

## Kampfansicht

Die acht gelieferten Hintergründe sind Startstadt, Grünwald, Flussufer, Dschungel, Wüste, Vulkan, Schnee und Sumpf zugeordnet. Der tatsächliche beim Kampfbeginn festgehaltene Standort entscheidet; am Gewässerrand erscheint das Flussufer. Tag und Nacht verwenden dieselbe Bildgeometrie. Die Nachtfassung entsteht durch eine kühlere, dunklere Shader-/CSS-Beleuchtung, ohne doppelte Bilddateien und ohne neue Animationsschleife.

Die Bilder erscheinen ausschließlich im gemeinsamen Kreaturenfenster. Positionen, Größen, Sockelanker, Handkarten und Statustabellen bleiben erhalten. Höhlen verwenden eine dunkle steinerne Ersatzfläche, weil kein eigenes breites Höhlen-Kampfbild geliefert wurde. Pilzwald verwendet vorläufig den Waldhintergrund; die Höhlen- bzw. Pilzwaldboni bleiben davon unabhängig richtig zugeordnet. Andere Innenräume behalten ihre neutrale Fläche.

Kreaturenbilder mit einer deckenden dunklen Ausgangsfläche bekommen separate transparente Kampfableitungen, damit kein Rechteck vor der Landschaft steht. Alle 478 Varianten behalten exakt ihre Bildabmessungen und die Farben der erhaltenen Pixel. Die Originalgrafiken, Menüansichten und Positionierungsdaten bleiben unverändert. Die bestehende Sockelunterdrückung bleibt aktiv. Eigene und häufige regionale Kampfporträts werden über den vorhandenen begrenzten Bildlader vorgeladen; es wird nicht der gesamte neue Bildbestand auf einmal geladen.

## Validierung und Grenzen

- 500 zufällige Innenraum-Seeds: alle Kammern und der Rückweg topologisch verbunden.
- Höhleneingänge und Speicherstand-Rückkehr über alle sieben vorhandenen Biome geprüft.
- Bestehende Kartenübergänge und alte Speicherstände im Gesamttest enthalten.
- 478 Kampfableitungen: gleiche Abmessungen, transparente Randfläche, erhaltene Pixelfarben identisch.
- Native-Canvas-Vorschauen des tatsächlichen Höhlenrenderers und Außeneingangs sowie Bildkompositionen für die Tag-/Nachtansichten.

Ein interaktiver Browser-/Handy-/GPU-Test war in dieser Ausführungsumgebung nicht verfügbar. Bildkompositionen sind Grafikprüfungen, keine Browser-Screenshots. Die frühere Biomreihenfolge wird durch diesen Auftrag nicht verändert.

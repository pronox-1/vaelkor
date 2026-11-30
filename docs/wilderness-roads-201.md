# VAELKOR 201 – Wildniswege, Gebäudemaßstab, Sternenroche

Sternenroche (exp80-4-1-5) verwendet für Normal- und Shiny-Ansicht jetzt die horizontal gespiegelte Grundausrichtung. Die Gegneransicht bleibt entgegengesetzt; Bodenanker werden durch die bestehende Pose-Funktion korrekt mitgespiegelt. Quelldateien bleiben unverändert. Auch der Metadaten-Builder kennt diese Ausnahme.

Wildnisgebäude werden gegenüber Patch 200 um 10 Prozent kleiner dargestellt, einschließlich Zelte, Hütten, Generatorgebäude und Naturtempel. Städte und das südliche Siedlungsgebiet bleiben beim bisherigen Maßstab. Neue Gebäude reservieren weiterhin den sicheren Platzierungsabstand; gespeicherte Gebäudemaße werden nicht wiederholt multipliziert. Sichtbare Größe und Überdeckungsgrenzen nutzen denselben Maßstab.

Eine Abschlussprüfung nach der Dekoration läuft auch bei geladenen Karten. Sie entfernt Wegstücke unter dem sichtbaren Gebäudekörper, verbindet Eingänge/Rückkehrpunkte und isolierte Wegstücke mit der größten begehbaren Wegkomponente und führt neue Verbindungen um Gebäudekörper herum. Blockierende wegnahe gewöhnliche Dekoration wird aus den Verbindungskorridoren entfernt; Gebäude, Beute, Questobjekte und Spielerobjekte bleiben erhalten. Die Prüfung läuft beim Kartenaufbau, nicht pro Frame.

Gezielte Tests prüfen Normal/Shiny-Ausrichtung, unveränderten Stadtmaßstab, einen bereits gespeicherten kleinen Zelt-Ausschnitt, angeschlossene Eingangsstücke, Wege um Gebäude und die stabile Wiederholung der Reparatur. Die Browser-/Smartphone-GPU ist hier nicht geprüft.

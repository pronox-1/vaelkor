# Kompaktere Kampfansicht · Release 193

Reiner CSS-Patch: Die beiden Statusblöcke grenzen ohne Mittelspalt aneinander. Die Statuszeilen sind zu zusammenhängenden Tabellen verdichtet. Die bisher unter den Werten reservierte Effektzeile liegt nun absolut oben im Bildfeld; Statusänderungen erzeugen weder eine Lücke unter GES noch einen Höhenwechsel. Der aktive Schild bleibt als bestehende Anzeige beim Portrait sichtbar.

Das gemeinsame Bildfeld ist höher (144–224 CSS-Pixel, abhängig von der Ansicht) und erhält einen durchgehenden rechteckigen Rahmen. Die gemeinsame Bodenebene folgt derselben Höhenvariable. Die vorhandenen Art-Ausrichtungen, Anker, Filter, Animationen und Skalierungsregeln bleiben bestehen. Frei werdender Tabellenplatz wird für das Bildfeld genutzt; die Handkarten werden nicht neu gestaltet.

29 gezielte bestehende Prüfungen für Kampfansicht, Figurenanker, Sockelfilter, Status-/LP-Erhalt, Handkarten und Teamreihenfolge bestanden. Keine Spiellogikänderung und keine neuen Tests für diese reine Darstellungskorrektur. Native Canvas-Geometrieansicht mit echten Monsterbildern, kein Browser-Screenshot; Browser-/Smartphone-Prüfung hier nicht verfügbar. Der letzte vollständige Logiklauf war Release 192 mit 608 bestandenen Tests.

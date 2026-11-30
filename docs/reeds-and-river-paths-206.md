# VAELKOR 206 – Schilf, weiche Ufer und verbundene Wege

Fünf freigestellte Uferpflanzen nach der gelieferten Vorlage ersetzen die bisherigen einfachen Schilfstriche: Bogengras, Rohrkolben, dichtes Ufergras, blühendes Schilf und niedriges Schilf. Die Motive liegen gemeinsam auf einem verlustfreien transparenten 480×96-WebP unter assets/river-206. Das Bildbearbeitungs-Ergebnis bleibt im Authoringarchiv erhalten; der Builder normalisiert daraus fünf gleich große, gepolsterte Zellen ohne Umfärbung oder synthetische Halme. Größen- und Positionsvariation werden deterministisch gewählt. Schilf wird als Bodendekoration gezeichnet und erzeugt keine Kollisionsobjekte. Auf Sand neben Wegen ist es begehbar; auf den Wegen selbst wird es nicht platziert.

Das gemeinsame Sprite-Sheet wird bereits beim Laden der Startstadt angefordert und anschließend wiederverwendet. Wenn es bereit ist, werden Gelände- und Szenencache einmal erneuert. Die Datei ist etwa 45 KB groß. Frühere Grafikdateien bleiben unverändert.

Die zwei Sandkacheln je Flussseite bleiben erhalten. Außerhalb davon blenden unregelmäßige Sand-Schultern im vorhandenen Zwei-Pixel-Raster weich in den unveränderten Wiesenuntergrund über. Es wird keine dunkle Kontur gezeichnet.

Pfade haben Vorrang vor Sand: Beim Anlegen des Ufers bleibt jede vorhandene Wegkachel ein Weg. Der Zeichenablauf lautet Wasser, Sand, weicher Wiesenübergang, vorhandene Wegoberfläche, Brücke und zuletzt Schilf abseits der Wege. Dadurch kann ein Pfad sichtbar über den Sand weiterlaufen.

Brücken erhalten Wegarme an beiden Enden. Die bisherige Sicherheitsregel für freie Wegkanten entfernt zunächst optionale Bäume, Steine oder Wegweiser, die einzelne Wegkacheln einschließen. Geschützte Gebäude, Beute, Questgegenstände und Heilorte bleiben erhalten. Bisher getrennte begehbare Wegteile werden über trockene, tatsächlich begehbare Kacheln an das Netz der vorhandenen Brücke angeschlossen. Dabei wird kein zweiter Flussübergang erzeugt, kein Gebäude versetzt und kein Wasser zum Weg umgewandelt. Korridor, Sandbreite, Flussanschlüsse und die vorhandene einzelne Brücke bleiben erhalten.

Bereits gespeicherte 205-Flusskarten bekommen diese Wegkorrektur einmalig. Verlauf, Saatwert, Beute, Questgegenstände und Gebäude bleiben erhalten. Der Marker pathVersion 206 verhindert wiederholte Umbauten beim erneuten Betreten. Neue Spiele verwenden dieselben Regeln sofort.

Die Standort- und Tageszeitboni, Figuren- und Reittieranimationen sowie alle bisherigen Kampfregeln werden nicht verändert. Die Geländevorschau stammt vom tatsächlichen Zeichner auf Native Canvas. Automatisierte Spiellogik-, Pixel-, Kartenwechsel- und Spielstandtests ersetzen keinen direkten Smartphone-/Browser-GPU-Test.

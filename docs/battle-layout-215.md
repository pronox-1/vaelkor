# Kampfansicht 215

- Alte Weltmeldungen werden vor dem Kampfbeginn einschließlich Ablauf-Timer entfernt, auch beim Training. Das Schließen einer Meldung räumt die Welt-Abstandsreserve unmittelbar auf.
- Neue Kampfmeldungen schweben über der Ansicht. Sie verändern weder Overlay-Padding noch das Größenbudget und lösen keine künstlichen Resize-Ereignisse aus.
- Der Knopf „Kartendetails lesen“ entfällt im Kampf. Im Kartenkatalog bleibt die ausführliche Lesefunktion erhalten.
- Die Handkarten sind auf schmalen Ansichten 168 statt 134 CSS-Pixel breit, auf breiten Ansichten 184 Pixel. Seitenverhältnis und horizontales Scrollen bleiben erhalten. Der Handbereich beginnt ohne zusätzliche Leerzeile; seine Mindesthöhe bleibt auch bei leerer Hand konstant.
- Effekttexte haben mindestens 9,5 statt 7,5 CSS-Pixel und skalieren mit der Kartenbreite bis 16 Pixel. Auch die im letzten Update vervollständigten Zweiteffekte bleiben sichtbar. Die bestehende Anpassung an kurze Bildschirme skaliert die Gesamtansicht weiterhin proportional.
- Unter 375 Pixeln wechseln Katalog und Deckliste auf eine Spalte, damit große Schrift bei Mehrfach-Effekten vollständig bleibt. Ab 375 Pixeln bleibt die zweispaltige Sammlung erhalten.
- Unverändert: Monstergrößen, Positionen, Kampflogik, Kartenwerte und Originalgrafiken.

## Noch offen: Höhlenbild

Das neue Höhlen-Kampfbild ist im Chat sichtbar, liegt in dieser Arbeitsumgebung aber nicht als verwendbare Bilddatei vor. Es wurde kein Ersatzmotiv erfunden. Die bestehende Höhlen-Darstellung bleibt aktiv, bis die PNG/JPG- oder ZIP-Datei vorliegt. Anschließend kann das Original in die bestehende Gebietszuordnung und Vorladung aufgenommen werden.

## Prüfung

25 gezielte Tests prüfen unter anderem den tatsächlichen Kampfstart mit laufendem Meldungstimer, wechselnde Meldungshöhen ohne Layout-Resize, das Entfernen des Knopfes ohne Wiederanlage, Größenanpassung und erhaltene Scrollpositionen.

7.476 native Schriftmessungen prüfen 934 Katalogkarten und 935 Kampfkarten einschließlich Teamkarte auf vier Breiten. Keine Überläufe; höchstens fünf Textzeilen. Die Karten-Vorschau verwendet echte Produktionsgrafiken und echtes Markup. Dies ersetzt keinen Browser- oder Smartphone-Test; eine Browser/GPU-Prüfung war hier nicht verfügbar.

# Trefferfeedback und Sockelreste 232

Die Schadensabrechnung lässt das bisher angezeigte Bild 190 Millisekunden leicht horizontal wackeln (2,5 Pixel, bei effektivem Treffer bis 4,5 Pixel/230 Millisekunden). Erst danach wird die Ansicht neu aufgebaut. Dadurch bricht die Reaktion nicht bei besiegten oder automatisch ausgewechselten Monstern ab. Auch der Schaden am Rundenende erhält diese Rückmeldung. Spiegelung, Bodenanker und Monstergröße werden nicht verändert. Reduzierte Bewegung und inaktive Tabs erzeugen weiterhin keine Animationen. Schildtreffer reagieren ebenfalls; reine Aktionen ohne Treffer wackeln nicht.

52 Bildvarianten erhalten kleine zusätzliche SVG-Masken für 58 isolierte, flache, überwiegend blaue Reststücke direkt unter den Kreaturen. Grundlage sind die tatsächlich verwendeten Kampfansichten und ihre vorhandene Sockelunterdrückung. Nur abgetrennte Komponenten ohne Körperpixel in ihren Rechtecken werden behandelt. Der große Körperbereich bleibt ausgespart. Die native SVG-Prüfung aller 52 Varianten bestätigt: Außerhalb der Masken bleibt jeder Alphawert unverändert. Alle Originalgrafiken, Bildmaße und Positionen bleiben erhalten. Die Masken gelten ausschließlich im Kampf; Menüansichten bleiben unverändert.

Es werden keine Bilddateien ersetzt oder neu geladen. Die kleinen Filterdefinitionen werden einmalig eingebunden und nur für betroffene Kampfansichten eingesetzt. Es entstehen keine neuen Bildanfragen oder dauerhaften Animationsschleifen.

Die Prüfung nutzt die bestehende Node-Kampf-Testumgebung und native SVG/Skia-Bildprüfungen. Kein physischer Smartphone-/Browser-/GPU-Test wurde durchgeführt.

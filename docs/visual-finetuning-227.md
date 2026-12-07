# Patch 227

- Nur im Vollbild (einschließlich WebKit und der erweiterten Ersatzansicht) wachsen die sichtbaren Pfeiltasten passend zur verfügbaren Fensterhöhe und -breite. Auch ihre Pfeile wachsen mit. Der Kartenbereich berücksichtigt den tatsächlich reservierten Steuerungsplatz. Auf breiten Bildschirmen erhält die seitliche Steuerung ausreichend Platz, einschließlich Absitzen. Im Fenstermodus bleibt die bisherige Steuerung unverändert.
- Karten behalten die kompakte Größe aus Patch 226. Der zusätzliche beige Verlauf entfällt. Das Effektfeld erhält einen dunklen Einsatz innerhalb des vorhandenen Templates und weiße Schrift. Die Schrift ist leicht größer, der Textbeginn sitzt zwei Prozentpunkte tiefer. Alle Effekte und Element-/Statussymbole bleiben vorhanden.
- Ausschließlich CSS und die beiden daraus gebauten Stylesheets wurden verändert. Sämtliches Spiel-JavaScript, Reittierregistrierung, Gangfolgen, Grafikdateien, Spielstände und Regeln bleiben identisch zu Patch 226.

Prüfung: 54 gezielte Tests; native Schriftmessungen für 934 Karten; zusätzliche Betrachtung der Kampf-Schriftgrößen; Download- und Hostingprüfung. Native Vergleichsbilder sind keine Browser-Screenshots. Ein echter Smartphone-/Browser-Layouttest war hier nicht verfügbar.

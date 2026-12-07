# Trefferbewegung 233

Die bisherige Trefferbewegung war beim Nutzer nicht sichtbar. Die damaligen Prüfungen bestätigten Aufrufe einer simulierten Animationsschnittstelle, aber keine Browserdarstellung. Eine direkte Browsersteuerung ist in diesem Chat nicht verfügbar; daher ist die genaue Ursache des ursprünglichen Ausfalls nicht im Browser nachgewiesen.

Die Bewegung wird nun auf der eigenständigen äußeren Bildebene ausgeführt, nicht auf dem für Bodenanker, Zuschnitt und Spiegelung verwendeten Bildrahmen. CSS-Keyframes bewegen diese Ebene kurz um drei Pixel (bei effektiven Treffern bis5,4 Pixel), mit260/300 Millisekunden Laufzeit. Dies benötigt keine Web-Animations-API. Ein Animation-Ende-Ereignis schließt die Reaktion ab; ein begrenzter Timer verhindert, dass die Abrechnung bei ausbleibendem Ereignis stehen bleibt. Abbruch entfernt alle Klassen und temporären Eigenschaften. Bilder, Spiegelung, Zuschnitt, Sockelmasken, Spielwerte und Spielstände bleiben unverändert.

Die Betriebssystem-Einstellung für reduzierte Bewegung bleibt wirksam. Die App-Option „Menüanimationen reduzieren“ unterdrückt das angeforderte Trefferwackeln nicht länger, da sie sich auf Menüs bezieht. Wenn auch Projektile fehlen, muss geprüft werden, ob Bewegungseffekte auf dem Gerät oder in den Spieleinstellungen unterdrückt werden. Die Rückfrage an den Nutzer dazu ist noch offen.

Gezielt geprüft werden der CSS-Pfad ohne Web-Animations-API, Klassen-/Eigenschafts-Lebensdauer, richtige Animation-Ende-Ereignisse, Abbruch, ausbleibende Ereignisse, Schaden, Schildtreffer, besiegte Monster, Rundenende und bisherige Kampfregressionen. Diese Tests sind kein Nachweis sichtbarer Browserpixel.

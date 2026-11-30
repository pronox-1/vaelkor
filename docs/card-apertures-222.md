# Kartensymbole und Aussparungen – Update 222

Die genehmigten neuen Motive für Drache, Luft und Feuer sind als skalierbare Vektoren in der gemeinsamen Symbolregistrierung implementiert. Die anderen 13 Menü-Symbole bleiben bytegleich. Das separate Kartenprofil nutzt einen Ausschnitt 2,2,60,60 aus der 64px-Vektorvorlage, damit der unsichtbare Rand nicht weiter Platz im Template verbraucht. Menü-Symbole behalten den bisherigen sicheren Rand.

Die tatsächlichen Symbolaussparungen wurden an den Originalrahmen vermessen: regulär über die innere Helligkeitskante; Synchro über die vorhandenen Alpha-Aussparungen. Mittelpunkt und Größe folgen jetzt den jeweiligen Vorlagen und den bestehenden Normalisierungsmatrizen. Die Zwei-/Drei-Sockel-Synchros behalten ihre vorhandenen Atlas-Ausschnitte, Mengen und Rezeptregeln. Kleine projektionsbedingte Ellipsen werden mit genau passenden Breiten/Höhen gefüllt.

Die sichtbaren Elementnamen unter den normalen Kartenemblemen sind entfernt. Zugängliche Bildbeschriftung und Tooltips behalten das Element. Die rechts gegenüberliegende Energiebox ist höher (9,2 statt7 Prozent der Kartenhöhe), mit demselben vertikalen Mittelpunkt. Kosten, Effekte, Seltenheiten, Kartenkörper und Gameplay bleiben unverändert.

Nach Verlust der lokalen Arbeitsumgebung wurde der veröffentlichte Quellstand221 aus dem gesicherten Repository wiederhergestellt. Prüfungen und Referenzmessungen sind erneut ausgeführt. Die Rahmenkontrolle reports/card-apertures-222.png ist eine native SVG-Rasterkontrolle, keine Browser- oder Smartphone-Aufnahme. Vollständige Prüfergebnisse stehen im Bericht222.

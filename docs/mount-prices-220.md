# Reittierpreise und Element-Entwürfe – Update 220

Einmalige Preise: Esel 300, braunes Pferd 500, weißes Pferd 650, Bulle 800, Kamel 1500, Zebra 1800 Gold. Bereits erworbene Reittiere bleiben Eigentum und werden beim Abholen oder Wechsel nicht erneut berechnet. Bei unzureichendem Gold bleiben Besitz und Auswahl unverändert. Händlerbestände und Ortsprüfung bleiben bestehen. Auch direkte Käufe an der Stallbox verwenden dieselbe Zahlungsfunktion.

Die öffentliche Händlerinteraktion verwendet purchase/quote. Die bisherige buy-Funktion bleibt als reine Besitzübernahme für Legacy-Importe und bestehende Bewegungs-Testfixtures erhalten; keine Spielerinteraktion ruft sie direkt auf. Ein Kauf speichert Goldabzug und Besitz gemeinsam.

Zwei Designvorschläge für die 15 aktuell registrierten Elemente plus Normal/Neutral: A plastische Emaille-Medaillons, B klare Glyphen. Die Vergleichsgrafik wurde im Chat bereitgestellt; sie ersetzt noch keine bestehenden Symbole. Die Originalgrafik liegt unverändert unter /workspace/generated_images/exec-649c4e38-02c8-44e2-99b0-8c733166ae15.png. Elemente: Feuer, Wasser, Natur, Blitz, Erde, Stein, Eis, Luft, Gift, Stahl, Licht, Dunkel, Geist, Drache, Psycho und Normal/Neutral.

Prüfung: 67 gezielte Tests bestanden, darunter tatsächliche Händlerdialoge, Geldabzug, Geldmangel, Stallboxkauf, Wüstenkauf, kostenlose Abholung, Bewegung, Prestige, UI218 und Kartenbasis. Die komplette Testsuite des vorausgehenden Update219 bestand mit739 Tests; dieser kleine Patch führt die relevanten 67 Tests erneut aus. Keine manuelle Browser-/Smartphone-Abnahme.

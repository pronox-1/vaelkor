# Prestige und Legendär – Version217

## Normales Prestige

Monster aus Team, Lager und laufender Zucht behalten Level, XP, Identität und Anlagen. Karten, Decks, Deck-Sets, Gold und sämtliche Items bleiben erhalten. Reittiere bleiben im Besitz und stehen in der neuen Welt beim ursprünglichen Händler wieder kostenlos zur Auswahl; alte Warteorte werden verworfen.

Missionen, Abgaben, Turnierfortschritt, Reisendenquests, Truhen-/Erntezustand, Erfolge und Reise-Freischaltungen werden zurückgesetzt. Start ist wieder die Startstadt. Für die Wildnis wird ein neuer Weltseed mit leerem Kartenregister verwendet, einschließlich tatsächlich neuer Hauptkarten-Seeds. Nachbarkarten und Höhlen werden erneut auf Grundlage dieser Welt erzeugt.

Das Gegner-Grundniveau der Startstadt entspricht ungefähr dem bisherigen durchschnittlichen Wildmonsterlevel der höchsten freigeschalteten Instanz. Jede folgende Instanz erhöht das Grundniveau um1; wilde Monster außerhalb der Startstadt können um1 Level abweichen. Das neue System begrenzt sie nicht mehr nach dem aktuellen Teamlevel.

## Legendär1,2,3 …

Alle eigenen Monster – auch im Lager und Zuchteltern – werden Level1 mit0 XP und ihren regulären Level-1-Werten. Identität, Form, Shiny-Eigenschaft und vererbbare Anlagen bleiben erhalten. Laufende Zucht wird beendet und die Eltern werden zurückgegeben; ein noch nicht geschlüpftes Ei wird nicht übernommen. Temporäre Kampffelder und Moonshine-Buffs werden entfernt.

Alle Verbrauchsitems, Fanggegenstände, Evolutionssteine, XP-Tränke, Beeren, Moonshine, Zuchtrabatte, Steine, Höhlenmaterialien und Reittiere werden entfernt. Gold bleibt ausdrücklich erhalten, ebenso Karten, Decks, Sets und Charakteraussehen. Missionen und Weltfortschritt werden wie beim normalen Prestige zurückgesetzt. Eigene und wilde Monster beginnen in der Startstadt bei Level1; danach wächst das Gebiets-Grundniveau je Instanz um1.

Dauerhafter Goldbonus: die Hälfte des durchschnittlichen Wildmonsterlevels der höchsten freigeschalteten Instanz wird als weiterer Prozentbonus addiert. Beispiel: Gebietsniveau40 ergibt weitere +20 %. Das gilt bei Kämpfen einschließlich Turnieren und Reisendenduellen, Monsterverkäufen, NPC-/Reisendenmissionen, Erfolgsbelohnungen und Goldtruhen. Vorschau und Auszahlung verwenden dieselbe Berechnung. Beim Koch wird der Bonus genau einmal auf die140%-Belohnung angewandt.

Beide Detailentscheidungen wurden vom Nutzer bestätigt: Gold behalten, Items und Reittiere verlieren; Goldbonus pro Legendär-Neustart addieren.

## Fortschritt und Sicherheit

Der Zugang bleibt ab der höchsten erreichten Instanz5 verfügbar, auch nach Rückkehr in die Startstadt. Während eines Kampfes oder Turniers ist kein Neustart möglich. Die neue Bestätigung bleibt im Spiel und zeigt alle Folgen einschließlich Gegnerniveau und Goldbonus vor dem Auslösen.

Zuerst wird der aktuelle vollständige Spielstand gesichert. Der neue Lauf wird auf einer Kopie aufgebaut und über das bestehende Speicherjournal verifiziert. Der vorige Lauf bleibt als Prüfpunkt erhalten. Bei Schreibfehlern wird kein Neustart ausgelöst. Nach erfolgreichem Schreiben werden alte Speicher-Aufrufe gesperrt und die Anwendung lädt mit frischen Karten-/NPC-Controllern neu. Das verhindert, dass beim Verlassen noch alte Kartendaten zurückgeschrieben werden.

Bis Level10 bleiben die XP-Anforderungen unverändert. Danach gilt für den nächsten Aufstieg:

`20 × Level + Level × (Level − 10) / 2`, aufgerundet.

Damit benötigt Level10 weiterhin200 XP, Level20 nun500 XP, Level50 nun2000 XP und Level100 nun6500 XP. Menüs, XP-Tränke, Kampf-XP und Levelaufstiegsanzeige verwenden dieselbe Schwelle. Bereits vorhandene Level und XP werden beim Update nicht reduziert.

Originalgrafiken, Bewegungsvorlagen, Kartenwerte und die vereinfachten Synchro-Formeln bleiben unverändert. Native VM-/Canvas- und Speicherprüfungen ersetzen keinen echten Smartphone-/Browser-Test; diese Umgebung bietet dafür keine verfügbare Browsersteuerung.

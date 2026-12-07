# Multiplayer 235 – direkter WLAN-Betrieb im Browser

## Benutzung

Beide Geräte benötigen dieselbe Spielversion und ein eigenes Browserprofil/einen eigenen Spielstand. Auf der Startseite **Multiplayer · WLAN** öffnen und Anzeigenamen wählen. Der Host eröffnet das Spiel und sendet seinen vollständigen Verbindungscode an einen Gast. Der Gast wählt **Als Gast verbinden**, fügt den Host-Code ein und sendet den erzeugten Antwortcode zurück. Der Host nimmt diesen Antwortcode an. Für jeden weiteren Gast ein neues Angebot erstellen. Ein Host und bis zu vier Gäste; keine automatische WLAN-Suche. Sitzungsende des Hosts trennt die Gäste.

Es gibt keine Anmeldung und keinen Spiel-, Signalisierungs-, STUN- oder TURN-Server. WebRTC verwendet ausschließlich lokale ICE-Kandidaten (`iceServers: []`) und einen verschlüsselten, geordneten DataChannel. Das vorhandene HTTPS-Hosting liefert nur die statischen Spieldateien. Gastnetz-Isolation, blockiertes UDP oder blockierte lokale Netzberechtigungen können die Verbindung verhindern. Die Verbindungscodes nicht öffentlich weitergeben. Unterstützt wird ein aktueller Browser mit WebRTC in einem sicheren Kontext (HTTPS/localhost; Dateimodus hängt vom Browser ab).

## Welt und Spielstand

Gäste besuchen vorübergehend die Host-Welt mit deren Kartenseed, besuchten Kartenlayout und Skalierung. Eigene Teammonster, Lager, Inventar und Gold bleiben persönlich. Neue Beute wird im eigenen Save-Journal gespeichert. Die eigene Karte und ihr Freischaltfortschritt werden bei jedem Speichern aus dem persönlichen Ausgangsstand projiziert und beim Verlassen wiederhergestellt – auch bei Seitenneuladen bleibt damit der persönliche Spielstand erhalten. Kein Host-Save-Import überschreibt die Kreaturen des Gastes. Persönliche Ressourcen-/Questzustände bleiben getrennt; dies ist keine Synchronisation aller NPC- oder Questabläufe. Spieler in unterschiedlichen Karten/Innenräumen werden nicht übereinander gezeichnet. Figuren verwenden die bestehenden vollständigen Originalbilder und die gemeinsame Tiefensortierung. Gerittene Tiere nutzen denselben Sattelrenderer mit optionaler fremder Blickrichtung; sein Einzelspielerpfad bleibt unverändert.

Positionen werden nur während einer Sitzung mit maximal zehn Aktualisierungen pro Sekunde übertragen und zwischen den Empfangspunkten interpoliert. Große Nachrichten werden in begrenzte Pakete geteilt; geordnete Übertragung und Puffergrenzen begrenzen die Warteschlange. Verbindungen haben Keepalive und Zeitüberschreitungen. Keine zusätzlichen Bilder oder externen Bibliotheken im Spiel.

## Tausch

Ein Monster gegen ein Monster. Beide Angebote zeigen Art, Level und Shiny-Zustand und müssen von beiden Seiten bestätigt werden. Jede Angebotsänderung widerruft beide Bestätigungen. Die letzte Teamkreatur darf nicht abgegeben werden. Empfangene Kreaturen landen im Lager. Die Identität/Anlagen der Monster bleiben erhalten.

Vor dem Versenden der Vorbereitungsanfrage speichert der Initiator eine Absicht. Beide Seiten entfernen ihr Angebot in ein im Save-Journal gespeichertes Tauschdepot und bestätigen die Vorbereitung. Erst danach schreibt der Initiator die verbindliche Abschlussentscheidung und teilt sie mit. Abschluss und Wiederholung sind idempotent. Bei fehlgeschlagenem lokalem Speichern wird die lokale Änderung zurückgenommen. Nach Abbruch wird anhand der beiden Journale beim Wiederverbinden abgeschlossen oder abgebrochen. Eine vorbereitete Kreatur wird bei bloßem Netzverlust **nicht automatisch zurückerstattet**: Die andere Seite könnte die Entscheidung schon erhalten haben. Ohne erneute Verbindung zum selben Gegenüber kann ein unterbrochener Tausch deshalb offen bleiben. Das ist eine bewusste Grenze einer vollständig serverlosen Lösung. Prestige/Legendär und neue Tausche werden während einer offenen Vorbereitung gesperrt.

Das ist ein freundschaftlicher, vertrauensbasierter LAN-Modus. Browser-Spielstände bleiben lokal editierbar; ohne vertrauenswürdigen Server gibt es keine manipulationssichere Ökonomie.

## Live-Duelle

Einladung und Annahme. Der Initiator rechnet als Autorität; beide Spieler planen echte Karten aus ihren eigenen Decks. Kein KI-Plan im Duell. Beide beenden den Zug, anschließend läuft die vorhandene GES-/abwechselnde Kartenabrechnung mit denselben Effekten und Monsterwechseln. Der andere Browser erhält gespiegelte Zustände. Duelle beginnen mit vollen Kampf-LP und leerem Schild. Keine Beute, kein Gold, keine XP, kein Verbrauch der normalen Inventaritems. Nach Ende oder Verbindungsabbruch werden die vorherigen persönlichen LP wiederhergestellt. Das normale Wildnis-/Turnier-Kampfsystem bleibt aktiv, solange kein Duell läuft.

## Prüfung und Grenzen

Node-Regressionstests prüfen die vorhandenen Spielsysteme. Neue Tests prüfen Codes, ungültige Pakete, persistente Tauschvorbereitung, Bestätigungswiderruf, Wiederanlauf/Idempotenz, Gast-Speicherprojektion, bestehende Kampfrechnung und Darstellung/Tiefensortierung fremder Figuren. Ein separater, optionaler Test verwendet zwei echte native WebRTC-Endpunkte für manuellen Codeaustausch, UDP/DTLS/SCTP, Positionen, Tausch und ein Live-Duell. Die dafür verwendete Testbibliothek liegt außerhalb des Spiels und ist keine Laufzeitabhängigkeit.

Es stand keine Browsersteuerung zur Verfügung. Ein echter Chrome-/Safari-Test und ein Test auf zwei physischen Geräten im WLAN wurden hier nicht durchgeführt. Unterschiedliche Router- und mobile Browserberechtigungen benötigen deshalb einen anschließenden Gerätetest. Keine Behauptung einer geprüften physischen WLAN-Kompatibilität.

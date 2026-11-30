# Patch 199 – Reste benachbarter Vorlagen

Acht geprüfte Objektbilder enthalten abgetrennte Randfragmente: Straßenlaterne, Hängelaterne, Wegweiser, Turmhaus, Schaukel, Heuwagen, Dorfbrunnen und Anschlagtafel.

Der bestehende vorbereitete Grafikcache entfernt bei genau diesen Dateinamen ausschließlich abgetrennte Alpha-Komponenten außerhalb des vollständigen Hauptobjekts. Originalbilder, Bildmaße, Objektpositionen, Lichtquellen und Bewegungsdaten bleiben unverändert. Andere Bilder werden nicht pauschal beschnitten; Rauch und Vegetation bleiben erhalten. Die Bereinigung läuft beim Vorbereiten des gecachten Bildes, nicht pro gezeichnetem Frame.

Pixelprüfung: exakt 377/65/1814/141/205/24/27/138 Fremdpixel entfernt; alle erhaltenen Bildpixel unverändert. Bestehende Tests für Überdeckung und stabile Kampfansicht bleiben Bestandteil der Prüfung. Keine Smartphone-/Browser-GPU-Prüfung verfügbar.

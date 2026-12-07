# VAELKOR Wildlands – Codex-Auftrag: sechs Kreaturen-Templates

## Dateien und Aufbau

Die ZIP enthält `Seite_01.png` bis `Seite_06.png`. Jede Seite zeigt 15 Kreaturen in einem Raster von **3 Reihen × 5 Spalten** (links nach rechts, oben nach unten), auf schwarzem Hintergrund und dunkelblauem ovalem Sockel. Insgesamt sind es 90 **Bildpositionen**, nicht zwangsläufig 90 neue Kreaturen. Die Bilder sind Vorlagen, keine bereits fertig ausgeschnittenen Einzeldateien.

## Verbindliche Regeln

1. **Bestehende Daten zuerst prüfen.** Vor Änderungen alle vorhandenen Kreaturen-Definitionen, IDs, Namen, Elemente, Evolutionsketten und Asset-Pfade im aktuellen Projekt untersuchen. Nicht allein anhand ähnlicher Tierarten annehmen, dass zwei Monster identisch sind.
2. **Seiten 1–3:** Die ersten drei Seiten sind als neue **Neutral-Kreaturen** vorgesehen. Für jede Bildposition gegen den Bestand und die übrigen Seiten auf Duplikate prüfen. **Besonderheit Seite 3:** Der Nutzer hat ausdrücklich ergänzt, dass dort ganz neue Kreaturen sind, die Elementen zugeordnet werden sollen. Deshalb Seite 3 einzeln auf passende Elementzuordnung prüfen; bei Zweifeln nicht stillschweigend `Neutral` festlegen, sondern als Zuordnungsfrage markieren. Seiten 1–2 grundsätzlich Neutral.
3. **Seiten 4–6:** Nicht pauschal Neutral. Hier sind unterschiedliche Elemente vertreten und vor allem auf Seiten 5–6 viele höher aufgelöste **Neuzeichnungen bereits existierender Monster**. Vorhandene Monster behalten ihre Identität und ihr Element.
4. **Schildkröte und Flussotter:** Beide sind bereits im Spiel vorhanden. **Die bestehenden Originalbilder unbedingt beibehalten; die neuen Darstellungen aus diesen Templates NICHT importieren, NICHT ersetzen und NICHT als neue Monster anlegen.** Prüfen, welche Bildpositionen betroffen sind, und diese ausdrücklich als `SKIP_ORIGINAL_BEHALTEN` markieren.
5. **Bestehende Monster mit neuer Darstellung:** Das alte Bild am tatsächlich verwendeten Asset-Pfad ersetzen bzw. Referenzen gezielt aktualisieren, ohne Monster-ID, Name, Werte, Fähigkeiten, Element oder Fortschritt zu verändern. Alte und neue Bilddateien nicht parallel als unterschiedliche Kreaturen registrieren.
6. **Tatsächlich neue Monster:** Erst nach Bestandsabgleich eindeutige ID, Name, passende Elementzuordnung und neue Asset-Referenz anlegen. Keine Pokémon-Figuren, Namen oder fremden geschützten Designs übernehmen.
7. **Keine unkontrollierten Änderungen:** Nicht nach optischer Ähnlichkeit blind Dateien überschreiben. Bei unsicherer Identifikation einen Review-Eintrag erzeugen und diese Position bis zur Bestätigung überspringen.
8. **Qualität und Schnitt:** Jedes Template hat 1536 × 1024 Pixel. Die 5×3-Aufteilung dient der Zuordnung, ist aber nicht automatisch eine pixelgenaue Sprite-Grenze; Motiv, blauen Sockel und Abstände beim Freistellen sorgfältig prüfen. Schwarzer Hintergrund soll bei Bedarf transparent werden, blauer Sockel muss erhalten bleiben. Keine Körperteile abschneiden, keine anderen Kreaturen in die Einzelgrafik aufnehmen. Nicht künstlich Detailauflösung behaupten oder durch bloßes Upscaling ersetzen.
9. **Technische Integration:** Bestehende Asset-Namenskonvention, Größen, Rendering-Regeln, Pfade und Ladecode des Projekts verwenden. Änderungen im Spiel testen, inklusive fehlender Bilder und doppelter IDs.

## Zuordnungs- und Arbeitsprotokoll (vor dem Import ausfüllen)

Erstelle eine Datei `reports/kreaturen-template-import.md` mit einer Tabelle für **jede der 90 Positionen**:

| Feld | Inhalt |
| --- | --- |
| Quelle | Seite 01–06 |
| Position | Reihe 1–3, Spalte 1–5 |
| Sichtbare Art/Beschreibung | Kurzbeschreibung zur eindeutigen Wiedererkennung |
| Bestandsabgleich | vorhandene Monster-ID und Name oder `NEU` / `UNSICHER` |
| Aktion | `ADD_NEW`, `REPLACE_ART`, `SKIP_ORIGINAL_BEHALTEN`, `REVIEW` |
| Element | Bestehendes Element beibehalten oder neues begründet zuordnen |
| Zielbildpfad | Geplanter Asset-Pfad |
| Prüfung | Freistellung, Zuordnung, Lade-/Darstellungstest |

**Priorität:** Die ausdrücklich geschützten Originale Schildkröte und Flussotter niemals ersetzen. Bei Konflikten zwischen der allgemeinen Seitenregel und einer konkret erkannten bestehenden Kreatur hat die sichere Identitätsprüfung Vorrang. Keine bestehenden Kreaturen löschen.

## Gewünschtes Ergebnis

- Import der eindeutig neuen Kreaturen.
- Austausch der eindeutig zugeordneten, zuvor zu niedrig detaillierten Grafiken bestehender Kreaturen, **außer Schildkröte und Flussotter**.
- Korrekte Elementzuordnung; Seiten 4–6 nicht pauschal als Neutral klassifizieren.
- Vollständiges Protokoll mit übersprungenen/ungeklärten Positionen.
- Kurzer Testbericht mit Anzahl neu hinzugefügt, Bilder ersetzt, Originale behalten, ungeklärt.

**Wichtig:** Diese ZIP enthält nur die sechs neuen Bildtafeln. Der frühere komplette Kreaturenbestand bzw. die Projektdateien sind nicht Bestandteil dieser ZIP. Der tatsächliche Duplikat- und Identitätsabgleich muss daher anhand des Projekts erfolgen, das Codex bearbeitet.

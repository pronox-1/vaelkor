# Patch228 – Elemente und Kreaturen

Erde/Fels werden zum Element Stein zusammengeführt. Stein behält das bisherige graue Fels-Symbol. Die explizit ausgewählten acht Arten werden Neutral; Sandpfote wird nicht mehr registriert. Bereits gefangene Sandpfoten werden einmalig zu Wüstenfuchs konvertiert; UID, Level, XP, Gene, Shiny und Besitz bleiben erhalten.

Neutral besitzt weder Typ- noch Orts-/Zeitvorteile und verwendet ausschließlich die vorhandenen neutralen Karten. Elementare Monster dürfen diese weiterhin verwenden. Alte Karten-IDs und Rezeptmaterialzahlen bleiben stabil; keine zusätzlichen Neutral-Kartenfamilien entstehen.

Neutrale Begegnungen: Wüste15%, andernorts5%, auch Grünwald und Höhlen. In Höhlen werden30% des elementaren Pools gezielt mit Stein-Arten besetzt; dazu kommen regional vorhandene Stein-Arten. Alle übrigen regionalen Arten bleiben erhalten. Tageszeitregeln für Licht/Dunkel bleiben erhalten. Die erhöhte Neutral-Rate wurde auf Wunsch aus Grünwald/Höhlen in die Wüste verlegt.

Durch den Wegfall von Erde behalten14 elementare Typen je2 Stärken und2 Schwächen. Stein behält Felsens bisherige Gegner Feuer/Blitz; die entfernten Erde-Kanten werden durch Natur→Blitz und Geist→Stahl geschlossen. Standortboni für Erde/Stein werden jeweils einmal mit dem stärkeren bisherigen Wert zusammengeführt, nicht addiert.

Die90 Bildpositionen sind einzeln in reports/kreaturen-template-import.md dokumentiert. Eindeutige neue Arten und Bestandsersatzbilder sind aktiv; unklare Zuordnungen bleiben REVIEW. Originale werden niemals überschrieben; neue Normal-, Shiny- und Kampfableitungen verwenden eigene Pfade. Menüs erhalten den blauen Originalsockel, Kampfableitungen verwenden dieselben Abmessungen und Bodenanker. Alte Shinybilder bestehender Arten bleiben erhalten.

Der Spawn-Gewichtsaufbau berechnet Nenner einmal je Seltenheit statt einmal je Tier. Neue lange Hilfetexte werden exakt übersetzt, ohne den allgemeinen Übersetzungsregex zu vergrößern. Bewegung, Reittiere, UI-Kartengrößen und Weltgenerator bleiben auf der bestätigten Version227.

Browser-/Smartphone-/GPU-Prüfung steht in dieser Umgebung nicht zur Verfügung. Native Bilddecoder, Canvas-Rendernachweise, echte Spielregel-/Speicherstandtests und Regressionstests prüfen die technisch zugänglichen Ebenen.

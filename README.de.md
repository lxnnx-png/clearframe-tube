# Clearframe Tube

[English documentation](README.md)

Clearframe Tube blendet ausgewählte Elemente auf der Desktop-Version von YouTube aus. Die Schalter wirken in allen offenen YouTube-Tabs und werden lokal in Chrome gespeichert.

<img src="docs/screenshots/popup-de-light.png" alt="Clearframe Tube auf Deutsch im hellen Farbschema" width="300">

## In Chrome installieren

1. Lade das Repository über **Code → Download ZIP** herunter und entpacke es oder klone das Repository.
2. Öffne in Chrome `chrome://extensions` und schalte **Entwicklermodus** ein.
3. Klicke **Entpackte Erweiterung laden** und wähle den Ordner aus, in dem die Datei `manifest.json` liegt.
4. Lade YouTube-Tabs, die vor der Installation geöffnet wurden, einmal neu. Öffne **Clearframe Tube** über das Erweiterungen-Menü in der Toolbar. Du kannst das Symbol dort anheften.

Wenn du bereits eine frühere Version geladen hast, kopiere die neuen Dateien in den bisher geladenen Ordner. Klicke anschließend unter `chrome://extensions` auf **Neu laden**, um deine Einstellungen zu übernehmen.

## Sprache wechseln

Wähle oben rechts im Popup **Deutsch** oder **English**. Das Popup wechselt sofort die Sprache und merkt sich die Auswahl. Standardmäßig ist Deutsch eingestellt.

## Schalter und Standardwerte

| Schalter | Standard | Wirkung |
| --- | --- | --- |
| Fokusmodus aktiv | Ein | Wendet deine Einstellungen auf alle offenen YouTube-Tabs an. **Pausiert** blendet die Elemente wieder ein und behält die Einzeloptionen. |
| Startseiten-Feed ausblenden | Ein | Entfernt die Empfehlungen und Platzhalter auf der Startseite. Suche, Navigation, Abos und Kanallisten bleiben verfügbar. |
| Abos auf der Startseite ausblenden | Aus | Entfernt den Abos-Eintrag aus der linken Navigation auf der Startseite. Eindeutig gekennzeichnete Abos-Gruppen werden dort ebenfalls ausgeblendet. |
| Shorts ausblenden | Aus | Entfernt erkennbare Shorts-Einträge aus Navigation, Listen, Regalen und Kanal-Tabs. Direkt aufgerufene Shorts bleiben erreichbar. |
| Ähnliche Videos ausblenden | Ein | Entfernt Empfehlungen neben oder unter dem Video. Playlist-Warteschlange und Livechat bleiben bedienbar. |
| Empfehlungen nach Videoende ausblenden | Ein | Blendet das Empfehlungsraster nach der Wiedergabe aus. Kanal-Endscreen-Karten und Wiederholen bleiben verfügbar. |
| Autoplay für Folgeempfehlungen ausschalten | Ein | Schaltet YouTubes Autoplay für das empfohlene Folgevideo bei eindeutig erkanntem Schalterzustand aus. Selbst geöffnete Videos starten nach YouTubes Einstellungen. Die normale Playlist-Abfolge bleibt verfügbar, solange Playlists aktiviert sind. |
| Kommentare ausblenden | Aus | Entfernt den Kommentarbereich mit erkennbaren Vorschauen und Platzhaltern. Titel, Beschreibung und Livechat bleiben verfügbar. |
| Playlists deaktivieren | Aus | Blendet Playlist-Karten in der Suche und in Empfehlungen sowie die Warteschlange aus. Ein normaler Klick auf einen eindeutigen Videolink entfernt `list` und `index` aus der Zieladresse. Zeitmarken und andere Parameter bleiben erhalten. Playlist-Seiten und die ursprünglichen Ziele für Strg-/Cmd-Klick, Mittelklick und Kontextmenü bleiben verfügbar. |

## Verhalten und Grenzen

- YouTube kann seine native Autoplay-Einstellung speichern. Wenn du Autoplay wieder einschalten möchtest, pausiere Clearframe Tube oder schalte die Autoplay-Option im Popup aus. Aktiviere anschließend den Autoplay-Schalter im YouTube-Player.
- Ein direkter Aufruf einer Video-URL mit Playlist-Parametern kann weiterhin YouTubes Playlist-Abfolge verwenden. Um die Playlist beim Öffnen abzustreifen, wähle das Video mit einem normalen Klick aus.
- Die Filter orientieren sich an erkennbaren YouTube-Komponenten und Linkzielen auf `www.youtube.com`. Bei einem uneindeutigen Layout bleiben Elemente sichtbar. Mobile Seiten und eingebettete Player sind ausgenommen.
- Die Erweiterung benötigt die Chrome-Berechtigung `storage` für ihre lokalen Einstellungen. Sie lädt keine externen Ressourcen.

## Prüfung

Die Erweiterung wurde in Chrome for Testing 151 als entpackte Erweiterung geladen. Getestet wurden die Standardwerte, die einzelnen Schalter, Rückbau beim Pausieren, der Sprachwechsel, Popup-Wiederöffnung, gleichzeitige Einstellungsänderungen, Aktualisierung in zwei Tabs, dynamisch eingesetzte und recycelte Elemente sowie interne und Vor-/Zurück-Navigation. Repräsentative DOM-Testseiten deckten die Abos in der normalen und kompakten Startseitennavigation, gemischte Shorts-Listen, Empfehlungsspalten mit Livechat und Warteschlange, Playlist-Linkvarianten und die Erkennung des Autoplay-Schalters ab. Das bewusst gestartete lokale Testvideo erzeugte reguläre `play`- und `ended`-Ereignisse.

Der Zugriff auf YouTube scheiterte in der Testumgebung am Netzwerk. Offen bleiben der Live-Test am Ende eines echten YouTube-Videos, der Start eines bewusst geöffneten YouTube-Videos, die echte automatische Playlist-Abfolge und der Abgleich mit den aktuell von YouTube ausgelieferten Layoutvarianten.

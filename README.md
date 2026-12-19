# 🎙️ Diktat-App für die Schule

Selbstdiktat zum Üben: Text einfügen oder fotografieren, die App liest ihn vor – satzweise, in Sinnschritten, mit angesagten Satzzeichen, Wiederholungen und Schreibpausen. Direkt im Browser, installierbar auf iPhone und Android, funktioniert danach auch offline.

**Live:** https://mycollecto.github.io/diktat-app/

Kostenlos. Keine Werbung, kein Tracking, keine Anmeldung. Texte und Einstellungen bleiben auf dem Gerät.

## So läuft ein Diktat ab

1. **Ganzen Text zuerst vorlesen** (zum Zuhören, abschaltbar)
2. **Satz für Satz** – jeder Satz wird 1–4× in Sinnschritten gelesen, Satzzeichen werden angesagt
3. **Schreibpause** nach jedem Satz, automatisch nach Satzlänge (oder fest einstellbar); mit **Weiter** überspringen
4. **Kontrolllesung** des ganzen Textes zum Prüfen

Sprachen: Deutsch, Englisch, Französisch, Spanisch, Italienisch. Oberfläche: Deutsch und Englisch.

## Text eingeben

- Eintippen oder einfügen
- **Foto / Bild**: Texterkennung (Tesseract.js) direkt auf dem Gerät, nur für gedruckten Text. Das Foto wird nicht hochgeladen; beim ersten Mal werden einmalig die Sprachdaten geladen.
- Beste Qualität auf dem Handy: mit der Kamera-App fotografieren → Textsymbol tippen → Alles kopieren → einfügen
- Texte lassen sich speichern (bis 20, nur lokal)

## Technik

Eine einzelne `index.html` ohne Build-Schritt. Sprachausgabe über die Web Speech API des Geräts – je besser die installierte Stimme, desto natürlicher klingt das Diktat (Stimme in den Einstellungen wählbar). Schriften (Lora, DM Mono, SIL OFL) liegen lokal in `fonts/`.

| Datei | Zweck |
|---|---|
| `index.html` | App (HTML, CSS, JS) |
| `sw.js` | Service Worker für Offline-Betrieb |
| `manifest.json`, `icons/` | Installation als App |
| `fonts/` | lokale Schriften mit Lizenzen |

Bei einer neuen Version in `sw.js` die Konstante `CACHE` hochzählen.

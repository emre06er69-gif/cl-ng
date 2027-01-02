[Deutsch](#deutsch) · [English](#english)  |  [Produktseite](https://emre06er69-gif.github.io/cl-ng/) · [Product page](https://emre06er69-gif.github.io/cl-ng/en/)

# Context Link Next Generation · CL NG

**Neuer Chat. Dasselbe Projekt.** CL NG vergleicht deinen Code mit dem letzten Checkpoint und bereitet den nächsten Schritt für ChatGPT oder Codex vor.

**New chat. Same project.** CL NG compares your working folder with your last checkpoint and prepares a handoff for ChatGPT or Codex.

**V10.4.0 · Windows x64 · 14 Tage kostenlos / 14-day trial · Deutsche Oberfläche / German UI**

[Windows-ZIP · 15,9 MB](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.4.0/CL-NG-Windows-x64-10.4.0.zip) · [ChatGPT plugin](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.4.0/CL-NG-Handoff-10.4.0.zip) · [Codex](#codex) · [SHA-256](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.4.0/SHA256SUMS.txt)

[![CL NG Control Center · Atlas · Checkpoint 2 und nächster Schritt / Checkpoint 2 and next step](assets/control-center.png)](assets/control-center.png)

*Originalaufnahme mit Beispieldaten / Actual Windows application with sample data* · [Abgleich / Comparison](assets/compare.png) · [Übergabe / Handoff](assets/resume.png)

## Deutsch

### Neu in V10.4.0

- **Übergabe wählen.** Die Automatik passt den Text an den aktuellen Stand an. Wähle bei Bedarf die Kurzansicht oder die Vollansicht und prüfe den Text vor dem Teilen.
- **Änderungen nach der Pause erkennen.** Der Abgleich weist auf geänderte Dateien hin. Frühere Prüfergebnisse bleiben dem damaligen Stand zugeordnet.
- **Gezielter prüfen.** Bei wiederkehrenden Fehlern helfen Hinweise aus früheren Testläufen im selben Projekt. Du entscheidest, welche Prüfung du ausführst.


### In drei Schritten zum nächsten Chat

1. **Starten.** Prüfe die ZIP, entpacke sie vollständig und öffne **CL-NG.exe**. Das Control Center startet lokal im Browser. Python, ein Installer oder ein GitHub-Konto sind dafür nicht erforderlich.
2. **Checkpoint speichern.** Öffne **Neues Projekt → Projektordner wählen**. Für den ersten Versuch genügt ein Ordner mit einer Textdatei. Trage Ziel und nächsten Schritt ein. Wähle **Checkpoint speichern**. Ändere und speichere die Datei.
3. **Wieder einsteigen.** **Abgleichen** vergleicht den Arbeitsordner mit dem letzten Checkpoint, ohne eine Sitzung zu starten. Prüfe, ob Änderungen frühere Testergebnisse betreffen. Öffne **Fortsetzen**, kontrolliere die Übergabe und kopiere den freigegebenen Text in deinen nächsten Chat.

### Für wen ist CL NG gedacht?

Für Entwickler, die zwischen Aufträgen, Chats oder KI-Werkzeugen wechseln. Ein Git-Commit hält eine Version des Codes fest. Eine Notiz hält deine Absicht fest. CL NG verknüpft Ziel, nächste Handlung und Prüfberichte mit dem erfassten Dateistand und weist beim Wiedereinstieg auf Abweichungen hin. Für Git-Projekte brauchst du lokales Git und einen ersten Commit. Gewöhnliche Ordner funktionieren auch ohne Git.

**Optional beobachten.** Mit **Fortsetzen → Änderungen beobachten** prüft CL NG standardmäßig eine Stunde lang alle zehn Sekunden gespeicherte Änderungen. Automatische Zwischenstände können mehrere Änderungen bündeln. Bestimmte Pfade und größere Dateien bleiben außen vor. Mit **Checkpoint setzen** speicherst du deine Notiz, mit **Pause** beendest du die eigene Beobachtung.

### Was passiert nach 14 Tagen?

Die Frist beginnt beim ersten lokalen Start pro Windows-Profil. Danach sind neue Checkpoints gesperrt. Du kannst weiterhin lesen, Übergaben öffnen, exportieren und zuvor geschützte Dateien retten. Ein Update startet die Frist nicht neu. Diese Version hat keine Kauffunktion und löst keine Abbuchung aus.

<details>
<summary>Windows SmartScreen und SHA-256 prüfen</summary>

Die Anwendung ist nicht digital signiert. SmartScreen kann eine Warnung anzeigen. Lass die Schutzfunktionen aktiv und prüfe die Downloadquelle. Öffne PowerShell im Downloadordner.

```powershell
Get-FileHash .\CL-NG-Windows-x64-10.4.0.zip -Algorithm SHA256
```

Vergleiche den vollständigen Hash mit der Windows-Zeile in [SHA256SUMS.txt](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.4.0/SHA256SUMS.txt). Bei Abweichungen oder Zweifeln die Datei nicht starten.

</details>

<details>
<summary>Update, Journal und Sicherung</summary>

Pausiere die Sitzung, sichere das Journal und beende die laufende Anwendung. Entpacke die neue ZIP in einen leeren Ordner und öffne **CL-NG.exe** im gleichen Windows-Profil. Das Journal unter `%LOCALAPPDATA%\CL Intelligence NG\checkpoints` und der ursprüngliche Fristbeginn bleiben erhalten. Ein Checkpoint speichert Kontext. Nur zuvor ausgewählte und geschützte Dateien kannst du in einem neuen Ordner wiederherstellen. Lokale Quellkopien sind unverschlüsselt. Sichere das Projekt separat.

</details>

### Mit ChatGPT oder Codex weiterarbeiten

Der optionale Skill prüft ausschließlich den Text, den du bewusst einfügst. Er hat keinen eigenen Zugriff auf Dateien oder Journal und synchronisiert nichts im Hintergrund. Entferne vertrauliche Informationen. Prüfe die Antwort am Projekt und speichere den neuen Stand selbst.

Importiere die [Plugin-ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.4.0/CL-NG-Handoff-10.4.0.zip) unverändert in ChatGPT im Web unter **Plugins → ZIP-Datei hinzufügen**, sofern verfügbar. Wähle **Context Link Next Generation**. Manuelle Updates erfordern einen neuen Import. Alternativ nutze [Codex](#codex) oder füge die Übergabe direkt in einen Chat ein.

> Beispiel für Atlas · Der Parser-Test war erfolgreich. Danach wurde parser.py geändert. Welche Prüfung sollte ich vor dem nächsten Checkpoint wiederholen?

[Datenschutz und Testbedingungen](PRIVACY.md#deutsch) · [Interaktives Beispiel](https://emre06er69-gif.github.io/cl-ng/#start) · [Hilfe](#support)

## English

### New in V10.4.0

- **Choose a handoff.** Automatic adapts the text to the current project state. You can also choose Short or Full. Review the text before sharing it.
- **Spot changes after a break.** Compare files against your checkpoint to see what changed. Earlier test results remain linked to the state they covered.
- **Choose your next check.** When a failure repeats, CL NG can suggest checks based on earlier runs in the same project. You choose what to run.


### Resume in three steps

1. **Launch.** Verify the ZIP, extract the entire folder and run **CL-NG.exe**. The Control Center opens locally in your browser. You can run it without an installer, Python or a GitHub account.
2. **Save a checkpoint.** Select **Neues Projekt → Projektordner wählen** to choose a project folder. Try a sample folder with one text file. Enter a goal in **Ziel** and a next step in **Nächster Schritt**. Select **Checkpoint speichern**. Edit and save the file.
3. **Resume.** Select **Abgleichen** to compare the working folder with the last checkpoint without starting a session. Check whether changes affect earlier test results. Select **Fortsetzen** and paste the reviewed handoff into your next chat.

### Who is CL NG for?

Developers switching between tasks, chats or AI tools. A Git commit records a code revision. A note records intent. CL NG connects goals, next steps and test reports to the recorded file state and flags changes when you return. Existing Git projects require local Git and an initial commit. Ordinary folders work without Git.

**Optional monitoring.** Select **Fortsetzen → Änderungen beobachten** to check saved changes every ten seconds for one hour by default. Automatic checkpoints can group edits. Some paths and large files are excluded. Save your progress with **Checkpoint setzen** and stop your own monitor with **Pause**.

### What happens after 14 days?

The trial starts on first launch per Windows profile. New checkpoints are locked after expiry. Reading, opening handoffs, exporting and recovering previously protected files remain available. Updating does not restart the trial. This version has no purchase option or automatic charge.

<details>
<summary>Windows SmartScreen and SHA-256 verification</summary>

This app is unsigned. SmartScreen may show a warning. Keep protections enabled and verify the download source. Open PowerShell in your download folder.

```powershell
Get-FileHash .\CL-NG-Windows-x64-10.4.0.zip -Algorithm SHA256
```

Compare the entire hash with the Windows entry in [SHA256SUMS.txt](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.4.0/SHA256SUMS.txt). If you are unsure or the hash differs, do not run the file.

</details>

<details>
<summary>Updates, journal and backups</summary>

Pause your session, back up your journal and close the previous app. Extract the new ZIP into an empty folder and run **CL-NG.exe** in the same Windows profile. The journal under `%LOCALAPPDATA%\CL Intelligence NG\checkpoints` and the original trial dates are preserved. A checkpoint records context. Only previously selected and protected files can be recovered into a new folder. Local source copies are unencrypted. Keep a separate project backup.

</details>

### Continue in ChatGPT or Codex

The optional skill reviews only the text you choose to paste. It has no file or journal access of its own and performs no background sync. Remove confidential details. Check suggestions against your project and save the next checkpoint yourself.

In ChatGPT on the web, choose **Plugins → Add ZIP file** if available. Import the [plugin ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.4.0/CL-NG-Handoff-10.4.0.zip) unchanged. Select **Context Link Next Generation**. You may need workspace permission. Import again for updates. Alternatively, use [Codex](#codex) or paste the handoff directly in a chat.

> Atlas example · The parser test passed. Then parser.py changed. Which check should I repeat before saving the next checkpoint?

[Data and trial terms](PRIVACY.md#english) · [Interactive example](https://emre06er69-gif.github.io/cl-ng/en/#start) · [OpenAI plugin instructions](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)

## Codex

Für die Codex-CLI mit Plugin-Unterstützung. Prüfe zuerst den [Skill](plugin-handoff/skills/cl-ng-handoff/SKILL.md). Die Befehle installieren die veröffentlichte Version. Die Plugin-Kennung bleibt `cl-ng-handoff`.

For the Codex CLI with plugin support. Review the [skill](plugin-handoff/skills/cl-ng-handoff/SKILL.md) first. These commands install the pinned release. The plugin ID remains `cl-ng-handoff`.

```sh
codex plugin marketplace add emre06er69-gif/cl-ng --ref v10.4.0
codex plugin add cl-ng-handoff@cl-ng-tools
```

Die 14-tägige Testzeit gilt für die Windows-App. Das optionale Handoff-Plugin verarbeitet nur Text, den du selbst einfügst. Deine ChatGPT- oder Codex-Nutzung unterliegt weiterhin den Bedingungen deines Kontos.

The 14-day trial applies to the Windows app. The optional handoff plugin works only with text you paste. Your usual ChatGPT or Codex account terms still apply.

## Support

[Fehler melden / Report a bug](https://github.com/emre06er69-gif/cl-ng/issues/new) · [Emre auf X / Emre on X](https://x.com/emre_er0669)

GitHub-Meldungen sind öffentlich. Nutze Versionsnummer und erfundene Beispiele. Teile keine Zugangsdaten, privaten Projekte, personenbezogenen Daten oder Journale. CL NG ist unabhängig von OpenAI und wird direkt über GitHub angeboten.

GitHub issues are public. Use the version and a synthetic example. Never share credentials, private code, personal data or journals. CL NG is independent of OpenAI and distributed directly through GitHub. There is no official directory listing.

# Context Link Next Generation (CL NG)

**Pick up where you left off.** Save a development checkpoint, see what changed and bring the next step into a fresh AI chat.

Windows x64 · 14-day local trial · ChatGPT and Codex companion · **V10.0.0**

[Product page](https://emre06er69-gif.github.io/cl-ng/?lang=en) · [Windows download](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.0.0/CL-NG-Windows-x64-10.0.0.zip) · [ChatGPT plugin ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.0.0/CL-NG-Handoff-10.0.0.zip) · [SHA-256 checksums](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.0.0/SHA256SUMS.txt) · [Deutsch](#deutsch)

## From a saved checkpoint to your next session

Open **CL-NG.exe** to launch the local Control Center in your browser. The interface is in German. The steps below use the labels you will see.

1. **Start in a sample folder.** Verify the [SHA-256 checksum](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.0.0/SHA256SUMS.txt) and extract the entire Windows ZIP. The app is unsigned. Keep system protections enabled. You can try it with an ordinary folder containing one text file. You do not need an installer, Python or a GitHub account. Existing Git projects require local Git and a first commit.
2. **Save a checkpoint.** Choose **Neues Projekt → Projektordner wählen**. Enter a goal in **Ziel** and a next step in **Nächster Schritt**. Select **Checkpoint speichern**. Edit and save the text file.
3. **Compare before resuming.** Select **Abgleichen**. Check what changed since your last note without starting a session. **Fortsetzen** opens the handoff. Compare any test result with the time of the changes. Remove confidential details before copying text into another chat.
4. **Continue working.** Under **Fortsetzen**, choose **Änderungen beobachten** to track saved changes. Monitoring is time limited. Save your progress with **Checkpoint setzen**. Choose **Pause** to stop your session and its monitor.

The trial lasts 14 days from the first local launch per Windows profile. **Updating preserves the original trial dates.** Reading, export and recovery of previously protected files remain available. New checkpoints are locked after expiry. No purchase or automatic charge. [Data and terms](PRIVACY.md)

To update, pause your session, back up your journal and stop the previous app. Extract the new ZIP into an empty folder and start it in the same Windows profile. The journal lives in the profile. A checkpoint saves context. Source copies are optional and selective. Keep separate backups.

## Resume in ChatGPT

The V10.0.0 plugin appears as **Context Link Next Generation**. Its technical ID is still `cl-ng-handoff`. If you already imported CL NG Handoff, import the new ZIP to update your copy.

On ChatGPT web, open **Plugins → Add ZIP file** if available and select the [Handoff plugin ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.0.0/CL-NG-Handoff-10.0.0.zip) as downloaded. You may need workspace permission. Start a new chat, select the plugin and paste the reviewed handoff. If ZIP import is unavailable, you can still paste the text directly into a chat. [OpenAI's plugin instructions](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)

> Review this CL NG handoff. What should I verify first? Then draft a new next step.<br>
> Checkpoint 12 · Keep blank lines during import.<br>
> The parser tests passed. The parser changed after the test. No new run has been recorded.

The skill should flag the old result, suggest checking the change and rerunning the affected test, and leave saving the next checkpoint to you. It works with text you supply. It cannot browse your PC or write to a journal. Manually imported copies need a new import for updates. This is a direct download, with no official directory listing or affiliation with OpenAI.

### Optional Codex marketplace

For Codex versions with plugin support, review the [skill](plugin-handoff/skills/cl-ng-handoff/SKILL.md) and run these commands.

```sh
codex plugin marketplace add emre06er69-gif/cl-ng --ref v10.0.0
codex plugin add cl-ng-handoff@cl-ng-tools
```

[OpenAI plugin packaging and marketplace guide](https://developers.openai.com/plugins/build/plugins)

## Deutsch

[Zur deutschen Produktseite](https://emre06er69-gif.github.io/cl-ng/) · [ChatGPT-Anleitung](https://emre06er69-gif.github.io/cl-ng/#handoff)

**Context Link Next Generation (CL NG) · V10.0.0** öffnet das lokale Control Center im Browser. Vor dem Wiedereinstieg kannst du deinen Projektordner mit dem letzten Checkpoint vergleichen.

1. [Windows-ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.0.0/CL-NG-Windows-x64-10.0.0.zip) herunterladen, Prüfsumme abgleichen, vollständig entpacken und **CL-NG.exe** öffnen. Das Programm ist nicht digital signiert. Die Testzeit beträgt 14 Tage ab dem ersten lokalen Start. Danach bleiben Lesen und Export möglich.
2. **Neues Projekt → Projektordner wählen** öffnen. Für den ersten Versuch genügt ein eigener Ordner mit einer Textdatei. Ziel und nächsten Schritt eintragen, **Checkpoint speichern** wählen und eine Datei bearbeiten. Ein gewöhnlicher Ordner funktioniert ohne Git und GitHub.
3. Mit **Abgleichen** die Änderungen seit dem letzten Checkpoint prüfen. **Fortsetzen** lädt die Übergabe. Dort kannst du **Änderungen beobachten** aktivieren und mit **Pause** anhalten. Den nächsten Stand hältst du mit **Checkpoint setzen** fest. Entferne vor dem Kopieren der Übergabe vertrauliche Inhalte.
4. In ChatGPT im Web unter **Plugins** die Funktion zum Hinzufügen einer ZIP-Datei wählen, sofern freigeschaltet. Die [Plugin-ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v10.0.0/CL-NG-Handoff-10.0.0.zip) unverändert importieren. **Context Link Next Generation** auswählen und den geprüften Text einfügen. Wer die frühere Fassung „CL NG Handoff“ manuell importiert hat, kann sie mit der neuen ZIP aktualisieren. Ohne diese Funktion kannst du den Text direkt im Chat verwenden.
5. Beispielsweise fragen „Was muss ich vor der Fortsetzung überprüfen?“ Den neuen nächsten Schritt nach eigener Prüfung in CL NG speichern.

**Bei einem Update** die Sitzung pausieren, das Journal sichern und die alte Anwendung beenden. Entpacke die neue ZIP in einen leeren Ordner und starte sie im bisherigen Windows-Profil. Dein Journal und die ursprüngliche Testfrist bleiben erhalten. Nach Ablauf sind neue Checkpoints gesperrt. Bereits geschützte Quelldateien lassen sich weiterhin in einen neuen Ordner retten. Keine automatische Abbuchung.

## Support

[Report a reproducible issue](https://github.com/emre06er69-gif/cl-ng/issues/new) with the version and a synthetic example. GitHub issues are public. Never include private code, personal information, credentials, project journals or payment data. The development repository and service credentials are private.

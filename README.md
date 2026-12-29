# CL NG · Pick up where you left off

**Windows x64 · 14-day local trial · ChatGPT and Codex companion · Version 9.8.8**

[Windows download](https://github.com/emre06er69-gif/cl-ng/releases/download/v9.8.8/CL-NG-Windows-x64-9.8.8.zip) · [ChatGPT plugin ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v9.8.8/CL-NG-Handoff-9.8.8.zip) · [SHA-256 checksums](https://github.com/emre06er69-gif/cl-ng/releases/download/v9.8.8/SHA256SUMS.txt) · [Deutsch](#deutsch)

You closed the editor after a passing test. A file changed later. Where should you start tomorrow? CL NG records the checkpoint and helps you spot when the notes need a fresh look. You choose the text to share with your next AI session.

## Try it in a sample folder

1. Download the Windows ZIP and verify it against [the release checksums](https://github.com/emre06er69-gif/cl-ng/releases/download/v9.8.8/SHA256SUMS.txt). The Windows app is **unsigned**. No installer or administrator access is required.
2. Extract the entire folder and open **CL-NG.exe**. The Windows interface is in German. Choose a trusted folder using **Ordner wählen**. For a first run, start with a normal folder containing a text or Python file. No GitHub account or Python installation is needed. Git repositories require Git and an initial commit.
3. Enter **Ziel** (goal) and **Nächster Schritt** (next step). Choose **Checkpoints starten**. Edit and save a file. The default watch interval is ten seconds. Observation is time limited. Check the displayed status before a long session.
4. Save the progress note. Choose **Übergabe prüfen**, remove anything confidential, and copy the reviewed text. A saved checkpoint records context. Source copies are optional and selective. Keep separate backups.

The local trial starts on first launch and applies across folders in a Windows profile. After 14 days you can still read and export existing records. No automatic charge or live purchase. [Data and terms](PRIVACY.md)

## Resume in ChatGPT

On ChatGPT web, open **Plugins → Add ZIP file** if available and select the [CL NG Handoff ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v9.8.8/CL-NG-Handoff-9.8.8.zip) as downloaded. You may need workspace permission. Start a new chat, select the plugin and paste the reviewed handoff. If ZIP import is unavailable, you can still paste the text directly into a chat. [OpenAI's plugin instructions](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)

> Review this CL NG handoff. What should I verify first? Then draft a new next step.  
> Checkpoint 12 · Goal: keep blank lines during import.  
> The parser tests passed. The parser changed after the test. No new run has been recorded.

The skill should flag the old result, suggest checking the change and rerunning the affected test, and leave saving the next checkpoint to you. It works with text you supply. It cannot browse your PC or write to a journal. Manually imported copies need a new import for updates. This is a direct download, with no official directory listing or affiliation with OpenAI.

### Optional Codex marketplace

For Codex versions with plugin support, review the [skill](plugin-handoff/skills/cl-ng-handoff/SKILL.md) and run:

```sh
codex plugin marketplace add emre06er69-gif/cl-ng --ref v9.8.8
codex plugin add cl-ng-handoff@cl-ng-tools
```

[OpenAI plugin packaging and marketplace guide](https://developers.openai.com/plugins/build/plugins)

## Deutsch

**Neuer Chat. Dasselbe Projekt.** CL NG merkt sich den Fortschritt, offene Fragen und den nächsten Schritt. Nach einer Pause siehst du, ob sich Dateien seit der letzten Notiz geändert haben.

1. [Windows-ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v9.8.8/CL-NG-Windows-x64-9.8.8.zip) herunterladen, Prüfsumme abgleichen, vollständig entpacken und **CL-NG.exe** öffnen. Das Programm ist nicht digital signiert. Die Testzeit beträgt 14 Tage ab dem ersten lokalen Start. Danach bleiben Lesen und Export möglich.
2. Einen vertrauenswürdigen Projektordner auswählen. Ziel und nächsten Schritt eintragen, **Checkpoints starten** und eine Datei bearbeiten. Für gewöhnliche Ordner sind weder Git noch GitHub erforderlich.
3. **Übergabe prüfen** öffnen, vertrauliche Angaben entfernen und den Text kopieren. Der Kontext und die optionale Quellkopie werden getrennt angezeigt.
4. In ChatGPT im Web unter **Plugins** die Funktion zum Hinzufügen einer ZIP-Datei wählen, sofern freigeschaltet. Die [Plugin-ZIP](https://github.com/emre06er69-gif/cl-ng/releases/download/v9.8.8/CL-NG-Handoff-9.8.8.zip) unverändert importieren. **CL NG Handoff** auswählen und den geprüften Text einfügen. Ohne diese Funktion kannst du den Text direkt im Chat verwenden.
5. Beispielsweise fragen „Was muss ich vor der Fortsetzung überprüfen?“ Den neuen nächsten Schritt nach eigener Prüfung in CL NG speichern.

## Support

[Report a reproducible issue](https://github.com/emre06er69-gif/cl-ng/issues/new) with the version and a synthetic example. GitHub issues are public. Never include private code, personal information, credentials, project journals or payment data. The development repository and service credentials are private.

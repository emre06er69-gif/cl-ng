# Context Link Next Generation · Daten und Testbedingungen / Data and trial terms

[Deutsch](#deutsch) · [English](#english) · [CL NG V10.0.0](README.md)

## Deutsch

### Öffentliche Windows-Testversion

Du darfst die Software auf Windows x64 für 14 Tage zur Erprobung herunterladen und ausführen. Die Frist beginnt mit dem ersten lokalen Start, gilt für alle Ordner im selben Windows-Profil und verwendet die Systemuhr. Ein Update erhält den Fristbeginn. Nach Ablauf sind neue Checkpoints gesperrt. Du kannst weiterhin lesen, Übergaben öffnen, exportieren und zuvor geschützte Dateien wiederherstellen.

Für die Nutzung neuer Checkpoints nach der Testzeit ist eine Lizenz geplant. Die Freischaltung ist in Vorbereitung. Diese Version bietet keinen Kauf an, aktiviert kein gehostetes Konto und löst weder eine Zahlung noch eine automatische Verlängerung aus.

### Lokale Daten

CL NG speichert Checkpoints, Notizen, Dateimetadaten, ausgewählte Pfade, Prüfsummen und Testinformationen unter `%LOCALAPPDATA%\CL Intelligence NG`. Der Ordnername bleibt aus Kompatibilitätsgründen erhalten. Notizen und optionale lokale Quellkopien sind unverschlüsselt. Verarbeite nur Ordner, für die du berechtigt bist. Sichere dein Projekt separat. Exportiere wichtige Daten vor dem Entfernen des Journals. Wenn du nur den Anwendungsordner löschst, bleibt das Journal im Windows-Profil.

### ChatGPT und Codex

Der optionale Skill prüft Übergabetexte und entwirft den nächsten Schritt. Er enthält keinen Server, keinen Zahlungsablauf und keine ausführbaren Hooks. Der Import gibt dem Skill keinen eigenen Zugriff auf deinen PC. Er synchronisiert keine Daten im Hintergrund. Andere Berechtigungen deiner Entwicklungsumgebung gelten davon unabhängig.

Eingefügte Inhalte verarbeitet der gewählte Chat-Anbieter nach seinen Bedingungen und deinen Workspace-Einstellungen. Entferne vorher Zugangsdaten, personenbezogene Informationen, private Pfade und vertrauliche Inhalte. Prüfe Vorschläge am tatsächlichen Projekt.

### Website, Support und Verteilung

Die Produktseite verwendet keine eigene Reichweitenmessung, Tracking-Pixel oder eingebetteten X-Widgets. Bilder, Schrift und Skripte kommen von der Seite selbst. GitHub hostet Website, Repository, Downloads und öffentliche Fehlermeldungen. Es gilt die [Datenschutzerklärung von GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Nutze für öffentliche Meldungen nur erfundene Beispiele. Externe Links zu X oder anderen Anbietern führen beim Öffnen auf deren Seiten.

Die Windows-Software wird zur Erprobung angeboten. Dieses Repository erteilt keine Erlaubnis zur Weiterverteilung der Windows-Software oder ihres privaten Quellcodes. Komponenten Dritter behalten ihre jeweiligen Lizenzen. Die Windows-ZIP enthält Hinweise zu den mitgelieferten Laufzeitkomponenten. Die [Geist-Schriftlizenz](assets/geist-license.txt) liegt bei den Webdateien.

## English

### Public Windows trial

You may download and run this build to evaluate CL NG on Windows x64 for 14 days. The local period begins on first launch, spans all folders in the same Windows profile and uses the system clock. Updating preserves the original start date. New checkpoints are locked after expiry. You can still read records, open handoffs, export and recover previously protected files.

We plan to offer a license for new checkpoints after the trial. Activation is in development. This build has no purchase flow, does not activate a hosted account and triggers no payments or automatic renewals.

### Local data

CL NG records checkpoints, notes, file metadata, selected paths, checksums and test information under `%LOCALAPPDATA%\CL Intelligence NG`. This name is retained for compatibility. Notes and optional local source copies are unencrypted. Use only folders you are allowed to process. Keep a separate project backup. Export important data before removing your journal. Removing the application folder alone leaves the journal in your Windows profile.

### ChatGPT and Codex

The optional skill reviews handoff text and drafts next steps. It includes no server, payment flow or executable hooks. Importing it grants the skill no access of its own to your computer. It does not sync data in the background. Permissions separately granted to your development environment still apply.

Your chat provider processes pasted text under its terms and your workspace settings. Remove secrets, personal information, private paths and confidential material before sharing. Validate suggestions against your actual project.

### Website, support and distribution

The product page includes no first-party analytics, tracking pixels or embedded X widgets. It serves its own images, font and scripts. GitHub hosts the site, repository, downloads and public issues under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Use only synthetic examples in public reports. Following links to X or other providers takes you to their sites.

The Windows software is distributed for evaluation. This repository does not grant a license to redistribute the Windows software or its private source code. Third-party components retain their own licenses. Notices for the packaged runtime are included with the Windows download. The [Geist font license](assets/geist-license.txt) is included in the web assets.

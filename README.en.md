<p align="center"><img src="docs/logo.svg" width="76" height="76" alt=""></p>
<h1 align="center">MiseDesk</h1>
<p align="center">Install development tools and switch versions across projects with a desktop app for mise.</p>
<p align="center">
  <a href="https://github.com/XP-WW/mise-desk/releases/latest"><strong>Latest release</strong></a> ·
  <a href="https://github.com/XP-WW/mise-desk/releases">All versions</a> ·
  <a href="https://github.com/XP-WW/mise-desk/issues">Report an issue</a> ·
  <a href="README.md">简体中文</a>
</p>

![MiseDesk showing active Node.js and Java versions and disk usage](docs/overview.png)

Keep Node.js 22 as your default and use Node.js 20 in one project. MiseDesk uses your local [mise](https://mise.jdx.dev/) installation and reuses its tools and configuration. The app interface is currently in Simplified Chinese. This guide includes the Chinese button labels so you can follow along.

## Get MiseDesk 1.2.0

| Platform | x64 | ARM64 | How to install |
| --- | --- | --- | --- |
| macOS | [Intel ZIP](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-mac-x64.zip) | [Apple silicon ZIP](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-mac-arm64.zip) | Unzip and drag MiseDesk into Applications. |
| Windows | [x64 installer](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-win-x64.exe) | [ARM64 installer](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-win-arm64.exe) | Run the downloaded EXE. |
| Linux | [x86_64 AppImage](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-linux-x86_64.AppImage) | [ARM64 AppImage](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-linux-arm64.AppImage) | Mark the file as executable and launch it. |

The macOS builds have ad hoc signatures and have not been notarized. The Windows installers are unsigned. Your system may display a warning. Download from this repository and compare the [SHA-256 checksums](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/SHA256SUMS.txt) with the output of `shasum -a 256` on macOS, `Get-FileHash` in PowerShell or `sha256sum` on Linux, followed by the filename.

<details>
<summary>macOS says the developer "cannot be verified"?</summary>

That is Gatekeeper's standard prompt for apps without Apple notarization. Allow it once and it keeps opening normally:

1. After the warning appears, open **System Settings → Privacy & Security**, scroll down and click **"Open Anyway"**, then confirm with your login password.
2. Or right-click MiseDesk in Applications and choose **Open**.
3. Prefer the terminal? Run `xattr -dr com.apple.quarantine /Applications/MiseDesk.app` after unzipping to strip the quarantine flag, then double-click as usual.

</details>

This release has been run on Apple silicon. The remaining packages were cross-built and still need testing on their target systems.

## Use a different Node.js version in one project

1. **Connect mise.** The app looks for mise on launch. Choose **安装 mise** to install it or **选择已有程序** to locate an existing binary.
2. **Set the default.** In **环境总览** (Overview), select **全局环境** (Global). Find Node.js in **工具库** (Catalog). In **可用版本** (Available), search for `22.`, pick a release and click **安装** followed by **安装并启用** (Install and activate).
3. **Set a project version.** Go to **项目环境** (Projects), click **添加项目** and select a trusted folder. Check the active project, open **管理版本** (Manage versions) for Node.js, then **安装新版本**. Install and activate a 20.x release.
4. **Check the result.** Run `mise exec -- node -v` in the project directory. You should see v20.x. The same command in a directory with no overrides should show v22.x.

Choose **仅安装** to download without changing your active version. Click the current version on the overview to switch between installed versions. Activating a version replaces the tool’s entry in the selected scope with one fixed version. Removing a project from the list leaves its files intact.

## Choose an installation directory

Open **设置 → 环境安装位置 → 更改目录** and select an empty folder dedicated to development tools. You can return to a directory previously selected in the app or click **恢复默认** to restore the default.

Switching directories keeps existing files and configuration in place. Versions missing from the new directory can be installed or imported. This setting uses [MISE_INSTALLS_DIR](https://mise.jdx.dev/directories.html). The mise executable, cache and configuration files stay where they are.

Select Bash/Zsh, Fish or PowerShell under **同步到终端**. Copy the command and run it before activating mise. Add it to your shell startup file for future sessions and remove it when you restore the default. MiseDesk leaves your startup files untouched. On Windows, MiseDesk automatically writes `MISE_INSTALLS_DIR` to the user environment (and removes it when restoring the default), so newly opened CMD, PowerShell and Git Bash windows see the same directory.

Local-linked versions take the name you give them on import (for example `1.8.0_504` read from a JDK's `release` file), which differs from downloadable backend versions such as `temurin-8.0.x`. Links live inside the tool installation directory, so every terminal needs `MISE_INSTALLS_DIR` to find them. **环境诊断** can also move external installs from the Windows machine PATH (which always beats the user PATH) to the user PATH after your elevation consent.

![Install directory and terminal setup](docs/install-directory.png)

## Import a local installation

1. Choose **环境总览 → 导入本机环境** and pick a tool. You can also start from the version manager.
2. Choose a detected installation or click **选择目录** to select a trusted installation root or its `bin` folder. On macOS, you can select a `.jdk` bundle. Avoid shared system folders such as `/usr`.
3. Verify or enter the version. If the name is already taken, use a unique label such as `local-22`. Click **确认导入**. Switch to the version under **管理版本**.
4. To disconnect it, deactivate it in any environments that use it and click **解除链接**. Your original installation stays in place.

MiseDesk uses [mise link](https://mise.jdx.dev/cli/link.html) and leaves existing files and configuration intact. An existing version request may match the imported tool automatically. Keep the source directory available. The filesystem must support symbolic links and the installation layout must be compatible with the mise backend.

![Select an existing Node.js installation](docs/import.png)

## Explore the app

- Search by tool name, alias or command. Availability depends on your platform and local mise registry.
- Filter Java by distribution and version, such as Temurin 21. Include prereleases when needed.
- Follow jobs and view logs in **任务中心** (Tasks). Cancelling a job keeps any steps that already finished.
- Disable a version to keep its files or uninstall it to free disk space. Check untracked projects before uninstalling.
- Press Cmd/Ctrl + K to search, Cmd/Ctrl + R to refresh or Cmd/Ctrl + comma for settings.

<details>
<summary>See the catalog, Java filters and version switcher</summary>

![Catalog in dark mode](docs/catalog.png)

![Filter for Temurin 21](docs/java.png)

![Switch between local versions](docs/switch.png)

</details>

## Manage mise

Open **设置 → mise 管理** to review the installation path and source, upgrade mise or uninstall it. Standalone installs use verified downloads from [official mise releases](https://github.com/jdx/mise/releases/latest). Recognized Homebrew installations use Homebrew for upgrades and removal. Use the original installer for other package managers.

Removing mise keeps tools, caches and project configuration. MiseDesk leaves your shell startup files untouched. If a terminal still uses an old version, follow the [activation guide](https://mise.jdx.dev/cli/activate.html), reopen your shell and run `mise config ls` in the project folder. Review any unfamiliar configuration before [trusting it](https://mise.jdx.dev/cli/trust.html).

## Distribution and support

This repository distributes documentation, screenshots and desktop packages. The MiseDesk application source is private. GitHub’s automatic source archives contain only the documentation and images.

Developed by **程序员苏禾** · [xp0920ww@163.com](mailto:xp0920ww@163.com) · [Open an issue](https://github.com/XP-WW/mise-desk/issues/new)

Please include your OS, processor architecture, MiseDesk and mise versions, reproduction steps and relevant errors. Remove tokens and private paths before posting.

MiseDesk is an independent third-party client. Thanks to [mise](https://mise.jdx.dev/), [Lucide](https://lucide.dev/) and [SVG Logos](https://github.com/gilbarbara/logos). All trademarks belong to their respective owners.

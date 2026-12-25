<p align="center"><img src="docs/logo.svg" width="76" height="76" alt=""></p>
<h1 align="center">MiseDesk</h1>
<p align="center">Install development tools and switch versions across projects with a desktop app for mise.</p>
<p align="center">
  <a href="https://github.com/XP-WW/mise-ui/releases/latest"><strong>Latest release</strong></a> ·
  <a href="https://github.com/XP-WW/mise-ui/releases">All versions</a> ·
  <a href="https://github.com/XP-WW/mise-ui/issues">Report an issue</a> ·
  <a href="README.md">简体中文</a>
</p>

![MiseDesk showing active Node.js and Java versions and disk usage](docs/overview.png)

Keep Node.js 22 as your default and use Node.js 20 in one project. MiseDesk uses your local [mise](https://mise.jdx.dev/) installation and reuses its tools and configuration. The app interface is currently in Simplified Chinese. This guide includes the Chinese button labels so you can follow along.

## Get MiseDesk 1.1.1

| Platform | x64 | ARM64 | How to install |
| --- | --- | --- | --- |
| macOS | [Intel ZIP](https://github.com/XP-WW/mise-ui/releases/download/v1.1.1/MiseDesk-1.1.1-mac-x64.zip) | [Apple silicon ZIP](https://github.com/XP-WW/mise-ui/releases/download/v1.1.1/MiseDesk-1.1.1-mac-arm64.zip) | Unzip and drag MiseDesk into Applications. |
| Windows | [x64 installer](https://github.com/XP-WW/mise-ui/releases/download/v1.1.1/MiseDesk-1.1.1-win-x64.exe) | [ARM64 installer](https://github.com/XP-WW/mise-ui/releases/download/v1.1.1/MiseDesk-1.1.1-win-arm64.exe) | Run the downloaded EXE. |
| Linux | [x86_64 AppImage](https://github.com/XP-WW/mise-ui/releases/download/v1.1.1/MiseDesk-1.1.1-linux-x86_64.AppImage) | [ARM64 AppImage](https://github.com/XP-WW/mise-ui/releases/download/v1.1.1/MiseDesk-1.1.1-linux-arm64.AppImage) | Mark the file as executable and launch it. |

The macOS builds have ad hoc signatures and have not been notarized. The Windows installers are unsigned. Your system may display a warning. Download from this repository and compare the [SHA-256 checksums](https://github.com/XP-WW/mise-ui/releases/download/v1.1.1/SHA256SUMS.txt) with the output of `shasum -a 256` on macOS, `Get-FileHash` in PowerShell or `sha256sum` on Linux, followed by the filename.

This release has been run on Apple silicon. The remaining packages were cross-built and still need testing on their target systems.

## Use a different Node.js version in one project

1. **Connect mise.** The app looks for mise on launch. Choose **安装 mise** to install it or **选择已有程序** to locate an existing binary.
2. **Set the default.** In **环境总览** (Overview), select **全局环境** (Global). Find Node.js in **工具库** (Catalog). In **可用版本** (Available), search for `22.`, pick a release and click **安装** followed by **安装并启用** (Install and activate).
3. **Set a project version.** Go to **项目环境** (Projects), click **添加项目** and select a trusted folder. Check the active project, open **管理版本** (Manage versions) for Node.js, then **安装新版本**. Install and activate a 20.x release.
4. **Check the result.** Run `mise exec -- node -v` in the project directory. You should see v20.x. The same command in a directory with no overrides should show v22.x.

Choose **仅安装** to download without changing your active version. Click the current version on the overview to switch between installed versions. Activating a version replaces the tool’s entry in the selected scope with one fixed version. Removing a project from the list leaves its files intact.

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

Developed by **程序员苏禾** · [xp0920ww@163.com](mailto:xp0920ww@163.com) · [Open an issue](https://github.com/XP-WW/mise-ui/issues/new)

Please include your OS, processor architecture, MiseDesk and mise versions, reproduction steps and relevant errors. Remove tokens and private paths before posting.

MiseDesk is an independent third-party client. Thanks to [mise](https://mise.jdx.dev/), [Lucide](https://lucide.dev/) and [SVG Logos](https://github.com/gilbarbara/logos). All trademarks belong to their respective owners.

<p align="center"><img src="docs/logo.svg" width="76" height="76" alt=""></p>
<h1 align="center">MiseDesk</h1>
<p align="center">用中文桌面界面安装开发工具，在全局和项目之间切换版本。</p>
<p align="center">
  <a href="https://github.com/XP-WW/mise-desk/releases/latest"><strong>下载最新版</strong></a> ·
  <a href="https://github.com/XP-WW/mise-desk/releases">历史版本</a> ·
  <a href="https://github.com/XP-WW/mise-desk/issues">问题反馈</a> ·
  <a href="README.en.md">English</a>
</p>

![MiseDesk 环境总览，显示 Java 与 Node.js 的当前版本、本地版本数量和磁盘占用](docs/overview.png)

一个项目需要 Node.js 20，另一个项目需要 Node.js 22？在 MiseDesk 里选好目录和版本，就能为每个项目保留各自的配置。MiseDesk 通过本机的 [mise](https://mise.jdx.dev/) 管理工具，已有的安装和配置可以直接沿用。

## 下载安装

**MiseDesk 1.2.0** 提供以下六个安装包。Intel 和 AMD 电脑通常选 x64，苹果 M 系列芯片和 Windows on Arm 设备选 ARM64。

| 系统 | x64 | ARM64 | 安装方法 |
| --- | --- | --- | --- |
| macOS | [Intel 版 ZIP](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-mac-x64.zip) | [Apple 芯片版 ZIP](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-mac-arm64.zip) | 解压后将 MiseDesk 拖入“应用程序” |
| Windows | [x64 安装程序](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-win-x64.exe) | [ARM64 安装程序](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-win-arm64.exe) | 双击运行下载的 EXE 文件 |
| Linux | [x86_64 AppImage](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-linux-x86_64.AppImage) | [ARM64 AppImage](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/MiseDesk-1.2.0-linux-arm64.AppImage) | 赋予文件执行权限后运行 |

macOS 版使用临时签名，未经 Apple 公证。Windows 版未签名。系统可能提示无法验证开发者，请从本仓库下载并核对 [SHA-256 校验值](https://github.com/XP-WW/mise-desk/releases/download/v1.2.0/SHA256SUMS.txt)。本版已在 Apple 芯片 Mac 上运行验证，其他平台为交叉构建，尚未逐一实机测试。

<details>
<summary>Mac 提示“无法验证开发者”或“无法打开”怎么办？</summary>

这是 macOS 门禁（Gatekeeper）对未公证应用的正常拦截，放行一次即可长期使用：

1. 出现拦截提示后，打开 **系统设置 → 隐私与安全性**，拉到底部点击 **“仍要打开”**，输入登录密码确认。
2. 或者：在“应用程序”中**右键**点击 MiseDesk，选择 **“打开”**。
3. 习惯终端的话，下载解压后执行 `xattr -dr com.apple.quarantine /Applications/MiseDesk.app` 移除隔离标记，之后双击即可打开。

</details>

<details>
<summary>如何校验下载文件？</summary>

在下载目录打开终端，运行对应命令。请将示例文件名换成你下载的文件名，确认结果和校验文件中对应的值一致。

| 系统 | 命令 |
| --- | --- |
| macOS | <code>shasum -a 256 MiseDesk-1.2.0-mac-arm64.zip</code> |
| Windows PowerShell | <code>Get-FileHash .\MiseDesk-1.2.0-win-x64.exe -Algorithm SHA256</code> |
| Linux | <code>sha256sum MiseDesk-1.2.0-linux-x86_64.AppImage</code> |

</details>

## 第一次使用

1. **连接 mise**。打开 MiseDesk，应用会自动检测本机的 mise。如果尚未安装，点击“安装 mise”，确认版本与路径即可。已有自定义安装时，点击“选择已有程序”。
2. **将 Node.js 22 设为全局版本**。在“环境总览”确认当前为“全局环境”，进入“工具库”搜索 Node.js。在“可用版本”中搜索 `22.`，选择具体版本，点击“安装”并确认“安装并启用”。
3. **让一个项目使用 Node.js 20**。在“项目环境”点击“添加项目”，选择你信任的项目目录。确认当前环境为该项目，在 Node.js 的“管理版本”中点击“安装新版本”，搜索 `20.` 并安装启用。全局版本仍为 22。
4. **验证结果**。如果终端已能运行 mise，在该项目目录执行 `mise exec -- node -v`，应看到 `v20` 开头的版本号。在未覆盖全局配置的目录执行同一命令，应看到 `v22` 开头的版本号。

只想先下载？选择“仅安装”可保留当前配置。以后在“环境总览”点击当前版本，就能切换到已安装的其他版本。启用版本会将所选环境中该工具的配置替换为一个固定版本。

## 自定义安装位置

打开 **设置 → 环境安装位置 → 更改目录**，选择一个专用的空文件夹。切换后，MiseDesk 从该位置读取和安装工具。可以重新选择曾在应用里设置过的目录，或点击“恢复默认”。

- **原文件会保留**。切换不会移动旧版本，也不会改写全局或项目配置。新目录缺少的版本会显示为“待安装”，可以重新安装或导入原有版本。
- **Windows 自动同步**。切换目录时，应用会把 `MISE_INSTALLS_DIR` 写入用户环境变量（恢复默认时移除），新开 CMD / PowerShell / Git Bash 即可使用相同目录；也可以在“同步到终端”复制命令手动执行。macOS / Linux 不会修改系统设置：请在“同步到终端”复制命令加入对应的 Shell 启动文件，恢复默认后移除。MiseDesk 不自动修改 macOS / Linux 的启动文件。
- 这项设置通过 [MISE_INSTALLS_DIR](https://mise.jdx.dev/directories.html) 指定工具安装位置。mise 程序、缓存和配置文件保留原位置。

![更改工具安装目录与复制终端命令](docs/install-directory.png)

## 导入本机已有环境

1. 在 **环境总览 → 导入本机环境** 选择 Node.js、Java、Python 等工具。也可以从单个工具的“管理版本”窗口进入。
2. 从发现的安装中选择一个，或点击“选择目录”手动指定可信的安装根目录或其 `bin` 目录。macOS 可直接选择 `.jdk` 文件夹。请勿选用 `/usr` 等公共目录。
3. 核对版本号，必要时手动填写。相同版本已经存在时，可用 `local-22` 等名称区分。确认导入后，在“管理版本”中切换到该版本。
4. 需要移除时，先在引用该版本的环境中停用或切换，再点击“解除链接”。原始文件保留在原目录。

导入采用 [mise link](https://mise.jdx.dev/cli/link.html)，不复制安装文件，也不会强制覆盖同名版本。导入本身不修改配置，已有配置可能自动匹配该版本。请保留源目录，并确保磁盘支持符号链接。各工具的可用性取决于其安装布局和 mise 后端。

- **本机链接版本与可下载版本不同名**。导入时填写的名称（例如读自 `release` 文件的 `1.8.0_504`）是本机链接的标识，不是可下载版本；远程仓库中的 JDK 8 叫 `temurin-8.0.x`。导入界面会提示该名称不在可下载列表中。
- **终端可见性**。链接保存在工具安装目录下，因此每个终端都必须能看到该目录：Windows 由应用自动同步用户环境变量，其他平台请完成“同步到终端”。未同步时，本机链接版本在新终端中会显示为待安装或解析失败。
- **环境诊断**会检测安装目录同步状态和系统 PATH 中的外部安装：后者会始终优先于 mise 管理的版本，可通过“迁移系统 PATH 中的外部安装”一键移到用户 PATH（授权后 mise 版本立即生效，原工具仍作兜底）。

![查找本机 Node.js 安装并核对版本](docs/import.png)

## 更多功能

- **工具库** 支持按名称、别名或命令搜索 Node.js、Java、Python、Go、Rust 等工具。实际可用列表由本机 mise 和当前平台决定。
- **Java 版本筛选** 可以同时选择 JDK 发行版和版本号，例如 Temurin 21。还可按需显示预发布版。
- **任务中心** 可查看安装进度、命令输出和失败原因，支持取消任务。取消会保留已经完成的操作。
- **版本清理** 停用版本会保留本地文件。卸载会删除对应版本，应用会拦截 mise 已跟踪配置仍在引用的版本。其他未跟踪的项目需要自行确认。
- **日常操作** 支持快捷访问、列表与卡片视图、浅色与深色主题。用 ⌘/Ctrl + K 搜索，⌘/Ctrl + R 刷新，⌘/Ctrl + 逗号打开设置。

<details>
<summary>查看工具库、Java 筛选和版本切换截图</summary>

![深色模式下浏览工具库](docs/catalog.png)

![按 Temurin 发行版和 21 系列筛选 JDK](docs/java.png)

![在环境总览里选择本地版本](docs/switch.png)

</details>

## 管理 mise 本身

在“设置 → mise 管理”查看安装来源、版本和路径。独立安装会从 [mise 官方发布页](https://github.com/jdx/mise/releases/latest) 下载稳定版，校验文件并检查版本后再启用。识别到 Homebrew 安装时，升级和卸载通过 Homebrew 执行。其他包管理器安装的 mise 请通过原渠道维护。

卸载 mise 会保留已下载的开发工具、缓存和项目配置。MiseDesk 不修改 Shell 启动文件。如果你曾添加过 `mise activate`，卸载后请检查相应的 Shell 配置。

## 常见问题

**为什么界面切换成功，终端仍显示旧版本？**

先按“设置 → 终端 → 激活指南”[激活 mise](https://mise.jdx.dev/cli/activate.html)，再打开新终端并进入同一目录。用 `mise config ls` 查看生效的配置文件。如果项目需要信任，请先审阅文件，再按 [mise trust 文档](https://mise.jdx.dev/cli/trust.html) 操作。

**移出项目会删除配置吗？**

移出列表只会删除 MiseDesk 中的快捷入口，项目文件和已安装工具会保留。

**在哪里获取软件源码？**

本仓库仅发布使用文档、截图和桌面软件安装包。MiseDesk 源码未公开。GitHub 自动生成的 Source code 压缩包仅包含本仓库的文档和图片。

## 反馈与联系

作者 **程序员苏禾** · [xp0920ww@163.com](mailto:xp0920ww@163.com) · [提交问题](https://github.com/XP-WW/mise-desk/issues/new)

反馈时请附上操作系统、芯片架构、MiseDesk 和 mise 版本、复现步骤及相关报错。请先移除日志中的令牌、私人路径等敏感信息。也可在“设置 → 关于”复制作者邮箱。

MiseDesk 是独立开发的第三方客户端。感谢 [mise](https://mise.jdx.dev/)、[Lucide](https://lucide.dev/) 和 [SVG Logos](https://github.com/gilbarbara/logos)。各工具名称和标识归其权利人所有。

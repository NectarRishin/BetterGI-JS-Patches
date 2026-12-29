# BetterGI 脚本补丁

[![自动构建与测试](https://github.com/NectarRishin/BetterGI-JS-Patches/actions/workflows/ci.yml/badge.svg)](https://github.com/NectarRishin/BetterGI-JS-Patches/actions/workflows/ci.yml)
![Node.js 24](https://img.shields.io/badge/Node.js-24-397747)
![背包材料统计 2.77](https://img.shields.io/badge/Bag-2.77-2368a2)
![角色养成 1.9.1](https://img.shields.io/badge/Gems-1.9.1-8055aa)

为两个 BetterGI 社区脚本提供非官方补丁。背包版适合分别管理两个账号的刷怪和采集目标，元素石版可折算库存，并按游戏 UID 隔离养成任务完成记录。

[安装步骤](#安装步骤) · [首次配置](#首次配置) · [自动测试](#自动测试) · [更新日志](#更新日志)

## 功能与来源

本项目基于 [BetterGI 脚本仓库](https://github.com/babalae/bettergi-scripts-list) 中两位作者的作品修改。原脚本由下列作者开发，本仓库维护分组、通知、元素石与账号隔离等增量改动。未获原作者官方背书。

| 原脚本与基线 | 原作者 | 本仓库的修改 |
| --- | --- | --- |
| [背包材料统计系统 2.77](https://github.com/babalae/bettergi-scripts-list/tree/2aa40166e210b3ba94c3e292b713fdf287b5b1e5/repo/js/背包材料统计) | [吉吉喵](https://github.com/JJMdzh) | [bag.patch](bag.patch) 分组路线及记录、逐项库存目标、结束汇总、毗波耶刷新时间 |
| [角色养成一条龙 1.9.1](https://github.com/babalae/bettergi-scripts-list/tree/2aa40166e210b3ba94c3e292b713fdf287b5b1e5/repo/js/角色养成一条龙) | [柒叶子](https://github.com/5117600049) | [gems.patch](gems.patch) 元素石库存与合成折算、可选补刷、按 UID 保存普通任务完成记录 |

保留原作者在 manifest.json 中的署名。补丁含上游代码片段，原作权利归原权利人所有。本仓库未授予上游代码的再分发许可。公开发布前请核实上游许可及作者授权范围。

## 安装步骤

需要 Git 和 Node.js 24。以下命令适用于 Windows PowerShell。已下载本项目的用户可直接在项目根目录执行第 2 步。

**1. 获取补丁并进入项目目录**

```text
git clone https://github.com/NectarRishin/BetterGI-JS-Patches.git
cd BetterGI-JS-Patches
```

**2. 下载上游脚本**

```text
git clone --depth 1 --no-checkout --branch release https://github.com/babalae/bettergi-scripts-list.git upstream
```

**3. 构建并测试**

```text
node build.cjs
```

```text
node test.cjs
```

看到两个脚本分别输出 OK，随后测试输出 PASS bag 和 PASS，且命令均正常退出，再继续安装。

**4. 安装到 BetterGI**

先备份已有同名目录。打开 dist，将需要的脚本文件夹复制到 BetterGI 安装目录下的以下位置，再在配置组中选择修改版。

```text
User\JsScript
```

## 首次配置

### 背包材料统计分组版

选择与当前任务对应的分组。账号 A、B 由你手动指定，切换游戏账号时也要切换配置组。

| 分组 | 用途 |
| --- | --- |
| 账号A刷怪、账号B刷怪 | 敌人与魔物掉落 |
| 账号A采集、账号B采集 | 地区特产、晶蝶等采集物 |

例如给账号 A 设置晶核目标，在「按档库存目标」中填写以下内容。多个目标用空格隔开，数量范围为 1–9999，材料名不能重复。

```text
晶核=100
```

选择「账号A采集」，将自行准备的路线放到脚本目录下的对应位置。

```text
pathing/账号A采集/晶核
```

空目标会跳过常规任务。开启「结束时汇总全部库存目标」可查看达标、待补和未知数量。仓库不含个人路线和外部管理器。

### 角色养成一条龙元素石版

补刷按 BetterGI 0.68.0 适配。先用「仅检查」核对库存与合成折算结果，再决定是否开启补刷。普通任务完成记录按 UID 分开，旧共享记录不会自动归入任一账号。

## 自动测试

推送到 main、提交或更新 PR 时，GitHub Actions 会在 Windows 上构建两份补丁，检查 JS 语法和 JSON 格式，测试分组目录、库存阈值、非法输入和模拟 UID 隔离。也可以在 [Actions](https://github.com/NectarRishin/BetterGI-JS-Patches/actions/workflows/ci.yml) 手动运行。

测试不会启动游戏、消耗树脂或发布安装包。识图、路线执行与消息送达仍需实机确认。

### 常见问题

- **已有 dist**　构建会停止以防覆盖。先将旧目录改名，再重新构建。
- **上游目录已变化**　构建按两个脚本各自的 Git 目录哈希校验。上游其他脚本更新不影响构建。如果目标脚本内容变化，需要先核对兼容性。也可将已有兼容上游 Git 仓库的路径作为构建命令的第一个参数。

## 更新日志

- **自动测试**　增加 Windows 构建、背包分组与库存边界测试，改用脚本目录哈希校验基线。
- **首次提交**　发布背包分组、通知汇总、元素石扩展和 UID 隔离补丁。

## 贡献与致谢

感谢吉吉喵和柒叶子开发原脚本。ChatGPT（OpenAI Codex）协助编写修改代码、整理补丁和测试。上述修改由本仓库维护者负责。

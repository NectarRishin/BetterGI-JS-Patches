# BetterGI JS 非官方修改补丁

本项目基于 [BetterGI 脚本仓库](https://github.com/babalae/bettergi-scripts-list) 中两位作者的作品修改。原脚本由下列作者开发，本仓库维护分组、通知、元素石与账号隔离等增量改动。未获原作者官方背书。

| 原脚本与基线 | 原作者 | 本仓库的修改 |
| --- | --- | --- |
| [背包材料统计系统 2.77](https://github.com/babalae/bettergi-scripts-list/tree/2aa40166e210b3ba94c3e292b713fdf287b5b1e5/repo/js/背包材料统计) | [吉吉喵](https://github.com/JJMdzh) | [bag.patch](bag.patch) 分组路线及记录、逐项库存目标、结束汇总、毗波耶刷新时间 |
| [角色养成一条龙 1.9.1](https://github.com/babalae/bettergi-scripts-list/tree/2aa40166e210b3ba94c3e292b713fdf287b5b1e5/repo/js/角色养成一条龙) | [柒叶子](https://github.com/5117600049) | [gems.patch](gems.patch) 元素石库存与合成折算、可选补刷、按 UID 保存普通任务完成记录 |

保留原作者在 manifest.json 中的署名。补丁含上游代码片段，原作权利归原权利人所有。本仓库未授予上游代码的再分发许可。公开发布前请核实上游许可及作者授权范围。

## 在仓库根目录构建

使用 Git 和 Node.js 24。构建读取固定的上游 Git 提交，生成本地 dist 目录。已有 dist 时会停止，请先另存旧输出。

```text
git clone --no-checkout --branch release https://github.com/babalae/bettergi-scripts-list.git upstream
```

```text
node build.cjs
```

```text
node test.cjs
```

也可给构建命令传入已有上游 Git 仓库路径作为第一个参数。构建会检查修改过的 JS 语法及 JSON，测试使用模拟账号验证任务记录隔离。未覆盖游戏内识别与实战。

## 使用

将 dist 下需要的脚本目录复制到 BetterGI 的 User/JsScript 下。先备份已有同名目录。不要将 dist 或个人运行数据提交到仓库。

- 背包版按配置组隔离，手动选择账号 A 或 B 对应的刷怪或采集分组。路线放入对应目录，如 pathing/账号A采集/晶核。库存目标示例为 晶核=100。空目标会跳过常规任务。旧版私人分组名称需手动映射，仓库不含路线与外部管理器。
- 元素石版按 BetterGI 0.68.0 适配。建议先用「仅检查」核对库存。旧的共享完成记录不会自动分配给任何 UID。

## 贡献与致谢

感谢吉吉喵和柒叶子开发原脚本。ChatGPT（OpenAI Codex）协助编写修改代码、整理补丁和测试。上述修改由本仓库维护者负责。

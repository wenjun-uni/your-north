# 有向 · Your North · 开发指南

[使用说明](README.md) · [English](README.en.md)

## 运行路径

```mermaid
flowchart TD
    A["首页"] --> B["Interview 五轮回答"] --> C["Directions 示例方向"]
    C --> D["ResumeStudio 简历工作台"]
    D --> E["中文项目编辑"] --> F["Compare 版本对比"]
    D --> G["英文示例和导出预览"]
```

`src/main.jsx` 集中维护页面切换和编辑状态。`Interview` 读取当前轮次，`ResumeCanvas` 负责项目文本，`Compare` 显示对比。职业方向是预置案例，修改访谈答案不会触发新的模型推理。样式集中在 `src/styles.css`。

## 怎样验证改动

1. 在项目根目录运行 `pnpm install --frozen-lockfile`、`pnpm build` 和 `pnpm preview`。
2. 从示例工作台修改中文经历，在诊断和对比间来回切换，检查修改仍在。
3. 切换英文示例和投递地区，再打开窄屏预览。确认按钮可操作且长内容没有遮住导出预览。

## 后续计划

- 为职业建议标注其示例依据和仍需要用户补充的信息。
- 增加可选的本地草稿导入、导出与清除功能。

# 有向 · Your North

![Your North](showcase/cover.svg)

[English](README.en.md) · [架构、开发与路线图](DEVELOPMENT.md) · [自动测试](https://github.com/wenjun-uni/your-north/actions/workflows/checks.yml) · **[在线演示](https://wenjun-uni-projects.wenjunzeng.chatgpt.site/demo/your-north/)** · [发布版本](https://github.com/wenjun-uni/your-north/releases)

面向大学生和职场新人的职业探索与简历编辑原型。用户从五个访谈问题出发，梳理感兴趣的任务、已有经历和现实条件，再对照三种示例职业方向，尝试把一段经历写入中英文简历。

![Your North · 示例画面](showcase/preview.png)

## 安装与启动

准备 Node.js 22.12 或更高版本和支持 v9 锁文件的 pnpm。在项目根目录安装锁定版本的依赖并启动 Vite。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 [本地首页](http://127.0.0.1:5173/)。实际端口以终端输出为准。

## 可以体验的流程

- 从“认识自己”开始五轮访谈。试着修改某一轮回答，再返回检查。
- 在“职业方向”中对照三个岗位的示例证据、经验缺口和下一步行动。
- 打开“简历工作台”，修改中文项目经历，在“问题诊断”和“版本对比”之间切换，并查看英文示例。
- 更换投递地区，检查简历提示和导出前的预览。

## 构建与验证

```sh
pnpm build
pnpm preview
```

构建结果位于 `dist/`。打开终端显示的预览地址，从首页选择“先看看示例工作台”，确认中英文简历可切换，中文项目经历可编辑，并能进入版本对比页面。

## 原型范围

页面使用虚构的学生资料与预设的职业建议。匹配度和简历评分用于展示交互方式。对话、文件解析、账户、云端保存与 PDF 或 Word 导出尚未接入实际服务。刷新后编辑状态会重置，建议用演示资料测试。

页面逻辑集中在 `src/main.jsx`，布局与配色在 `src/styles.css`。前端使用本机可用的字体，运行时无需访问外部字体服务。

## 相关项目

[Resume Tailor](https://github.com/wenjun-uni/resume-tailor-macos) · [Zhixuan](https://github.com/wenjun-uni/zhixuan-job-fit) · [作品目录](https://github.com/wenjun-uni/wenjun-uni)

## 许可范围

本项目的原创代码采用 [MIT 许可](LICENSE)。上游代码、第三方数据、素材和商标分别遵循原有条款。

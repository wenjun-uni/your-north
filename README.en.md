# Your North · Career exploration

![Your North](showcase/cover.svg)

[简体中文](README.md) · [Architecture & roadmap · 中文](DEVELOPMENT.md) · [Checks](https://github.com/wenjun-uni/your-north/actions/workflows/checks.yml) · **[Try it online](https://wenjun-uni-projects.wenjunzeng.chatgpt.site/demo/your-north/)** · [Releases](https://github.com/wenjun-uni/your-north/releases)

A bilingual résumé studio for students exploring a first job. Walk through five interview questions, compare three sample career paths and revise a project description in Chinese.

![Your North · Sample session](showcase/preview.png)

## Start locally

Use Node.js 22.12 or later and a pnpm version that reads v9 lockfiles.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [Your North](http://127.0.0.1:5173/) or the address printed in the terminal.

## Explore the prototype

1. Start with **认识自己**. Edit an answer, move forward and return to check the change.
2. Compare the career examples in **职业方向**. Look for one skill gap and its suggested next step.
3. Open **简历工作台**. Revise a Chinese project bullet, compare versions and switch to the English sample.

The profiles, scores and advice are fictional. Refreshing clears edits. Chat, file parsing, sign-in, cloud storage and document export are UI demonstrations. Use sample details only.

To check the compiled app, run `pnpm build` and `pnpm preview`. The build lives in `dist/`.

## Related projects

[Resume Tailor](https://github.com/wenjun-uni/resume-tailor-macos) · [Zhixuan](https://github.com/wenjun-uni/zhixuan-job-fit) · [All projects](https://github.com/wenjun-uni/wenjun-uni)

## License

[MIT](LICENSE) applies to the original code contributed here. Upstream code, third-party data, assets and trademarks retain their own terms.

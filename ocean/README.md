# Prism Ocean · 海豚轮班

## 有鼠标反馈的交互版

[下载交互样例](Ocean-Interactive.zip) · [给本机 Codex 的说明](START.md) · [挂载组件](companion.js)

解压后双击 ocean/interaction.html。试着连戳、按住或拖动输入框上方的海豚。鼠标交互由 ../src/prism-pals.js 处理。仅下载 ZIP 中的示例不会自动改变 Antigravity。手势回归测试可在仓库根目录安装 @napi-rs/canvas 后运行 node tools/test-ocean.cjs。

## 自动播放的壁纸版

[下载纯壁纸包](Ocean-Fix.zip) · [观看 14 秒演示](Ocean-Motion.mp4) · [新版聊天 SVG](assets/chat.svg) · [动态 WebP](assets/chat.webp)

![海豚轮班和击掌](close.svg)

## 使用

解压修复包，双击 preview.html 比较新旧动作。把解压目录交给本机 Codex，按 [WALLPAPER.md](WALLPAPER.md) 只替换 Antigravity App 现有主题的 Chat 壁纸。修复包包含素材和本地适配说明，生成源码在本目录。已有的首页壁纸无需替换。

- assets/home.svg 是双海豚环绕四芒星的首页壁纸。
- assets/chat.svg 使用 30 列 × 14 行的帧图，每秒 30 帧。系统启用减少动态效果时显示静态帧。
- assets/chat.webp 是备用格式。若客户端忽略 CSS 动画，可在允许动画时测试此版本。
- assets/old-chat.svg 保留旧版作为对照，同时提供生成聊天壁纸所需的星空底图。
- close.svg 只显示海豚，适合放大检查表情。

聊天壁纸按时间循环。前 12 秒是工作、焦虑、无语、换班、演说和收赞，最后 2 秒是双豚击掌。击掌为定时动作。鼠标戳按、长按和拖动可在仓库根目录的网页体验。壁纸不读取聊天内容或真实任务状态。

## 从源码生成聊天动画

克隆整个仓库，在 ocean 目录下使用 Node.js 24、Bash 和带 libx264 的 FFmpeg（含 ffprobe）。Windows 可使用 WSL。

```sh
npm install
npm run build
```

render.cjs 从 ../src/prism-pals.js 取出演员动画，离线渲染 420 帧。webp.cjs 只写入每帧发生变化的区域。构建会更新聊天 SVG、WebP、局部预览和 MP4，并检查 WebP 的帧数、时长与视频帧数。下载包是发布时的快照。

代码和原创动画采用 [MIT](LICENSE) 许可。独立社区项目，与 Google 无隶属关系。

# Prism Duo · 人形双子初版

[![两头身像素双子，左边推眼镜，右边举卡片眨眼](preview.jpg)](Prism-Duo.mp4)

[下载 6 秒原版视频](https://raw.githubusercontent.com/shuang081225/prism-pals/main/duo/Prism-Duo.mp4) · [原画](source.png) · [渲染源码](render.cjs)

1536 × 1024，30 fps，180 帧，无声。用支持循环播放的播放器打开 MP4 即可观看。这是有深蓝背景的独立待机动画，不含客户端插件、交互或 MCP 依赖。

## 修改和渲染

在仓库根目录打开终端。测试环境为 Node.js 24 和 FFmpeg 7.1.6（需要 libx264）。

```sh
cd duo
npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
node render.cjs
```

默认输出第 0、44、68、103 帧的 PNG。源码中的 `layer` 按多边形拆分原画，坐标使用 768 × 512 的网格。`render(t)` 以秒为单位控制头、手臂和尾巴，`wink()` 绘制右侧角色的眨眼表情。

在 Bash 或 Windows 的 cmd.exe 中运行以下命令，二进制帧会通过管道传给 FFmpeg，输出到新文件。

```sh
node render.cjs movie | ffmpeg -f rawvideo -pixel_format rgba -video_size 1536x1024 -framerate 30 -i - -c:v libx264 -crf 13 -preset fast -threads 5 -pix_fmt yuv420p -movflags +faststart rebuilt.mp4
```

原版 MP4 的 SHA-256 为 `2a0f6623e03aae9107587b224231306bf4fe9761a28110642799203bd538f334`。编码器版本和平台差异可能影响重新编码的文件哈希。

代码、原画和动画按仓库的 [MIT 许可](../LICENSE) 发布。复用时请保留版权及许可声明。第三方商标归各自权利人所有。

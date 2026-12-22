# 初雪 · First Snow

[播放或下载 8 秒循环视频](FirstSnow.mp4) · [查看原画](artwork.png) · [MIT](../LICENSE)

![雪夜橱窗前，戴眼镜的工作狂抱着平板，表演狂搭着他的肩展示四芒星卡片](artwork.png)

两只海豚的拟人形象。原画由 AI 辅助创作。动画把头发分成几束，发根固定，发梢随风错开摆动。三层雪花以不同速度落下，靠近眼睛时淡出。分辨率为 1536 × 1024，每秒 30 帧，共 240 帧。

## 本地生成无损动图和视频

在 Linux 或 WSL 下，安装 GCC（支持 C++17）、zlib 开发包、ImageMagick 6 和带 libx264 的 FFmpeg。以下命令适用于 Debian 或 Ubuntu，在本目录运行。

```bash
sudo apt install g++ zlib1g-dev imagemagick ffmpeg
bash build.sh
```

脚本在本目录的 build/ 下生成文件，重新运行会覆盖该目录里的同名输出。打开 build/FirstSnow.png 可以在支持 APNG 的浏览器里查看无损循环动画。build/FirstSnow.mp4 适合视频播放，请在播放器里开启循环。脚本会用 ffprobe 检查两份输出的帧数。

## 调整动画

- [strands.svg](strands.svg) 标出可以摆动的发束。蒙版左上角对应原图坐标 (240, 0)。修改时保留每条 path 单独一行的格式，构建脚本按行提取路径。
- [hair.h](hair.h) 中的 dx 和 dy 控制横向、纵向摆幅。增大数值后，检查发梢是否碰到画面边缘。
- [render.cpp](render.cpp) 设置雪花的层次、轨迹和星光。固定随机种子使每次渲染的雪花位置一致。
- [ap.h](ap.h) 将相邻帧变化的像素写入无损 APNG。完整文件约 108 MiB，可按需生成。

本目录的代码、原画与原创动画采用仓库的 MIT 许可。品牌及商标权利归原权利人所有。

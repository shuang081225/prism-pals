# Prism Ocean · 潮汐版

两只像素海豚从首页的虹彩星轨出发，游到聊天区右下角。戴眼镜的敲键盘，另一只接过聚光灯，最后一起击掌。

![星轨、入场、赶工和演说四个阶段](sequence.png)

## 使用主题

[下载插件 ZIP](Prism-Ocean-Tide.zip) · [首页 SVG](plugin/assets/home.svg) · [聊天 SVG](plugin/assets/Ocean-Landing.svg) · [尺寸配置](layout.json)

面向 Antigravity 桌面版 2.42.0+。解压后将包含 plugin.json 的目录放到 ~/.gemini/config/plugins/prism-pals-ocean/，然后在 Settings → Appearance → Dark Theme → Preset 选择 Prism Pals Ocean。也可以在本目录运行以下命令安装源码版，任选一种方式即可。

~~~sh
agy plugin validate --strict ./plugin
agy plugin install ./plugin
~~~

若已安装同名插件，先把原目录备份到插件目录之外，避免重复安装或覆盖个人修改。回退时先选回原来的预设，再停用新版并恢复备份。

聊天壁纸加载时播放约 2.5 秒的入场，随后循环 420 帧，30 fps，每轮 14 秒。它从预设位置起游，不读取首页上一帧或任务状态。重新加载历史对话也可能触发。支持系统减少动态效果。宿主按窗口比例裁切壁纸，海豚位置是视觉对齐，输入框高度变化时不会跟随。

## 调整尺寸

编辑 [layout.json](layout.json) 后重新构建。画布为 1624 × 1128，原点在左上角。单位是画布坐标。

| 参数 | 默认值 | 作用 |
| --- | ---: | --- |
| homeCenterY | 321 | 首页及聊天星轨中心高度，横向居中 |
| homeScale | 1.28 | 整组星轨缩放 |
| homeOpacity | 0.82 | 首页星轨组不透明度 |
| orbitWidth | 1.22 | 轨道横向倍率 |
| orbitDolphinScale | 2 | 首页两只海豚的独立倍率 |
| chatStarOpacity | 0.25 | 聊天背景星轨组不透明度 |
| dockCenterX | 1297 | 聊天吉祥物帧的中心横坐标 |
| dockBottom | 956.5 | 帧底边，减小可上移 |
| dockScale | 2.5 | 原帧 204 × 129，默认显示 510 × 322.5，透明留白计入尺寸 |

只想改变聊天海豚大小时，调 dockScale 即可。设为 2 会缩小 20%，设为 3 会放大 20%，底边和水平中心保持不变。大幅改变星轨时，建议同步微调 build.py 中 swimA 和 swimB 的起点。

## 复现和测试

克隆完整仓库，进入 tide 目录。使用 Node.js 24 和 Python 3，建议在虚拟环境中安装 Pillow。

~~~sh
npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
python -m pip install Pillow==13.0.0
node build.cjs
python build.py
node demo/test.cjs
node demo/rail-test.cjs
~~~

build.cjs 从 demo/home.svg 生成首页并绘制潮汐背景。build.py 读取 ../ocean/assets/chat.svg 的原始帧图，压缩调色板以满足 512 KiB 限制。构建输出在 plugin/assets/，不会修改本机设置或自动更新 ZIP。

## 仅供浏览器体验

打开 [demo/index.html](demo/index.html) 可模拟工作和待机、横向拖动、长按和四击。打开 [bubble.html](bubble.html) 可预览随文字伸缩的海豚气泡。交互、侧栏尾鳍和气泡造型仅在独立演示中提供。不要将演示脚本安装到客户端。

[MIT](../LICENSE) · 非官方社区项目，与 Google 无隶属关系。品牌及商标归各自权利人所有。

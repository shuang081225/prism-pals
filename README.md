# Prism Pals · 珍珠团子

两只轮班的珍珠白像素海豚。一只戴眼镜赶工，忙到额头冒紫线。另一只上台演说，讲完就等着收夸奖。

![赶工、无语、演说和得意的四个瞬间](assets/poses.png)

**[互动视频](assets/interaction.mp4)** · [原版轮班动画](assets/preview.mp4) · [透明 SVG](assets/prism-pals.svg) · [MIT](LICENSE)

## Prism Ocean · 潮汐版

[安装与自定义尺寸](tide/README.md) · [下载主题插件](tide/Prism-Ocean-Tide.zip) · [转场分镜](tide/sequence.png)

首页星轨双海豚、聊天入场和 420 帧轮班动画。另附独立交互演示和海豚气泡样例。


## Prism Ocean · 鼠标交互

[下载互动样例](ocean/Ocean-Interactive.zip) · [本机 Codex 交互指令](ocean/START.md)

解压后打开 ocean/interaction.html，在海豚身上连戳四下、长按或拖动。此样例需要能执行 JavaScript 的视图。实际客户端接入需另行验证。

## Prism Ocean · 海豚轮班壁纸

[下载纯壁纸包](ocean/Ocean-Fix.zip) · [观看 14 秒动作演示](ocean/Ocean-Motion.mp4) · [源码与安装说明](ocean/)

新版聊天壁纸共 420 帧，包含焦虑冒汗、紫线无语、聚光灯演说、收赞和定时击掌。

## Prism Duo · 两头身像素双子

[6 秒初版动画](duo/Prism-Duo.mp4) · [原画和渲染说明](duo/README.md) · [源码](duo/render.cjs)

左边推眼镜，右边举卡片眨眼。独立循环动画，1536 × 1024，30 fps。

## 初雪 · 双子拟人动画

[观看 8 秒雪夜动画](first-snow/FirstSnow.mp4) · [原画、源码与无损动图生成方法](first-snow/)

## 彩虹四芒星

<img src="assets/gemini-star.svg" width="130" height="130" alt="红顶、黄左、绿底、蓝右的像素四芒星，星光在内部闪烁">

这枚独立的像素徽章取色自 Gemini 图标。色块保持固定，星光每 2.4 秒循环一次。它不会替换两只海豚原有的星徽。

- [透明 SVG](assets/gemini-star.svg) 适合网页和深浅色背景，跟随系统的减少动态效果设置。
- [深色背景 GIF](assets/gemini-star.gif) 共 24 帧，适合不支持 SVG 动画的平台。
- [生成脚本](tools/gemini-star.cjs) 只依赖 Node.js 内置模块。在仓库根目录运行 `node tools/gemini-star.cjs` 即可重新生成这两个文件。

```html
<img src="assets/gemini-star.svg" width="65" height="65" alt="彩虹四芒星">
```


## v0.2.0 · 戳、按、拖

下载并解压整个项目，双击 `index.html`，用鼠标或触屏操作输入框上方的海豚。点击「工作狂」或「表演狂」可直接切换角色。

| 操作 | 效果 |
| --- | --- |
| 连戳四下 | 每下点亮一颗星，第四下两只一起跃起击掌。相邻两次间隔不超过 1.25 秒 |
| 按住后放开 | 约 0.22 秒开始压扁，约 1.3 秒蓄满，松手翻滚回弹 |
| 拖动后放开 | 工作狂眼镜滑落，慌张地扑腾，表演狂伸展小手兜风。松手后自动回到原位 |

按住时移动至少 7 个屏幕 CSS 像素会转为拖动。拖动和长按会清空连戳计数。活动范围限于演示页面的画布。

无需安装依赖、登录或联网。页面中的输入框只演示位置。动画由本地时钟驱动，不读取对话、键盘输入或任务记录。

## 嵌入自己的网页

把 `src/prism-pals.js` 放在页面对应的相对路径下。以下示例把动画固定到自有输入框右上角。预留 86px 高度可以避免遮住前面的文字。

```html
<div style="position:relative; margin-top:86px">
  <canvas id="pals" aria-hidden="true"
    style="position:absolute; bottom:100%; right:8px; width:136px; pointer-events:none"></canvas>
  <textarea style="display:block; width:100%" aria-label="消息"></textarea>
</div>
<script src="src/prism-pals.js"></script>
<script>
  const pals = PrismPals.create(document.getElementById('pals'), {
    autoplay: !matchMedia('(prefers-reduced-motion: reduce)').matches
  });
</script>
```

| 调用 | 功能 |
| --- | --- |
| `pals.pause()` / `pals.play()` | 暂停或继续 |
| `pals.seek(0.35)` / `pals.seek(6.35)` | 跳至赶工或演说，保留播放状态 |
| `pals.seek(4)` | 从交班前开始看 |
| `pals.setSpeed(0.5)` | 半速播放，传入 1 恢复 |
| `pals.time` / `pals.paused` | 读取循环内的秒数和暂停状态 |
| `pals.destroy()` | 移除组件前停止播放并清空画布 |

### 开启互动

默认保留 v0.1 的 136 × 86 纯展示布局。要使用互动，将上例中的 canvas 样式改为 `position:absolute; bottom:100%; right:0; width:min(100%, 320px); touch-action:none`，并将容器顶部间距增至 152px。移除 `aria-hidden` 和 `pointer-events:none`。在创建时添加 `interactive: true`，具体布局见 [index.html](index.html)。

互动组件新增 `pals.poke()` 和 `pals.state`。前者在播放中模拟一次短戳，返回当前次数，忙碌时返回 0。后者可读取 idle、hold、jump、drag、return 或 duet。SVG 与 MP4 仅用于展示。

## Antigravity 外观素材

本项目提供动画组件和可用于主题的素材。没有 MCP 服务、任务监听或对原生应用的修改。

- `assets/prism-pals.svg` 是透明背景的 136 × 86 像素动画，帧率 30 fps。它用 CSS 播放内嵌的 PNG 帧图。限制动画或内嵌图片的查看器可能只显示第一帧或空白。
- 如需试做壁纸，可参照 [Antigravity 官方主题文档](https://antigravity.google/docs/themes/)，在桌面版中将 SVG 交给 `/theme`，要求把它按原比例放在首页壁纸右下角，避开正文区域。请保留 SVG 的内嵌图片和动画，避免把整只海豚拉伸到全屏。
- 壁纸坐标不会自动跟随原生输入框。尚未在 Antigravity 客户端实测。这里的网页示例使用自有容器。
- `assets/preview.mp4` 是深色背景的 60 fps 预览。网页组件使用浏览器的动画时钟，实际帧率取决于设备。

## 修改与测试

在 `src/prism-pals.js` 中，`fish` 绘制角色，`badge` 绘制星徽，`actor` 控制表情和道具，`draw` 控制 12 秒时间轴。浏览器直接读取源码，无需构建。

仅在运行离线渲染测试或重新生成 SVG 时需要 Node.js 和 Canvas。开发时使用 Node.js 24。

```sh
npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
node tools/check.cjs
node tools/gestures.cjs
node tools/export.cjs
```

## License

项目代码与原创动画采用 [MIT 许可](LICENSE)。使用或分发时请保留版权及许可声明。Prism Pals 是独立创作的非官方项目，与 Google 没有隶属或赞助关系。相关品牌和商标归各自权利人所有。

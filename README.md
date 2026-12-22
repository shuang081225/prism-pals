# Prism Pals · 珍珠团子

两只轮班的珍珠白像素海豚。一只戴眼镜赶工，忙到额头冒紫线。另一只上台演说，讲完就等着收夸奖。

![赶工、无语、演说和得意的四个瞬间](assets/poses.png)

**[查看 12 秒视频](assets/preview.mp4)** · [透明 SVG](assets/prism-pals.svg) · [MIT](LICENSE)

## 本地运行

下载并解压整个项目，双击 `index.html`。用「赶工」「演说」跳到对应段落，用「重播交班」查看蓄力、旋转与落地回弹。还可以切换半速、暂停与显示尺寸。系统开启减少动态效果时，点击播放即可开始。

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

## Antigravity 外观素材

首版提供动画组件和可用于主题的素材。没有 MCP 服务、任务监听或对原生应用的修改。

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
node tools/export.cjs
```

## License

项目代码与原创动画采用 [MIT 许可](LICENSE)。使用或分发时请保留版权及许可声明。Prism Pals 是独立创作的非官方项目，与 Google 没有隶属或赞助关系。相关品牌和商标归各自权利人所有。

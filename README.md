# 圆明园 · 重生

[打开公开网页](https://degeninbtc.github.io/yuanmingyuan-reborn/) · [查看原版](https://degeninbtc.github.io/yuanmingyuan-reborn/classic.html)

用三维场景重建长春园西洋楼的远瀛观与大水法。20 秒内从遗址示意逐步恢复到水法盛景，可拖动时间轴、自由环绕或在同一机位进行古今分屏对照。

默认页面为雨后写实版，包含石材纹理、葡萄纹与卷草石雕、青铜动物、琉璃屋顶、七级水幕、双塔喷泉和雨后倒影。左上方链接可切换至第一版。

![写实版三维画面](docs/preview.jpg)

## 使用

点击「开始重建」播放。自由视角下可环绕、缩放和选择固定机位。古今对照模式可拖动中间分界线。空格播放或暂停，F 切换视角，H 隐藏界面。

桌面浏览器需支持 WebGL 2。相机没有碰撞检测。低性能设备载入写实版可能较慢，可切换至原版。

## 复原依据

形制参考 [MIT Visualizing Cultures 所录西洋楼铜版画第十四至十六图](https://visualizingcultures.mit.edu/garden_perfect_brightness_02/ymy2_essay.pdf#page=27)、[圆明园遗址公园的石刻存档照片](https://www.yuanmingyuanpark.cn/xw/202007/t20200727_4416273.html)与景点说明。

本作品为艺术复原，未使用考古扫描数据。尺寸、纹样、配色、植被、遗址残损分布与喷泉动作包含近似和推测。场景限于远瀛观与大水法，暂未覆盖圆明三园。

## 素材

三维模型通过代码生成。Three.js 与 OrbitControls 使用 MIT 许可，见 [THREE-LICENSE.txt](THREE-LICENSE.txt)。

写实版使用 Poly Haven 的 CC0 材质和环境图。

- Rob Tuytel 的 [Rock 01](https://polyhaven.com/a/rock_01) 和 [Marble 01](https://polyhaven.com/a/marble_01)
- Amal Kumar 的 [Monastery Stone Floor](https://polyhaven.com/a/monastery_stone_floor)
- Greg Zaal 与 Jarod Guest 的 [Kloofendal 48d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)

背景音乐为《We Never（若如初见）》Hi Noise 混音版片段，伴随合成环境音效。音乐权利归原权利人所有。

## 构建与发布

使用 Node.js 和 npm。

```sh
npm ci
npm run build
npm test
```

构建结果位于 docs 目录，通过 GitHub Pages 从 main 分支的 /docs 发布。测试使用本机 Chrome，检查两个版本的加载、音频播放、对照模式与移动端界面。

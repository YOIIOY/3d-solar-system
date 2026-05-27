# 项目需求 — 太阳系 3D 交互动画

## 项目概述
使用 Three.js 构建一个画面精美、可交互、高细节的太阳系 3D 动画，在浏览器中运行。

## 技术栈
- Three.js (CDN import map)
- 原生 ES Module JavaScript
- HTML5 + CSS3
- 无构建工具，直接打开即用

## 基础任务（已完成）

### 任务 0：项目初始化 ✅
- **目标**：搭建项目骨架，HTML + CSS + JS 模块结构，Three.js 场景基础
- **文件**：index.html, css/style.css, js/main.js

### 任务 1：星空背景 + 太阳 ✅
- **目标**：创建粒子星空背景，太阳球体 + 点光源 + 日冕光晕效果
- **文件**：js/stars.js, js/sun.js

### 任务 2：八大行星 + 轨道 ✅
- **目标**：创建全部 8 颗行星，各有公转轨道环、自转动画
- **文件**：js/planets.js, js/orbits.js

### 任务 3：土星环 + 卫星 ✅
- **目标**：土星光环（带透明度渐变），地球月球 + 木星 4 颗伽利略卫星 + 土星泰坦
- **文件**：js/rings.js, js/moons.js

### 任务 4：相机交互 + UI 面板 ✅
- **目标**：OrbitControls 旋转/缩放/平移，行星标签，信息面板，速度控制滑块
- **文件**：js/controls.js, js/ui.js, css/style.css

### 任务 5：后期美化与优化 ✅
- **目标**：Bloom、大气层、小行星带、光照调优
- **文件**：js/effects.js, 更新 main.js

---

## 修复 + 新增任务

### 任务 6：调整外行星轨道间距 (Fix-2)
- **涉及文件**：js/planets.js, js/effects.js
- **根因**：木星外缘(orbitRadius 32 + size 3.5 = 35.5) > 土星光环内缘(orbitRadius 42 - 光环外延 8.0 = 34)，轨道重叠
- **目标**：增大土星及外围行星轨道半径，消除重叠
- **修复方案**：
  - js/planets.js planetData: 土星 orbitRadius 42→50, 天王星 52→64, 海王星 60→76
  - js/effects.js initAsteroidBelt: innerRadius 24→26, outerRadius 30→33
- **验收标准**：
  - 木星轨道外缘与土星光环内缘之间有明显间隔
  - 所有轨道互不重叠
  - 小行星带保持在火星和木星之间

### 任务 7：降低光照强度 (Fix-1)
- **涉及文件**：js/sun.js, js/main.js
- **根因**：sunLight intensity=300 + sunFill intensity=80 + toneMappingExposure=1.0 导致迎光面过曝
- **目标**：行星表面细节清晰可见，无过曝区域
- **修复方案**：
  - js/sun.js: sunLight intensity 300→120, sunFill intensity 80→30
  - js/main.js: toneMappingExposure 1.0→0.8
- **验收标准**：
  - 行星迎光面细节清晰可见
  - 背光面仍有微弱光照

### 任务 8：速度支持完全暂停 (Fix-3)
- **涉及文件**：index.html, js/controls.js
- **根因**：speed-slider min=0.1 无法减速到零
- **目标**：滑块拖到0时完全停止动画
- **修复方案**：
  - index.html: slider min="0.1"→min="0"
  - js/controls.js adjustTimeScale: Math.max(0.1,...)→Math.max(0,...)
- **验收标准**：
  - speed=0 时所有行星停止运动
  - 从0恢复后动画正常继续

### 任务 9：星球聚焦UI (Feature-2)
- **涉及文件**：index.html, css/style.css, js/ui.js, js/controls.js
- **目标**：在控制面板添加星球下拉选择器和聚焦按钮
- **功能点**：
  - 下拉列表包含太阳+8大行星
  - 选择后点击聚焦按钮，相机平滑飞向目标
  - 与键盘1-8快捷键行为一致
  - 暴露 focusPlanetByIndex 到 window
- **验收标准**：
  - 下拉框列出所有天体
  - 选择后点击聚焦，相机平滑飞向目标
  - 与键盘快捷键行为一致

### 任务 10：暂停/播放按钮 (Feature-1)
- **涉及文件**：index.html, css/style.css, js/main.js
- **目标**：添加独立暂停/播放切换按钮，记忆暂停前速度
- **功能点**：
  - 点击暂停：timeScale→0，记录之前的值
  - 再次点击：恢复之前的速度
  - 暂停时滑块同步到0
  - 拖滑块到非零值时自动解除暂停
- **验收标准**：
  - 点击暂停按钮动画停止
  - 按钮图标切换（⏯/▶）
  - 恢复后速度正确

### 任务 11：行星真实纹理贴图 (Feature-3)
- **涉及文件**：js/planets.js, textures/ 目录（新建）
- **目标**：为行星加载真实NASA纹理，Canvas fallback
- **纹理来源**：solarsystemscope.com 等免费纹理
- **功能点**：
  - 使用 THREE.TextureLoader 加载 textures/{name}.jpg
  - 加载成功后替换 mesh.material.map
  - 加载失败时静默回退到 Canvas 纹理
  - 纹理 colorSpace = SRGBColorSpace
- **验收标准**：
  - 有纹理文件时显示照片级外观
  - 加载失败时自动回退
  - 不影响性能和功能

### 任务 12：太阳增强 (Feature-4)
- **涉及文件**：js/sun.js
- **目标**：增加日冕层次、动态粒子、增强表面纹理
- **功能点**：
  - 日冕层 4→7 层（新增 6.0 偏白热层 + 19.0 极淡外层）
  - 粒子 600→1200，范围 5.05-7.5→5.02-9.0
  - 添加 coronaParticles 自身动画旋转
  - 表面纹理：granulation 80→120, sunspot 150→200
- **验收标准**：
  - 日冕层次更丰富
  - 粒子动态流动有生命力
  - 帧率保持 30fps+

---

## 第3轮迭代：Bug修复 + 功能添加

### 任务 13：行星光照修复 (Bug-3)
- **涉及文件**：index.html（主代码段 + sun段 + planets段）
- **根因**：AmbientLight(0x333333, 0.5)过暗，PointLight(0xffeedd, 120, 200)过强，迎光面过曝背光面纯黑
- **目标**：行星亮面和暗面细节均可见
- **修复方案**：
  - AmbientLight 颜色 0x333333→0x444466，强度 0.5→1.0
  - sunLight intensity 120→80，sunFill intensity 30→40
  - 行星材质添加 emissive: 0x111111, emissiveIntensity: 0.1
- **验收标准**：
  - 亮面纹理细节清晰，无过曝
  - 暗面可见纹理和颜色
  - 整体场景光照自然

### 任务 14：土星环光照修复 (Bug-4)
- **涉及文件**：index.html（rings段）
- **根因**：MeshBasicMaterial 不受光照影响，UV映射渐变固定在模型空间
- **目标**：土星环响应光照方向，呈现真实的明暗变化
- **修复方案**：
  - MeshBasicMaterial→MeshStandardMaterial
  - roughness: 0.6, metalness: 0.1
  - 添加 emissive: 0x111111, emissiveIntensity: 0.15
- **验收标准**：
  - 环亮度随太阳方向变化
  - 有明显明暗面区分
  - Cassini缝隙仍清晰可见

### 任务 15：太阳中心光球修复 (Bug-6)
- **涉及文件**：index.html（sun段日冕层）
- **根因**：最内层corona sprite scale=6.0 inner opacity=0.7，7层billboard+AdditiveBlending叠加导致中心大白点
- **目标**：消除太阳中心过亮白点，呈现自然的日冕层次
- **修复方案**：
  - 第1层 opacity 0.7→0.2, scale 6.0→6.2
  - 第2层 opacity 0.6→0.4
  - createGlowMaterial 渐变从完全透明开始
- **验收标准**：
  - 任意观察角度下无过亮白点
  - 日冕层次丰富自然
  - Bloom效果美观

### 任务 16：卫星自转 (Feature-3)
- **涉及文件**：index.html（moons段 animateMoons + moonData）
- **根因**：animateMoons 只旋转 pivot（公转），未旋转 mesh（自转）
- **目标**：各卫星绕自身轴旋转
- **修复方案**：
  - moonData 添加 rotationSpeed 字段：luna: 1.0, io: 1.5, europa: 1.2, ganymede: 0.8, callisto: 0.6, titan: 0.9
  - animateMoons 中为每个卫星执行 mesh.rotation.y += rotationSpeed * delta
- **验收标准**：
  - 所有卫星可见自转运动
  - 自转速度各不相同
  - 公转不受影响，轨道正常

### 任务 17：暂停按钮修复 (Bug-1)
- **涉及文件**：index.html（主代码段暂停逻辑 + controls段）
- **根因**：pauseBtn 设置 slider.value 同步触发 input 事件，导致 isPaused 双重翻转
- **目标**：暂停按钮每次点击正确切换状态
- **修复方案**：
  - 添加 isProgrammaticSliderChange 守护标志
  - pauseBtn 点击事件中设置守护标志后修改 slider.value
  - controls 段 slider input 事件检查守护标志，跳过处理
  - 提取 window.togglePause() 公共函数
- **验收标准**：
  - 点击暂停→滑块归0 / ▶图标
  - 再次点击→恢复原值 / ⏯图标
  - 连续点击始终正确切换

### 任务 18：空格键暂停/播放 (Bug-2)
- **涉及文件**：index.html（controls段 onKeyDown）
- **根因**：空格键映射为 autoRotate 开关，而非暂停
- **目标**：空格键 = 暂停/播放，与按钮行为一致
- **修复方案**：
  - 空格键调用 window.togglePause()
  - autoRotate 功能移到 A 键
- **验收标准**：
  - 空格键行为与暂停按钮完全一致
  - 任意倍速下空格暂停/恢复正确
  - A 键控制 autoRotate

### 任务 19：最慢速度调整 (Bug-7)
- **涉及文件**：index.html（主代码段 slider handler）
- **根因**：slider step=0.1 最小非零值为 0.1x，仍然太快
- **目标**：最慢非零速度约 0.01x，实现极慢观察
- **修复方案**：
  - 非线性映射：slider 值 [0, 1] 区间使用平方映射 → timeScale = slider²，范围 0~1.0
  - slider 值 [1, 5] 区间线性映射 → timeScale = slider，范围 1.0~5.0
  - UI 显示实际 timeScale 值
- **验收标准**：
  - slider=0.1 时 timeScale≈0.01x（极慢）
  - slider=1.0 时 timeScale=1.0x（无跳变）
  - 显示值反映实际 timeScale

### 任务 20：速度加减按钮 (Feature-4)
- **涉及文件**：index.html（HTML + 主代码段）、css/style.css
- **目标**：添加 4 个速度微调按钮：« ‹ › »
- **功能点**：
  - « 大减 -1.0, ‹ 小减 -0.1, › 小加 +0.1, » 大加 +1.0
  - 按钮位于 slider 和速度显示值之间
  - 样式与现有面板统一
  - 适配非线性映射逻辑
- **验收标准**：
  - 4 个按钮功能正常
  - 小于 0 截断为 0，大于 5 截断为 5
  - slider 和显示值同步更新

### 任务 21：聚焦跟踪修复 (Bug-5)
- **涉及文件**：index.html（controls段 updateControls + focusPlanetByIndex）
- **根因**：focusAnimation 存储静态坐标，lerp 固定速度不随 timeScale 变化
- **目标**：聚焦后持续跟踪行星实时位置
- **修复方案**：
  - 每帧获取目标行星的世界坐标（getWorldPosition）
  - controls.target 使用 lerp 跟踪实时坐标
  - lerp 速度乘以 timeScale
  - R 键退出聚焦，重置到太阳
- **验收标准**：
  - 5x 加速下不丢失目标
  - 聚焦期间可缩放/旋转
  - R 键正确退出聚焦

### 任务 22：模拟日期显示 (Feature-1)
- **涉及文件**：index.html（HTML + 主代码段）、css/style.css
- **目标**：UI 信息栏显示当前模拟日期 YYYY-MM-DD
- **功能点**：
  - 起始日期 2000-01-01
  - 1x 速度 = 1天/秒（模拟时间）
  - 主循环累积 simulatedElapsedDays
  - 暴露 window.simulatedElapsedDays
- **验收标准**：
  - 1x 下日期每天推进 1 天/秒
  - 暂停时日期停止
  - 格式正确 YYYY-MM-DD

### 任务 23：行星本地时间 (Feature-2)
- **涉及文件**：index.html（ui段信息面板）
- **目标**：选中行星后在信息面板显示其本地时间 HH:MM
- **功能点**：
  - 各行星日长（地球日）：水星 58.6, 金星 243, 地球 1.0, 火星 1.03, 木星 0.414, 土星 0.444, 天王星 0.718, 海王星 0.671
  - localDays = elapsedDays / dayLength
  - 太阳不显示本地时间
- **验收标准**：
  - 选中行星后信息面板显示 HH:MM 格式本地时间
  - 各行星时间推进速度不同
  - 取消选择时隐藏

---

## 第4轮迭代：4个问题修复

### 任务 24：暂停时冻结相机自动旋转 (Fix-暂停)
- **涉及文件**：index.html（主代码段 togglePause + slider handler）
- **根因**：暂停时 window.timeScale=0 正确冻结了行星运动，但 OrbitControls.autoRotate 仍为 true，相机继续旋转产生"还在动"的错觉。此外，滑块手动拖到0时 isPaused 未设为 true。
- **目标**：暂停时一切静止（行星+相机），滑块到0也进入暂停状态
- **修复方案**：
  - togglePause 暂停时：保存 controls.autoRotate 状态并设为 false，恢复时还原
  - slider input handler：timeScale≤0 且 !isPaused 时自动进入暂停状态
- **验收标准**：暂停按钮/空格后相机不转、行星不动；滑块拖到0时同步进入暂停

### 任务 25：模拟日期标签+轨道校准 (Fix-日期)
- **涉及文件**：index.html（主代码段 animate 函数 + HTML日期元素）
- **根因**：日期显示为裸 YYYY-MM-DD 无标签，且 1x=1天/秒 但地球 orbitSpeed=2.5 约2.5秒一圈，日期与轨道完全脱节
- **目标**：日期标注"地球"，1x速度下地球公转周期≈365天显示
- **校准**：地球轨道周期 = 2π/2.5 ≈ 2.513秒 → 乘数=365.25/2.513≈145.4天/秒
- **验收标准**：显示"地球 YYYY-MM-DD"；1x下地球每圈≈1年；慢速(0.01x)下可读

### 任务 26：行星本地时间改为显示天数 (Fix-本地时间)
- **涉及文件**：index.html（ui段 showInfoForObject 中 localTimeHtml）
- **根因**：当前显示 HH:MM 格式，用户需要简单天数
- **目标**：显示"第 N 天"格式
- **验收标准**：选中行星后显示"本地日期 第 N 天 (1天=X地球日)"

### 任务 27：光照系统重做 (Fix-光照)
- **涉及文件**：index.html（主代码段+sun段+planets段）
- **根因**：AmbientLight(0x444466,1.0)暗蓝紫补光不足，PointLight近强远弱，emissive(0x111111,0.1)几乎无效
- **目标**：亮面不刺眼、暗面细节可见——行星和卫星
- **修复方案**：
  - 新增 HemisphereLight(0x8899cc, 0x334466, 1.2) 天空/地面方向补光
  - AmbientLight → 0x666688 / 1.5
  - sunLight 80→45, sunFill 40→20
  - 行星 emissive → 0x222222 / 0.2
  - toneMappingExposure 0.8→1.0
- **验收标准**：亮面无过曝、暗面纹理清晰可见、所有行星和卫星一致

---

## 第5轮迭代：4个问题修复

### 任务 28：光照系统改用 MeshPhongMaterial + 增强环境光
- **涉及文件**：index.html（planets段材质 + moons段材质 + 主代码段光照）
- **根因**：MeshStandardMaterial(PBR)在单点光源下对比度过高，火星因加载了2k真实纹理而看起来好一些。需换思路：不用PBR，用更简单的光照模型
- **目标**：亮面不刺眼、暗面细节可见
- **修复方案**：
  - 行星材质 MeshStandardMaterial → MeshPhongMaterial（去掉roughness/metalness，加specular:0x111111, shininess:5）
  - 卫星材质同上改为 MeshPhongMaterial
  - AmbientLight → 0x888899 / 2.0（更亮更暖的环境光）
  - HemisphereLight 保持，强度 1.2→1.5
  - PointLight sunLight 45→30
  - emissive 0x222222/0.2 保持
- **验收标准**：亮面无过曝、暗面可见纹理、远近行星都均匀

### 任务 29：聚焦跟踪时相机跟随行星移动
- **涉及文件**：index.html（controls段 updateControls）
- **根因**：持续跟踪只更新 controls.target 不更新 camera.position，OrbitControls damping 跟不上快速移动的行星（尤其是高倍速时）
- **目标**：聚焦后行星加速移动时，相机紧密跟随
- **修复方案**：
  - 持续跟踪中：记录 camera 相对 target 的偏移向量，更新 target 后同步移动 camera
  - `const offset = camera.position.clone().sub(controls.target); controls.target.lerp(worldPos, t); camera.position.copy(controls.target).add(offset);`
- **验收标准**：聚焦后任意倍速行星不跑出画面；缩放/旋转仍可用

### 任务 30：聚焦切换时清除旧动画防止锁定
- **涉及文件**：index.html（controls段 focusPlanetByIndex + focusSun + focusOnObject + updateControls）
- **根因**：重新聚焦另一颗星球时，旧的 focusAnimation 未清除，新旧动画+持续跟踪三方拉扯 controls.target，导致视角被锁死。focusAnimation 持静态坐标，行星已远离，每帧 lerp 回去，永远无法 distanceTo < 0.1
- **目标**：任意切换聚焦无bug
- **修复方案**：
  - focusPlanetByIndex / focusSun / focusOnObject 开头加 `focusAnimation = null;` 清除旧动画
  - updateControls 中，focusAnimation 的距离判断改用宽松阈值(0.5)，且加最大持续时间保护（或用简单的定时器）
  - 持续跟踪和 focusAnimation 分离：先执行 focusAnimation，再执行持续跟踪（让持续跟踪覆盖 focusAnimation 的 target）
- **验收标准**：快速切换聚焦不同行星不锁死；拖动视角不被拉回

### 任务 31：行星本地日期改为年月日格式
- **涉及文件**：index.html（ui段 showInfoForObject）
- **目标**：显示 "本地日期 YYYY-MM-DD"
- **修复方案**：基于 simulatedElapsedDays 和 dayLength 计算本地年月日（从2000-01-01开始），显示完整日期
- **验收标准**：选中行星显示 "本地日期 YYYY-MM-DD"

---

## 第6轮迭代：4个Bug修复

### 任务 32：修复星球光照过曝 (Bug-光照)
- **涉及文件**：index.html（主代码段光照 + sun段光源 + planets段材质）
- **根因**：AmbientLight(0x999999, 2.5)强度过高且为纯灰色无方向感；PointLight sunLight/sunFill 的 distance=0 + decay=0 取消了距离衰减，近远行星接受相同直射光强度；两者叠加在 ACESFilmicToneMapping(exposure=1.0) 下导致迎光面冲洗过曝，纹理细节丢失。早期修复中引入的 HemisphereLight 已丢失（当前代码中不存在）。
- **目标**：行星迎光面细节清晰可见，暗面仍有足够亮度，远近行星光照均匀
- **修复方案**：
  - 重新引入 HemisphereLight(0x8899cc, 0x334466, 1.0) 提供天空/地面方向性环境光
  - AmbientLight 强度 2.5→1.0，颜色保持 0x999999
  - sunLight intensity 8→60，添加 distance=200, decay=1.5（使光照随距离自然衰减）
  - sunFill intensity 3→15，添加 distance=200, decay=1.5
  - toneMappingExposure 1.0→0.9
  - 行星材质 emissive 保持 0x222222/0.2，specular 保持 0x111111/shininess=5
- **验收标准**：
  - 所有行星亮面纹理细节清晰可辨，无过曝白块
  - 暗面有足够亮度看清颜色和纹理
  - 近行星（水星/金星）和远行星（天王星/海王星）均有合理光照
  - 卫星同样受益

### 任务 33：修复聚焦时星球居中 (Bug-聚焦居中)
- **涉及文件**：index.html（controls段 updateControls + focusPlanetByIndex）
- **根因**：focusAnimation 的 fly-to 阶段（第2430-2437行）仅 lerp camera.position 到 camPos，完全忽略 controls.target。controls.target 仍指向旧目标点（上一个聚焦的星球或原点），导致 OrbitControls 将相机方向对准旧目标而非新星球。连续跟踪（第2440-2455行）虽后续 lerp controls.target，但需多帧才能收敛，期间星球偏离画面中心。
- **目标**：聚焦后星球立即在画面中居中显示
- **修复方案**：
  - updateControls 中，fly-to 阶段同时 lerp controls.target 到 focusAnimation.target（或实时 worldPos）
  - fly-to 完成后立即将 controls.target 直接设置为目标坐标（而非靠持续跟踪慢慢 lerp）
  - 确保 camera.position 和 controls.target 同步到达目标区域
- **验收标准**：
  - 键盘 1-8 聚焦任意行星后，该行星立即在画面中央
  - 下拉框切换聚焦同样居中
  - R 键重置视图后太阳居中
  - 高倍速下聚焦不偏离

### 任务 34：修复聚焦拖拽锁死 (Bug-聚焦锁死)
- **涉及文件**：index.html（controls段 focusPlanetByIndex + updateControls）
- **根因**：focusPlanetByIndex/focusOnObject/focusSun 在调用时计算静态 cameraPos（基于聚焦时刻的星球位置），存入 focusAnimation。updateControls 的 fly-to 每帧将 camera.position lerp 向这个静态位置。同时持续跟踪（第2440-2455行）实时 lerp camera.position 跟随星球运动。两者形成拉锯战：跟踪把相机移向行星当前位置，fly-to 又拉回旧的静态位置。行星持续运动导致 `distanceTo(focusAnimation.cameraPos) < 0.5` 判定永远不满足（旧位置越来越远），focusAnimation 永远不被清除，形成永久锁死。拖拽会被静态 fly-to 抵消，导致视角弹回。
- **目标**：任意切换聚焦不锁死，聚焦后可正常拖拽旋转视角
- **修复方案**：
  - 核心思路：消除 fly-to 与持续跟踪的拉锯。采用两种方案之一：
    - 方案A（推荐）：取消静态 fly-to，改为纯持续跟踪模式。聚焦时直接设置 controls.target 为星球位置，camera.position 保持 offset，靠跟踪 lerp 自然拉近。添加时间衰减的 lerp 速度，初始帧速度较快实现"swoop-in"效果。
    - 方案B：fly-to 使用动态目标——每帧重新从星球 getWorldPosition 计算 cameraPos，而非使用静态值。确保 distanceTo 判定在行星移动后仍可达。
  - focusAnimation 添加最大生命周期保护（如 2 秒强制清除），防止任何残留
  - 用户拖拽时（检测到鼠标交互）立即清除 focusAnimation，放弃 fly-to 直接交给持续跟踪
- **验收标准**：
  - 快速连续切换聚焦不同行星（1→5→3→8）不发生锁死
  - 聚焦后拖拽旋转视角不被弹回
  - 聚焦后可自由缩放、旋转、平移
  - 高倍速（5x）下聚焦不丢失目标

### 任务 35：修复气态巨行星温度显示 (Bug-温度文字)
- **涉及文件**：index.html（ui段 extraPlanetInfo 数据）
- **根因**：木星/土星/天王星/海王星的 temperature 字段使用 "云顶约 -XXX°C" 格式（如 "云顶约 -145°C"），其中"云顶约"三字在极小字体下容易误读为"云预约"（cloud booking），用户不理解其含义。且与岩石行星使用的 "约 462°C（平均）"、"°C ~ °C" 格式不一致。
- **目标**：温度显示清晰易懂，无歧义
- **修复方案**：
  - 统一所有行星温度格式为：`约 -XXX°C（云顶）` —— 将"云顶"移到括号中作为补充说明
  - 具体修改：
    - jupiter: `'云顶约 -145°C'` → `'约 -145°C（云顶）'`
    - saturn: `'云顶约 -178°C'` → `'约 -178°C（云顶）'`
    - uranus: `'云顶约 -224°C'` → `'约 -224°C（云顶）'`
    - neptune: `'云顶约 -218°C'` → `'约 -218°C（云顶）'`
  - 岩石行星保持不变（格式已足够清晰）
- **验收标准**：
  - 木星/土星/天王星/海王星温度显示为 "约 -XXX°C（云顶）"
  - 文字无歧义，用户能理解"云顶"指云层顶部温度
  - 所有行星温度格式风格统一

---

## 第7轮迭代：2个Bug修复

### 任务 36：日期显示与地球自转速度匹配 (Bug-日期自转)
- **涉及文件**：index.html（主代码段 animate 函数，约3170行）
- **根因**：日期乘数 145.4 是按地球公转校准的（orbitSpeed=2.5 → 2π/2.5≈2.513s一圈，365.25/2.513≈145.4 天/秒），但地球自转速度 rotationSpeed=2.0 rad/s，自转一圈仅需 2π/2.0≈3.14 秒，此间日期已推进 3.14×145.4≈457 天。用户期望自转一圈=1天，而非公转一圈=1年。
- **目标**：地球自转一圈≈日期前进1天
- **修复方案**：
  - 将日期乘数从 145.4 改为 2.0/(2π) ≈ 0.3183（即 rotationSpeed/(2π)，使自转一圈恰好=1天）
  - 更新注释说明乘数含义
  - 地球公转一圈将显示约 0.8 天（因为 orbitSpeed=2.5 略快于 rotationSpeed=2.0），此为可接受的艺术取舍
- **验收标准**：
  - 1x 速度下，观察地球自转一圈（约3秒），左上角日期约前进1天
  - 暂停时日期停止推进
  - 日期格式保持 YYYY-MM-DD

### 任务 37：信息面板本地日期实时刷新 (Bug-本地日期冻结)
- **涉及文件**：index.html（ui段 updateUI 函数，约2940-2981行；showInfoForObject 函数，约2885-2894行）
- **根因**：showInfoForObject() 在点击行星时一次性计算 localDate 并写死进 innerHTML（第2897行），之后 updateUI() 每帧只处理 raycaster hover 和 label 缩放，不刷新已打开的信息面板内容。面板打开期间日期冻结在点击时刻。
- **目标**：信息面板打开期间，本地日期随 simulatedElapsedDays 实时更新
- **修复方案**：
  - showInfoForObject() 中，给本地日期的 `<p>` 元素添加 id（如 `id="info-localdate"`），方便后续精确更新
  - updateUI() 开头添加逻辑：检测 infoPanel 是否可见（`!infoPanel.classList.contains('hidden')` 且 display≠'none'）且 window.selectedPlanet 非空，则从 planetData 获取该行星 dayLength，重新计算 localDate，更新 `#info-localdate` 的 textContent（不重建整个面板，避免闪烁）
- **验收标准**：
  - 点击地球打开面板，本地日期每秒更新
  - 切换不同行星后面板本地日期各自按对应 dayLength 实时推进
  - 关闭面板后再打开，日期从当前 simulatedElapsedDays 重新计算
  - 面板其他内容（名称、类型、描述等）不受影响，无闪烁

---

## 第8轮迭代：轨道/自转周期真实比例

### 任务 38：行星轨道/自转周期真实比例缩放 (Fix-公转自转比例)
- **涉及文件**：index.html（planetData 约1133-1190行）
- **根因**：地球 orbitSpeed=2.5 几乎等于 rotationSpeed=2.0，公转一圈约2.5秒≈自转一圈约3.1秒，完全不符合现实（应该 365 自转 = 1 公转）。其他行星虽按粗略递减赋值，但并无真实比例关系。
- **目标**：所有行星的公转周期和自转周期按真实天文比例缩放，以地球为统一基准
- **基准设定**：
  - 地球 rotationSpeed = 2.0（保持不变，视觉上自转一圈约 2π/2.0 ≈ 3.14 秒）对应 1 天
  - 地球 orbitSpeed = rotationSpeed / 365.25 = 2.0 / 365.25 ≈ 0.00547 rad/s（1 公转 ≈ 1148 秒 ≈ 19 分钟 @1x）
  - 日期乘数 = rotationSpeed/(2π) ≈ 0.3183 天/秒（来自任务 36，保持不变）
  - planetData 中的 dayLength 已为真实值（水星 58.6, 金星 243 等），保持不变
- **真实数据**：
  - 轨道周期（年）：水星 0.24 | 金星 0.615 | 地球 1.0 | 火星 1.88 | 木星 11.86 | 土星 29.46 | 天王星 84.01 | 海王星 164.8
  - 自转周期（天）：水星 58.6 | 金星 243 | 地球 1.0 | 火星 1.03 | 木星 0.414 | 土星 0.444 | 天王星 0.718 | 海王星 0.671
- **计算方法**：
  - orbitSpeed = Earth.orbitSpeed / 轨道周期比例（速度与周期成反比）
  - rotationSpeed = Earth.rotationSpeed / 自转周期比例（速度与周期成反比）
- **新 planetData 速度值**：
  - 水星：orbitSpeed 0.02281, rotationSpeed 0.03413
  - 金星：orbitSpeed 0.00890, rotationSpeed 0.00823
  - 地球：orbitSpeed 0.00547, rotationSpeed 2.0
  - 火星：orbitSpeed 0.00291, rotationSpeed 1.942
  - 木星：orbitSpeed 0.000462, rotationSpeed 4.831
  - 土星：orbitSpeed 0.000186, rotationSpeed 4.505
  - 天王星：orbitSpeed 0.0000652, rotationSpeed 2.786
  - 海王星：orbitSpeed 0.0000332, rotationSpeed 2.981
- **验收标准**：
  - 地球自转一圈约3秒，日期约推进1天
  - 1x 速度下地球公转一圈约19分钟，日期约推进365天
  - 所有行星公转/自转速度比例符合真实天文数据
  - 日期乘数 0.3183（rotationSpeed/2π）保持不变

---

## 第9轮迭代：3个Bug修复

### 任务 39：修复轨道环倾角与星球轨道不匹配 (Bug-轨道环倾斜)
- **涉及文件**：index.html（orbits段 initOrbits，约1318-1361行）
- **根因**：星球 pivot 通过 `pivot.rotation.x = tiltRad` 将轨道面绕 X 轴倾斜。而轨道环 torus 先 `rotation.x = -PI/2` 翻平到 XZ 平面，再 `rotation.z = tiltRad` —— 在 Three.js Euler XYZ 顺序下，-PI/2 绕 X 后局部 Z 轴已指向 -world Y，`rotation.z` 变为绕世界 Y 轴的水平旋转，并不会倾斜轨道平面。torus 始终平躺在 XZ 平面，与 pivot 倾斜后的轨道面不重合。
- **目标**：轨道环与星球实际轨道平面完全重合
- **修复方案**：
  - 将 `torus.rotation.z = tiltRad` 合并进 `torus.rotation.x`
  - 改为 `torus.rotation.x = -(Math.PI / 2 - tiltRad);`
  - 删除 `torus.rotation.z = tiltRad;` 行
- **验收标准**：
  - 任意轨道倾角（尤其水星 tilt=7.0, 天王星 tilt=6.0）的轨道环与星球运动轨迹完全重合
  - 地球（tilt=0）轨道环与星球仍在同一平面（无退化）
  - 暂停后侧视观察，星球球心始终在轨道环线上

### 任务 40：月球加载真实 2k_moon.jpg 纹理 (Bug-月球纹理)
- **涉及文件**：index.html（moons段 initMoons，约1923-1986行）
- **根因**：initMoons 仅使用 `textureBuilders` 中的程序化 Canvas 纹理函数，没有像 initPlanets 那样尝试加载真实纹理图片。`textures/2k_moon.jpg` 文件存在但从未被加载。
- **目标**：月球优先使用 `textures/2k_moon.jpg` 真实纹理，加载失败时回退到 Canvas 程序化纹理
- **修复方案**：
  - 在 moons 段新增 `moonTexturePaths` 映射（如 `{ luna: 'textures/2k_moon.jpg' }`）
  - 在 initMoons 中，材质先用 builder() 创建程序化 fallback，然后用 THREE.TextureLoader 尝试加载真实纹理
  - 加载成功后替换 material.map，设置 colorSpace = SRGBColorSpace
  - 加载失败时静默回退到已有 Canvas 纹理
- **验收标准**：
  - `textures/2k_moon.jpg` 存在时月球显示照片级纹理
  - 纹理文件缺失/加载失败时自动回退到程序化 Canvas 纹理
  - 不影响其他卫星的纹理创建逻辑

### 任务 41：修正地球 orbitSpeed 精度使公转周期精确匹配 365.25 天 (Bug-公转日期)
- **涉及文件**：index.html（planetData 段，约1151行）
- **根因**：T38 要求 Earth.orbitSpeed = rotationSpeed / 365.25 = 2.0 / 365.25 ≈ 0.0054757，但实际代码写入值为 0.0055。误差约 0.44%，导致地球公转一圈（2π/0.0055 ≈ 1142 秒）仅推进 1142 × 0.3183 ≈ 363.6 天，而非预期的 365.25 天。
- **实际代码验证**：
  - Line 1151: `orbitSpeed: 0.0055`（应为 0.0054757）
  - Line 3189: 日期乘数 `2.0 / (2 * Math.PI)` = 0.31831（正确，无需修改）
- **目标**：1x 速度下地球公转一圈日期精确推进约 365 天
- **修复方案**：将 planetData 中地球 orbitSpeed 从 `0.0055` 改为 `2.0 / 365.25`（约 0.0054757）
- **验收标准**：
  - 1x 速度下地球公转一圈（约 19 分钟），左上角日期从年初推进到年末
  - 与 T38 设定的精度要求一致（2.0/365.25）

---

## 第10轮迭代：Bug修复 + 4个新功能

### 任务 42：修复地球公转周期与日期显示不同步 (Bug-公转日期)
- **涉及文件**：index.html（主代码段 animate 函数，约3196-3211行；planetData段地球条目）
- **根因**：日期乘数 `2.0 / (2 * Math.PI)` 硬编码在 animate 循环中（第3203行），而地球 `orbitSpeed = 0.0054757` 在 planetData 中。两者虽数学上匹配（2π / 0.0054757 × 0.3183 = 365.24 天/圈），但 `simulatedElapsedDays` 通过独立的 `delta * timeScale * 0.3183` 累加，而非从地球 pivot 的实际轨道角度推导。这意味着：
  - 硬编码的 `2.0` 与 Earth 的 `rotationSpeed: 2.0` 是魔法耦合——改一个必须改另一个
  - 没有跨验证机制，一旦任一值被意外修改即产生偏差
  - 无法定位用户报告的"5倍速下4圈才一年"的确切代码缺陷（数学推导显示比例正确），但架构上存在脆弱性
- **目标**：消除 date accumulator 与 orbit angle 的双轨计算，改为从地球 pivot 实际旋转角度推导日期，本质性保证同步
- **修复方案**：
  - 记录地球 pivot 的初始 `rotation.y`（在 init 时保存 `window.earthInitAngle`）
  - animate 中：`completedOrbits = (earthPivot.rotation.y - earthInitAngle) / (2 * Math.PI)`
  - `window.simulatedElapsedDays = completedOrbits * 365.25`（直接以轨道周期 365.25 天为基准）
  - 移除独立的 `delta * timeScale * 0.3183` 累加
  - 若用户希望"自转一圈 = 1 天"的原有逻辑保留，则改为：`simulatedElapsedDays += delta * timeScale * (earthRotationSpeed / (2 * Math.PI))`（以 planetData 读取 rotationSpeed 替代硬编码 2.0）
- **验收标准**：
  - 任意倍速（0.1x, 1x, 5x, 100x）下，地球公转一圈日期严格推进 365 ± 1 天
  - 暂停时日期完全停止
  - 初始化时日期从起始日正确开始（2000-01-01 或真实当前日期）

### 任务 43：倍速范围扩展到100倍（默认0.1x）
- **涉及文件**：index.html（HTML speed-slider 第18行；主代码段 sliderToTimeScale/timeScaleToSlider 约3321-3335行；setupSpeedControl 约2944行；adjustSpeed 约3370-3392行）
- **目标**：最高倍速从 5x 扩展到 100x，默认倍速改为 0.1x
- **功能点**：
  - HTML slider: `max="5"` → `max="100"`, `step="0.1"` → `step="0.1"`（0.1~1.0 继续细粒度；1~100 阶梯扩大）, `value="1"` → `value="0.1"`
  - `sliderToTimeScale` 非线性映射重设计：
    - slider [0, 1] → timeScale = slider² (0 ~ 1.0x) — 慢速区保持精细
    - slider [1, 100] → timeScale = slider (1.0 ~ 100x) — 高速区线性
  - `timeScaleToSlider` 逆映射同步更新
  - `adjustSpeed` 函数：步长逻辑适配新范围（小加减 ±0.1 slider, 大加减 ±10 slider）
  - `savedTimeScale` 和 `window.timeScale` 初始值改为 0.1
- **验收标准**：
  - slider 拖到最右为 100x，显示 "100.00x"
  - slider=0.1 时显示约 0.01x（平方映射）
  - 加减按钮在 [0, 100] 范围内正常工作
  - 默认打开页面速度为 0.1x

### 任务 44：快捷倍速按钮（0.1x, 10x, 50x, 100x）
- **涉及文件**：index.html（speed-control div 约15-28行；主代码段按钮事件绑定 约3394-3397行）；css/style.css
- **目标**：在速度面板添加 4 个快捷倍速按钮，一键跳转到指定倍速
- **功能点**：
  - 按钮布局：在现有 4 个微调按钮（« ‹ › »）右侧或下方新增 `0.1x` `10x` `50x` `100x` 4 个快捷按钮
  - 点击后直接设置对应倍数：调用 `window.sliderToTimeScale` 的逆映射设置 slider 值，再更新 timeScale
  - 按钮样式与现有 `.speed-btn` 一致
  - 点击后若处于暂停状态则自动恢复播放
- **验收标准**：
  - 4 个按钮功能正常，点击后 slider、显示值、timeScale 三者同步
  - 样式与现有面板统一
  - 100x 点击后 slider 跳到 100，显示 "100.00x"
  - 暂停时点击任意快捷按钮恢复播放

### 任务 45：真实初始时间（当前日期+行星位置）
- **涉及文件**：index.html（planetData段 initPlanets 约1267-1269行；主代码段 animate 约3196-3211行）
- **目标**：页面加载时以电脑当前日期时间为准，计算各行星在真实轨道上的初始角度偏移
- **功能点**：
  - 基准日期：2000-01-01（J2000 纪元），作为轨道角度 0 的参考点
  - 计算当前日期到基准日期的天数差 `realElapsedDays`
  - 各行星初始轨道角度 = `2π × (realElapsedDays / 行星轨道周期天数) % (2π)`，其中轨道周期天数为真实值（水星88天、金星225天、地球365.25天等）
  - 替换 `pivot.rotation.y = Math.random() * Math.PI * 2` 为计算出的真实角度
  - `simulatedElapsedDays` 初始值设为 0（从真实当前日期开始计数，而非从 2000-01-01 开始）
  - 日期显示从当前真实日期开始，格式 "YYYY-MM-DD"
  - 注释说明 J2000 参考系
- **轨道周期基准（天）**：
  - 水星 87.97, 金星 224.70, 地球 365.25, 火星 686.98, 木星 4332.59, 土星 10759.22, 天王星 30688.50, 海王星 60182.00
- **验收标准**：
  - 打开页面后地球、各行星在轨道上的位置不同于之前的随机分布，反映当前真实相对位置
  - 日期显示为当前电脑日期
  - 日期随模拟推进（倍速加速即日期变化加快）
  - 卫星不需要真实位置（保持随机初始角度即可）

### 任务 46：宇宙背景增强（恒星+星团+星云+银河）
- **涉及文件**：index.html（stars段 约48-196行；主代码段 animate 约3213-3216行）
- **目标**：增强星空背景，添加多层次深空视觉效果
- **功能点**：
  - 使用 THREE.CubeTextureLoader 从网络加载 6 面 skybox/cubemap 纹理（银河背景），作为场景主背景
  - 若 cubemap 纹理加载失败 → 保持现有粒子星空，静默降级
  - 在现有 8000 颗粒子星空基础上，新增以下层次：
    - 远距暗淡星场（大量小星点，半径 600~900，无闪烁，营造深度感）——约 5000 颗
    - 亮星团/彩色星点（少量大尺寸彩色星星，模拟星团效果）——约 300 颗，带 sRGB 颜色
    - 模糊星云 sprite（使用 radial gradient Canvas，随机分布在天球上，模拟猎户座星云等效果）——约 10~15 个半透明 Sprite
  - 所有背景元素 rotate 跟随相机（可作为 scene.background 或独立 Group 随相机移动）
  - shader 保留现有闪烁逻辑，只应用于主要星场层
- **贴图资源**：优先使用免费 skybox 纹理（如 `textures/skybox/` 目录下的 px.jpg, nx.jpg, py.jpg, ny.jpg, pz.jpg, nz.jpg），可使用 WebFetch 从 opengameart.org 或 similar 获取指引
- **验收标准**：
  - 背景视觉层次丰富，有明显深度感和太空氛围
  - 银河/星云可见（如加载了 cubemap）
  - 不影响性能（帧率保持 30fps+）
  - 纹理加载失败时静默降级到现有星空

---

## 第11轮迭代：Bug修复 + 宇宙背景重做

### 任务 47：修复信息面板本地日期与主日期不匹配 (Bug-本地日期偏移)
- **涉及文件**：index.html（ui段 showInfoForObject 约3124-3133行 + updateUI 约3228-3235行；主代码段 animate 约3442行）
- **根因**：主日期显示（sim-time）使用 `window.startDate`（T45 设置为当前真实日期，约2026-05-25）加上 `simulatedElapsedDays` 计算。而信息面板的本地日期计算（`showInfoForObject` 第3129行 和 `updateUI` 第3231行）使用硬编码的 `new Date('2000-01-01T00:00:00')` 作为纪元基准，加上 `localDays * MS_PER_DAY`。由于 `simulatedElapsedDays` 初始为 0，主日期显示当前真实日期（e.g. 2026-05-25），但本地日期从 2000-01-01 起算，两者相差约 26 年。
- **目标**：信息面板的本地日期与左上角主日期基于同一纪元基准，保持一致
- **修复方案**：
  - 在 `showInfoForObject` 和 `updateUI` 两处本地日期计算中，将硬编码的 `new Date('2000-01-01T00:00:00')` 替换为 `window.startDate || new Date('2000-01-01T00:00:00')`
  - 即：`const epoch = window.startDate || new Date('2000-01-01T00:00:00'); const localDate = new Date(epoch.getTime() + localDays * MS_PER_DAY);`
  - 保证 `simStartDate`（主代码段第3442行）与本地日期 epoch 使用同一个 `window.startDate`
- **验收标准**：
  - 打开页面后，点击地球或任意行星，信息面板的本地日期与左上角主日期一致
  - 加速运行后，本地日期随主日期同步推进
  - 各行星本地日期推进速度与各自 dayLength 成反比（地球最快，金星最慢）
  - 太阳不显示本地日期（保持现状）

### 任务 48：宇宙背景重做 -- 真实星空全景天球 (Feature-背景增强)
- **涉及文件**：index.html（deep-space段 + 主代码段 animate；可能新增 textures/ 文件）
- **根因**：当前 T46 的 deep-space.js 模块（5000 远距星 + 300 亮星 + 13 星云 sprite）为全程序化生成，视觉效果单调，缺乏真实银河、星云、恒星分布的丰富性和深度感。
- **目标**：用真实天文摄影全景纹理实现高质量宇宙背景，替换或增强当前程序化背景
- **推荐方案：方案A -- Equirectangular 天球**
  - **原理**：创建超大球体（r≈900），使用 `MeshBasicMaterial` + `side: THREE.BackSide`，贴 equirectangular 投影的星空全景图。球体跟随相机位置移动（类似 deepSpaceGroup）
  - **优势**：单次下载、实现简单、球体天然覆盖全景；Three.js 原生支持，无需额外依赖
  - **替代方案**：方案C -- `CubeTextureLoader` 加载 6 面 cubemap 设置为 `scene.background`，分辨率更高但需要 6 个文件
- **纹理来源（推荐）**：
  - [ESO Milky Way Panorama (eso0932a)](https://www.eso.org/public/images/eso0932a/) -- 欧洲南方天文台发布的全天银河全景图，分辨率 6474×3237（equirectangular 投影），免费用于非商业用途，需署名。这是最著名的免费全天星空图。
  - [NASA/Goddard SVS](https://svs.gsfc.nasa.gov/) -- NASA 科学可视化工作室，提供 Tycho/2MASS 星图等空间纹理
  - [Solar System Scope Textures](https://www.solarsystemscope.com/textures/) -- 含 8K 星空背景，免费使用
- **实现要点**：
  - 球体半径 900，64×32 段，`renderOrder: -5`（确保在所有元素后面）
  - `MeshBasicMaterial`：不参与光照计算，始终等亮度（适合背景）
  - `side: THREE.BackSide`：从球体内部看纹理
  - animate 循环中：`skySphere.position.copy(camera.position)` 跟随相机
  - 纹理使用 `THREE.TextureLoader` 异步加载
  - `texture.colorSpace = THREE.SRGBColorSpace`
  - 纹理文件放置于 `textures/milkyway.jpg`
- **降级策略**：
  - 纹理加载失败 → 静默回退到当前 deep-space 程序化背景（保留现有 5000+300+13 结构）
  - 纹理加载中 → 先显示程序化背景，加载完成后平滑替换
  - 网速慢 → 程序化背景立即显示，纹理后台加载
- **与现有背景的关系**：
  - 天球纹理提供"宏观"银河/星云结构
  - 现有的 8000 颗闪烁近距星 + 5000 远距星 + 300 亮星团 + 13 星云 sprite 可作为"中景层"保留（在天球纹理上叠加，增加深度和动态闪烁感）
  - 建议保留 deep-space 的 5000 远距星和 300 亮星团（无闪烁的远层），因为它们在天球纹理之上能增加深度层次；8000 颗闪烁星和 13 星云 sprite 可根据视觉冲突情况酌情保留或移除
- **验收标准**：
  - 纹理存在时：旋转视角可看到真实的银河带、星云和恒星分布
  - 纹理缺失时：自动回退到程序化背景，无报错
  - 天球随相机移动保持在无限远处（无 parallax 错误）
  - 帧率保持 30fps+
  - 不影响场景内行星/卫星/轨道视觉效果
---

## 第12轮迭代：清理 + Bug修复 + 双击聚焦

### 任务 49：移除程序化星云/星团/远距星 (Cleanup-T46)
- **涉及文件**：index.html（deep-space段 约202-451行）
- **根因**：T46添加的程序化深空层次（5000远距暗星 LAYER 1 + 300亮星团 LAYER 2 + 13星云sprite LAYER 3）在T48的ESO银河全景天球已提供真实星空背景后不再需要，反而叠加在真实纹理上造成视觉冗余。
- **目标**：移除三个程序化深空层，保留ESO银河全景天球（LAYER 0）和原有的8000颗闪烁近距星（stars段），减少渲染负担。
- **修复方案**：
  - 移除 createSimpleDotTexture() 函数（仅被 LAYER 1 使用）
  - 移除 createBrightStarTexture() 函数（仅被 LAYER 2 使用）
  - 移除 createNebulaTexture() 函数（仅被 LAYER 3 使用）
  - 移除 randomSpherePoint() 工具函数（仅被 LAYER 1/2/3 使用）
  - 移除 LAYER 1 (341-365行)、LAYER 2 (367-404行)、LAYER 3 (406-442行) 三个IIFE块
  - 保留 LAYER 0 ESO银河天球、group/scene.add/window.deepSpaceGroup
  - 更新注释头说明和 console.log
- **验收标准**：
  - 三组程序化 Points/Sprite 对象不再创建
  - 无控制台报错（无未定义函数引用）
  - ESO银河全景天球正常显示，8000颗闪烁星正常闪烁
  - 帧率有轻微提升

### 任务 50：修复R键重置后视角锁死弹回 (Bug-R键)
- **涉及文件**：index.html（controls段 updateControls 约2693-2745行 + onKeyDown R键处理 2614-2620行）
- **根因**：R键重置使用静态fly-to（focusAnimation含cameraPos），updateControls中静态fly-to（2702-2710行）不检查isDragging标志。用户按R后拖曳视角时，fly-to持续将camera.position和controls.target拉回默认位置(0,30,60)/(0,0,0)，与用户的拖曳输入形成拉扯。而swoop-in生命周期检查（2713-2719行）只适用于无cameraPos的focusAnimation（行星聚焦），不适用于R键的静态fly-to。暂停后fly-to慢慢完成（distance<0.5），focusAnimation清除，视角才恢复自由——这就是"暂停再恢复后恢复正常"的原因。
- **目标**：R键重置后用户可立即自由拖曳视角，不被拉回默认位置
- **修复方案**：
  - 在updateControls的静态fly-to块（约2702行if条件内）添加isDragging检查
  - 当isDragging为true时立即清除focusAnimation，放弃fly-to，让OrbitControls接管
  - 行为与行星聚焦swoop-in一致：用户拖曳即取消动画
- **验收标准**：
  - 按R键→视角平滑飞向默认位置
  - 飞行动画期间拖曳鼠标→动画立即取消，视角停在拖曳位置，不弹回
  - 飞行动画完成后正常拖曳，无弹回
  - 行星聚焦（1-8键）拖曳取消行为不受影响

### 任务 51：双击星球聚焦 (Feature-双击)
- **涉及文件**：index.html（ui段 onClick/dblclick事件 + controls段 focusPlanetByIndex/focusSun + window上下文）
- **根因**：当前仅有点击显示信息面板，无双击聚焦功能。focusOnObject函数存在但为桩代码（未设置focusedPlanetName），无dblclick事件监听。
- **目标**：在星球/太阳上双击时自动聚焦到该天体（与点击后按F键或键盘1-8效果一致）
- **功能点**：
  - 添加 dblclick 事件监听器到window
  - 使用已有raycaster + mouse + clickableObjects检测双击目标
  - 双击太阳→调用 window.focusSun()
  - 双击行星→从planetData查找索引，调用 focusPlanetByIndex(idx)
  - 处理click/dblclick冲突：click延迟300ms执行，dblclick触发时取消待处理的click
  - 双击空白区域不触发任何操作
- **验收标准**：
  - 双击太阳→相机飞向太阳，信息面板显示太阳信息
  - 双击任意行星→相机飞向该行星，效果与键盘1-8一致
  - 双击空白区域不影响当前状态
  - 单击行为不变（信息面板正常显示）
  - 快速双击不触发两次单击面板闪烁

---

# 修复任务 -- 代码损坏恢复 (第13轮)

## 背景

经过一次意外修复后，index.html 的 JavaScript 代码整体回退到了 js/ 目录原始模块的快照状态（第0-5轮，T0-T12），而 HTML/CSS 层保留了第6-12轮新增的 UI 元素（max=100 slider、preset 按钮、sim-time 等）。结果：HTML 有的按钮没有 JS 逻辑，JS 功能停留在原始版本。

**修复策略**：补全缺失的代码，不重写整个文件。按代码段边界拆分任务，同段合并、异段并行。

**约束**：所有修复只改 `index.html` 一个文件。

**诊断依据**：`test-reports/bug-corruption-diagnosis.md`（22项缺失功能、16项详细分析）

---

## P0 阻塞性问题（不修复则核心功能完全不可用）

### 任务 52：日期时间系统重建 (Fix-日期)

- **涉及代码段**：main 段 animate 函数（第3077-3111行）+ HTML sim-time（第28行）+ main 段初始化（第3056行之前新增声明）
- **缺失项**（诊断 #1）：simulatedElapsedDays、startDate、日期累加逻辑、#sim-time 更新、J2000 纪元基准（T22/T25/T36/T42/T45 全部缺失）
- **修复方案**：
  1. 在 animate() 之前声明 `window.startDate = new Date()` 和 `window.simulatedElapsedDays = 0`
  2. 保存地球 pivot 初始角度 `window.earthInitAngle`
  3. animate() 中添加日期累加：从 planetData 读取地球 rotationSpeed，`dateMultiplier = rotationSpeed / (2*PI)`，`simulatedElapsedDays += delta * ts * dateMultiplier`，计算并格式化日期更新 `#sim-time`
  4. HTML 第28行 sim-time 初始值改为页面加载时 JS 动态设置
- **涉及行号**：第28行（HTML）、第3077-3111行（animate）、第3056行前（新增声明）
- **验收标准**：页面加载显示当前真实日期；1x 下日期每天推进约1天/秒；暂停时停止；格式 YYYY-MM-DD

### 任务 53：倍速控制系统重写 (Fix-倍速)

- **涉及代码段**：main 段底部速度控制（第3128-3172行，需完整替换）+ ui 段 setupSpeedControl（第2855-2860行）+ HTML speed-value（第27行）
- **缺失项**（诊断 #2, #16, #4）：两套速度控制冲突（ui段设 0.1，底部段重置 1.0）；无 sliderToTimeScale/timeScaleToSlider 非线性映射；8个按钮无事件绑定；speed-value 初始显示 "1.0x" 与实际不符；缺 togglePause() 和 isProgrammaticSliderChange 守护（T17/T19/T20/T24/T43/T44）
- **修复方案**：
  1. 删除底部旧速度控制代码块（第3128-3172行），替换为完整新实现
  2. 定义 `sliderToTimeScale(s)`：s [0,1] -> s^2; s [1,100] -> s
  3. 定义 `timeScaleToSlider(ts)`：逆映射
  4. 定义 `window.adjustSpeed(deltaSlider)`：大步进 +/-10，小步进 +/-0.1
  5. 定义 `window.togglePause()`：保存/恢复 controls.autoRotate，isProgrammaticSliderChange 守护
  6. 绑定4个步进按钮(<< / < / > / >>)和4个 preset 按钮事件
  7. slider input handler：守护标志检查 + timeScale<=0 自动暂停
  8. 初始化同步 speedValue.textContent 为实际 timeScale
  9. ui 段 setupSpeedControl 替换为使用 sliderToTimeScale
- **涉及行号**：第27行（HTML speed-value）、第2855-2860行（setupSpeedControl）、第3128-3172行（底部速度控制，完整替换）
- **验收标准**：slider=100 显示 "100.00x"；slider=0.1 显示 "0.01x"；8个按钮功能正常；暂停/播放正确切换；页面打开显示与 slider 一致

### 任务 54：控制段修复 -- 键盘映射 + 聚焦跟踪系统 (Fix-控制)

- **涉及代码段**：controls 段完整（第2257-2474行）：onKeyDown + focus* + updateControls + initControls
- **缺失项**（诊断 #5, #6, #13, #14, #15）：空格键=autoRotate 非 pause（T18）；无 A 键；聚焦静态坐标（T21）；fly-to 不 lerp target（T33）；切换不清旧动画锁死（T30）；无 isDragging（T34/T50）；无 swoop-in/生命周期；R 键无 isDragging；阈值 0.1 过严
- **修复方案**：
  1. onKeyDown：空格键 -> `window.togglePause()`；新增 A 键 -> autoRotate 切换
  2. focusPlanetByIndex/focusSun/focusOnObject：开头加 `focusAnimation = null`
  3. updateControls 重写为三层：静态 fly-to（含 isDragging 检查）、swoop-in（动态目标+生命周期 2s）、持续跟踪（focusedPlanetName 每帧 getWorldPosition）
  4. initControls：暴露 focusedPlanetName = null；添加 mousedown/mouseup isDragging 检测
  5. 距离阈值 0.1 -> 0.5
- **涉及行号**：第2257-2474行（controls 段完整）
- **验收标准**：空格暂停/播放；A 键 autoRotate；1-8 聚焦居中不丢失；快速切换不锁死；聚焦后可拖拽；R 键不弹回

---

## P1 核心功能（影响主要交互和视觉效果）

### 任务 55：行星轨道/自转速度真实比例 (Fix-行星速度)

- **涉及代码段**：planetData 段（第1136-1194行）
- **缺失项**（诊断 #7）：所有行星 orbitSpeed/rotationSpeed 为原始值，未应用 T38/T41 真实天文比例
- **修复方案**：更新 8 颗行星 speed 值为 T38 规定值（水星 0.02281/0.03413, 金星 0.00890/0.00823, 地球 2.0/365.25≈0.0054757/2.0, 火星 0.00291/1.942, 木星 0.000462/4.831, 土星 0.000186/4.505, 天王星 0.0000652/2.786, 海王星 0.0000332/2.981）；地球 orbitSpeed 用精确表达式；保持其他字段不变
- **涉及行号**：第1136-1194行（仅修改 speed 数值）
- **验收标准**：地球自转一圈约3秒（日期+1天）；1x 下公转一圈约19分钟（日期+365天）；全行星比例符合真实天文数据

### 任务 56：光照系统重做 (Fix-光照)

- **涉及代码段**：main 段 init 光照（第3039-3041行）+ sun 段光源（第397-406行）+ effects 段 toneMapping（第2995行附近）
- **缺失项**（诊断 #8）：无 HemisphereLight；AmbientLight 仍为 0x333333/0.5；sunLight intensity=120 无距离衰减；toneMappingExposure=0.8 旧值（T27/T28/T32）
- **修复方案**：
  1. main 段：新增 HemisphereLight(0x8899cc, 0x334466, 1.0)；AmbientLight 改为 0x999999/1.0
  2. sun 段：sunLight intensity 120->60, 加 decay:1.5；sunFill 30->15, 加 decay:1.5
  3. effects 段：toneMappingExposure 0.8->0.9
- **涉及行号**：第397-406行（sun 光源）、第2995行附近（toneMapping）、第3039-3044行（main 光照）
- **验收标准**：亮面细节清晰无过曝；暗面有足够亮度；近远行星均匀；卫星受益

### 任务 57：行星材质修复 (Fix-行星材质)

- **涉及代码段**：planets 段 initPlanets 材质创建（第1224-1250行附近）
- **缺失项**（诊断 #8）：行星使用 MeshStandardMaterial，缺 emissive/specular/shininess（T13/T28）
- **修复方案**：行星材质改为 MeshPhongMaterial({map, specular:0x111111, shininess:5, emissive:0x222222, emissiveIntensity:0.2})；太阳保持 MeshBasicMaterial
- **涉及行号**：第1224-1250行（planets 材质）
- **验收标准**：光照柔和无过曝；暗面有 emissive 补光；太阳不变

### 任务 58：卫星完整修复 -- 材质 + 自转 + 纹理 (Fix-卫星)

- **涉及代码段**：moons 段完整（第1546-1990行）：moonData + initMoons + animateMoons
- **缺失项**（诊断 #11, #12, #8）：moonData 无 rotationSpeed（T16）；animateMoons 不旋转 mesh（T16）；无 moonTexturePaths 和 TextureLoader（T40）；卫星 MeshStandardMaterial（T28）
- **修复方案**：
  1. moonData 添加 rotationSpeed：luna 1.0, io 1.5, europa 1.2, ganymede 0.8, callisto 0.6, titan 0.9
  2. initMoons：新增 moonTexturePaths = {luna:'textures/2k_moon.jpg'}；材质改为 MeshPhongMaterial(same params as T57)；TextureLoader 加载真实纹理，失败回退 Canvas
  3. animateMoons：加 `moon.mesh.rotation.y += moon.data.rotationSpeed * delta * ts;`
- **涉及行号**：第1546-1576行（moonData）、第1924-1960行（initMoons）、第1992-1999行（animateMoons）
- **验收标准**：卫星自转各不同；月球真实纹理；加载失败回退 Canvas；材质与行星一致

---

## P2 增强功能（改善视觉效果和数据准确性）

### 任务 59：太阳日冕透明度修复 (Fix-日冕)

- **涉及代码段**：sun 段 coronaLayers（第379-388行）
- **缺失项**（诊断 #10）：第1层 opacity 0.7 过高致中心大白点（T15）
- **修复方案**：第1层 inner opacity 0.7->0.2, scale 6.0->6.2；第2层 0.6->0.4
- **涉及行号**：第380-381行
- **验收标准**：任意角度无过亮白点；日冕层次自然

### 任务 60：轨道环倾角修复 (Fix-轨道倾角)

- **涉及代码段**：orbits 段 initOrbits（第1342-1347行）
- **缺失项**（诊断 #16）：`torus.rotation.z = tiltRad` 绕世界 Y 轴非倾斜轨道面（T39）
- **修复方案**：合并为 `torus.rotation.x = -(PI/2 - tiltRad)`；删除 rotation.z 行
- **涉及行号**：第1342-1347行
- **验收标准**：任意倾角下轨道环与星球轨迹重合

### 任务 61：土星环材质修复 (Fix-土星环)

- **涉及代码段**：rings 段 initSaturnRings C/B/A 三环材质（第1469/1491/1503行附近）
- **缺失项**（诊断 #9）：3个环用 MeshBasicMaterial 不受光照（T14）
- **修复方案**：三环 MeshBasicMaterial -> MeshStandardMaterial(roughness:0.6, metalness:0.1, emissive:0x111111, emissiveIntensity:0.15)；保留 side:DoubleSide, transparent, depthWrite:false
- **涉及行号**：第1469-1475（C环）、1491-1497（B环）、1503-1510（A环）
- **验收标准**：环亮度随太阳方向变化；明暗面分明；Cassini 缝隙清晰

### 任务 62：UI 段综合修复 -- 温度文字 + 本地日期 + 双击聚焦 (Fix-UI)

- **涉及代码段**：ui 段多处（第2476-2978行）：extraPlanetInfo + showInfoForObject + updateUI + 事件监听
- **缺失项**（诊断 #17, #18, #20）：温度文字 "云顶约" 未修正（T35）；showInfoForObject 无本地日期（T23/T26/T31/T37）；updateUI 不刷新本地日期（T37/T47）；无 dblclick（T51）
- **修复方案**：
  1. 温度文字：4处 "云顶约 -XXX°C" -> "约 -XXX°C（云顶）"
  2. showInfoForObject：行星面板 HTML 加本地日期行（id="info-localdate"），用 window.startDate + simulatedElapsedDays/dayLength 计算；太阳不显示
  3. updateUI：面板可见时实时刷新 #info-localdate textContent
  4. dblclick：添加 window dblclick 监听；raycaster 检测目标；双击太阳->focusSun()，行星->focusPlanetByIndex(idx)；click 延迟 300ms，dblclick 取消待处理 click
- **涉及行号**：第2532/2539/2546/2553行（温度）、第2787-2827行（showInfoForObject）、第2865-2906行（updateUI）、第2762行附近（onClick/dblclick）
- **验收标准**：温度格式统一；面板显示本地日期 YYYY-MM-DD 实时刷新；双击聚焦与键盘1-8一致；单击不变

### 任务 63：宇宙背景增强 -- ESO 银河全景天球 (Fix-背景)

- **涉及代码段**：新增 deep-space 段（约第2990行前，effects 段后 main 段前 ~150行）+ main 段 animate（第3077行后加1行）
- **缺失项**（诊断 #19）：无 ESO 银河天球、无多层星场（T46/T48/T49 全部缺失）
- **修复方案**：
  1. 新增 deep-space 段：LAYER 0 ESO 银河天球（r=900, MeshBasicMaterial+BackSide, TextureLoader 加载 textures/milkyway.jpg，失败静默回退）；LAYER 1 5000颗远距暗星（r 600~900 无闪烁）；LAYER 2 300颗亮星团（彩色大星点）；LAYER 3 10-15个星云 Sprite（radial gradient Canvas）；所有层入 deepSpaceGroup
  2. main 段 animate：`if (window.deepSpaceGroup) window.deepSpaceGroup.position.copy(camera.position);`
  3. 保留 stars 段 8000 颗闪烁星作为中景层
- **涉及行号**：第2990行前（新增 ~150行）、第3077行后（animate 加1行）
- **验收标准**：纹理存在时可见真实银河带；缺失自动回退无报错；天球无 parallax；帧率 30fps+；多层深度感

---

## 修复批次调度

| 批次 | 任务 | 优先级 | 理由 |
|------|------|--------|------|
| Batch 1 | 52, 53, 54 | P0 | 修改不同代码段（main animate / 底部 speed control / controls段），无共享区域，完全可并行 |
| Batch 2 | 55, 56, 57, 58 | P1 | 修改不同代码段（planetData / 光照main+sun / planets材质 / moons段），无共享区域，完全可并行 |
| Batch 3 | 59, 60, 61, 62, 63 | P2 | 修改不同代码段（sun日冕 / orbits / rings / ui段 / 新增deep-space段），无共享区域，完全可并行 |

---

## 第14轮迭代：2个Bug修复

### 任务 64：修复双击聚焦 — 移除click延迟 + 非递归raycaster (Bug-双击聚焦)

- **涉及文件**：index.html（ui段 onClick / onDblClick）
- **根因**：
  - Bug 1A：onClick 的 300ms 延迟（约第3038行）短于浏览器默认双击窗口（~500ms），导致单击事件在双击触发前先执行，信息面板闪现后又被聚焦动画覆盖，用户体验混乱。
  - Bug 1B：onDblClick 的 raycaster 使用递归模式 `intersectObjects(clickable, true)`（约第3073行），对有子 mesh 的行星（如土星 mesh 下含 A/B/C 三层光环 mesh），raycaster 命中光环 mesh 后 name 不匹配 planetData，聚焦静默失败。
- **目标**：双击行星/太阳立即聚焦，无单击干扰；所有行星（含土星）双击聚焦正常
- **修复方案**：
  - 移除 onClick 的 300ms setTimeout 延迟，改用浏览器原生 `event.detail` 属性：在 click 事件中检查 `e.detail`（dblclick 的 click 事件 `e.detail=2`），仅当 `e.detail === 1` 时执行单击逻辑。
  - onDblClick 中 raycaster 改用 `intersectObjects(clickable, false)`（非递归模式），直接使用 clickableObjects 的第一层对象进行命中检测。
  - 若需兼容单击后仍然显示信息面板的场景，可在 click 非 `e.detail=2` 分支中直接执行（无延迟）。
- **验收标准**：
  - 双击太阳/任意行星 → 相机立即飞向目标，无信息面板闪现
  - 双击土星 → 正常聚焦（不再因命中光环 mesh 静默失败）
  - 单击行星 → 信息面板正常弹出
  - 双击空白区域 → 不触发任何操作
  - 快速连续双击不同行星 → 切换正常

### 任务 65：修复100x倍速黑屏 — clamp持续跟踪lerp t值 (Bug-100x黑屏)

- **涉及文件**：index.html（controls段 updateControls Layer 2 持续跟踪，约第2674行）
- **根因**：`updateControls` Layer 2 持续跟踪代码中 `controls.target.lerp(worldPos, 5.0 * delta * ts)` 未对 lerp t 值做 clamp。100x 倍速下 `t = 5.0 * 0.016 * 100 = 8.0`，远超 `[0, 1]` 合法范围。Three.js `Vector3.lerp` 不内部 clamp t，导致 `controls.target` 一帧内 overshoot 到远超远裁剪面（1000 单位）之外，所有场景内容被裁剪，屏幕全黑。
- **目标**：任意倍速（0~100x）下连续跟踪正常，相机不飞出场景
- **修复方案**：
  - 在 `controls.target.lerp(worldPos, 5.0 * delta * ts)` 中将 t 值 clamp 到 `[0, 1]`：
    - `const t = Math.min(5.0 * delta * ts, 1.0);`
    - `controls.target.lerp(worldPos, t);`
  - 同时检查 Layer 2 中 `camera.position.copy(controls.target).add(offset)` 后 camera.position 距原点距离是否超出 far clipping plane（1000），若超出则重置到安全范围（防御性保护）。
- **验收标准**：
  - 0.1x ~ 100x 全倍速范围内，聚焦行星后屏幕不黑
  - 100x 下 camera 始终在场景有效范围内（<1000 单位）
  - 低倍速（0.1x~1x）下跟踪行为不变
  - Layer 1 飞行动画（已安全 clamp）不受影响

---

## 第15轮迭代：3个Bug修复

### 任务 66：修复双击聚焦被 _isDragging 竞态吃掉 (Fix-双击聚焦)

- **涉及文件**：index.html（ui段 onDblClick）
- **根因**：onDblClick 触发 focusPlanetByIndex 设置 focusAnimation 后，下一个动画帧 updateControls 检测到 _isDragging 仍为 true（mousedown 设置的 setTimeout 200ms 尚未到期），立即将 focusAnimation 置为 null。飞行动画在第一帧就被丢弃，Layer 2 持续跟踪的极小 lerp 因子导致相机几乎不动，用户感知为"双击完全不工作"。此竞态从 T50 引入 _isDragging 检查时已存在。
- **目标**：双击聚焦功能正常工作，飞行动画不被 _isDragging 吃掉
- **修复方案**：
  - 在 onDblClick 函数中，调用 focusPlanetByIndex/focusSun 后立即清除 _isDragging 标志：`window._isDragging = false;`
  - 这确保 updateControls 不会在第一帧将 focusAnimation 置 null
- **验收标准**：
  - 双击任意行星 → 相机平滑飞向目标，飞行动画正常执行
  - 双击太阳 → 相机飞向太阳
  - 双击后行星在画面中央
  - 不受双击间隔影响（快速/慢速双击均正常）

### 任务 67：移除程序化星云/星团/远距星 (Cleanup-深空)

- **涉及文件**：index.html（deep-space段）
- **根因**：T49 计划标记为已完成，但实际代码未执行移除操作。LAYER 1（5000远距暗星）、LAYER 2（300亮星团）、LAYER 3（13星云sprite）及4个辅助函数（randomSpherePoint, createSimpleDotTexture, createBrightStarTexture, createNebulaTexture）原封不动保留。这些程序化层在 LAYER 0 ESO 银河天球已提供真实星空背景后造成视觉冗余。
- **目标**：移除三层程序化深空背景和4个辅助函数，仅保留 LAYER 0 ESO 银河天球和 deepSpaceGroup
- **修复方案**：
  - 删除 randomSpherePoint() 函数
  - 删除 createSimpleDotTexture() 函数
  - 删除 createBrightStarTexture() 函数
  - 删除 createNebulaTexture() 函数
  - 删除 LAYER 1 dimStars 创建代码块
  - 删除 LAYER 2 brightStars 创建代码块
  - 删除 LAYER 3 nebulae 创建代码块
  - 保留 LAYER 0 ESO 银河天球、deepSpaceGroup 创建/添加/导出
  - 更新头注释
- **验收标准**：
  - 三组程序化 Points/Sprite 对象不再创建
  - 无控制台报错（无未定义函数引用）
  - ESO 银河全景天球正常显示
  - 8000 颗闪烁星（stars段）正常闪烁
  - 帧率有轻微提升

### 任务 68：行星信息面板显示 "1天 = X地球日" (Fix-dayLength显示)

- **涉及文件**：index.html（ui段 showInfoForObject + updateUI）
- **根因**：dayLength 变量在 showInfoForObject 和 updateUI 中都被正确计算（`2.0 / rotationSpeed`），但仅用于推导 localDays，从未拼接到输出的 HTML/TextContent 字符串中。用户无法知道该行星一天相当于多少地球日。
- **目标**：在信息面板本地日期后追加 "(1天=X地球日)" 说明
- **修复方案**：
  - showInfoForObject 中：本地日期行 HTML 改为 `本地日期 YYYY-MM-DD  ·  1天 = X.X 地球日` 格式，dayLength 保留 1 位小数
  - updateUI 中：本地日期 textContent 同步追加 dayLength 说明
  - 太阳不显示 dayLength（太阳无自转周期概念）
- **验收标准**：
  - 选中任意行星后，信息面板本地日期行显示 "1天 = X.X 地球日"
  - 各行星 dayLength 正确：水星 58.6, 金星 243.0, 地球 1.0, 火星 1.0, 木星 0.4, 土星 0.4, 天王星 0.7, 海王星 0.7
  - 本地日期实时刷新时 dayLength 文字同步保留
  - 太阳信息面板不显示 dayLength

---

# 第16轮：index.html 修复同步回 js/ 源文件

## 背景

index.html 经过第6-15轮迭代，JavaScript 代码包含所有修复（T52-T68）。但 js/ 目录下的 ES 模块源文件仍停留在第0-5轮原始版本（T0-T12 基线）。bundle.py 曾从 js/ 重新打包，覆盖了已修复版 index.html。为防止再次发生，需将 index.html 中的所有修复同步回 js/ 源文件。

## 同步原则

- js/ 文件使用 `import * as THREE from 'three'` 和 `export function`，index.html 是 IIFE + window 全局变量
- 同步时保留 js/ 文件的 ES 模块结构（import/export 声明不动），只改逻辑/数据
- 每个 js/ 文件一个任务，所有文件不同，可完全并行

## 无需同步的文件

- **stars.js** — index.html 中的 stars 段与 js/ 版本完全一致（8000 星、相同 ShaderMaterial）
- **effects.js** — index.html 中的 effects 段与 js/ 版本完全一致（asteroid belt innerRadius=26/outerRadius=33、bloom、atmosphere、clouds）

---

### 任务 69：planets.js 同步 — 行星速度 + 材质 (Sync-planets)

- **源**：index.html 第1136-1193行（planetData）、第1225-1231行（材质）
- **目标文件**：js/planets.js
- **差异项**：
  1. **planetData orbitSpeed/rotationSpeed**（T38/T41/T55）：js/ 为原始值（水星 4.0/0.5, 地球 2.5/2.0 等），index.html 为真实天文比例值（水星 0.02281/0.03413, 地球 2.0/365.25/2.0 等）
  2. **行星材质**（T57）：js/ 使用 `MeshStandardMaterial({map, roughness:0.8, metalness:0.1})`，index.html 使用 `MeshPhongMaterial({map, specular:0x111111, shininess:5, emissive:0x222222, emissiveIntensity:0.2})`
- **修复方案**：
  1. 将 js/planets.js 第662-719行 planetData 的 orbitSpeed/rotationSpeed 替换为 index.html 的精确值
  2. 将 js/planets.js 第751行材质创建改为 MeshPhongMaterial（保留太阳 MeshBasicMaterial 不动）
- **不动**：import/export 声明、纹理函数、initPlanets 结构、animatePlanets 逻辑
- **验收标准**：地球自转一圈约3秒（日期+1天）；1x下公转约19分钟；行星材质光照柔和无过曝

### 任务 70：sun.js 同步 — 日冕透明度 + 光源参数 (Sync-sun)

- **源**：index.html 第380-388行（coronaLayers）、第397-406行（PointLights）
- **目标文件**：js/sun.js
- **差异项**：
  1. **日冕第1层**（T59）：js/ 为 scale:6.0 / inner opacity:0.7，index.html 为 scale:6.2 / inner opacity:0.2（消除中心大白点）
  2. **日冕第2层**（T59）：js/ 为 inner opacity:0.6，index.html 为 0.4
  3. **sunLight**（T56）：js/ 为 intensity:120 / decay:1，index.html 为 intensity:60 / decay:1.5
  4. **sunFill**（T56）：js/ 为 intensity:30，index.html 为 intensity:15
- **修复方案**：
  1. coronaLayers 数组第1层 scale 6.0→6.2, inner opacity 0.7→0.2
  2. 第2层 inner opacity 0.6→0.4
  3. sunLight intensity 120→60, decay 1→1.5
  4. sunFill intensity 30→15, decay 1.5 保持不变
- **不动**：import/export、太阳纹理函数、粒子系统、日冕第3-7层
- **验收标准**：太阳无中心白点；光源距离衰减自然；近远行星光照合理

### 任务 71：moons.js 同步 — 自转 + 纹理 + 材质 (Sync-moons)

- **源**：index.html 第1568-1578行（moonData）、第1938-1980行（initMoons）、第2022-2034行（animateMoons）
- **目标文件**：js/moons.js
- **差异项**：
  1. **moonData 缺 rotationSpeed**（T58/T16）：js/ 无 rotationSpeed 字段，index.html 每条有 rotationSpeed（luna:1.0, io:1.5, europa:1.2, ganymede:0.8, callisto:0.6, titan:0.9）
  2. **moonTexturePaths + TextureLoader**（T58/T40）：js/ 仅有 Canvas fallback，无真实纹理加载；index.html 有 moonTexturePaths = {luna:'textures/2k_moon.jpg'} 及 loader 逻辑
  3. **卫星材质**（T58/T28）：js/ 使用 MeshStandardMaterial，index.html 使用 MeshPhongMaterial（与 T69 行星材质一致）
  4. **animateMoons 缺自转**（T58/T16）：js/ 仅旋转 pivot（公转），index.html 同时旋转 mesh.rotation.y
- **修复方案**：
  1. moonData 每条添加 rotationSpeed 字段
  2. initMoons 中添加 moonTexturePaths 映射和 THREE.TextureLoader 加载逻辑（失败静默回退）
  3. 材质改为 `MeshPhongMaterial({map, specular:0x111111, shininess:5, emissive:0x222222, emissiveIntensity:0.2})`
  4. animateMoons 中添加 `moon.mesh.rotation.y += moon.data.rotationSpeed * delta * ts`
- **不动**：import/export、纹理生成函数、轨道逻辑
- **验收标准**：卫星自转各不同；月球真实纹理；加载失败回退 Canvas；材质与行星一致

### 任务 72：orbits.js 同步 — 轨道环倾角修复 (Sync-orbits)

- **源**：index.html 第1344-1347行（torus.rotation）
- **目标文件**：js/orbits.js
- **差异项**（T60/T39）：js/ 使用 `torus.rotation.x = -PI/2; torus.rotation.z = tiltRad`（两行分离，z 旋转在 Three.js Euler XYZ 顺序下变为绕世界 Y 轴水平旋转，不倾斜轨道面）；index.html 合并为 `torus.rotation.x = -(PI/2 - tiltRad)`（一行，正确倾斜）
- **修复方案**：将 js/orbits.js 第35-39行的两行旋转替换为一行 `torus.rotation.x = -(Math.PI / 2 - tiltRad);`，删除 rotation.z 行
- **不动**：import/export、TorusGeometry 参数、其他逻辑
- **验收标准**：水星(tilt 7.0)、天王星(tilt 6.0)轨道环与星球运动轨迹重合

### 任务 73：rings.js 同步 — 土星环材质 (Sync-rings)

- **源**：index.html 第1469-1479行（C环）、第1495-1505行（B环）、第1521-1531行（A环）
- **目标文件**：js/rings.js
- **差异项**（T61/T14）：js/ 三环均使用 `MeshBasicMaterial`（不受光照），index.html 三环均使用 `MeshStandardMaterial({..., roughness:0.6, metalness:0.1, emissive:0x111111, emissiveIntensity:0.15})`（响应光照）
- **修复方案**：将 C/B/A 三环材质从 MeshBasicMaterial 改为 MeshStandardMaterial，添加 roughness/metalness/emissive/emissiveIntensity，保留 side:DoubleSide, transparent, depthWrite:false
- **不动**：import/export、纹理生成、ring group 结构
- **验收标准**：环亮度随太阳方向变化；Cassini 缝隙清晰

### 任务 74：controls.js 完全同步 (Sync-controls)

- **源**：index.html 第2337-2607行（完整 controls 段）
- **目标文件**：js/controls.js
- **差异项**（T54/T33/T34/T50/T65，累积所有 controls 修复）：
  1. **空格键映射**：js/ 为切换 autoRotate，index.html 为 `window.togglePause()`
  2. **A 键**：js/ 无，index.html 为切换 autoRotate
  3. **adjustTimeScale max**：js/ 为 5.0，index.html 为 100
  4. **focusPlanetByIndex**：js/ 不设 _focusedPlanetName，index.html 设 `window._focusedPlanetName = name`
  5. **focusOnObject**：js/ 不先清 focusAnimation，index.html 先 `focusAnimation = null`
  6. **R 键**：js/ 不清 _focusedPlanetName，index.html 清 `window._focusedPlanetName = null`
  7. **updateControls**：js/ 单层简单 lerp（无 isDragging、无连续跟踪、无 overshoot 保护），index.html 三层架构：
     - Layer 1: 静态 fly-to（R 键），含 `window._isDragging` 检查
     - Layer 2: 连续跟踪（focusedPlanetName 实时 getWorldPosition），含 `t = Math.min(5.0 * delta * ts, 1.0)` clamp + overshoot 距离保护
  8. **阈值**：js/ 为 0.1（过严），index.html 为 0.5
  9. **initControls**：js/ 无 _focusedPlanetName 和 mousedown/mouseup _isDragging 设置，index.html 有
  10. **focusSun**：js/ 不先清 focusAnimation/不设 _focusedPlanetName，index.html 都设
- **修复方案**：完整重写 controls.js 的逻辑部分（保留 import/export 声明和模块结构），使其行为与 index.html 一致
- **不动**：import/export 签名（`export function initControls()`, `export function updateControls(delta)`, `export function focusOnObject(worldPos, size)` 保持不变）
- **验收标准**：空格暂停/播放；A 键 autoRotate；1-8 聚焦居中不丢失；快速切换不锁死；聚焦后可拖拽；R 键不弹回；100x 不黑屏

### 任务 75：ui.js 同步 — 温度 + 本地日期 + 双击聚焦 (Sync-ui)

- **源**：index.html 第2661-2688行（温度）、第2990-3003行（local date）、第3038-3056行（updateUI refresh）、第2892-2950行（onClick/onDblClick）、第3152行（dblclick listener）
- **目标文件**：js/ui.js
- **差异项**：
  1. **温度文字**（T62/T35）：js/ 为 `'云顶约 -145°C'`，index.html 为 `'约 -145°C（云顶）'`（4处气态巨行星）
  2. **showInfoForObject 缺本地日期**（T62/T68）：js/ 不显示本地日期，index.html 追加 `<p id="info-localdate">` 含 YYYY-MM-DD + dayLength 说明
  3. **updateUI 缺本地日期刷新**（T62/T37/T47）：js/ 不刷新面板内容，index.html 检测面板可见时实时刷新 #info-localdate textContent
  4. **缺 dblclick 监听器**（T62/T64/T66）：js/ 无双击处理，index.html 有 onDblClick（非递归 raycaster、_isDragging=false、e.detail=2 防冲突）
  5. **onClick 缺双击检测**（T64）：js/ 无 e.detail 检查，index.html 检查 `event.detail === 2` 跳过单击
- **修复方案**：
  1. 修改 extraPlanetInfo 中 4 处温度文字格式
  2. showInfoForObject 中行星分支追加本地日期 HTML（与 index.html 逻辑一致）
  3. updateUI 开头添加面板可见时刷新 #info-localdate 的逻辑
  4. 添加 onDblClick 函数和 window dblclick 监听注册
  5. onClick 添加 `if (event.detail === 2) return;` 跳过双击
- **不动**：import/export、CSS2D 标签系统、raycaster hover 逻辑、setupSpeedControl、planetSelect 下拉框
- **验收标准**：温度格式统一；面板显示本地日期实时刷新；双击聚焦与键盘一致；单击不受影响

### 任务 76：main.js 同步 — 光照 + 日期系统 + 速度控制 + 深空集成 (Sync-main)

- **源**：index.html 第3259-3264行（光照）、第3301-3347行（日期+animate）、第3322-3324行（deep-space）、第3171-3508行（速度控制）
- **目标文件**：js/main.js
- **差异项**：
  1. **HemisphereLight**（T56）：js/ 无，index.html 有 `HemisphereLight(0x8899cc, 0x334466, 1.0)`
  2. **AmbientLight**（T56）：js/ 为 `(0x333333, 0.5)`，index.html 为 `(0x999999, 1.0)`
  3. **toneMappingExposure**（T56）：js/ 为 0.8，index.html 为 0.9
  4. **startDate + simulatedElapsedDays**（T52）：js/ 无，index.html 在 animate 前声明
  5. **日期累加 + sim-time 更新**（T52/T36/T42）：js/ animate 无日期逻辑，index.html 有完整日期系统（dateMultiplier 从 planetData 读取，累加 days，更新 #sim-time DOM）
  6. **deepSpaceGroup 相机跟随**（T63）：js/ animate 无，index.html 有 `deepSpaceGroup.position.copy(camera.position)`
  7. **initDeepSpace 调用**（T63）：js/ 无，index.html 有 `if (typeof window.initDeepSpace === 'function') window.initDeepSpace(scene)`
  8. **速度控制系统**（T53）：js/ 仅有简易版（slider 线性映射、简单 pause 切换），index.html 有完整版：sliderToTimeScale/timeScaleToSlider 非线性映射、togglePause（含 autoRotate 保存/恢复、isProgrammaticSliderChange 守护）、adjustSpeed、setSpeedPreset、4个步进按钮+4个预设按钮事件绑定
  9. **新模块导入**（T77）：js/ 无 deep-space 导入，需添加 `import { initDeepSpace } from './deep-space.js'`
- **修复方案**：
  1. 添加 HemisphereLight，更新 AmbientLight 参数
  2. 更新 toneMappingExposure
  3. 添加 startDate/simulatedElapsedDays 声明
  4. animate 中添加日期累加和 #sim-time 更新
  5. animate 中添加 deepSpaceGroup 相机跟随
  6. init 流程中添加 initDeepSpace(scene) 调用
  7. 替换速度控制为完整版（sliderToTimeScale、timeScaleToSlider、togglePause、adjustSpeed、setSpeedPreset、8个按钮绑定）
  8. import 列表添加 deep-space 模块
- **不动**：import 其他模块的声明（仅新增一行）、Three.js 导入、场景/相机/渲染器/后处理初始化
- **验收标准**：光照柔和均匀；日期实时更新；暂停冻结日期；速度控制完整功能；银河天球正常加载

### 任务 77：deep-space.js 新建 — ESO 银河全景天球模块 (Sync-deepspace)

- **源**：index.html 第2293-2334行（deep-space IIFE）
- **目标文件**：js/deep-space.js（新建）
- **内容**：
  - ESO 银河全景天球（r=900, SphereGeometry 64×32, MeshBasicMaterial + BackSide, renderOrder -5）
  - TextureLoader 加载 textures/milkyway.jpg，成功则替换 material.map，失败静默回退到 dark blue fallback
  - 所有对象放入 deepSpaceGroup
  - 导出 `initDeepSpace(scene)` 函数（scene.add(deepSpaceGroup) + window.deepSpaceGroup）
- **注意**：仅 LAYER 0（ESO 天球），不含 LAYER 1/2/3（程序化星场/星团/星云已在 T67 清理）
- **不动**：保持 ES 模块结构（import THREE, export function）
- **验收标准**：纹理存在时可见银河带；缺失自动回退无报错；天球无 parallax；帧率 30fps+

---

## 第16轮并行调度

| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 69, 70, 71, 72, 73, 74, 75, 76, 77 | 全部修改不同文件（planets/sun/moons/orbits/rings/controls/ui/main/deep-space），无共享代码区域，完全可并行 |

---

## 第17轮迭代：月球潮汐锁定 + 柯伊伯带 + 行星自转轴倾角

### 任务 78：全部卫星潮汐锁定 (Fix-卫星潮汐锁定)

- **涉及文件**：index.html（moons段 animateMoons + moonData）
- **涉及行号**：第1568-1578行（moonData rotationSpeed字段）、第2022-2034行（animateMoons）
- **根因**：当前所有6颗卫星（月球、木卫一、木卫二、木卫三、木卫四、土卫六）的自转速度(rotationSpeed)与公转速度(speed)不一致，导致动画中卫星呈现不同面朝向行星。太阳系中所有主要卫星都是潮汐锁定的（1:1自转-公转共振），即绕行星公转一圈的同时绕自身轴自转一圈，永远以同一面面向行星。
- **目标**：全部6颗卫星始终以同一面朝向各自行星（潮汐锁定效果）
- **修复方案**：
  - 在 animateMoons 中，所有卫星统一使用公转速度(speed)作为自转增量来源：`moon.mesh.rotation.y += moon.data.speed * delta * ts`（替换原来的 `moon.data.rotationSpeed`）。
  - moonData 中 rotationSpeed 字段保留不动（各卫星 rotationSpeed 值不同但代码不再读取，后续清理时可按需移除）。
  - 此改动使每颗卫星的自转角速度精确等于其绕行星的公转角速度，实现 1:1 潮汐锁定。
- **验收标准**：
  - 任意倍速下，月球始终以同一面朝向地球
  - 任意倍速下，木卫一/二/三/四始终以同一面朝向木星
  - 任意倍速下，土卫六始终以同一面朝向土星
  - 所有卫星公转行为不受影响（轨道、距离不变）
  - 卫星自转速度随 timeScale 正确缩放（暂停时完全停止）

### 任务 79：添加柯伊伯带 (Feature-柯伊伯带)

- **涉及文件**：index.html（effects段 新增 initKuiperBelt + updateEffects 新增旋转；main段 init 调用 + animate 循环 updateEffects 已有，无需改 animate 主循环）
- **涉及行号**：第2200-2288行（effects段，在此段内新增函数；updateEffects 在第2265行后追加旋转逻辑）；第3291行（main段 init，新增调用）
- **背景**：海王星轨道外存在柯伊伯带（Kuiper Belt），包含无数冰质小天体，比小行星带更远、更大、更稀疏。当前代码仅有小行星带（innerRadius=26, outerRadius=33, 约3000颗粒子）。
- **目标**：在海王星轨道（orbitRadius=76）外围添加柯伊伯带粒子环，增强太阳系外缘视觉效果
- **实现方案**（参考 initAsteroidBelt）：
  - 新增 `initKuiperBelt(scene)` 函数：
    - 粒子数量：5000~8000 颗（比小行星带多，因为范围更大）
    - 半径范围：innerRadius=80, outerRadius=120（海王星 orbitRadius=76，留 4 单位间隙）
    - 高度散布：heightSpread=4.0~6.0（比小行星带 1.2 更厚，柯伊伯带实际为较厚的盘状结构）
    - 粒子大小：0.03~0.15（略小于小行星带，模拟体积更小的冰质天体）
    - 颜色：偏冷色调 `0x8899cc` 或 `0xaabbdd`（模拟冰质天体反射阳光）
    - 材质：PointsMaterial + AdditiveBlending, depthWrite:false, 半透明
    - 可选用不同 sprite 纹理（偏蓝/白的径向渐变）以区别于小行星带的暖色调
    - renderOrder: -1（与小行星带一致，确保在行星后面渲染）
    - name: 'kuiperBelt'（便于 updateEffects 查找）
  - updateEffects 中添加柯伊伯带旋转：
    - `const kb = scene.getObjectByName('kuiperBelt'); if (kb) { kb.rotation.y += delta * 0.03 * ts; }`（比小行星带 0.08 更慢，模拟外围轨道角速度更小）
  - main段 init 中（第3291行后）添加 `initKuiperBelt(scene);` 调用
  - 导出 `window.initKuiperBelt = initKuiperBelt;`
- **验收标准**：
  - 海王星轨道外围可见稀疏的冰蓝色粒子环（80-120 半径范围）
  - 柯伊伯带包裹整个太阳系内圈结构，视觉上有明显的"外层边界"感
  - 柯伊伯带缓慢自转（比小行星带慢）
  - 暂停时停止旋转
  - 不影响已有小行星带、行星、轨道环的渲染和性能（帧率保持 30fps+）

### 任务 80：行星自转轴倾角 (Feature-行星自转轴倾角)

- **涉及文件**：index.html（planetData段 + planets段 initPlanets + rings段 initSaturnRings）
- **涉及行号**：第1136-1193行（planetData 添加 axialTilt 字段）、第1217-1284行（initPlanets 应用轴向倾斜）、第1536-1543行（rings段 ringGroup tilt 协调）
- **根因**：当前代码中 pivot.rotation.x = tiltRad 仅用于倾斜轨道面（公转轨道倾斜），行星 mesh 绕自身 Y 轴自转（mesh.rotation.y），但 mesh 本身没有任何轴向倾斜，所有行星的自转轴都垂直于轨道面，视觉上不真实。
- **目标**：各行星展示真实的自转轴倾角（黄赤交角），使自转轴不垂直于轨道面
- **真实轴向倾角数据**（相对轨道面法线）：
  - 水星 Mercury: ~0.03°（可近似为 0）
  - 金星 Venus: ~177.4°（倒转，接近完全翻转）
  - 地球 Earth: ~23.4°
  - 火星 Mars: ~25.2°
  - 木星 Jupiter: ~3.1°
  - 土星 Saturn: ~26.7°
  - 天王星 Uranus: ~97.8°（接近侧躺，几乎在轨道面内旋转）
  - 海王星 Neptune: ~28.3°
- **修复方案**：
  1. planetData 中为每个行星添加 `axialTilt` 字段（度数）：mercury 0, venus 177, earth 23.4, mars 25.2, jupiter 3.1, saturn 26.7, uranus 97.8, neptune 28.3
  2. initPlanets 中，在 `pivot.add(mesh)` 之前创建一个轴向倾斜组：
     ```javascript
     // Axial tilt group — tilts the rotation axis relative to orbit plane
     const tiltGroup = new THREE.Group();
     tiltGroup.name = data.name + '_tilt';
     tiltGroup.rotation.x = THREE.MathUtils.degToRad(data.axialTilt || 0);
     tiltGroup.add(mesh);
     pivot.add(tiltGroup);
     ```
     注意：使用 rotation.x 而非 rotation.z。因为 mesh 位于 (orbitRadius, 0, 0)，其局部坐标系的 X 轴指向切线方向，Z 轴指向原点。绕 X 轴旋转会使自转轴（Y 轴）在 YZ 平面内倾斜——这是黄赤交角的正确方向（轴向倾角在轨道面内指向或背离太阳）。
  3. 存储结构更新：`planets[data.name] = { pivot, mesh, tiltGroup }`，animatePlanets 中 mesh.rotation.y 自转代码不变（mesh 仍在 planets[name].mesh 中引用）。
  4. 土星环倾角协调：当前 ringGroup.rotation.x = -PI/2 + degToRad(26.7) 直接设置了环的总倾角。由于 mesh 现在已被 tiltGroup 倾斜了 26.7°，环作为 mesh 的子对象会继承此倾斜。若不加调整，环将被双倍倾斜（tiltGroup + ringGroup 各自贡献 26.7°）。**修复**：将 ringGroup.rotation.x 改为 `-Math.PI / 2`（仅翻平到 XZ 平面），让 tiltGroup 的 26.7° 倾斜自然地使环倾斜到正确角度。
- **验收标准**：
  - 地球：自转轴明显倾斜（约 23°），与轨道面不垂直
  - 天王星：自转轴接近水平（~98°），呈现出"侧躺着旋转"的视觉效果
  - 木星：自转轴接近垂直（仅 3°），几乎无可见倾斜
  - 土星：自转轴倾斜 26.7°，土星环与行星自转轴倾斜一致（环在行星赤道面内）
  - 金星：接近完全倒转（177°），自转方向实际为反向
  - 所有行星公转轨道不受影响
  - 卫星系统不受影响（月球仍正常绕地球运转）
  - 土星环倾角视觉效果与修改前一致（环倾斜角度不变）

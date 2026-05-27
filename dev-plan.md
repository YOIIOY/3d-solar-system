# 开发计划 — 太阳系 3D 动画

## 项目概述
使用 Three.js 构建画面精美、可交互、高细节的太阳系 3D 动画。

## 状态总览
| # | 任务 | 涉及文件 | 批次 | 状态 | 轮次 | 备注 |
|---|------|---------|------|------|------|------|
| 0 | 项目初始化 | index.html, css/, js/main.js | - | ✅ | 1 | |
| 1 | 星空背景 + 太阳 | js/stars.js, js/sun.js | 1 | ✅ | 1 | |
| 2 | 八大行星 + 轨道 | js/planets.js, js/orbits.js | 2 | ✅ | 1 | |
| 3 | 土星环 + 卫星 | js/rings.js, js/moons.js | 3 | ✅ | 1 | |
| 4 | 相机交互 + UI | js/controls.js, js/ui.js, css/ | 4 | ✅ | 1 | |
| 5 | 后期美化与优化 | js/effects.js, js/main.js | 5 | ✅ | 1 | |
| 6 | Fix-2: 调整外行星轨道间距 | js/planets.js, js/effects.js | 1 | ✅ | 2 | 土星42→50,天王星52→64,海王星60→76 |
| 7 | Fix-1: 降低光照强度 | js/sun.js, js/main.js | 2 | ✅ | 1 | intensity 300→120, 80→30, exposure 1.0→0.8 |
| 8 | Fix-3: 速度支持暂停 | js/controls.js, index.html | 2 | ✅ | 2 | min→0 + ||→?? 修复 |
| 9 | Feature-2: 星球聚焦UI | index.html, css/, js/ui.js, js/controls.js | 1 | ✅ | 2 | 下拉框+聚焦按钮+bundle同步 |
| 10 | Feature-1: 暂停/播放按钮 | index.html, css/, js/main.js | 2 | ✅ | 2 | 暂停记忆速度+自动解除 |
| 11 | Feature-3: 真实纹理贴图 | js/planets.js, textures/ | 3 | ✅ | 1 | 10个2k纹理+Canvas fallback |
| 12 | Feature-4: 太阳增强 | js/sun.js | 3 | ✅ | 1 | 7层日冕+1500粒子+2048纹理 |
| 13 | Bug-3: 行星光照修复 | index.html(sun段+主代码段+planets段) | 1 | ✅ | 3 | AmbientLight→0x444466/1.0, sunLight 120→80 |
| 14 | Bug-4: 土星环光照 | index.html(rings段) | 1 | ✅ | 3 | MeshBasic→MeshStandard, roughness 0.6 |
| 15 | Bug-6: 太阳中心光球 | index.html(sun段) | 1 | ✅ | 3 | 内层opacity 0.7→0.2, 渐变从透明开始 |
| 16 | Feature-3: 卫星自转 | index.html(moons段) | 1 | ✅ | 3 | moonData加rotationSpeed, animateMoons加mesh.rotation |
| 17 | Bug-1: 暂停按钮修复 | index.html(主代码段+controls段) | 2 | ✅ | 3 | 守护标志+提取togglePause()，2轮通过 |
| 18 | Bug-2: 空格键暂停/播放 | index.html(controls段+主代码段) | 2 | ✅ | 3 | 空格→togglePause, A键→autoRotate |
| 19 | Bug-7: 最慢速度调整 | index.html(主代码段) | 2 | ✅ | 3 | 非线性映射slider²→0.01~1.0x |
| 20 | Feature-4: 速度加减按钮 | index.html(HTML+主代码段), css/style.css | 2 | ✅ | 3 | 4按钮«‹›», 小±0.1大±1.0 |
| 21 | Bug-5: 聚焦跟踪修复 | index.html(controls段) | 3 | ✅ | 3 | 每帧getWorldPosition, lerp×timeScale |
| 22 | Feature-1: 模拟日期显示 | index.html(HTML+主代码段), css/style.css | 3 | ✅ | 3 | 起始2000-01-01, 1x=1天/秒 |
| 23 | Feature-2: 行星本地时间 | index.html(ui段) | 3 | ✅ | 3 | 各行星日长, localDays=elapsedDays/dayLength |

## 第3轮并行调度
| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 13, 14, 15, 16 | 修改不同代码段(sun/rings/moons)，无共享区域，完全可并行 |
| Batch 2 | 17, 18, 19, 20 | 同文件不同区域，都涉及速度控制逻辑的改动 |
| Batch 3 | 21, 22, 23 | 依赖前两批的公共变量(togglePause, simulatedElapsedDays) |

| 24 | Fix: 暂停时冻结autoRotate | index.html(主代码段) | 1 | ✅ | 4 | togglePause保存/恢复autoRotate, slider到0自动暂停 |
| 25 | Fix: 日期标签+轨道校准 | index.html(主代码段+HTML) | 1 | ✅ | 4 | 地球标签+145.4乘数校准 |
| 26 | Fix: 本地时间改天数 | index.html(ui段) | 1 | ✅ | 4 | HH:MM→第N天 |
| 27 | Fix: 光照系统重做 | index.html(主代码段+sun段+planets段) | 1 | ✅ | 4 | HemisphereLight+Ambient↑+PointLight↓+emissive↑+exposure↑ |
| 28 | Fix: 光照改用Phong+强环境光 | index.html(planets段+moons段+主代码段) | 1 | ✅ | 5 | MeshStandard→MeshPhong, Ambient→2.0, SunLight→30 |
| 29 | Fix: 聚焦跟踪相机跟随 | index.html(controls段) | 1 | ✅ | 5 | 持续跟踪同步移动camera.position |
| 30 | Fix: 聚焦切换清除旧动画 | index.html(controls段) | 1 | ✅ | 5 | 重聚焦清除focusAnimation, 跟踪覆盖动画 |
| 31 | Fix: 本地日期改年月日 | index.html(ui段) | 1 | ✅ | 5 | 第N天→YYYY-MM-DD |
| 32 | 修复：光照过曝 | index.html(光照+材质+光源段) | 1 | ✅ | 1 | Bug修复 |
| 33 | 修复：聚焦居中 | index.html(controls段) | 1 | ✅ | 1 | Bug修复 |
| 34 | 修复：聚焦拖拽锁死 | index.html(controls段) | 2 | ✅ | 1 | Bug修复，依赖T33 |
| 35 | 修复：温度文字 | index.html(ui段) | 1 | ✅ | 1 | Bug修复 |
| 36 | 修复：日期显示与自转匹配 | index.html(主代码段 animate) | 1 | ✅ | 1 | 乘数145.4→0.3183(rotationSpeed/2π) |
| 37 | 修复：信息面板本地日期实时刷新 | index.html(ui段 updateUI+showInfoForObject) | 1 | ✅ | 1 | 每帧更新#info-localdate textContent |
| 38 | 行星轨道/自转周期真实比例缩放 | index.html(planetData段) | 1 | ✅ | 1 | 地球orbit:2.5→0.00547, rotation保持2.0; 各行星按真实比例 |

## 第6轮并行调度
| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 32, 33, 35 | 修改不同代码段（光照/controls/ui），无共享区域，完全可并行 |
| Batch 2 | 34 | 与T33同一代码区域（controls段 updateControls），需在T33完成后串行 |

## 第7轮并行调度
| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 36, 37 | 修改不同代码段（主代码段 animate vs ui段 updateUI），无共享区域，完全可并行 |

## 第8轮并行调度
| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 38 | 单任务：仅修改 planetData 速度值，无依赖其他任务 |

状态：⏳ 待办 | 🔄 进行中 | ✅ 完成 | ⚠️ 低质量通过

## 第9轮并行调度
| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 39, 40, 41 | 修改不同代码段（orbits段/moons段/planetData段），无共享区域，完全可并行 |

## 第10轮并行调度
| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 42, 43 | 修改不同代码段（animate时间计算 vs slider/HTML/速度映射），无共享区域，完全可并行 |
| Batch 2 | 44, 45, 46 | 44依赖T43的新slider范围; 45依赖T42的时间基准; 46独立视觉层。三者在不同代码区域，并行可行 |

状态：⏳ 待办 | 🔄 进行中 | ✅ 完成 | ⚠️ 低质量通过

## 第11轮并行调度
| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 47, 48 | 修改不同代码段（ui段 localDate 计算 vs deep-space段天球+主代码段 animate），无共享区域，完全可并行 |

| 39 | 修复：轨道环倾角与星球轨道不匹配 | index.html(orbits段 initOrbits) | 1 | ✅ | 1 | torus.rotation.z=tiltRad水平旋转变无倾角; 改为rotation.x合并tiltRad |
| 40 | 修复：月球加载真实2k_moon.jpg纹理 | index.html(moons段 initMoons) | 1 | ✅ | 1 | 新增moonTexturePaths+TextureLoader fallback |
| 41 | 修复：地球orbitSpeed精度(0.0055→0.0054757) | index.html(planetData段) | 1 | ✅ | 1 | 363.6天→365.25天每公转 |
| 42 | 修复：地球公转周期与日期显示同步 | index.html(主代码段 animate+planetData段) | 1 | ✅ | 1 | date accumulator 双轨改单轨：从地球orbit角度推导日期 |
| 43 | 倍速范围扩展到100倍(默认0.1x) | index.html(HTML slider+主代码段 speed control) | 1 | ✅ | 2 | slider max 5→100, 非线性映射重设计, 默认值1→0.1 |
| 44 | 快捷倍速按钮(0.1x/10x/50x/100x) | index.html(HTML+主代码段), css/style.css | 2 | ✅ | 1 | 一键跳转指定倍速, 依赖T43新范围 |
| 45 | 真实初始时间(当前日期+行星位置) | index.html(planetData段 initPlanets+主代码段 animate) | 2 | ✅ | 1 | J2000参考系, 各行星真实轨道角度, 当前日期 |
| 46 | 宇宙背景增强(恒星+星团+星云+银河) | index.html(stars段+主代码段 animate) | 2 | ✅ | 1 | 多层星场+彩色星点+星云sprite |
| 47 | 修复：本地日期与主日期不匹配 | index.html(ui段 showInfoForObject + updateUI) | 1 | ✅ | 1 | 本地日期epoch硬编码2000-01-01 → window.startDate |
| 48 | 宇宙背景重做：真实星空全景天球 | index.html(deep-space段+主代码段 animate), textures/milkyway.jpg | 1 | ✅ | 1 | ESO银河全景天球+降级回退程序化背景 |

| 49 | 清理：移除程序化星云/星团/远距星 | index.html(deep-space段) | 1 | ✅ | 1 | 移除LAYER 1/2/3 + 4个辅助函数; 保留LAYER 0天球 |
| 50 | 修复：R键重置后视角锁死弹回 | index.html(controls段 updateControls) | 1 | ✅ | 1 | 静态fly-to添加isDragging检查; 已有修复确认有效 |
| 51 | 双击星球聚焦 | index.html(ui段+controls段) | 1 | ✅ | 1 | dblclick→raycaster检测→focusSun/focusPlanetByIndex |
| 52 | Fix: 日期时间系统重建 | index.html(main段animate+HTML sim-time) | 1 | ✅ | 13 | 1轮PASS 代码损坏恢复P0: simulatedElapsedDays, startDate, J2000, sim-time更新 |
| 53 | Fix: 倍速控制系统重写 | index.html(底部speed control+ui段setupSpeed) | 1 | ✅ | 13 | 2轮PASS 代码损坏恢复P0: sliderToTimeScale, togglePause, 8按钮绑定, 初始值修复 |
| 54 | Fix: 控制段修复(键盘+聚焦跟踪) | index.html(controls段) | 1 | ✅ | 13 | 2轮PASS 代码损坏恢复P0: 空格→pause, A键autoRotate, 聚焦三层逻辑, isDragging |
| 55 | Fix: 行星轨道/自转速度真实比例 | index.html(planetData段) | 2 | ✅ | 13 | 1轮PASS 代码损坏恢复P1: 8行星orbitSpeed/rotationSpeed真实天文比例, Earth精度 |
| 56 | Fix: 光照系统重做 | index.html(main段光照+sun段光源+effects段) | 2 | ✅ | 13 | 1轮PASS 代码损坏恢复P1: HemisphereLight, AmbientLight↑, sunLight decay, exposure |
| 57 | Fix: 行星材质修复 | index.html(planets段材质) | 2 | ✅ | 13 | 1轮PASS 代码损坏恢复P1: MeshStandard→MeshPhongMaterial, emissive, specular |
| 58 | Fix: 卫星完整修复(材质+自转+纹理) | index.html(moons段) | 2 | ✅ | 13 | 1轮PASS 代码损坏恢复P1: rotationSpeed, animateMoons mesh, moonTexturePaths, Phong材质 |
| 59 | Fix: 太阳日冕透明度 | index.html(sun段coronaLayers) | 3 | ✅ | 13 | 1轮PASS 代码损坏恢复P2: 第1层opacity 0.7→0.2, 第2层0.6→0.4 |
| 60 | Fix: 轨道环倾角修复 | index.html(orbits段initOrbits) | 3 | ✅ | 13 | 1轮PASS 代码损坏恢复P2: torus.rotation合并tiltRad |
| 61 | Fix: 土星环材质修复 | index.html(rings段C/B/A三环) | 3 | ✅ | 13 | 1轮PASS 代码损坏恢复P2: MeshBasic→MeshStandardMaterial, roughness/metalness |
| 62 | Fix: UI综合修复(温度+本地日期+双击) | index.html(ui段) | 3 | ✅ | 13 | 1轮PASS 代码损坏恢复P2: 温度文字格式, 本地日期实时刷新, dblclick聚焦 |
| 63 | Fix: 宇宙背景增强(ESO银河天球) | index.html(新增deep-space段+main段animate) | 3 | ✅ | 13 | 2轮PASS 代码损坏恢复P2: ESO全景天球+3层深空星场+星云sprite |
| 64 | Fix: 双击聚焦 — 移除click延迟+非递归raycaster | index.html(ui段 onClick/onDblClick) | 1 | ⏳ | 14 | Bug修复: e.detail判断双击 + intersectObjects(clickable, false) |
| 65 | Fix: 100x倍速黑屏 — clamp持续跟踪lerp t值 | index.html(controls段 updateControls Layer 2) | 1 | ⏳ | 14 | Bug修复: t = Math.min(5.0 * delta * ts, 1.0) |
| 66 | Fix: 双击聚焦被_isDragging竞态吃掉 | index.html(ui段 onDblClick) | 1 | ⏳ | 15 | Bug修复: onDblClick中设window._isDragging=false打破竞态 |
| 67 | Fix: 移除程序化星云/星团/远距星 | index.html(deep-space段) | 1 | ⏳ | 15 | Cleanup: 删除LAYER 1/2/3 + 4个辅助函数, 保留LAYER 0天球 |
| 68 | Fix: 信息面板显示1天=X地球日 | index.html(ui段 showInfoForObject + updateUI) | 1 | ⏳ | 15 | Bug修复: 本地日期行追加dayLength说明文字 |

## 第12轮并行调度
| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 49, 50, 51 | 修改不同代码段（deep-space段 / controls段 / ui段），无共享区域，完全可并行 |

## 第13轮修复批次调度（代码损坏恢复）
| 批次 | 任务 | 优先级 | 理由 |
|------|------|--------|------|
| Batch 1 | 52, 53, 54 | P0 | 修改不同代码段（main animate / 底部 speed control / controls段），无共享区域，完全可并行 |
| Batch 2 | 55, 56, 57, 58 | P1 | 修改不同代码段（planetData / 光照 main+sun / planets材质 / moons段），无共享区域，完全可并行 |
| Batch 3 | 59, 60, 61, 62, 63 | P2 | 修改不同代码段（sun日冕 / orbits / rings / ui段 / 新增 deep-space段），无共享区域，完全可并行 |

## 第14轮修复批次调度（双击聚焦 + 100x黑屏）

| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 64, 65 | 修改不同代码段（ui段 onClick/onDblClick vs controls段 updateControls Layer 2），无共享区域，完全可并行 |

## 第15轮修复批次调度（双击聚焦竞态 + 深空清理 + dayLength显示）

| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 66, 67, 68 | 修改不同代码段（ui段 onDblClick / deep-space段 / ui段 showInfoForObject+updateUI），无共享区域，完全可并行 |

| 69 | Sync-planets: 行星速度+材质同步回js/planets.js | js/planets.js | 1 | ⏳ | 16 | planetData orbitSpeed/rotationSpeed真实值 + MeshPhongMaterial |
| 70 | Sync-sun: 日冕+光源同步回js/sun.js | js/sun.js | 1 | ⏳ | 16 | coronaLayers透明度 + sunLight/sunFill intensity+decay |
| 71 | Sync-moons: 卫星自转+纹理+材质同步回js/moons.js | js/moons.js | 1 | ⏳ | 16 | rotationSpeed + moonTexturePaths + MeshPhongMaterial + self-rotation |
| 72 | Sync-orbits: 轨道环倾角同步回js/orbits.js | js/orbits.js | 1 | ⏳ | 16 | torus.rotation合并tiltRad |
| 73 | Sync-rings: 土星环材质同步回js/rings.js | js/rings.js | 1 | ⏳ | 16 | C/B/A环MeshBasic→MeshStandardMaterial |
| 74 | Sync-controls: 控制段完全同步回js/controls.js | js/controls.js | 1 | ⏳ | 16 | 键盘+3层跟踪+isDragging+阈值+focusSun+100x clamp |
| 75 | Sync-ui: UI综合同步回js/ui.js | js/ui.js | 1 | ⏳ | 16 | 温度文字+本地日期刷新+dblclick+onClick e.detail |
| 76 | Sync-main: 主模块同步回js/main.js | js/main.js | 1 | ⏳ | 16 | 光照+日期系统+速度控制+深空集成+deep-space导入 |
| 77 | Sync-deepspace: 新建js/deep-space.js ESO银河天球模块 | js/deep-space.js（新） | 1 | ⏳ | 16 | LAYER 0 ESO全景天球, 不含LAYER 1/2/3 |
| 78 | Fix: 全部卫星潮汐锁定 | index.html(moons段 animateMoons + moonData) | 1 | ✅ | 17 | 全部6颗卫星自转增量改用speed(公转速度)，1:1潮汐锁定, 1轮PASS |
| 79 | Feature: 柯伊伯带 | index.html(effects段 initKuiperBelt + updateEffects + main段 init) | 1 | ✅ | 17 | 海王星外80-120半径, 5000-8000冰蓝粒子环, 1轮PASS |
| 80 | Feature: 行星自转轴倾角 | index.html(planetData段 + planets段 initPlanets + rings段 initSaturnRings) | 1 | ✅ | 17 | 8行星各加axialTilt字段, tiltGroup包裹mesh, 土星环倾角协调, 1轮PASS |

## 第16轮并行调度（index.html修复同步回js/源文件）

| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 69, 70, 71, 72, 73, 74, 75, 76, 77 | 全部修改不同文件（planets/sun/moons/orbits/rings/controls/ui/main/deep-space），无共享代码区域，完全可并行 |

## 第17轮并行调度（月球潮汐锁定 + 柯伊伯带 + 行星自转轴倾角）

| 批次 | 任务 | 理由 |
|------|------|------|
| Batch 1 | 78, 79, 80 | 修改不同代码段（moons段 animateMoons / effects段 initKuiperBelt+updateEffects / planets段 initPlanets+rings段倾角协调），无共享代码区域，完全可并行。T80 的 rings段调整仅改一行常数值，与 T78/T79 无冲突。 |

状态：⏳ 待办 | 🔄 进行中 | ✅ 完成 | ⚠️ 低质量通过

# 经验库 — 太阳系 3D 动画

## 1. 测试报告 PASS ≠ 实际可用

测试报告 5 轮审查全部 PASS，但项目实际运行黑屏。原因是所有测试都是**静态代码审查**（import/export 一致性、初始化顺序、语法检查），没有一帧是实际浏览器渲染。代码审查能发现结构问题，发现不了运行时问题。

**教训**：审查通过后必须做一次实际运行验证（打开浏览器看画面），不能只靠读代码。

## 2. ES modules 不支持 file:// 协议

Chromium 浏览器阻止 `file://` 协议下的 ES module 跨源加载。项目用了 `import`/`export` 拆分 10 个模块，双击 `index.html` 打开时所有本地模块导入失败，页面只剩静态 HTML。但通过 HTTP 服务器访问完全正常。

**教训**：如果项目需要"双击就能看"，要么把所有 JS 内联到一个文件，要么提供启动脚本（`start.bat`）起本地服务器。

## 3. HTML 默认显示值与 JS 初始状态不一致

slider `value="0.1"`、`window.timeScale = 0.1` 都已正确设置，但 `<span id="speed-value">1.0x</span>` 硬编码了错误的初始显示文本。JS 只在事件回调里更新 DOM 显示，没有在初始化时同步一次，导致页面打开后用户看到的显示与实际状态不一致。

**教训**：任何 JS 驱动的 DOM 显示元素，如果在 HTML 中有硬编码默认值，初始化时必须用 JS 显式同步一次（`elem.textContent = formatValue(initialValue)`）。不能依赖事件回调来首次设置显示值——初始化可能不触发事件。

## 4. 团队模式触发检查要在动手之前做

项目目录下存在 `dev-plan.md`，按 CLAUDE.md 规则应该走 Plan Agent → dev-agent → tester-agent 四角色流程。但接到 bug 报告后直接切入了"读代码→诊断→写代码"的直行模式，读到了 dev-plan.md 也只当项目文档，没有切换行为。

**教训**：收到任务后第一步是检查项目下有没有 dev-plan.md，决定工作模式，然后才看代码。

## 5. ES module 中 const 声明在 TDZ，不能跨段引用

在单文件 `<script type="module">` 中，所有代码共享同一个模块作用域。`const` 声明不会被 hoist 初始化——在声明行之前访问会抛 ReferenceError。当多个代码段（如 UI 段和底部 main 段）间存在依赖关系时，如果被依赖的变量声明在调用点之后，调用点会静默失败（或抛错但被忽略），导致出现"两套冲突代码"的假象——实际是前一段因 TDZ 失败，后一段用默认硬编码值覆盖。

**教训**：合并/重构代码段时，先将共享的 `const`/`let` 声明和工具函数移到所有使用点之前。`function` 声明可以 hoist，但 const/let 不行。修复"两套冲突代码"时，先检查是否真的是逻辑冲突，还是单纯的声明时序问题。

## 6. 用 setTimeout 区分单击/双击不如用 e.detail

通过 `setTimeout(fn, 300)` 延迟单击来给双击留窗口，这个模式有两个问题：(1) 延迟值与浏览器默认双击窗口 (~500ms) 不一致时，可能单击先于 dblclick 触发；(2) 300ms 的等待让用户感觉界面"迟钝"。浏览器原生在 dblclick 之前会触发两次 click，第二次的 `event.detail === 2`，直接用这个判断即可零延迟丢弃属于双击序列的 click。

**教训**：不要把浏览器已经提供的原生信息用自己的 timer 去模拟。需要区分单击/双击时，优先用 `e.detail` 属性而非 `setTimeout`。

## 7. Raycaster 递归模式可能命中子 mesh 导致名称匹配失败

`raycaster.intersectObjects(objects, true)` 会递归扫描场景树，返回的是实际被射线击中的子 mesh（如土星的光环 A/B/C ring mesh），而不是你 push 进 objects 列表的那个父 mesh。这使得后续基于 `obj.name` 来找行星名的逻辑静默失效（光环 mesh 的名字是 `saturn_C_ring`，不匹配任何 `planetData[i].name`）。

**教训**：当 hit-test 的目标是按名称精确匹配的外层对象时，使用 `intersectObjects(objects, false)` 非递归模式。递归模式只在需要穿透到子 mesh 层级的场景（如拖拽子部件、编辑内部结构）中使用。

## 8. 任何 `delta * timeScale` 参与 lerp 时必须 clamp t 到 [0,1]

`Vector3.lerp(target, t)` (Three.js, GLSL, Unity 等通用) 的 t 参数预期在 [0,1] 区间。当 `timeScale` 可以是任意正值（如 100x）时，`delta * timeScale` 轻松超过 1.0，导致 lerp 未定义行为——不是平滑插值而是大幅 overshoot。Three.js 的 `Vector3.lerp` 不自动 clamp，结果是在高倍速下 camera/controls target 在一帧内飞出场景边界。

**教训**：凡是 `delta` 与可变 `timeScale` 相乘后作为 lerp t 参数的地方，必须 `Math.min(delta * timeScale, 1.0)` 或等效 clamp。同时对所有跟随 lerp 移动的对象，加一层 overshoot 保护（检查距离是否超过场景边界并重置），作为防御性编程的第二道防线。

# Steam 好友动态美化 1.3.6 → 1.3.7 更新日志

本次为代码评审后的集中修复版本：修复游戏封面重复展开、好友头像地址错误、好友面板空内容不重试、截图查看器初始化时序、封面 API 失败永久缓存、聊天按钮沙箱失效等问题，并合并节流 DOM 观察器、补充外链安全与元数据。界面与用法不变。

## 🐛 修复

- **游戏封面重复展开**：`fixGamePurchaseImages` 先于 `expandGameImages` 执行，`extractAppidFromContext` 所有分支回写 `data-appid`；`existingAppids` 兼容从链接解析，追加后登记；`+N` 改为统计未展示的去重 appid
- **好友头像裂图**：不再把 `srcset` 当 `img.src`，优先 `currentSrc`/`src`，无 `src` 时才解析 `srcset` 首个 URL
- **好友面板空内容不重试**：仅在真正渲染出好友后置 `loaded`；空内容/失败不置位，下次打开可重试；加载期间防重复触发，内部节点最多等待 300ms
- **截图查看器初始化时序**：不再要求 `#blotter_content` 预先存在，改为 document 捕获阶段事件委托（限定 `closest('#blotter_content')`），Steam 替换内容区后仍生效；查看器初始化幂等
- **封面 API 容错**：失败结果不再写入永久缓存（允许重试）；`GM_xmlhttpRequest` 加 10 秒超时并统一处理 `onerror`/`ontimeout`/`onabort`；请求同步异常也清理在途队列；降级 `fetch` 校验 `r.ok`
- **聊天按钮失效**：改用 `getPageVar('LaunchWebChat')` 访问页面全局函数
- **`sfImgFixed` 标记过早**：成功提取 appid 后才标记，避免上下文未就绪时永久跳过
- **加载原图竞态**：异步回调校验当前图片仍一致，过期只更新已加载记录，不覆盖当前图与按钮状态
- **成就筛选与汇总行判定**：优先按结构（成就链接/图标/类名）判定，文本中英文兜底，两处判定统一；游戏中状态清理兼容中英文
- **`fixWidth`**：只移除 `width`/`max-width`/`min-width`，不再清空整个内联样式

## ⚙️ 改进

- **观察器合并节流**：三个 `MutationObserver` 合并为一个（观察 body 新增节点与样式变化），rAF 合并处理，新增节点范围收敛到当前动态区；`#blotter_content` 出现或被替换时自动重绑并重新处理
- **初始化兜底**：`wait()` 成功时清理超时定时器；超时兜底复用完整且幂等的 `init()`，不再半初始化
- **外链安全**：`window.open` 统一校验协议为 `https:` 并携带 `noopener,noreferrer`
- **清理**：删除未使用的 `escapeHtml` 与 `FILTER_BTNS` 未用字段；`GM_info` 读取加 try/catch

## 🏠 元数据

- `@homepageURL` 新增官网页面 `https://steamkit.cn/scripts/activity-style`
- 新增 `@updateURL` / `@downloadURL` 指向 ScriptCat 官方更新源（脚本 ID 7366）

## 🧾 你需要注意的

- 无任何持久化配置，刷新页面即完成升级
- 英文界面下成就筛选与「游戏中」状态显示已兼容；其余汇总行（好友、愿望单等）仍以中文文案识别
- 封面 API 瞬时失败后，重新触发动态处理或刷新页面即可重试加载

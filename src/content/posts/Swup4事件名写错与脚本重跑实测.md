---
title: Swup 4 的事件名写错了，而且脚本比你想象的重跑得多
description: "项目里 14 个文件监听 swup:contentReplaced，而 Swup 4 从来只派发 swup:content:replace。用 CDP 实测：两次切页 legacy 计数为 0、v4 计数为 2；顺带发现 @swup/astro 默认把整个 document 的 67 个脚本都重跑了一遍，侧边栏的也不例外。"
published: 2026-12-05 00:30:00+08:00
category: Web前端开发
tags: [Astro, Swup, 前端, 排查]
series: "静态博客排查笔记"
seriesOrder: 2
---

给侧边栏加完访客统计，我顺手写了这么一段：

```js
if (!window.__siteStatsInit) {
  window.__siteStatsInit = true;
  document.addEventListener("swup:contentReplaced", () => {
    setTimeout(updateDynamicStats, 100);
  });
}
```

本意是"切页后新页面的数字要重算一遍"。写完盯着看了一会儿，觉得不对：侧边栏不在 Swup 的替换容器里，脚本根本不会重跑，这条监听器大概是死代码。

然后想到更值得查的问题——**如果它是死的，仓库里另外十几处呢？**

顺着这条线查下去，发现了两件事：一件是错误（事件名根本不存在），一件是意外（脚本重跑的范围比预想大得多，连侧边栏都逃不掉）。第二件事推翻了我写第一段时的判断。

## 一、Swup 4 到底派发什么事件

先看真正执行的那份代码，不是文档。浏览器里加载的是 `Swup.modern.js`，核心函数只有五行：

```js
dispatchDomEvent(t, e, i) {
    if (null != e && e.done) return;
    const s = { hook: t, args: i, visit: e || this.swup.visit };
    document.dispatchEvent(new CustomEvent("swup:any", { detail: s, bubbles: !0 })),
    document.dispatchEvent(new CustomEvent(`swup:${t}`, { detail: s, bubbles: !0 }));
}
```

事件名是 `` `swup:${t}` `` 直接拼的，`t` 就是 hook 名。所以问题的答案在 hook 表里。

从 `node_modules/.pnpm/swup@4.9.2/node_modules/swup/dist/Swup.modern.js` 抠出来的 28 个 hook：

```
animation:out:start   animation:out:await   animation:out:end
animation:in:start    animation:in:await    animation:in:end
animation:skip        cache:clear           cache:set
content:replace       content:scroll        enable
disable               fetch:request         fetch:error
fetch:timeout         history:popstate      link:click
link:self             link:anchor           link:newtab
page:load             page:view             scroll:top
scroll:anchor         visit:start           visit:transition
visit:abort           visit:end
```

名单里没有 `contentReplaced`。有的是 `content:replace`，所以真实 DOM 事件名是 **`swup:content:replace`**。

三个构建产物一起查：

```
Swup.modern.js   contentReplaced=0   content:replace=2
Swup.cjs         contentReplaced=0   content:replace=2
Swup.umd.js      contentReplaced=0   content:replace=2
```

再把 `node_modules` 下整个 Swup 生态扫一遍（主包 + 20 多个官方插件）：**没有任何一个包包含 `contentReplaced` 这个字符串。**

它是 Swup v2/v3 时代的名字。v4 改成 hook 风格之后，旧名彻底消失，也没有留兼容别名。

## 二、运行时验证：两次切页，零次触发

只读源码可能漏掉某个插件补发的兼容事件，所以直接开浏览器数。用 CDP 挂六个监听器，然后点站内链接触发 Swup 切页：

```js
window.__probe = { legacy: 0, v4: 0, any: 0, pageview: 0, pageload: 0 };
document.addEventListener("swup:contentReplaced", () => window.__probe.legacy++);
document.addEventListener("swup:content:replace", () => window.__probe.v4++);
document.addEventListener("swup:any", () => window.__probe.any++);
document.addEventListener("swup:page:view", () => window.__probe.pageview++);
document.addEventListener("astro:page-load", () => window.__probe.pageload++);
```

第一次切页（`/` → `/rss/`）：

```json
{ "legacy": 0, "v4": 1, "any": 17, "pageview": 1, "pageload": 1 }
```

第二次切页（→ `/archive/`）：

```json
{ "legacy": 0, "v4": 2, "any": 52, "pageview": 2, "pageload": 2 }
```

`legacy` 两次都是 0。`v4`、`pageview`、`pageload` 各自整齐地加一。

`window.swup.version` 确认是 `4.9.2`。

> [!NOTE] 如果 legacy 不是 0
> 那说明你的 Swup 是 v3，或者某个插件补了兼容层。这种情况处理方式完全不同——先确认版本再改代码，不要凭现象猜。

## 三、仓库里的实际情况

`swup:contentReplaced` 在 `src/` 下命中了 14 个文件：

| 文件 | 同时监听 `astro:page-load` |
|---|---|
| `src/components/controls/BackToComment.astro` | 是 |
| `src/components/controls/BackToHome.astro` | 是 |
| `src/components/controls/FloatingTOC.astro` | 是（2 处） |
| `src/components/layout/BrowserChrome.astro` | 是 |
| `src/components/layout/CategoryBar.astro` | 是 |
| `src/components/layout/NavMenuPanel.astro` | 是 |
| `src/components/widget/SidebarTOC.astro` | 是 |
| `src/utils/immersive-reading-utils.ts` | 是 |
| `src/utils/layout-init.ts` | 是 |
| `src/components/features/TypewriterText.astro` | 否，但它还挂了 `content:replace` 和 `page:view` |
| `src/components/misc/RecommendedPost.astro` | **否** |
| `src/components/widget/Calendar.astro` | **否** |
| `src/components/widget/SiteStats.astro` | **否** |
| `src/components/widget/Advertisement.astro` | **否** |

只有 `TypewriterText.astro` 三个事件名全挂了（`:173-175`），注释写的是"兼容不同 swup 事件名"。写这段的人当时应该就撞过这个坑。

### 为什么大部分组件没坏

因为 `@swup/astro` 会替 Swup 补发 Astro 自己的事件。`node_modules/.pnpm/@swup+astro@1.8.0_rolldown@1.3.3_supports-color@10.2.2/node_modules/@swup/astro/dist/script.js:132-134`：

```js
const dispatch = (name) => document.dispatchEvent(new Event(name));
swup.hooks.before('content:replace', () => dispatch('astro:before-swap'));
swup.hooks.on('content:replace', () => dispatch('astro:after-swap'));
swup.hooks.on('page:view', () => dispatch('astro:page-load'));
```

`astro:page-load` 是有效的。所以那 9 个同时挂两个事件的组件，在切页时能正常刷新——**真正坏掉的那条监听器，被另一个正确的监听器掩护了**。

这也意味着：那 9 个文件里的 `swup:contentReplaced` 删掉，行为不会有任何变化。它纯粹是噪音，还会让人误以为项目做过兼容处理。

## 四、意外发现：脚本重跑的范围是整个 document

本来要写的是"侧边栏不在容器里所以脚本不重跑"。实测推翻了这个结论，而且推翻得很有价值。

`@swup/astro` 的 `reloadScripts` 默认是 `true`，本项目的 `astro.config.mjs:122-145` 没有覆盖它。它启用的是 `@swup/scripts-plugin@2.1.0`：

```js
mount(){this.on("content:replace",this.runScripts)}
runScripts(){
  const{head:t,body:e,optin:s}=this.options,
  o=this.getScope({head:t,body:e});
  if(!o)return;
  const r=Array.from(o.querySelectorAll(s?"script[data-swup-reload-script]":"script:not([data-swup-ignore-script])"));
  r.forEach(t=>this.runScript(t));
}
getScope(t){let{head:e,body:s}=t;return e&&s?document:e?document.head:s?document.body:null}
```

默认 `{head:!0, body:!0}`，于是 `getScope()` 返回的是 **`document`**——整个文档，不是 Swup 的 `containers`。

实测首页切到 `/rss/`，用 `replaceWith` 探针统计被替换的 `<script>` 元素：

```
被替换的 script 元素总数: 67
  容器内: 3
  容器外: 64
```

**67 个脚本被重新执行，其中 64 个在容器外。** 样本里有这些：

```
/src/components/features/FontSetup.astro?astro&type=script&index=0&lang.ts
/@vite/client
/@id/astro/runtime/client/dev-toolbar/entrypoint.js
/@id/astro:scripts/page.js
window.__astro_dev_toolbar__ = {...}
```

`/@vite/client`、dev toolbar、以及 `astro:scripts/page.js`（就是初始化 Swup 的那个）全在重跑——**包括重新 `new Swup()`**。

> [!WARNING] 这是 dev 环境的数字
> dev 模式注入了 `/@vite/client` 和 dev toolbar，生产构建会少一些。但"扫描整个 document、容器外也重跑"这个结论与 dev/prod 无关，它写在 `getScope()` 里。

这一点直接解释了侧边栏的行为。实测 `SiteStats` 的脚本在两次切页中被替换了 4 次（2 份 × 2 次切页），**其中 0 次在 `#site-stats` 内部**——因为 Astro 会把内联脚本提升到 body 末尾，它早已不是组件 DOM 的子节点。但它仍然属于 `document`，所以照样被扫描、照样重跑。

## 五、所以那个 window 守卫是必需的

带着这个认识回头看 `SiteStats.astro`：

```js
if (!window.__siteStatsVisitorData) {
  window.__siteStatsVisitorData = null;
  window.__siteStatsVisitorLoading = true;
  fetchVisitorStats();
}
```

这个守卫不是"以防万一"，是必需品。做个对照实验——每次切页前手动清掉 `window.__siteStatsVisitorData`：

```
初始加载 busuanzi 请求: 1
[清缓存后切页 1 -> /rss/]     新增请求: 1
[清缓存后切页 2 -> /archive/] 新增请求: 1
累计请求总数: 3
```

不清缓存时，同样的两次切页新增请求是 0。

如果不删守卫，实际会怎样？守住之后每次切页仍然会重新执行脚本，只是发现缓存命中、直接渲染。所以：

- **守卫在**：切页零请求，数字从缓存恢复
- **守卫被删**：每次切页一次请求，PV 会被自己的站内跳转刷高
- **组件渲染两份**：页面里本来就有 2 份，首屏就会发 1 次（不是 2 次——`__siteStatsVisitorLoading` 拦住了第二个）

这也顺带解释了为什么状态必须挂 `window` 而不是模块顶层变量：`<script is:inline define:vars={{...}}>` 会被编译成 `(function(){ const ... })()` 的 IIFE，顶层变量活不过一次执行，每次重跑都是全新的作用域。

## 六、改法

**第一步：把死监听器换成真名字。**

```js
// 改前：永远不会触发
document.addEventListener("swup:contentReplaced", handler);

// 改后：Swup 4 的真实事件
document.addEventListener("swup:content:replace", handler);
```

如果那个文件同时已经挂了 `astro:page-load`，直接删掉即可，不要两边都挂——同一个 handler 在一次切页里会跑两遍。

**第二步：想清楚要哪个时机。**

- `content:replace`：内容刚换进来，DOM 有了，布局可能还没算完
- `page:view`：Swup 认为这一页"看完了"，`astro:page-load` 就绑在这里

要读尺寸、算位置就用 `page:view` / `astro:page-load`；只是重挂事件、重扫元素，`content:replace` 就够。

**第三步：确认组件在不在替换容器里。** 本项目只替换这 6 个（`astro.config.mjs:127-134`）：

```js
containers: [
  "#banner-overlay-container",
  "#banner-dim-container",
  "#swup-container",
  "#left-sidebar-dynamic",
  "#right-sidebar-dynamic",
  "#floating-toc-wrapper",
],
```

注意 `#left-sidebar-dynamic` 和 `#right-sidebar-dynamic` 是**永远为空的占位容器**（`src/components/layout/SidebarColumn.astro:63-68`，带 `data-sidebar-placeholder="true"`），真正的内容在 `#*-sidebar-static` 里。这两个 selector 每次切页都在做一次"替换空容器"的空操作。

**第四步：确实不需要重跑的脚本，标出来。**

```html
<script is:inline data-swup-ignore-script define:vars={{ ... }}>
```

`Calendar.astro:124` 和 `Advertisement.astro:138` 已经这么做了。但 `Calendar` 同时还挂着死监听器——一个机制说"别重跑"、另一个说"重跑了要处理"，逻辑上自相矛盾，只是碰巧因为内容不在容器里而没暴露。

## 排查清单

遇到"切页后某东西不刷新"或"数字莫名其妙变高"，按顺序查：

1. **确认版本**：控制台打 `window.swup.version`。v4 用带冒号的 hook 事件名，v3 用驼峰名。
2. **数一遍谁在触发**：挂计数监听器，点一次链接看哪个数字涨。别靠猜。
3. **确认组件在不在容器里**：`document.querySelector("#swup-container").contains(el)`。注意这个结论对你的组件的**脚本**不适用——脚本会被提升，且扫描范围是整个 document。
4. **确认脚本有没有重跑**：检查 `data-swup-ignore-script`。想精确知道数量，用 `Element.prototype.replaceWith` 探针统计。
5. **不要用 `swup:any` 兜底**：它每次都会触发（实测 17 次、52 次），但 `event.detail.hook` 需要自己判断，容易和业务逻辑混在一起。

## 待验证

- [ ] 生产构建下被重跑的脚本数量（本文的 67 是 dev 环境，含 Vite 注入）
- [ ] 那 9 个组件的 `swup:contentReplaced` 换成 `swup:content:replace` 后行为是否完全一致——同挂 `astro:page-load` 的更可能应该直接删
- [ ] `#left-sidebar-dynamic` / `#right-sidebar-dynamic` 两个空占位容器是否为历史遗留，从 `containers` 里删掉能否减少每页切页的无效工作

第三条挺可疑的。既然两个容器永远为空，Swup 每次切页都在替换两个空 DOM 节点——这大概是重构到动态侧边栏时留下的痕迹，值得单独查一次。

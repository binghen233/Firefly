import type { VisitorConfig } from "../types/visitorConfig";

// 访客量统计配置 —— 显示在侧边栏「站点统计」组件中
//
// 2026-12-21 停用不蒜子（busuanzi），原因有三：
// 1. 接口要求带 Referer、没有 CORS 头，只能走 JSONP，站点在境外云上常被 502 / 超时，
//    首页这两行其实一直是空的（失败就隐藏，所以看不出来）；
// 2. UV 靠它自己种的第三方 Cookie 去重，Safari / Firefox 默认拦截，数字会虚高；
// 3. 第三方脚本会向境外第三方暴露访客 IP。
//
// 现在统计改走 Cloudflare Web Analytics（见 analyticsConfig.cloudflareWebAnalytics），
// 无 Cookie、无指纹，数据在 Cloudflare 控制台看，页面上不再显示数字。
// 若以后想恢复页脚数字：把 enable 改回 true，provider 设回 "busuanzi" 即可，组件代码没动。
export const visitorConfig: VisitorConfig = {
	// 是否显示访客量
	enable: false,

	// 统计服务，目前仅支持 "busuanzi"
	provider: "busuanzi",

	// 是否显示「访客数」（独立访客 UV，同一浏览器只计一次）
	showUv: true,

	// 是否显示「浏览量」（页面访问总次数 PV）
	showPv: true,

	// 请求超时时间（毫秒）。超时或被拦截时自动隐藏这两行，不显示占位符
	timeout: 8000,
};

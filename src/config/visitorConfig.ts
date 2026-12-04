import type { VisitorConfig } from "../types/visitorConfig";

// 访客量统计配置 —— 显示在侧边栏「站点统计」组件中
// 数据来自不蒜子（busuanzi.ibruce.info），由浏览器直接请求，不需要后端
export const visitorConfig: VisitorConfig = {
	// 是否显示访客量
	enable: true,

	// 统计服务，目前仅支持 "busuanzi"
	// 注意：不蒜子按请求 Referer 里的域名区分站点，
	// 站点首次上线后要有真实访问才会开始有数据；本地 localhost 预览会拿到测试站的数字
	provider: "busuanzi",

	// 是否显示「访客数」（独立访客 UV，同一浏览器只计一次）
	showUv: true,

	// 是否显示「浏览量」（页面访问总次数 PV）
	showPv: true,

	// 请求超时时间（毫秒）。超时或被拦截时自动隐藏这两行，不显示占位符
	timeout: 8000,
};

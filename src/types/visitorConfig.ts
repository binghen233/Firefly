// 访客量统计服务。目前仅支持不蒜子，保留该字段便于以后接入其他服务
export type VisitorCountProvider = "busuanzi";

export type VisitorConfig = {
	enable?: boolean; // 是否在「站点统计」中显示访客量，默认 true
	provider?: VisitorCountProvider; // 统计服务，默认 "busuanzi"
	showUv?: boolean; // 是否显示独立访客数（UV），默认 true
	showPv?: boolean; // 是否显示浏览量（PV），默认 true
	timeout?: number; // 请求超时（毫秒），超时后隐藏该行，默认 8000
};

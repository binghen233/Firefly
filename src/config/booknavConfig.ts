import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";

// 书签导航页面配置
export const booknavPageConfig: BooknavPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// favicon 自动获取配置
	favicon: {
		// 书签未填写 icon 时，是否自动获取目标站点的 favicon 图标
		enabled: true,

		// favicon 接口地址，{domain} 为占位符，会被替换成目标站点域名
		// 更换接口只需保证地址里含有 {domain}，例如：
		//   https://a.favicon.im/{domain}
		//   https://favicon.im/{domain}
		api: "https://a.favicon.im/{domain}",
	},
};

// 书签导航配置
// 每个数组项是一个分类组，分类组内的 items 是该分类下的书签
// icon 字段三种写法：astro-icon 名称（如 "fa7-brands:github"）、图片 URL、本地图片路径（如 "/booknav/dbx.png"）
// 不填则通过上面的接口自动抓取目标站点的 favicon
export const booknavConfig: BooknavGroup[] = [
	{
		id: "dev",
		name: "开发",
		icon: "material-symbols:code-rounded",
		desc: "写代码时离不开的站点",
		weight: 100,
		items: [
			{
				title: "GitHub",
				url: "https://github.com",
				desc: "全球最大的代码托管平台",
				icon: "fa7-brands:github",
				weight: 10,
			},
			{
				title: "MDN Web Docs",
				url: "https://developer.mozilla.org",
				desc: "最权威的 Web 技术文档",
				weight: 9,
			},
			{
				title: "Astro",
				url: "https://astro.build",
				desc: "内容驱动型网站的 Web 框架",
				weight: 8,
			},
			{
				title: "Svelte",
				url: "https://svelte.dev",
				desc: "把组件编译成高效原生 JS 的框架",
				weight: 7,
			},
			{
				title: "Tailwind CSS",
				url: "https://tailwindcss.com",
				desc: "一个功能强大且灵活的 CSS 框架",
				weight: 6,
			},
		],
	},
	{
		id: "design",
		name: "设计",
		icon: "material-symbols:palette-outline-rounded",
		desc: "配色、图标与 UI 组件",
		weight: 95,
		items: [
			{
				title: "Iconify",
				url: "https://icon-sets.iconify.design",
				desc: "海量开源图标集合搜索",
				weight: 10,
			},
			{
				title: "iconfont",
				url: "https://www.iconfont.cn",
				desc: "阿里巴巴矢量图标库",
				weight: 9,
			},
			{
				title: "uiverse",
				url: "https://uiverse.io/",
				desc: "最大的开源 UI 元素库，CSS / Tailwind 组件",
				weight: 8,
			},
			{
				title: "daisyUI",
				url: "https://daisyui.com/",
				desc: "Tailwind CSS 开源组件库",
				weight: 7,
			},
			{
				title: "iCSS",
				url: "https://github.com/chokcoco/iCSS",
				desc: "许多有趣的 CSS 技巧合集",
				weight: 6,
			},
		],
	},
	{
		id: "opensource",
		name: "项目",
		icon: "material-symbols:code-blocks",
		desc: "好用的开源项目",
		weight: 90,
		items: [
			{
				title: "Firefly",
				url: "https://github.com/CuteLeaf/Firefly",
				desc: "清晰美观的 Astro 个人博客主题模板",
				icon: "/favicon/firefly-32.png",
				weight: 10,
			},
			{
				title: "AstrBot",
				url: "https://github.com/AstrBotDevs/AstrBot",
				desc: "开源一站式 Agentic 个人和群聊助手",
				weight: 9,
			},
		],
	},
	{
		id: "software",
		name: "软件",
		icon: "material-symbols:apps",
		desc: "值得安装的桌面与移动端应用",
		weight: 85,
		items: [
			{
				title: "Pulse",
				url: "https://github.com/jimmgreen/pulse",
				desc: "Windows 现代文件管理器，浏览、搜索、整理更顺手",
				icon: "/booknav/pulse.png",
				weight: 15,
			},
			{
				title: "Argus",
				url: "https://argustask.com/",
				desc: "Windows 任务管理器，原生 GPU 绘制，可查端口与文件占用",
				icon: "/booknav/argus.png",
				weight: 14,
			},
			{
				title: "DBX",
				url: "https://dbxio.com/cn",
				desc: "25MB 管理 100+ 种数据库的免费开源工具",
				icon: "/booknav/dbx.png",
				weight: 13,
			},
			{
				title: "Motty",
				url: "https://github.com/t8y2/motty",
				desc: "原生 SSH 客户端，集成终端、SFTP、端口转发、远程桌面与 AI 助手",
				icon: "/booknav/motty.png",
				weight: 12,
			},
			{
				title: "FluxDown",
				url: "https://fluxdown.com/zh/",
				desc: "Rust 引擎的多协议下载管理器，支持 BT 磁力与 HLS",
				icon: "/booknav/fluxdown.png",
				weight: 11,
			},
			{
				title: "Winc",
				url: "https://winc.si/zh-cn/",
				desc: "Rust 原生代码编辑器，0.1 秒启动，打开 100MB 文件仅占 35MB 内存",
				icon: "/booknav/winc.png",
				weight: 10,
			},
			{
				title: "PhotoCraft",
				url: "https://photocraft.im/zh/",
				desc: "Rust 写的开源 Photoshop 替代品，支持图层、蒙版与 PSD 读写",
				icon: "/booknav/photocraft.png",
				weight: 9,
			},
			{
				title: "Pot",
				url: "https://pot-app.com/",
				desc: "跨平台划词翻译与 OCR 工具",
				weight: 8,
			},
			{
				title: "瓦特工具箱",
				url: "https://steampp.net/",
				desc: "Steam++ 多功能游戏工具箱，顺带加速 GitHub",
				weight: 7,
			},
			{
				title: "GenOffice",
				url: "https://genoffice.ai/zh-cn/",
				desc: "免费开源的 AI 办公软件，支持 Word / Excel / PPT / PDF",
				icon: "/booknav/genoffice.png",
				weight: 6,
			},
			{
				title: "EchoMusic",
				url: "https://github.com/hoowhoami/EchoMusic",
				desc: "Windows 版第三方酷狗概念版播放器，Electron 实现",
				icon: "/booknav/echomusic.png",
				weight: 5,
			},
			{
				title: "md3Music",
				url: "https://github.com/zzyoxml/md3Music",
				desc: "安卓端第三方酷狗概念版播放器，Flutter + Rust",
				icon: "/booknav/md3music.png",
				weight: 4,
			},
			{
				title: "VeriFin",
				url: "https://github.com/LumiDesk/verifin",
				desc: "安卓记账应用，完全免费开源，数据本地优先",
				icon: "/booknav/verifin.png",
				weight: 3,
			},
			{
				title: "Bongo Cat",
				url: "https://bongocat.gjxx.dev/",
				desc: "开源桌面宠物，敲键盘时跟着敲",
				weight: 2,
			},
			{
				title: "图吧工具箱",
				url: "https://tubawinui3.cn/",
				desc: "Windows 硬件检测工具集合，WinUI3 重构版",
				weight: 1,
			},
		],
	},
	{
		id: "tools",
		name: "在线工具",
		icon: "material-symbols:build-outline-rounded",
		desc: "打开就能用的网页小工具",
		weight: 80,
		items: [
			{
				title: "TinyPNG",
				url: "https://tinypng.com",
				desc: "在线压缩 PNG / JPEG 图片",
				weight: 8,
			},
			{
				title: "Squoosh",
				url: "https://squoosh.app",
				desc: "Google 出品的图片压缩与格式转换",
				weight: 7,
			},
			{
				title: "Carbon",
				url: "https://carbon.now.sh",
				desc: "把代码片段生成漂亮的图片",
				weight: 6,
			},
			{
				title: "Ainexis Tools",
				url: "https://tools.ainexis.cn/",
				desc: "免费在线工具箱",
				weight: 5,
			},
			{
				title: "偷懒工具",
				url: "https://toolight.cn/",
				desc: "做更好用的在线工具",
				weight: 4,
			},
			{
				title: "Mult.dev",
				url: "https://mult.dev/",
				desc: "生成地图轨迹动画",
				weight: 3,
			},
			{
				title: "以图搜番",
				url: "https://ai.animedb.cn/",
				desc: "以图搜番，识别动漫出处",
				weight: 2,
			},
		],
	},
	{
		id: "resources",
		name: "资源",
		icon: "material-symbols:auto-stories-outline-rounded",
		desc: "文档、教程、下载站",
		weight: 70,
		items: [
			{
				title: "Firefly Docs",
				url: "https://docs-firefly.cuteleaf.cn",
				desc: "Firefly 主题模板文档",
				icon: "https://docs-firefly.cuteleaf.cn/logo.png",
				weight: 15,
			},
			{
				title: "Developer Roadmaps",
				url: "https://roadmap.sh/",
				desc: "开发人员学习线路图",
				weight: 14,
			},
			{
				title: "菜鸟教程",
				url: "https://www.runoob.com/",
				desc: "中文编程入门教程站",
				weight: 13,
			},
			{
				title: "夏夜流萤",
				url: "https://blog.cuteleaf.cn",
				desc: "飞萤之火自无梦的长夜亮起",
				weight: 12,
			},
			{
				title: "Knowledge Base",
				url: "https://kb.ruoyi.plus/",
				desc: "若依框架知识库",
				weight: 11,
			},
			{
				title: "iFixit",
				url: "https://zh.ifixit.com/",
				desc: "免费修理手册，各种拆机与维修教程",
				weight: 10,
			},
			{
				title: "freemediaheckyeah",
				url: "https://fmhy.net/",
				desc: "互联网上最大的免费内容集合",
				weight: 9,
			},
			{
				title: "Anime Garden",
				url: "https://animes.garden/",
				desc: "动漫资源视频游戏下载",
				weight: 8,
			},
			{
				title: "城市租房生存指南",
				url: "https://zufang.ababtools.com/",
				desc: "租房避坑攻略集合",
				weight: 7,
			},
			{
				title: "软仓",
				url: "https://www.ruancang.net/",
				desc: "常用软件下载站",
				weight: 6,
			},
			{
				title: "hellowindows",
				url: "https://hellowindows.cn/",
				desc: "Windows 软件与资源下载",
				weight: 5,
			},
			{
				title: "MSDN 系统库",
				url: "https://www.xitongku.com/index.html",
				desc: "Windows 系统镜像下载",
				weight: 4,
			},
		],
	},
	{
		id: "mirror",
		name: "镜像与加速",
		icon: "material-symbols:cloud-outline-rounded",
		desc: "开源镜像源与网络加速",
		weight: 65,
		items: [
			{
				title: "清华大学开源软件镜像站",
				url: "https://mirrors.tuna.tsinghua.edu.cn/",
				desc: "TUNA，国内最常用的镜像源",
				weight: 6,
			},
			{
				title: "阿里巴巴开源镜像站",
				url: "https://developer.aliyun.com/mirror/",
				desc: "阿里云开源软件镜像",
				weight: 5,
			},
			{
				title: "中科大开源镜像站",
				url: "https://mirrors.ustc.edu.cn/",
				desc: "中国科学技术大学开源软件镜像",
				weight: 4,
			},
			{
				title: "华为开源镜像站",
				url: "https://mirrors.huaweicloud.com/home",
				desc: "华为云开源软件镜像",
				weight: 3,
			},
			{
				title: "SakuraFrp",
				url: "https://www.natfrp.com/",
				desc: "樱花内网穿透，免费额度够用",
				weight: 2,
			},
			{
				title: "GitHub 下载加速",
				url: "https://gh-proxy.com/",
				desc: "GitHub 文件下载代理，前面加前缀即可",
				weight: 1,
			},
		],
	},
	{
		id: "game",
		name: "游戏",
		icon: "material-symbols:sports-esports-outline-rounded",
		desc: "游戏与游戏资源",
		weight: 60,
		items: [
			{
				title: "Steam",
				url: "https://store.steampowered.com",
				desc: "Steam 官网",
				weight: 9,
			},
			{
				title: "MC 导航网",
				url: "https://www.mcnav.net/",
				desc: "Minecraft 网址导航站",
				weight: 8,
			},
			{
				title: "MC 百科",
				url: "https://www.mcmod.cn/",
				desc: "最大的 Minecraft 中文 mod 百科",
				weight: 7,
			},
			{
				title: "Minecraft 汉化补丁分享站",
				url: "https://www.ningnana.top/",
				desc: "好用的整合包汉化补丁站",
				weight: 6,
			},
			{
				title: "flysheep 资源避难所",
				url: "https://flysheep.ysepan.com/",
				desc: "游戏资源整合",
				weight: 5,
			},
			{
				title: "红警 3 WIKI",
				url: "https://wiki.biligame.com/redalert3",
				desc: "红色警戒 3 百科",
				weight: 4,
			},
			{
				title: "红警 3 日冕",
				url: "https://cor-games.com/",
				desc: "日冕 mod 官方站",
				weight: 3,
			},
			{
				title: "红警 3 战网服务",
				url: "https://ra3battle.net/",
				desc: "红警 3 联机平台",
				weight: 2,
			},
			{
				title: "植物大战僵尸杂交版",
				url: "https://www.pvzhe.com/",
				desc: "杂交版下载与更新",
				weight: 1,
			},
		],
	},
];

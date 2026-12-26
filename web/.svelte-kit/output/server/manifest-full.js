export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["week6/resources.json","week1/index.html","week7/resources.json","week2/index.html","week2/non.html","week2/styles.css","week5/catalog.json"]),
	mime_types: {".json":"application/json",".html":"text/html",".css":"text/css"},
	client: {start:"_app/immutable/entry/start.Bo_27JxD.js",app:"_app/immutable/entry/app.DlO1hSqc.js",imports:["_app/immutable/entry/start.Bo_27JxD.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/CplmcbMy.js","_app/immutable/chunks/BpnOWl2c.js","_app/immutable/chunks/BG4HVYKX.js","_app/immutable/chunks/du516Q4a.js","_app/immutable/entry/app.DlO1hSqc.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js')),
		__memo(() => import('./nodes/7.js')),
		__memo(() => import('./nodes/8.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/week5",
			pattern: /^\/week5\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/week6-preview",
			pattern: /^\/week6-preview\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/week6",
			pattern: /^\/week6\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/week7",
			pattern: /^\/week7\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
			endpoint: null
		},
		{
			id: "/week7/account",
			pattern: /^\/week7\/account\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,,], leaf: 8 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();

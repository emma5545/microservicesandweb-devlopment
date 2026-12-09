export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["week1/index.html","week2/index.html","week2/non.html","week2/styles.css","week5/catalog.json"]),
	mime_types: {".html":"text/html",".css":"text/css",".json":"application/json"},
	client: {start:"_app/immutable/entry/start.DdWehB0s.js",app:"_app/immutable/entry/app.04vieRs2.js",imports:["_app/immutable/entry/start.DdWehB0s.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/CplmcbMy.js","_app/immutable/chunks/kozHVPpg.js","_app/immutable/chunks/BTI03dsd.js","_app/immutable/chunks/BcvruoTg.js","_app/immutable/entry/app.04vieRs2.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/week5",
			pattern: /^\/week5\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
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

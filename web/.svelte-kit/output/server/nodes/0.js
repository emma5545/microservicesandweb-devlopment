

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.78tkkl0R.js","_app/immutable/chunks/BTI03dsd.js"];
export const stylesheets = ["_app/immutable/assets/0.CKhc07qK.css"];
export const fonts = [];

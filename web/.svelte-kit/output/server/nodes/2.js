

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/week7/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/2.CZkf8kBE.js","_app/immutable/chunks/BG4HVYKX.js"];
export const stylesheets = [];
export const fonts = [];

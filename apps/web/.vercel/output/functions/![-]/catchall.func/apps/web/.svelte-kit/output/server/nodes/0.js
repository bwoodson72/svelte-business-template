import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.Dr6H2swV.js","_app/immutable/chunks/ZhdzLQC2.js","_app/immutable/chunks/DupJv-n1.js","_app/immutable/chunks/CZ8UtnVO.js","_app/immutable/chunks/BrFrojfO.js"];
export const stylesheets = ["_app/immutable/assets/0.D6bBJgsu.css"];
export const fonts = [];

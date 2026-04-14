export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
	() => import('./nodes/4'),
	() => import('./nodes/5'),
	() => import('./nodes/6'),
	() => import('./nodes/7'),
	() => import('./nodes/8'),
	() => import('./nodes/9'),
	() => import('./nodes/10'),
	() => import('./nodes/11'),
	() => import('./nodes/12'),
	() => import('./nodes/13'),
	() => import('./nodes/14'),
	() => import('./nodes/15'),
	() => import('./nodes/16')
];

export const server_loads = [];

export const dictionary = {
		"/(app)": [3,[2]],
		"/(app)/about": [4,[2]],
		"/(app)/blog": [5,[2]],
		"/(app)/blog/[slug]": [6,[2]],
		"/(app)/contact": [7,[2]],
		"/(app)/faq": [8,[2]],
		"/(app)/privacy": [9,[2]],
		"/(app)/service-areas": [10,[2]],
		"/(app)/service-areas/[slug]": [11,[2]],
		"/(app)/services": [12,[2]],
		"/(app)/services/[slug]": [13,[2]],
		"/studio": [16],
		"/(app)/terms": [14,[2]],
		"/(app)/thank-you": [15,[2]]
	};

export const hooks = {
	handleError: (({ error }) => { console.error(error) }),
	
	reroute: (() => {}),
	transport: {}
};

export const decoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.decode]));
export const encoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.encode]));

export const hash = false;

export const decode = (type, value) => decoders[type](value);

export { default as root } from '../root.js';

// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/(app)" | "/" | "/(app)/about" | "/(app)/blog" | "/(app)/blog/[slug]" | "/(app)/contact" | "/deposit" | "/deposit/success" | "/(app)/faq" | "/(app)/privacy" | "/(app)/service-areas" | "/(app)/service-areas/[slug]" | "/(app)/services" | "/(app)/services/[slug]" | "/studio" | "/studio/[...path]" | "/(app)/terms" | "/(app)/thank-you";
		RouteParams(): {
			"/(app)/blog/[slug]": { slug: string };
			"/(app)/service-areas/[slug]": { slug: string };
			"/(app)/services/[slug]": { slug: string };
			"/studio/[...path]": { path: string }
		};
		LayoutParams(): {
			"/(app)": { slug?: string };
			"/": { slug?: string; path?: string };
			"/(app)/about": Record<string, never>;
			"/(app)/blog": { slug?: string };
			"/(app)/blog/[slug]": { slug: string };
			"/(app)/contact": Record<string, never>;
			"/deposit": Record<string, never>;
			"/deposit/success": Record<string, never>;
			"/(app)/faq": Record<string, never>;
			"/(app)/privacy": Record<string, never>;
			"/(app)/service-areas": { slug?: string };
			"/(app)/service-areas/[slug]": { slug: string };
			"/(app)/services": { slug?: string };
			"/(app)/services/[slug]": { slug: string };
			"/studio": { path?: string };
			"/studio/[...path]": { path: string };
			"/(app)/terms": Record<string, never>;
			"/(app)/thank-you": Record<string, never>
		};
		Pathname(): "/" | "/about" | "/blog" | `/blog/${string}` & {} | `/blog/${string}/` & {} | "/contact" | "/deposit" | "/deposit/success" | "/faq" | "/privacy" | "/service-areas" | `/service-areas/${string}` & {} | `/service-areas/${string}/` & {} | "/services" | `/services/${string}` & {} | "/studio" | `/studio/${string}` & {} | "/terms" | "/thank-you";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): string & {};
	}
}
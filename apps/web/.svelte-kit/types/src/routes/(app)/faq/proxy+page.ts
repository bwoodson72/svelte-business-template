// @ts-nocheck
import type { PageLoad } from './$types';
import { publicClient, isPublicSanityConfigured } from '$lib/sanity/publicClient';
import { getFaqPage, getAllFaqItems } from '$lib/sanity/queries';
import type { FaqPage, FaqItem } from '$lib/types';

export const prerender = true;

export const load = async () => {
	if (!isPublicSanityConfigured()) {
		return { faqPage: null as FaqPage | null, faqItems: [] as FaqItem[] };
	}

	const [faqPage, faqItems] = await Promise.all([
		publicClient.fetch<FaqPage>(getFaqPage),
		publicClient.fetch<FaqItem[]>(getAllFaqItems)
	]);

	return { faqPage, faqItems };
};
;null as any as PageLoad;
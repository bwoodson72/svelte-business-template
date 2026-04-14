// @ts-nocheck
import type { PageLoad } from './$types';
import { publicClient, isPublicSanityConfigured } from '$lib/sanity/publicClient';
import { getHomePage, getAllServiceAreas } from '$lib/sanity/queries';
import type { HomePage, ServiceArea } from '$lib/types';

export const prerender = true;

export const load = async () => {
	if (!isPublicSanityConfigured()) {
		return { homePage: null as HomePage | null, serviceAreas: [] as ServiceArea[] };
	}

	const [homePage, serviceAreas] = await Promise.all([
		publicClient.fetch<HomePage>(getHomePage),
		publicClient.fetch<ServiceArea[]>(getAllServiceAreas)
	]);

	return { homePage, serviceAreas };
};
;null as any as PageLoad;
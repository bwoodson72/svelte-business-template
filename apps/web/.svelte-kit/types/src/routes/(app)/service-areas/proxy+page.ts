// @ts-nocheck
import type { PageLoad } from './$types';
import { publicClient, isPublicSanityConfigured } from '$lib/sanity/publicClient';
import { getAllServiceAreas } from '$lib/sanity/queries';
import type { ServiceArea } from '$lib/types';

export const prerender = true;

export const load = async () => {
	if (!isPublicSanityConfigured()) {
		return { serviceAreas: [] as ServiceArea[] };
	}

	const serviceAreas = await publicClient.fetch<ServiceArea[]>(getAllServiceAreas);
	return { serviceAreas };
};
;null as any as PageLoad;
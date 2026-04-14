// @ts-nocheck
import type { PageLoad } from './$types';
import { publicClient, isPublicSanityConfigured } from '$lib/sanity/publicClient';
import { getServicesIndexPage, getAllServices } from '$lib/sanity/queries';
import type { ServicesIndexPage, Service } from '$lib/types';

export const prerender = true;

export const load = async () => {
	if (!isPublicSanityConfigured()) {
		return {
			servicesIndexPage: null as ServicesIndexPage | null,
			services: [] as Service[]
		};
	}

	const [servicesIndexPage, services] = await Promise.all([
		publicClient.fetch<ServicesIndexPage>(getServicesIndexPage),
		publicClient.fetch<Service[]>(getAllServices)
	]);

	return { servicesIndexPage, services };
};
;null as any as PageLoad;
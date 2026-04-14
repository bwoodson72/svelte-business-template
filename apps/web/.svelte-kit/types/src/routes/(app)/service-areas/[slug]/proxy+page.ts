// @ts-nocheck
import type { PageLoad, EntryGenerator } from './$types';
import { error } from '@sveltejs/kit';
import { publicClient, isPublicSanityConfigured } from '$lib/sanity/publicClient';
import { getServiceAreaBySlug, getAllServiceAreaSlugs } from '$lib/sanity/queries';
import type { ServiceArea } from '$lib/types';

export const prerender = true;

export const entries: EntryGenerator = async () => {
	if (!isPublicSanityConfigured()) return [];
	const slugs = await publicClient.fetch<Array<{ slug: string }>>(getAllServiceAreaSlugs);
	return slugs.map(({ slug }) => ({ slug }));
};

export const load = async ({ params }: Parameters<PageLoad>[0]) => {
	if (!isPublicSanityConfigured()) {
		return { serviceArea: null as ServiceArea | null };
	}

	const serviceArea = await publicClient.fetch<ServiceArea | null>(getServiceAreaBySlug, {
		slug: params.slug
	});

	if (!serviceArea) {
		error(404, `Service area '${params.slug}' not found`);
	}

	return { serviceArea };
};

// @ts-nocheck
import type { PageLoad, EntryGenerator } from './$types';
import { error } from '@sveltejs/kit';
import { publicClient, isPublicSanityConfigured } from '$lib/sanity/publicClient';
import { getPostBySlug, getAllPostSlugs } from '$lib/sanity/queries';
import type { Post } from '$lib/types';

export const prerender = true;

export const entries: EntryGenerator = async () => {
	if (!isPublicSanityConfigured()) return [];
	const slugs = await publicClient.fetch<Array<{ slug: string }>>(getAllPostSlugs);
	return slugs.map(({ slug }) => ({ slug }));
};

export const load = async ({ params }: Parameters<PageLoad>[0]) => {
	if (!isPublicSanityConfigured()) {
		return { post: null as Post | null };
	}

	const post = await publicClient.fetch<Post | null>(getPostBySlug, { slug: params.slug });

	if (!post) {
		error(404, `Post '${params.slug}' not found`);
	}

	return { post };
};

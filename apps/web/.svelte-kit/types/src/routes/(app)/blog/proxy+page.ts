// @ts-nocheck
import type { PageLoad } from './$types';
import { publicClient, isPublicSanityConfigured } from '$lib/sanity/publicClient';
import { getBlogIndexPage, getAllPosts } from '$lib/sanity/queries';
import type { BlogIndexPage, Post } from '$lib/types';

export const prerender = true;

export const load = async () => {
	if (!isPublicSanityConfigured()) {
		return { blogIndexPage: null as BlogIndexPage | null, posts: [] as Post[] };
	}

	const [blogIndexPage, posts] = await Promise.all([
		publicClient.fetch<BlogIndexPage>(getBlogIndexPage),
		publicClient.fetch<Post[]>(getAllPosts)
	]);

	return { blogIndexPage, posts };
};
;null as any as PageLoad;
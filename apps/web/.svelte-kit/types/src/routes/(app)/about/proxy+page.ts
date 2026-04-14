// @ts-nocheck
import type { PageLoad } from './$types';
import { publicClient, isPublicSanityConfigured } from '$lib/sanity/publicClient';
import { getAboutPage, getAllTeamMembers } from '$lib/sanity/queries';
import type { AboutPage, TeamMember } from '$lib/types';

export const prerender = true;

export const load = async () => {
	if (!isPublicSanityConfigured()) {
		return { aboutPage: null as AboutPage | null, teamMembers: [] as TeamMember[] };
	}

	const [aboutPage, teamMembers] = await Promise.all([
		publicClient.fetch<AboutPage>(getAboutPage),
		publicClient.fetch<TeamMember[]>(getAllTeamMembers)
	]);

	return { aboutPage, teamMembers };
};
;null as any as PageLoad;
<script lang="ts">
	/**
	 * ReviewGrid — grid of TestimonialCard components.
	 */
	import TestimonialCard from './TestimonialCard.svelte';
	import type { Testimonial } from '$lib/types';

	interface Props {
		testimonials: Testimonial[];
		headline?: string;
	}

	let { testimonials, headline = 'What Our Customers Say' }: Props = $props();
</script>

{#if testimonials?.length}
	<section class="py-16 md:py-24 bg-surface-base">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<h2 class="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
				{headline}
			</h2>
			<ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
				{#each testimonials as testimonial (testimonial._id)}
					<li>
						<TestimonialCard
							authorName={testimonial.authorName}
							authorTitle={testimonial.authorTitle}
							body={testimonial.body}
							rating={testimonial.rating}
							source={testimonial.source}
						/>
					</li>
				{/each}
			</ul>
		</div>
	</section>
{/if}

<script lang="ts">
	import { page } from '$app/state';
	import { locales, localizeHref } from '$lib/paraglide/runtime';
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$ui/widgets/header.svelte';
	import { Toaster } from 'svelte-french-toast';
	import { QueryClientProvider } from '@tanstack/svelte-query';
	import { SvelteQueryDevtools } from '@tanstack/svelte-query-devtools';

	let { data, children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<Header></Header>

<QueryClientProvider client={data.queryClient}>
	<div class="ps-8">
		{@render children()}
	</div>
	<div style="display:none">
		{#each locales as locale}
			<a href={localizeHref(page.url.pathname, { locale })}>
				{locale}
			</a>
		{/each}
	</div>

	<Toaster />
	<SvelteQueryDevtools />
</QueryClientProvider>

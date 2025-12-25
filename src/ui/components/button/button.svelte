<script lang="ts">
	let { disabled, type, children } = $props();

	const classes = $derived(() => {
		return disabled
			? 'bg-bg-accent/50 text-text-disabled cursor-not-allowed'
			: 'bg-bg-accent text-text-primary cursor-pointer';
	});
</script>

<button
	{type}
	class="h-11 rounded-sm px-4 py-1 text-lg {classes()}"
	onclick={(event) => (disabled ? event.preventDefault() : null)}
>
	{@render children()}
</button>

<script lang="ts">
	import { createQuery } from '@tanstack/svelte-query';
	import { getUser } from '$providers';
	import type { User } from '$domain';
	import toast from 'svelte-french-toast';
	import { m } from '$lib';

	const { data } = $props();

	const user = createQuery<User>(() => ({
		queryKey: ['user', data.userId],
		queryFn: () => getUser(data.userId)
	}));

	$effect(() => {
		if (user.isError) {
			toast.error(m.user_get_user_query_error_toast());
		}
	});
</script>

<div>
	{#if data.userId && user.isPending}
		<div>Загрузка...</div>
	{:else if user.error}
		<div class="text-red-600">Ошибка</div>
	{:else if user.isSuccess}
		<h1>Страница пользователя {user.data.username}</h1>
	{/if}
</div>

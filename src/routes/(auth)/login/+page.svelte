<script lang="ts">
	import { m, API_PATH } from '$lib';
	import { Button } from '$ui/components';
</script>

<h1>{m.login_page_title()}</h1>

<form action="{API_PATH}/login" method="post" class="flex w-96 flex-col gap-5">
	<div>
		<label for="username" class="block">
			{m.login_page_username_placeholder()}
		</label>
		<input type="text" name="username" class="block w-full" />
	</div>

	<div>
		<label for="password" class="block">
			{m.login_page_password_placeholder()}
		</label>
		<input type="password" name="password" class="block w-full" />
	</div>

	<Button type="submit" disabled={false}>{m.login_page_submit_button()}</Button>
	<a href="register" class="button">{m.login_page_to_register()}</a>
</form>

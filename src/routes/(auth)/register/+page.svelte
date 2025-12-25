<script lang="ts">
	import { m, API_PATH } from '$lib';
	import { Button } from '$ui/components';
</script>

<h1>{m.register_page_title()}</h1>

<form action="{API_PATH}/register" method="post" class="flex w-96 flex-col gap-5">
	<div>
		<label for="username" class="block">
			{m.register_page_username_placeholder()}
		</label>
		<input type="text" name="username" class="block w-full" required minlength="3" />
	</div>

	<div>
		<label for="email" class="block">
			{m.register_page_email_placeholder()}
		</label>
		<input type="email" name="email" class="block w-full" required />
	</div>

	<div>
		<label for="password" class="block">
			{m.register_page_password_placeholder()}
		</label>
		<input type="password" name="password" class="block w-full" required minlength="8" />
	</div>

	<div>
		<label for="password-confirmation" class="block">
			{m.register_page_password_confirmation_placeholder()}
		</label>
		<input
			type="password"
			name="password-confirmation"
			class="block w-full"
			required
			minlength="8"
		/>
	</div>

	<Button type="submit" disabled={false}>{m.register_page_submit_button()}</Button>
</form>

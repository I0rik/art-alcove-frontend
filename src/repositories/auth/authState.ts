import { get, readable, writable, derived } from 'svelte/store';
import type { User } from '$domain';

const _currentUser = writable<User | null>(null);

export function authStateStore() {
	const isAuthenticated = derived(_currentUser, ($currentUser) => $currentUser !== null);
	const currentUser = readable(get(_currentUser));

	function setCurrentUser(user: User | null) {
		_currentUser.set(user);
	}

	return {
		currentUser,
		setCurrentUser,
		isAuthenticated
	};
}

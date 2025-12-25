import {
	login as loginCommand,
	logout as logoutCommand,
	refresh as refreshCommand,
	fetchCurrentUser
} from '$providers';
import type { User, LoginCommand, AbstractAuthRepository } from '$domain';
import { authStateStore } from './authState';
import { get } from 'svelte/store';
import { useMutation, useQuery } from '@sveltestack/svelte-query';
import { GET_CURRENT_USER_QUERY_KEY } from './authConstants';

export function authRepository(): AbstractAuthRepository {
	const { currentUser, setCurrentUser, isAuthenticated } = authStateStore();
	function setAuthenticatedUser(user: User | null) {
		setCurrentUser(user);
	}

	function getCurrentUser() {
		if (get(currentUser) !== null) {
			return currentUser;
		}

		const result = useQuery(GET_CURRENT_USER_QUERY_KEY, fetchCurrentUser);

		result.subscribe((res) => {
			if (res.isError) {
				console.error(res.error);
			}

			setCurrentUser(res.data ?? null);
		});

		return currentUser;
	}

	function login(command: LoginCommand) {
		const result = useMutation<User>(() =>
			loginCommand({
				username: command.login,
				password: command.password
			})
		);
		result.subscribe(getCurrentUser);

		return currentUser;
	}

	async function logout() {
		return await useMutation(() => logoutCommand());
	}

	async function refresh() {
		if (get(currentUser) !== null) {
			await useMutation(() => refreshCommand({ id: get(currentUser)!.id }));
		}
	}

	return {
		isAuthenticated,
		setAuthenticatedUser,
		currentUser,
		getCurrentUser,
		login,
		logout,
		refresh
	};
}

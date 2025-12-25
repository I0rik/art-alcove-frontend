import type { User } from '../user';
import type { Readable } from 'svelte/store';
import type { MutationStoreResult } from '@sveltestack/svelte-query';

export interface LoginCommand {
	login: string;
	password: string;
}

export interface AbstractAuthRepository {
	isAuthenticated: Readable<boolean>;
	setAuthenticatedUser(user: User | null): void;
	currentUser: Readable<User | null>;
	getCurrentUser(): Readable<User | null>;
	login: (command: LoginCommand) => Readable<User | null>;
	logout: () => Promise<MutationStoreResult<void>>;
	refresh: () => Promise<MutationStoreResult<void> | void>;
}

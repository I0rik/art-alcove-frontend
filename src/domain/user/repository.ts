import type { User } from './model';
import type { MutationStoreResult, UseQueryStoreResult } from '@sveltestack/svelte-query';

export interface AbstractUserRepository {
	getUser: (id: number) => UseQueryStoreResult<User, unknown, User, (string | number)[]>;
	// getCurrentUser: (uuid: string) => User;
	// registerUser: (user: RegistrateUserData) => UseQueryStoreResult<User>;
	updateUser: (user: User) => MutationStoreResult<User, unknown, void, unknown>;
	deleteUser: (id: number) => MutationStoreResult<unknown, unknown, void, unknown>;
}

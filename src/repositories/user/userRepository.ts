import { GET_USER_QUERY_KEY } from './userConstants';
import {
	getUser as getUserQuery,
	updateUser as updateUserCommand,
	deleteUser as deleteUserCommand
} from '$providers';
import { useQuery, useMutation, useQueryClient, type QueryKey } from '@sveltestack/svelte-query';
import type { AbstractUserRepository, User } from '$domain';
import toast from 'svelte-french-toast';
import { m } from '$lib';

export function userRepository(): AbstractUserRepository {
	const queryClient = useQueryClient();

	function getUser(id: number) {
		const result = useQuery({
			queryKey: [GET_USER_QUERY_KEY, id],
			queryFn: ({ queryKey }: { queryKey: QueryKey }) => {
				// eslint-disable-next-line @typescript-eslint/no-unused-vars
				const [_key, userId] = queryKey;
				return getUserQuery(Number(userId));
			},
			enabled: id >= 0
		});

		result.subscribe((res) => {
			if (res.isError) {
				console.error(res.error);
				toast.error(m.user_get_user_query_error_toast());
			}
		});

		return result;
	}

	function updateUser(user: User) {
		const result = useMutation(() => updateUserCommand(user));

		result.subscribe((res) => {
			if (res.isSuccess) {
				queryClient.invalidateQueries([GET_USER_QUERY_KEY, user.id]);
			}

			if (res.isError) {
				console.error(res.error);
				toast.error(m.user_update_user_command_error_toast());
			}
		});

		return result;
	}

	function deleteUser(id: number) {
		const result = useMutation(() => deleteUserCommand(id));

		result.subscribe((res) => {
			if (res.isSuccess) {
				queryClient.invalidateQueries([GET_USER_QUERY_KEY, id]);
			}

			if (res.isError) {
				console.error(res.error);
				toast.error(m.user_delete_user_command_error_toast());
			}
		});

		return result;
	}

	return {
		getUser,
		updateUser,
		deleteUser
	};
}

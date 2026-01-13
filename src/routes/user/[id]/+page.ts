import type { PageLoad } from './$types';
import { getUser } from '$providers';

export const load: PageLoad = async ({ parent, params }) => {
	const { queryClient } = await parent();

	const userId = parseInt(params.id);

	const userQuery = await queryClient.prefetchQuery({
		queryKey: ['user', userId],
		queryFn: () => {
			return getUser(Number(userId));
		}
	});

	return {
		userQuery,
		userId
	};
};

import { getUser } from '$providers';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	return {
		user: await getUser(Number(params.id))
	};
};

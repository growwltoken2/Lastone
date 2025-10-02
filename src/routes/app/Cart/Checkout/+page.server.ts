import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	// If you’re using Lucia, event.locals.user will contain the logged-in user
	const user = event.locals.user ?? { username: 'Guest' };

	return {
		user
	};
};

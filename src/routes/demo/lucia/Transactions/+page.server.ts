import { db } from '$lib/server/db';
import { product } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
  // ✅ Check if user is logged in
  if (!locals.user) {
    return {
      status: 302,
      redirect: '/demo/lucia/login'
    };
  }

  // ✅ Fetch products
  const products = await db.select().from(product);

  return {
    user: locals.user,
    products
  };
};

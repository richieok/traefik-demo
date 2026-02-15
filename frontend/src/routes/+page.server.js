const BACKEND_URL = process.env.BACKEND_URL || "http://backend:3000";

/** @type {import('./$types').PageServerLoad} */
export async function load() {
  const res = await fetch(`${BACKEND_URL}/api/items`);
  const items = await res.json();
  return { items };
}

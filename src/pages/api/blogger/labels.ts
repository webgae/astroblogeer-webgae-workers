
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  // Return only the specified categories
  const allowedLabels = ['Diseño Web', 'Desarrollo Web', 'Recursos'];

  return new Response(JSON.stringify(allowedLabels), { status: 200 });
};

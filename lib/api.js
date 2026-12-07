export async function api(action) {
  try {
    return await action();
  } catch (error) {
    console.error('Roost request failed:', error.name, error.code || '');
    return Response.json({ error: 'The roost is temporarily unavailable.' }, { status: 503 });
  }
}

export const invalid = () => Response.json({ error: 'Invalid input.' }, { status: 400 });
export const missing = () => Response.json({ error: 'Entry not found.' }, { status: 404 });

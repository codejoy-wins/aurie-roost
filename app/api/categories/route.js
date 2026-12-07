import { categories, addCategory } from '@/lib/roost';
import { api, invalid } from '@/lib/api';

export const dynamic = 'force-dynamic';
export function GET() {
  return api(async () => Response.json(await categories(), { headers: { 'Cache-Control': 'no-store' } }));
}
export function POST(request) {
  return api(async () => {
    const data = await request.json().catch(() => null);
    if (typeof data?.name !== 'string' || !data.name.trim()) return invalid();
    const result = await addCategory(data.name.trim());
    return Response.json({ _id: result.insertedId }, { status: 201 });
  });
}

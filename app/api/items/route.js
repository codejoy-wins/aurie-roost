import { ObjectId } from 'mongodb';
import { addChild } from '@/lib/roost';
import { api, invalid, missing } from '@/lib/api';

export function POST(request) {
  return api(async () => {
    const data = await request.json().catch(() => null);
    if (typeof data?.name !== 'string' || !data.name.trim() || typeof data.categoryId !== 'string' || !ObjectId.isValid(data.categoryId)) return invalid();
    const parent = new ObjectId(data.categoryId);
    const child = await addChild('categories', parent, 'items', { category: parent, name: data.name.trim(), comments: [] });
    return child ? Response.json(child, { status: 201 }) : missing();
  });
}

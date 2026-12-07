import { ObjectId } from 'mongodb';
import { addChild } from '@/lib/roost';
import { api, invalid, missing } from '@/lib/api';

export function POST(request) {
  return api(async () => {
    const data = await request.json().catch(() => null);
    if (typeof data?.text !== 'string' || !data.text.trim() || typeof data.itemId !== 'string' || !ObjectId.isValid(data.itemId)) return invalid();
    const parent = new ObjectId(data.itemId);
    const child = await addChild('items', parent, 'comments', { text: data.text.trim(), author: 'Anonymous', createdAt: new Date() });
    return child ? Response.json(child, { status: 201 }) : missing();
  });
}

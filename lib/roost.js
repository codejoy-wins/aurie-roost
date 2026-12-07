import { MongoClient, ObjectId } from 'mongodb';

async function client() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is missing from the server environment.');
  if (!globalThis.aurieMongo) {
    globalThis.aurieMongo = new MongoClient(uri, { serverSelectionTimeoutMS: 7000 }).connect()
      .catch(error => { delete globalThis.aurieMongo; throw error; });
  }
  return globalThis.aurieMongo;
}

export async function categories() {
  const db = (await client()).db();
  return db.collection('categories').aggregate([
    { $lookup: { from: 'items', localField: 'items', foreignField: '_id', as: 'entries' } },
    { $project: { name: 1, items: { $map: {
      input: '$entries', as: 'entry', in: { _id: '$$entry._id', name: '$$entry.name' }
    } } } }
  ]).toArray();
}

export async function itemById(id) {
  if (!ObjectId.isValid(id)) return null;
  const db = (await client()).db();
  const item = await db.collection('items').findOne({ _id: new ObjectId(id) });
  if (!item) return null;
  const comments = await db.collection('comments').find({ _id: { $in: item.comments || [] } }).sort({ createdAt: 1 }).toArray();
  return { ...item, comments };
}

export async function addCategory(name) {
  const db = (await client()).db();
  return db.collection('categories').insertOne({ name, items: [] });
}

export async function addChild(parentCollection, parentId, field, record) {
  const connection = await client();
  const db = connection.db();
  return connection.withSession(session => session.withTransaction(async () => {
    const child = { ...record, _id: new ObjectId() };
    const parent = await db.collection(parentCollection).updateOne(
      { _id: parentId }, { $push: { [field]: child._id } }, { session }
    );
    if (!parent.matchedCount) return null;
    await db.collection(field).insertOne(child, { session });
    return child;
  }));
}

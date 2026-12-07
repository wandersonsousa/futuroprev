import { getDb } from './firebase';

const UPLOADS_COLLECTION = 'uploads';
// Limite por documento no Firestore é 1 MiB; 700 KB deixa folga segura para metadados e overhead de serialização.
const CHUNK_SIZE = 700 * 1024;

export interface StoredUpload {
  buffer: Buffer;
  contentType: string;
}

function toBuffer(value: unknown): Buffer {
  if (Buffer.isBuffer(value)) return value;
  if (value instanceof Uint8Array) return Buffer.from(value);
  if (typeof value === 'string') return Buffer.from(value, 'base64');
  return Buffer.alloc(0);
}

export async function saveUpload(
  filename: string,
  buffer: Buffer,
  contentType: string
): Promise<void> {
  const db = getDb();
  const docRef = db.collection(UPLOADS_COLLECTION).doc(filename);
  const createdAt = new Date().toISOString();

  if (buffer.length <= CHUNK_SIZE) {
    await docRef.set({
      contentType,
      size: buffer.length,
      chunkCount: 0,
      data: buffer,
      createdAt,
    });
    return;
  }

  const chunkCount = Math.ceil(buffer.length / CHUNK_SIZE);
  const batch = db.batch();

  batch.set(docRef, {
    contentType,
    size: buffer.length,
    chunkCount,
    createdAt,
  });

  for (let i = 0; i < chunkCount; i++) {
    const start = i * CHUNK_SIZE;
    const end = Math.min(start + CHUNK_SIZE, buffer.length);
    const chunkRef = docRef.collection('chunks').doc(String(i).padStart(4, '0'));
    batch.set(chunkRef, {
      index: i,
      data: buffer.subarray(start, end),
    });
  }

  await batch.commit();
}

export async function getUpload(filename: string): Promise<StoredUpload | null> {
  const db = getDb();
  const docRef = db.collection(UPLOADS_COLLECTION).doc(filename);
  const snap = await docRef.get();

  if (!snap.exists) return null;

  const meta = snap.data() as {
    contentType?: string;
    chunkCount?: number;
    data?: unknown;
  };

  const contentType = meta.contentType || 'application/octet-stream';
  const chunkCount = typeof meta.chunkCount === 'number' ? meta.chunkCount : 0;

  if (chunkCount === 0) {
    return {
      buffer: toBuffer(meta.data),
      contentType,
    };
  }

  const chunksSnap = await docRef.collection('chunks').orderBy('index', 'asc').get();
  const parts = chunksSnap.docs.map((d) => toBuffer(d.data().data));

  return {
    buffer: Buffer.concat(parts),
    contentType,
  };
}

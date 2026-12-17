import mongoose from 'mongoose';

export async function connectToDatabase(uri: string): Promise<void> {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log('Connected to MongoDB');
}

export async function isDatabaseReady(): Promise<boolean> {
  const db = mongoose.connection.db;

  if (mongoose.connection.readyState !== mongoose.ConnectionStates.connected || !db) {
    return false;
  }

  try {
    await db.admin().ping();
    return true;
  } catch {
    return false;
  }
}

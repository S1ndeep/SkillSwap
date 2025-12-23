import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { DB_NAME } from '../src/constants.js';

dotenv.config();

(async function(){
  try {
    const uri = process.env.MONGODB_URI;
    console.log('Using MONGODB_URI (redacted):', uri ? uri.replace(/(mongodb\+srv:\/\/[^:]+:)[^@]+(@.*)/, '$1<pwd>$2') : uri);
    const conn = await mongoose.connect(process.env.MONGODB_URI, { dbName: DB_NAME });
    console.log('Connected host:', conn.connection.host);
    try {
      const db = conn.connection.db;
      console.log('Database name (driver):', db.databaseName);
      const cols = await db.listCollections().toArray();
      console.log('Collections:', cols.map(c=>c.name));
    } catch(e){
      console.error('Error listing collections:', e);
    }
    await conn.disconnect();
  } catch (err) {
    console.error('Connection error:', err);
    process.exit(1);
  }
})();

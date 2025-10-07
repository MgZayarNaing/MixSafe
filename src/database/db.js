import SQLite from 'react-native-sqlite-storage';
import { seedData } from './seedData';

SQLite.enablePromise(true);

export const getDBConnection = async () => {
  return SQLite.openDatabase({ name: 'mixsafe.db', location: 'default' });
};

export const createTable = async (db) => {
  const query = `CREATE TABLE IF NOT EXISTS bad_combos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    food1 TEXT,
    food2 TEXT,
    reason TEXT
  );`;
  await db.executeSql(query);
};

export const seedDatabase = async (db) => {
  const results = await db.executeSql('SELECT COUNT(*) as count FROM bad_combos;');
  const count = results[0].rows.item(0).count;

  if (count === 0) {
    for (const item of seedData) {
      await db.executeSql(
        'INSERT INTO bad_combos (food1, food2, reason) VALUES (?, ?, ?);',
        [item.food1, item.food2, item.reason]
      );
    }
    console.log('✅ Seed data inserted!');
  }
};

export const getAllCombos = async (db) => {
  const results = await db.executeSql('SELECT * FROM bad_combos;');
  return results[0].rows.raw();
};

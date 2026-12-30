import { getAccountDb } from '../src/account-db';

/*
  TRACKIE active-user metrics. One tiny row per user per NZ day, written by the
  recordActivity helper (src/util/trackie-activity.ts) from the shared session
  middleware.

  Removing a user removes their rows with no overlay code: the FK declares
  ON DELETE CASCADE, and better-sqlite3 enforces foreign keys by default, so
  upstream's own deleteUser cascades here when it deletes the users row.
*/

export const up = async function () {
  await getAccountDb().exec(`
    CREATE TABLE IF NOT EXISTS trackie_activity (
      user_id TEXT NOT NULL,
      day     TEXT NOT NULL,               -- NZ (Pacific/Auckland) 'YYYY-MM-DD'
      PRIMARY KEY (user_id, day),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
};

export const down = async function () {
  await getAccountDb().exec(`
    DROP TABLE IF EXISTS trackie_activity;
  `);
};

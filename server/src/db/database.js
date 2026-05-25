/**
 * database.js — sql.js wrapper that mimics the better-sqlite3 API.
 *
 * sql.js is a pure-JavaScript/WASM port of SQLite — no native compilation required.
 * The DB is persisted to offergenie.db on every write.
 *
 * Usage in routes (after init):
 *   const db = require('../db/database');
 *   const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
 */

const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../../offergenie.db');

let _db = null; // raw sql.js Database instance

// ─── Compatibility shim ───────────────────────────────────────────────────────

class Statement {
  constructor(rawDb, sql) {
    this._db = rawDb;
    this._sql = sql;
  }

  _normalizeParams(args) {
    // Accept either .get(a, b) or .get([a, b])
    if (args.length === 1 && Array.isArray(args[0])) return args[0];
    return args;
  }

  /** Returns first matching row as a plain object, or undefined */
  get(...args) {
    const params = this._normalizeParams(args);
    const stmt = this._db.prepare(this._sql);
    if (params.length) stmt.bind(params);
    const row = stmt.step() ? stmt.getAsObject() : undefined;
    stmt.free();
    return row;
  }

  /** Returns all matching rows as an array of plain objects */
  all(...args) {
    const params = this._normalizeParams(args);
    const stmt = this._db.prepare(this._sql);
    if (params.length) stmt.bind(params);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  }

  /** Executes INSERT / UPDATE / DELETE, returns { lastInsertRowid, changes } */
  run(...args) {
    const params = this._normalizeParams(args);
    this._db.run(this._sql, params.length ? params : []);
    const meta = this._db.exec('SELECT last_insert_rowid(), changes()');
    _persist();
    const vals = meta[0]?.values[0] || [0, 0];
    return { lastInsertRowid: vals[0], changes: vals[1] };
  }
}

function _persist() {
  const data = _db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

const db = {
  prepare(sql) {
    return new Statement(_db, sql);
  },
  exec(sql) {
    _db.run(sql);
    _persist();
  },
  pragma(str) {
    _db.run(`PRAGMA ${str}`);
  },
};

// ─── Initialisation ───────────────────────────────────────────────────────────

async function initDb() {
  const initSqlJs = require('sql.js');
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    _db = new SQL.Database(fs.readFileSync(DB_PATH));
  } else {
    _db = new SQL.Database();
  }

  // WAL pragma (no-op for sql.js in-memory, but harmless)
  _db.run('PRAGMA journal_mode = WAL');

  // Create tables
  _db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id   INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  _db.run(`
    CREATE TABLE IF NOT EXISTS offers (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id      INTEGER NOT NULL,
      title        TEXT DEFAULT 'New Offer',
      status       TEXT DEFAULT 'draft',
      current_step INTEGER DEFAULT 1,
      data         TEXT DEFAULT '{}',
      created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  _persist();
  return db;
}

module.exports = db;
module.exports.initDb = initDb;

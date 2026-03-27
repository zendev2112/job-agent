import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';
import { log } from '../config/index.js';

class SqliteStore {
  constructor(filePath) {
    this.db = new Database(filePath);
    this.db
      .prepare(
        `CREATE TABLE IF NOT EXISTS jobs (
          id TEXT PRIMARY KEY,
          title TEXT,
          company TEXT,
          url TEXT,
          source TEXT,
          publishedAt TEXT,
          createdAt TEXT
        )`
      )
      .run();
    this.insertStmt = this.db.prepare(
      'INSERT OR IGNORE INTO jobs (id, title, company, url, source, publishedAt, createdAt) VALUES (@id, @title, @company, @url, @source, @publishedAt, @createdAt)'
    );
    this.existsStmt = this.db.prepare('SELECT 1 FROM jobs WHERE id = ? LIMIT 1');
  }

  isSeen(id) {
    return Boolean(this.existsStmt.get(id));
  }

  mark(job) {
    this.insertStmt.run({
      id: job.id,
      title: job.title,
      company: job.company,
      url: job.url,
      source: job.source,
      publishedAt: job.publishedAt,
      createdAt: new Date().toISOString()
    });
  }

  filterNew(jobs) {
    const fresh = jobs.filter((job) => !this.isSeen(job.id));
    fresh.forEach((job) => this.mark(job));
    return fresh;
  }
}

class JsonStore {
  constructor(filePath) {
    this.filePath = filePath;
    this.seen = new Set();
    if (fs.existsSync(filePath)) {
      try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        data?.forEach((id) => this.seen.add(id));
      } catch {
        log.warn('Failed to read JSON store, starting fresh');
      }
    }
  }

  persist() {
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    fs.writeFileSync(this.filePath, JSON.stringify([...this.seen], null, 2));
  }

  filterNew(jobs) {
    const fresh = jobs.filter((job) => !this.seen.has(job.id));
    fresh.forEach((job) => this.seen.add(job.id));
    this.persist();
    return fresh;
  }
}

export const createStore = (config) => {
  if (config.store.preferSqlite) {
    try {
      return new SqliteStore(config.store.sqlitePath);
    } catch (err) {
      log.warn('SQLite unavailable, falling back to JSON store', err.message);
    }
  }
  return new JsonStore(config.store.jsonPath);
};

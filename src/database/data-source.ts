import { existsSync } from 'node:fs';
import { DataSource } from 'typeorm';
import { buildDatabaseOptions } from '../config/database.options';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error('DATABASE_URL is missing. Copy .env.example to .env and fill it in.');
}

export default new DataSource(buildDatabaseOptions(url));

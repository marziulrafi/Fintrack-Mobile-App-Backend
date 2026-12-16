import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';

export function buildDatabaseOptions(url: string): DataSourceOptions {
  return {
    type: 'postgres',
    url,
    entities: [],
    migrations: [join(__dirname, '..', 'database', 'migrations', '*.js')],
    synchronize: false,

    uuidExtension: 'pgcrypto',
    installExtensions: false,
  };
}
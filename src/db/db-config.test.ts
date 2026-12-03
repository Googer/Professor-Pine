import { describe, expect, it } from 'vitest';
import { loadEnv } from '../config/env.js';
import { TEST_ENV } from '../../test/support/test-env.js';
import { dbConfigFrom } from './db-config.js';

describe('dbConfigFrom', () => {
  it('connects through MySQL’s socket when DB_SOCKET is set', () => {
    const config = dbConfigFrom(loadEnv({ ...TEST_ENV, DB_SOCKET: '/var/run/mysqld/mysqld.sock' }));
    expect(config.socketPath).toBe('/var/run/mysqld/mysqld.sock');
    expect(config).not.toHaveProperty('allowPublicKeyRetrieval');
  });

  it('connects to DB_HOST and DB_PORT without it, a blank one included', () => {
    for (const DB_SOCKET of [undefined, '']) {
      const config = dbConfigFrom(loadEnv({ ...TEST_ENV, DB_SOCKET }));
      expect(config).not.toHaveProperty('socketPath');
      expect(config).not.toHaveProperty('allowPublicKeyRetrieval');
    }
  });
});

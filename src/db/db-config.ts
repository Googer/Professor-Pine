import type { Env } from '../config/index.js';

export interface DbConfig {
  host: string;
  port: number;
  /** MySQL's Unix socket (`DB_SOCKET`): mysql2 connects through it, not to `host` and `port`. */
  socketPath?: string;
  /**
   * Whether mysql2 may fetch MySQL's RSA key over TCP without TLS to sign in
   * (`caching_sha2_password`). Anyone on the way could hand it their own key and read the
   * password, so only the tests set it, for their throwaway servers. The bot uses the socket.
   */
  allowPublicKeyRetrieval?: boolean;
  user: string;
  password: string;
  database: string;
}

export function dbConfigFrom(env: Env): DbConfig {
  return {
    host: env.DB_HOST,
    port: env.DB_PORT,
    ...(env.DB_SOCKET === undefined ? {} : { socketPath: env.DB_SOCKET }),
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_SCHEMA,
  };
}

// Server-side community stats for Word Pounce, stored in the MySQL database
// that GoDaddy hosting provides. Hosting fills in DB_HOST, DB_PORT, DB_NAME,
// DB_USER and DB_PASSWORD automatically. Only anonymous counts are stored:
// a random player ID (made in the player's browser) and the words found.

import mysql, { type Connection, type RowDataPacket } from "mysql2/promise";

export type CommunityStats = {
  players: number;
  words: Record<string, number>;
};

// The storage operations the API needs. MySQL in production; tests can pass
// an in-memory version.
export type StatsStore = {
  read(day: string): Promise<CommunityStats>;
  record(day: string, player: string, words: string[]): Promise<void>;
};

export function databaseConfigured() {
  return Boolean(process.env.DB_HOST && process.env.DB_NAME && process.env.DB_USER);
}

let tablesReady = false;

async function ensureTables(connection: Connection) {
  if (tablesReady) return;

  await connection.query(`
    CREATE TABLE IF NOT EXISTS pounce_players (
      day DATE NOT NULL,
      player VARCHAR(32) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (day, player)
    )
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS pounce_finds (
      day DATE NOT NULL,
      word VARCHAR(16) NOT NULL,
      player VARCHAR(32) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (day, word, player)
    )
  `);

  tablesReady = true;
}

// GoDaddy's database uses MySQL's caching_sha2_password sign-in. Over an
// encrypted (TLS) connection that just works; without TLS, mysql2 must be
// allowed to fetch the server's public key. Try TLS first, fall back if the
// server doesn't offer it, and remember which way worked.
let useTls: boolean | null = null;

function connectionOptions(tls: boolean) {
  return {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectTimeout: 5000,
    // The database is on GoDaddy's private network and its certificate is
    // usually self-signed, so encrypt without checking who signed it.
    ...(tls ? { ssl: { rejectUnauthorized: false } } : { allowPublicKeyRetrieval: true }),
  };
}

async function connect(): Promise<Connection> {
  if (useTls !== null) return mysql.createConnection(connectionOptions(useTls));

  try {
    const connection = await mysql.createConnection(connectionOptions(true));
    useTls = true;
    return connection;
  } catch (error) {
    console.warn("[pounce-stats] TLS connection failed, trying without TLS:", (error as { code?: string })?.code ?? error);
    const connection = await mysql.createConnection(connectionOptions(false));
    useTls = false;
    return connection;
  }
}

// GoDaddy's guide recommends a short-lived connection per request.
async function withConnection<T>(work: (connection: Connection) => Promise<T>) {
  const connection = await connect();

  try {
    await ensureTables(connection);
    return await work(connection);
  } finally {
    await connection.end().catch(() => {});
  }
}

export const mysqlStore: StatsStore = {
  read(day) {
    return withConnection(async (connection) => {
      const [playerRows] = await connection.execute<RowDataPacket[]>(
        "SELECT COUNT(*) AS n FROM pounce_players WHERE day = ?",
        [day]
      );
      const [wordRows] = await connection.execute<RowDataPacket[]>(
        "SELECT word, COUNT(*) AS n FROM pounce_finds WHERE day = ? GROUP BY word",
        [day]
      );

      return {
        players: Number(playerRows[0]?.n ?? 0),
        words: Object.fromEntries(wordRows.map((row) => [String(row.word), Number(row.n)])),
      };
    });
  },

  record(day, player, words) {
    return withConnection(async (connection) => {
      await connection.execute("INSERT IGNORE INTO pounce_players (day, player) VALUES (?, ?)", [
        day,
        player,
      ]);

      if (words.length > 0) {
        const placeholders = words.map(() => "(?, ?, ?)").join(", ");
        await connection.execute(
          `INSERT IGNORE INTO pounce_finds (day, word, player) VALUES ${placeholders}`,
          words.flatMap((word) => [day, word, player])
        );
      }
    });
  },
};

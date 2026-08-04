import mysql from 'mysql2/promise';

let pool;

if (!globalThis.mysqlPool) {
  globalThis.mysqlPool = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'fpc_intelligence_os',
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
    connectTimeout: 5000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
  });
}

pool = globalThis.mysqlPool;

export default pool;

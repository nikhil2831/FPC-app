import mysql from 'mysql2/promise';

async function checkSchema() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'fpc_intelligence_os'
  });

  const [rows] = await connection.execute('DESCRIBE input_purchases');
  console.log(rows);

  await connection.end();
}

checkSchema().catch(console.error);

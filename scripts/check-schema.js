import mysql from 'mysql2/promise';

async function checkSchema() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'fpc_intelligence_os'
  });

  const [rows] = await connection.execute('DESCRIBE farmers_shareholders');
  console.log(rows);
  
  const [indexes] = await connection.execute('SHOW INDEX FROM farmers_shareholders');
  console.log('Indexes:', indexes);

  await connection.end();
}

checkSchema().catch(console.error);

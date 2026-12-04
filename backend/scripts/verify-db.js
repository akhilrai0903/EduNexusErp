const { Client } = require('pg');
require('dotenv').config();

async function check() {
  const client = new Client({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });
  await client.connect();
  const users = await client.query('SELECT id, email, role, "isActive" FROM users');
  console.log('Users in DB:', users.rows);
  const tenants = await client.query('SELECT id, name, subdomain FROM tenants');
  console.log('Tenants in DB:', tenants.rows);
  await client.end();
}

check().catch(console.error);

require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// Database setup script
async function setupDatabase() {
  const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: 'postgres', // Connect to default database first
    connectionTimeoutMillis: 5000,
  };

  console.log('🔌 Connecting to PostgreSQL...');
  console.log(`   Host: ${dbConfig.host}:${dbConfig.port}`);
  console.log(`   User: ${dbConfig.user}`);
  console.log(`   Password: ${dbConfig.password ? '***' : '(empty)'}`);

  const client = new Client(dbConfig);

  try {
    await client.connect();
    console.log('✅ Successfully connected to PostgreSQL!');

    const dbName = process.env.DB_NAME || 'school_suite';
    
    // Check if database exists
    console.log(`📊 Checking if database '${dbName}' exists...`);
    const dbExists = await client.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [dbName]
    );

    if (dbExists.rows.length === 0) {
      console.log(`📝 Creating database '${dbName}'...`);
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`✅ Database '${dbName}' created successfully!`);
    } else {
      console.log(`✅ Database '${dbName}' already exists.`);
    }

    console.log('🎉 Database setup completed successfully!');
    
  } catch (error) {
    console.error('❌ Error setting up database:');
    console.error(`   Code: ${error.code}`);
    console.error(`   Message: ${error.message}`);
    console.error(`   Detail: ${error.detail || 'N/A'}`);
    console.error(`   Hint: ${error.hint || 'N/A'}`);
    
    // Provide helpful suggestions based on error type
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Suggestions:');
      console.log('   1. Make sure PostgreSQL is installed and running');
      console.log('   2. Check if PostgreSQL service is started');
      console.log('   3. Verify the host and port in your .env file');
      console.log('   4. On Windows: Check Services.msc for PostgreSQL service');
      console.log('   5. Try connecting with pgAdmin or psql first');
    } else if (error.code === '28P01') {
      console.log('\n💡 Suggestions:');
      console.log('   1. Check your username and password in .env file');
      console.log('   2. Make sure the PostgreSQL user has proper permissions');
      console.log('   3. Try connecting with pgAdmin or psql first');
    } else if (error.code === 'ENOTFOUND') {
      console.log('\n💡 Suggestions:');
      console.log('   1. Check the host address in your .env file');
      console.log('   2. Make sure PostgreSQL is accessible from your machine');
    }
    
    console.log('\n📋 Troubleshooting Steps:');
    console.log('   1. Create a .env file with your database credentials');
    console.log('   2. Install PostgreSQL if not already installed');
    console.log('   3. Start PostgreSQL service');
    console.log('   4. Test connection with: psql -h localhost -U postgres');
    
    process.exit(1);
  } finally {
    if (client) {
      await client.end();
    }
  }
}

// Run setup
setupDatabase();

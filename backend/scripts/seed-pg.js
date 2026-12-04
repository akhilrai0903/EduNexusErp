const { Client } = require('pg');
const bcrypt = require('bcrypt');
require('dotenv').config();

async function seed() {
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'school_suite',
  });

  try {
    console.log('🔌 Connecting to database...');
    await client.connect();

    // Check if tenant exists
    const existingTenant = await client.query('SELECT id FROM tenants WHERE subdomain = $1', ['default']);
    let tenantId;

    if (existingTenant.rows.length === 0) {
      console.log('🏢 Creating default tenant...');
      const tenantResult = await client.query(`
        INSERT INTO tenants (id, name, subdomain, domain, "contactEmail", "isActive", "createdAt", "updatedAt")
        VALUES (gen_random_uuid(), 'Default School', 'default', 'localhost', 'admin@schoolsuite.com', true, NOW(), NOW())
        RETURNING id
      `);
      tenantId = tenantResult.rows[0].id;
      console.log('✅ Tenant created:', tenantId);
    } else {
      tenantId = existingTenant.rows[0].id;
    }

    // Check if school exists
    const existingSchool = await client.query('SELECT id FROM schools WHERE "tenantId" = $1', [tenantId]);
    let schoolId;

    if (existingSchool.rows.length === 0) {
      console.log('🏫 Creating default school...');
      const schoolResult = await client.query(`
        INSERT INTO schools (id, "tenantId", name, "shortName", address, email, "isActive", "createdAt", "updatedAt")
        VALUES (gen_random_uuid(), $1, 'Default School', 'DS', '123 School Street, City, State', 'info@schoolsuite.com', true, NOW(), NOW())
        RETURNING id
      `, [tenantId]);
      schoolId = schoolResult.rows[0].id;
      console.log('✅ School created:', schoolId);
    } else {
      schoolId = existingSchool.rows[0].id;
    }

    // Check if super admin user exists
    const existingUser = await client.query('SELECT id FROM users WHERE email = $1', ['admin@schoolsuite.com']);

    if (existingUser.rows.length === 0) {
      console.log('👤 Creating super admin user...');
      const hashedPassword = await bcrypt.hash('admin123', 12);
      const userResult = await client.query(`
        INSERT INTO users (id, "tenantId", "schoolId", email, password, role, "isActive", "isEmailVerified", "createdAt", "updatedAt")
        VALUES (gen_random_uuid(), $1, $2, 'admin@schoolsuite.com', $3, 'super_admin', true, true, NOW(), NOW())
        RETURNING id
      `, [tenantId, schoolId, hashedPassword]);
      const userId = userResult.rows[0].id;
      console.log('✅ Super admin user created:', userId);

      await client.query(`
        INSERT INTO user_profiles (id, "tenantId", "userId", "firstName", "lastName", "phoneNumber", "createdAt", "updatedAt")
        VALUES (gen_random_uuid(), $1, $2, 'Super', 'Admin', '+1234567890', NOW(), NOW())
      `, [tenantId, userId]);
      console.log('✅ User profile created');
    } else {
      console.log('✅ Super admin user already exists');
    }

    console.log('🎉 Seeding successfully completed!');
    await client.end();
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  }
}

seed();

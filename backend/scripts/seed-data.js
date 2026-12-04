const { Client } = require('pg');
require('dotenv').config();

// Seed data script for initial setup
async function seedData() {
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

    // Create default tenant
    console.log('🏢 Creating default tenant...');
    const tenantResult = await client.query(`
      INSERT INTO tenants (id, name, subdomain, domain, contact_email, is_active, created_at, updated_at)
      VALUES (gen_random_uuid(), 'Default School', 'default', 'localhost', 'admin@schoolsuite.com', true, NOW(), NOW())
      RETURNING id
    `);
    
    const tenantId = tenantResult.rows[0].id;
    console.log(`✅ Default tenant created with ID: ${tenantId}`);

    // Create default school
    console.log('🏫 Creating default school...');
    const schoolResult = await client.query(`
      INSERT INTO schools (id, tenant_id, name, short_name, address, email, is_active, created_at, updated_at)
      VALUES (gen_random_uuid(), $1, 'Default School', 'DS', '123 School Street, City, State', 'info@schoolsuite.com', true, NOW(), NOW())
      RETURNING id
    `, [tenantId]);
    
    const schoolId = schoolResult.rows[0].id;
    console.log(`✅ Default school created with ID: ${schoolId}`);

    // Create default subscription
    console.log('💳 Creating default subscription...');
    await client.query(`
      INSERT INTO subscriptions (id, tenant_id, plan, status, start_date, end_date, amount, student_limit, staff_limit, created_at, updated_at)
      VALUES (gen_random_uuid(), $1, 'premium', 'active', NOW(), NOW() + INTERVAL '1 year', 0, 1000, 100, NOW(), NOW())
    `, [tenantId]);

    // Create super admin user
    console.log('👤 Creating super admin user...');
    const bcrypt = require('bcrypt');
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const userResult = await client.query(`
      INSERT INTO users (id, tenant_id, email, password, role, is_active, is_email_verified, created_at, updated_at)
      VALUES (gen_random_uuid(), $1, 'admin@schoolsuite.com', $2, 'super_admin', true, true, NOW(), NOW())
      RETURNING id
    `, [tenantId, hashedPassword]);
    
    const userId = userResult.rows[0].id;
    console.log(`✅ Super admin user created with ID: ${userId}`);

    // Create user profile
    console.log('👤 Creating user profile...');
    await client.query(`
      INSERT INTO user_profiles (id, tenant_id, user_id, first_name, last_name, email, phone_number, created_at, updated_at)
      VALUES (gen_random_uuid(), $1, $2, 'Super', 'Admin', 'admin@schoolsuite.com', '+1234567890', NOW(), NOW())
    `, [tenantId, userId]);

    // Create default academic year
    console.log('📅 Creating default academic year...');
    const academicYearResult = await client.query(`
      INSERT INTO academic_years (id, tenant_id, school_id, name, start_date, end_date, is_current, is_active, created_at, updated_at)
      VALUES (gen_random_uuid(), $1, $2, '2024-2025', '2024-04-01', '2025-03-31', true, true, NOW(), NOW())
      RETURNING id
    `, [tenantId, schoolId]);
    
    const academicYearId = academicYearResult.rows[0].id;
    console.log(`✅ Default academic year created with ID: ${academicYearId}`);

    // Create sample classes
    console.log('📚 Creating sample classes...');
    const classes = [
      { name: 'Nursery', shortName: 'N', maxStudents: 25 },
      { name: 'LKG', shortName: 'LKG', maxStudents: 25 },
      { name: 'UKG', shortName: 'UKG', maxStudents: 25 },
      { name: 'Class 1', shortName: '1', maxStudents: 30 },
      { name: 'Class 2', shortName: '2', maxStudents: 30 },
      { name: 'Class 3', shortName: '3', maxStudents: 30 },
      { name: 'Class 4', shortName: '4', maxStudents: 30 },
      { name: 'Class 5', shortName: '5', maxStudents: 30 },
      { name: 'Class 6', shortName: '6', maxStudents: 35 },
      { name: 'Class 7', shortName: '7', maxStudents: 35 },
      { name: 'Class 8', shortName: '8', maxStudents: 35 },
      { name: 'Class 9', shortName: '9', maxStudents: 40 },
      { name: 'Class 10', shortName: '10', maxStudents: 40 },
      { name: 'Class 11', shortName: '11', maxStudents: 40 },
      { name: 'Class 12', shortName: '12', maxStudents: 40 },
    ];

    for (const cls of classes) {
      await client.query(`
        INSERT INTO classes (id, tenant_id, academic_year_id, name, short_name, max_students, is_active, created_at, updated_at)
        VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, true, NOW(), NOW())
      `, [tenantId, academicYearId, cls.name, cls.shortName, cls.maxStudents]);
    }

    console.log('✅ Sample classes created');

    // Create sample subjects
    console.log('📖 Creating sample subjects...');
    const subjects = [
      { name: 'English', shortName: 'ENG', type: 'core', category: 'language', maxMarks: 100 },
      { name: 'Mathematics', shortName: 'MATH', type: 'core', category: 'mathematics', maxMarks: 100 },
      { name: 'Science', shortName: 'SCI', type: 'core', category: 'science', maxMarks: 100 },
      { name: 'Social Studies', shortName: 'SS', type: 'core', category: 'social_studies', maxMarks: 100 },
      { name: 'Hindi', shortName: 'HIN', type: 'core', category: 'language', maxMarks: 100 },
      { name: 'Computer Science', shortName: 'CS', type: 'core', category: 'computer_science', maxMarks: 100 },
      { name: 'Physical Education', shortName: 'PE', type: 'core', category: 'physical_education', maxMarks: 50 },
      { name: 'Art', shortName: 'ART', type: 'elective', category: 'arts', maxMarks: 50 },
    ];

    // Get all classes to assign subjects
    const classResult = await client.query('SELECT id FROM classes WHERE tenant_id = $1', [tenantId]);
    
    for (const cls of classResult.rows) {
      for (const subject of subjects) {
        await client.query(`
          INSERT INTO subjects (id, tenant_id, class_id, name, short_name, type, category, max_marks, pass_marks, is_active, created_at, updated_at)
          VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, 33, true, NOW(), NOW())
        `, [tenantId, cls.id, subject.name, subject.shortName, subject.type, subject.category, subject.maxMarks]);
      }
    }

    console.log('✅ Sample subjects created');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Default credentials:');
    console.log('Email: admin@schoolsuite.com');
    console.log('Password: admin123');
    console.log('\n⚠️  Please change the default password after first login!');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

// Run seeding
seedData();

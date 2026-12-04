import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { AuthService } from '../src/auth/auth.service';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';

async function createSuperAdmin() {
  console.log('\n🔐 Creating Super Admin Account...\n');

  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);
  
  try {
    // Super Admin credentials
    const SUPER_ADMIN_EMAIL = 'superadmin@schoolsuite.com';
    const SUPER_ADMIN_PASSWORD = 'SuperAdmin123!';
    const SUPER_ADMIN_FIRSTNAME = 'Super';
    const SUPER_ADMIN_LASTNAME = 'Admin';

    // Check if super admin already exists
    const existingUser = await dataSource.query(
      'SELECT * FROM users WHERE email = $1',
      [SUPER_ADMIN_EMAIL]
    );

    if (existingUser.length > 0) {
      console.log('⚠️  Super admin already exists!');
      console.log('📧 Email:', SUPER_ADMIN_EMAIL);
      console.log('🔑 Using existing account\n');
      
      // Update to ensure it's super_admin role
      await dataSource.query(
        'UPDATE users SET role = $1 WHERE email = $2',
        ['super_admin', SUPER_ADMIN_EMAIL]
      );
      
      console.log('✅ Updated role to super_admin\n');
    } else {
      // Hash password (using same salt rounds as auth service: 12)
      const hashedPassword = await bcrypt.hash(SUPER_ADMIN_PASSWORD, 12);

      // Create dummy tenant and school IDs (required by schema, but will be ignored for super admin)
      const dummyId = '00000000-0000-0000-0000-000000000000';

      // Insert super admin user
      const result = await dataSource.query(
        `INSERT INTO users 
        (id, email, password, role, "tenantId", "schoolId", "isActive", "createdAt", "updatedAt") 
        VALUES 
        (gen_random_uuid(), $1, $2, $3, $4, $5, true, NOW(), NOW())
        RETURNING id`,
        [
          SUPER_ADMIN_EMAIL,
          hashedPassword,
          'super_admin',
          dummyId,
          dummyId
        ]
      );

      const userId = result[0].id;

      // Create user profile
      await dataSource.query(
        `INSERT INTO user_profiles 
        (id, "userId", "tenantId", "schoolId", "firstName", "lastName", "createdAt", "updatedAt") 
        VALUES 
        (gen_random_uuid(), $1, $2, $3, $4, $5, NOW(), NOW())`,
        [
          userId,
          dummyId,
          dummyId,
          SUPER_ADMIN_FIRSTNAME,
          SUPER_ADMIN_LASTNAME
        ]
      );

      console.log('✅ Super Admin Created Successfully!\n');
    }

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🎯 SUPER ADMIN CREDENTIALS');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📧 Email:    ', SUPER_ADMIN_EMAIL);
    console.log('🔑 Password: ', SUPER_ADMIN_PASSWORD);
    console.log('👤 Role:     ', 'super_admin');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n🚀 Login at: http://localhost:3001/login');
    console.log('✅ This account has access to ALL tenants\n');

    // Verify the user was created
    const verifyUser = await dataSource.query(
      `SELECT u.id, u.email, u.role, p."firstName", p."lastName" 
       FROM users u 
       LEFT JOIN user_profiles p ON p."userId" = u.id 
       WHERE u.email = $1`,
      [SUPER_ADMIN_EMAIL]
    );

    if (verifyUser.length > 0) {
      console.log('✅ Verification: User exists in database');
      console.log('   ID:', verifyUser[0].id);
      console.log('   Email:', verifyUser[0].email);
      console.log('   Role:', verifyUser[0].role);
      console.log('   Name:', verifyUser[0].firstName, verifyUser[0].lastName);
      console.log('');
    }

  } catch (error) {
    console.error('❌ Error creating super admin:', error);
  } finally {
    await app.close();
  }
}

createSuperAdmin();


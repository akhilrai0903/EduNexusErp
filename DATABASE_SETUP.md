# School Suite Database Setup Guide

## Overview

This guide will help you set up the database for the School Suite application. The application uses PostgreSQL as the primary database with TypeORM for database operations.

## Prerequisites

- PostgreSQL 12+ installed and running
- Node.js 18+ installed
- npm or yarn package manager

## Database Schema

The School Suite application includes the following main entities:

### Core Entities
- **Users & Authentication**: User accounts, profiles, login sessions
- **Tenancy**: Multi-tenant organization and school management
- **Students**: Student information system with guardians and documents
- **Staff**: Staff management with departments, leaves, and salaries
- **Academics**: Academic years, classes, subjects, and sections
- **Exams**: Exam management with schedules and results
- **CBT**: Computer-based testing system
- **Finance**: Fee structures, payments, and billing

## Quick Setup

### 1. Environment Configuration

Copy the sample environment file and configure your database settings:

```bash
cp env.sample .env
```

Edit the `.env` file with your database credentials:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=school_suite

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h
```

### 2. Database Setup

Run the database setup script to create the database:

```bash
npm run db:setup
```

### 3. Seed Initial Data

Populate the database with initial data including:
- Default tenant and school
- Super admin user
- Sample academic year, classes, and subjects

```bash
npm run db:seed
```

### 4. Start the Application

```bash
npm run start:dev
```

## Default Credentials

After running the seed script, you can login with:

- **Email**: admin@schoolsuite.com
- **Password**: admin123

⚠️ **Important**: Change the default password after first login!

## Manual Setup

If you prefer to set up the database manually:

### 1. Create Database

```sql
CREATE DATABASE school_suite;
```

### 2. Run Migrations

```bash
npm run migration:run
```

### 3. Seed Data (Optional)

```bash
npm run db:seed
```

## Database Scripts

The following npm scripts are available for database management:

- `npm run db:setup` - Create the database if it doesn't exist
- `npm run db:seed` - Seed initial data
- `npm run db:reset` - Reset database with fresh data
- `npm run migration:generate` - Generate new migration
- `npm run migration:run` - Run pending migrations
- `npm run migration:revert` - Revert last migration

## Entity Relationships

### User Management
```
User (1) ──→ (1) UserProfile
User (1) ──→ (N) LoginSession
```

### School Management
```
Tenant (1) ──→ (N) School
Tenant (1) ──→ (N) Subscription
School (1) ──→ (N) AcademicYear
```

### Student Management
```
Student (1) ──→ (N) StudentGuardian
Student (1) ──→ (N) StudentDocument
Student (N) ──→ (1) Class
```

### Staff Management
```
Staff (1) ──→ (N) StaffDocument
Staff (1) ──→ (N) StaffLeave
Staff (1) ──→ (N) StaffSalary
Staff (N) ──→ (1) Department
```

### Academic Management
```
AcademicYear (1) ──→ (N) Class
Class (1) ──→ (N) ClassSection
Class (1) ──→ (N) Subject
```

### Exam Management
```
Exam (1) ──→ (N) ExamSchedule
Exam (1) ──→ (N) ExamResult
ExamResult (N) ──→ (1) Student
```

### CBT Management
```
CbtExam (1) ──→ (N) CbtQuestion
CbtQuestion (1) ──→ (N) CbtQuestionOption
CbtExam (1) ──→ (N) CbtAttempt
```

### Finance Management
```
FeeStructure (1) ──→ (N) FeeComponent
StudentFee (1) ──→ (N) Payment
StudentFee (N) ──→ (1) Student
```

## Multi-Tenancy

The application supports multi-tenancy with the following structure:

- **Tenant**: Top-level organization (e.g., "ABC Education Group")
- **School**: Individual schools within a tenant (e.g., "ABC Primary School", "ABC High School")
- **Data Isolation**: All data is isolated by `tenantId` and `schoolId`

## Security Features

- **Password Hashing**: Uses bcrypt with configurable rounds
- **JWT Authentication**: Secure token-based authentication
- **Session Management**: Track login sessions and devices
- **Role-Based Access**: Comprehensive role system
- **Audit Trail**: Track all changes with timestamps

## Backup and Recovery

### Backup Database
```bash
pg_dump -h localhost -U postgres -d school_suite > backup.sql
```

### Restore Database
```bash
psql -h localhost -U postgres -d school_suite < backup.sql
```

## Performance Optimization

### Indexes
The following indexes are automatically created:
- Primary keys (UUID)
- Foreign key relationships
- Unique constraints (email, admission numbers)
- Searchable fields (names, codes)

### Connection Pooling
- Maximum 20 connections
- 30-second idle timeout
- 2-second connection timeout

## Troubleshooting

### Common Issues

1. **Connection Refused**
   - Check if PostgreSQL is running
   - Verify connection credentials in `.env`

2. **Database Does Not Exist**
   - Run `npm run db:setup` to create the database

3. **Migration Errors**
   - Check database permissions
   - Verify TypeORM configuration

4. **Seed Data Errors**
   - Ensure database is properly set up
   - Check for duplicate data

### Logs and Debugging

Enable SQL logging in development:
```env
NODE_ENV=development
```

Check application logs for detailed error information.

## Production Considerations

1. **Environment Variables**: Use secure, environment-specific values
2. **Database Security**: Enable SSL connections
3. **Backup Strategy**: Implement regular automated backups
4. **Monitoring**: Set up database monitoring and alerts
5. **Scaling**: Consider read replicas for high-traffic scenarios

## Support

For database-related issues:
1. Check the application logs
2. Verify environment configuration
3. Ensure PostgreSQL is properly installed and running
4. Review the troubleshooting section above

## Schema Updates

When updating the database schema:

1. Generate migration: `npm run migration:generate`
2. Review the generated migration file
3. Test in development environment
4. Run migration: `npm run migration:run`
5. Update seed data if necessary

---

For more information, refer to the main README.md file or contact the development team.

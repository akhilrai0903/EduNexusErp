import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1700000000001 implements MigrationInterface {
  name = 'InitialSchema1700000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create extensions
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);
    
    // Create enums
    await queryRunner.query(`
      CREATE TYPE "public"."user_role_enum" AS ENUM(
        'super_admin', 'admin', 'principal', 'vice_principal', 'teacher', 
        'head_teacher', 'librarian', 'accountant', 'nurse', 'security', 
        'cleaner', 'driver', 'parent', 'student', 'guardian'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."user_gender_enum" AS ENUM(
        'male', 'female', 'other', 'prefer_not_to_say'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."subscription_status_enum" AS ENUM(
        'active', 'inactive', 'suspended', 'cancelled', 'expired', 'trial'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."subscription_plan_enum" AS ENUM(
        'basic', 'standard', 'premium', 'enterprise', 'custom'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."student_status_enum" AS ENUM(
        'active', 'inactive', 'suspended', 'transferred', 'graduated', 'dropped_out'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."blood_group_enum" AS ENUM(
        'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."guardian_type_enum" AS ENUM(
        'parent', 'guardian', 'grandparent', 'sibling', 'other'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."relationship_enum" AS ENUM(
        'father', 'mother', 'grandfather', 'grandmother', 'uncle', 'aunt',
        'brother', 'sister', 'cousin', 'stepfather', 'stepmother',
        'adoptive_father', 'adoptive_mother', 'legal_guardian', 'other'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."document_type_enum" AS ENUM(
        'birth_certificate', 'admission_form', 'transfer_certificate',
        'character_certificate', 'mark_sheet', 'passport_photo',
        'medical_certificate', 'immunization_record', 'id_proof',
        'address_proof', 'income_certificate', 'caste_certificate',
        'disability_certificate', 'sports_certificate',
        'achievement_certificate', 'other'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."subject_type_enum" AS ENUM(
        'core', 'elective', 'optional', 'practical', 'theory'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."subject_category_enum" AS ENUM(
        'academic', 'language', 'science', 'mathematics', 'social_studies',
        'arts', 'physical_education', 'computer_science', 'religion', 'extracurricular'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."staff_status_enum" AS ENUM(
        'active', 'inactive', 'suspended', 'terminated', 'resigned', 'retired'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."employment_type_enum" AS ENUM(
        'full_time', 'part_time', 'contract', 'intern', 'volunteer', 'consultant'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."leave_type_enum" AS ENUM(
        'sick_leave', 'casual_leave', 'earned_leave', 'maternity_leave',
        'paternity_leave', 'compensatory_leave', 'study_leave',
        'emergency_leave', 'personal_leave', 'bereavement_leave',
        'marriage_leave', 'unpaid_leave'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."leave_status_enum" AS ENUM(
        'pending', 'approved', 'rejected', 'cancelled'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."staff_document_type_enum" AS ENUM(
        'cv', 'degree_certificate', 'experience_certificate', 'id_proof',
        'address_proof', 'pan_card', 'aadhar_card', 'bank_passbook',
        'passport_photo', 'medical_certificate', 'police_verification',
        'reference_letter', 'appointment_letter', 'contract_agreement',
        'noc_from_previous_employer', 'other'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."exam_type_enum" AS ENUM(
        'unit_test', 'mid_term', 'final_exam', 'quarterly', 'half_yearly',
        'annual', 'practical', 'oral', 'assignment', 'project', 'quiz',
        'mock_test', 'board_exam', 'competitive'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."exam_status_enum" AS ENUM(
        'scheduled', 'ongoing', 'completed', 'cancelled', 'postponed'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."grade_enum" AS ENUM(
        'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-',
        'D+', 'D', 'D-', 'F', 'PASS', 'FAIL', 'INCOMPLETE', 'WITHDRAWN'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."cbt_status_enum" AS ENUM(
        'draft', 'published', 'active', 'completed', 'archived'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."question_type_enum" AS ENUM(
        'multiple_choice', 'single_choice', 'true_false', 'fill_in_blank',
        'short_answer', 'essay', 'matching', 'drag_drop', 'numerical', 'coding'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."difficulty_level_enum" AS ENUM(
        'easy', 'medium', 'hard', 'very_hard'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."attempt_status_enum" AS ENUM(
        'in_progress', 'completed', 'submitted', 'timed_out', 'disqualified', 'cancelled'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."fee_type_enum" AS ENUM(
        'tuition', 'admission', 'exam', 'library', 'laboratory', 'sports',
        'transport', 'hostel', 'meal', 'uniform', 'books', 'development',
        'security', 'maintenance', 'activity', 'cultural', 'other'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."payment_frequency_enum" AS ENUM(
        'one_time', 'monthly', 'quarterly', 'half_yearly', 'annual', 'custom'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."fee_status_enum" AS ENUM(
        'pending', 'partial', 'paid', 'overdue', 'waived', 'refunded'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."payment_method_enum" AS ENUM(
        'cash', 'cheque', 'bank_transfer', 'online', 'card', 'upi',
        'wallet', 'demand_draft', 'neft', 'rtgs', 'imps'
      )
    `);
    
    await queryRunner.query(`
      CREATE TYPE "public"."payment_status_enum" AS ENUM(
        'pending', 'processing', 'successful', 'failed', 'cancelled',
        'refunded', 'partially_refunded'
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop enums in reverse order
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."payment_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."payment_method_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."fee_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."payment_frequency_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."fee_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."attempt_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."difficulty_level_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."question_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."cbt_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."grade_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."exam_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."exam_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."staff_document_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."leave_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."leave_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."employment_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."staff_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."subject_category_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."subject_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."document_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."relationship_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."guardian_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."blood_group_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."student_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."subscription_plan_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."subscription_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."user_gender_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."user_role_enum"`);
  }
}

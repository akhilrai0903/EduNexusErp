import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { BookCopy } from './book-copy.entity';
import { Student } from '../../sis/entities/student.entity';
import { Staff } from '../../staff/entities/staff.entity';
import { LoanStatus } from '../enums/loan-status.enum';

@Entity('book_loans')
export class BookLoan extends TenantBaseEntity {
  @Column({ type: 'uuid' })
  declare bookCopyId: string;

  @Column({ type: 'uuid', nullable: true })
  declare studentId: string;

  @Column({ type: 'uuid', nullable: true })
  declare staffId: string;

  @Column({ type: 'timestamp' })
  borrowDate: Date;

  @Column({ type: 'timestamp' })
  dueDate: Date;

  @Column({ type: 'timestamp', nullable: true })
  returnDate: Date;

  @Column({
    type: 'enum',
    enum: LoanStatus,
    default: LoanStatus.ACTIVE,
  })
  status: LoanStatus;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  fineAmount: number;

  @Column({ type: 'int', default: 0 })
  renewalCount: number;

  @Column({ type: 'timestamp', nullable: true })
  lastRenewalDate: Date;

  @Column({ nullable: true })
  borrowedBy: string; // Staff member who processed the loan

  @Column({ nullable: true })
  returnedBy: string; // Staff member who processed the return

  @Column({ nullable: true })
  notes: string;

  @Column({ type: 'json', nullable: true })
  reminders: {
    sentAt: Date;
    type: string;
    method: string;
  }[];

  @ManyToOne(() => BookCopy, (copy) => copy.loans)
  @JoinColumn({ name: 'bookCopyId' })
  bookCopy: BookCopy;

  @ManyToOne(() => Student, { nullable: true })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => Staff, { nullable: true })
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}

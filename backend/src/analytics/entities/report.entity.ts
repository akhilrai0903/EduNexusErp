import { Entity, Column } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { ReportType } from '../enums/report-type.enum';
import { ReportStatus } from '../enums/report-status.enum';

@Entity('reports')
export class Report extends TenantBaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ReportType,
  })
  type: ReportType;

  @Column({
    type: 'enum',
    enum: ReportStatus,
    default: ReportStatus.DRAFT,
  })
  status: ReportStatus;

  @Column({ type: 'uuid' })
  declare createdById: string;

  @Column({ nullable: true })
  createdByName: string;

  @Column({ type: 'json' })
  configuration: {
    dataSource: string;
    query: string;
    filters: Record<string, any>;
    parameters: Record<string, any>;
    format: string;
    template: string;
  };

  @Column({ type: 'json', nullable: true })
  schedule: {
    enabled: boolean;
    frequency: string;
    time: string;
    days: string[];
    recipients: string[];
  };

  @Column({ type: 'json', nullable: true })
  output: {
    format: string;
    location: string;
    filename: string;
    size: number;
    generatedAt: Date;
  };

  @Column({ type: 'json', nullable: true })
  permissions: {
    view: string[];
    edit: string[];
    delete: string[];
    share: string[];
  };

  @Column({ type: 'json', nullable: true })
  metadata: {
    version: number;
    lastRun: Date;
    runCount: number;
    averageRunTime: number;
    errorCount: number;
    lastError?: string;
  };

  @Column({ nullable: true })
  notes: string;
}

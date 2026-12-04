import { Entity, Column, OneToMany } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { DashboardWidget } from './dashboard-widget.entity';

@Entity('dashboards')
export class Dashboard extends TenantBaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'uuid' })
  declare userId: string;

  @Column({ default: false })
  isDefault: boolean;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'json', nullable: true })
  layout: {
    columns: number;
    rows: number;
    gap: number;
  };

  @Column({ type: 'json', nullable: true })
  settings: {
    refreshInterval: number;
    autoRefresh: boolean;
    theme: string;
    timeRange: string;
  };

  @Column({ type: 'json', nullable: true })
  permissions: {
    view: string[];
    edit: string[];
    share: string[];
  };

  @Column({ type: 'json', nullable: true })
  filters: {
    academicYear?: string;
    dateRange?: {
      start: Date;
      end: Date;
    };
    departments?: string[];
    classes?: string[];
  };

  @Column({ type: 'json', nullable: true })
  metadata: {
    views: number;
    lastViewed: Date;
    sharedWith: string[];
  };

  @OneToMany(() => DashboardWidget, (widget) => widget.dashboard)
  widgets: DashboardWidget[];
}

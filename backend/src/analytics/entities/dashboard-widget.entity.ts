import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Dashboard } from './dashboard.entity';
import { WidgetType } from '../enums/widget-type.enum';

@Entity('dashboard_widgets')
export class DashboardWidget extends TenantBaseEntity {
  @Column({ type: 'uuid' })
  declare dashboardId: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: WidgetType,
  })
  type: WidgetType;

  @Column({ type: 'json' })
  configuration: {
    dataSource: string;
    query: string;
    filters: Record<string, any>;
    chartOptions: Record<string, any>;
    displayOptions: Record<string, any>;
  };

  @Column({ type: 'json' })
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };

  @Column({ type: 'int', default: 1 })
  order: number;

  @Column({ default: true })
  isVisible: boolean;

  @Column({ default: false })
  isCollapsible: boolean;

  @Column({ default: false })
  isResizable: boolean;

  @Column({ default: false })
  isDraggable: boolean;

  @Column({ type: 'json', nullable: true })
  refreshSettings: {
    autoRefresh: boolean;
    interval: number;
    lastRefresh: Date;
  };

  @Column({ type: 'json', nullable: true })
  permissions: {
    view: string[];
    edit: string[];
    delete: string[];
  };

  @Column({ type: 'json', nullable: true })
  metadata: {
    dataPoints: number;
    lastUpdated: Date;
    errorCount: number;
    lastError?: string;
  };

  @ManyToOne(() => Dashboard, (dashboard) => dashboard.widgets)
  @JoinColumn({ name: 'dashboardId' })
  dashboard: Dashboard;
}

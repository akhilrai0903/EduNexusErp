import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Announcement } from './announcement.entity';
import { User } from '../../auth/entities/user.entity';
import { RecipientStatus } from '../enums/recipient-status.enum';

@Entity('announcement_recipients')
export class AnnouncementRecipient extends TenantBaseEntity {
  @Column({ type: 'uuid' })
  declare announcementId: string;

  @Column({ type: 'uuid' })
  declare userId: string;

  @Column({
    type: 'enum',
    enum: RecipientStatus,
    default: RecipientStatus.SENT,
  })
  status: RecipientStatus;

  @Column({ type: 'timestamp', nullable: true })
  sentAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  deliveredAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  readAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  acknowledgedAt: Date;

  @Column({ nullable: true })
  deliveryChannel: string;

  @Column({ nullable: true })
  deliveryStatus: string;

  @Column({ nullable: true })
  errorMessage: string;

  @Column({ type: 'json', nullable: true })
  metadata: {
    deviceType?: string;
    platform?: string;
    location?: string;
  };

  @ManyToOne(() => Announcement, (announcement) => announcement.recipients)
  @JoinColumn({ name: 'announcementId' })
  announcement: Announcement;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;
}

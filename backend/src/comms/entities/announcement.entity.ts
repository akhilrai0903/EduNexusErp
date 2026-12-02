import { Entity, Column, OneToMany } from 'typeorm';
import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { AnnouncementRecipient } from './announcement-recipient.entity';
import { AnnouncementStatus } from '../enums/announcement-status.enum';
import { AnnouncementType } from '../enums/announcement-type.enum';
import { Priority } from '../enums/priority.enum';

@Entity('announcements')
export class Announcement extends TenantBaseEntity {
  @Column()
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({
    type: 'enum',
    enum: AnnouncementType,
    default: AnnouncementType.GENERAL,
  })
  type: AnnouncementType;

  @Column({
    type: 'enum',
    enum: Priority,
    default: Priority.NORMAL,
  })
  priority: Priority;

  @Column({
    type: 'enum',
    enum: AnnouncementStatus,
    default: AnnouncementStatus.DRAFT,
  })
  status: AnnouncementStatus;

  @Column({ type: 'timestamp', nullable: true })
  scheduledAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  publishedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  expiresAt: Date;

  @Column({ type: 'uuid', nullable: true })
  declare authorId: string;

  @Column({ nullable: true })
  authorName: string;

  @Column({ nullable: true })
  authorRole: string;

  @Column({ default: false })
  isPinned: boolean;

  @Column({ default: false })
  allowComments: boolean;

  @Column({ default: false })
  requireAcknowledgment: boolean;

  @Column({ type: 'json', nullable: true })
  attachments: {
    name: string;
    url: string;
    type: string;
    size: number;
  }[];

  @Column({ type: 'json', nullable: true })
  targetAudience: {
    roles?: string[];
    departments?: string[];
    grades?: string[];
    classes?: string[];
    individuals?: string[];
  };

  @Column({ type: 'json', nullable: true })
  channels: string[]; // email, sms, push, in-app, etc.

  @Column({ type: 'json', nullable: true })
  tags: string[];

  @Column({ type: 'json', nullable: true })
  metadata: {
    viewCount: number;
    likeCount: number;
    shareCount: number;
    commentCount: number;
  };

  @Column({ nullable: true })
  notes: string;

  @OneToMany(() => AnnouncementRecipient, (recipient) => recipient.announcement)
  recipients: AnnouncementRecipient[];
}

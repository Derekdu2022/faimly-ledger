import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  Check,
} from 'typeorm';
import { Direction } from '../../common/enums';
import { Contact } from '../../contacts/entities/contact.entity';
import { FamilyMember } from '../../family-members/entities/family-member.entity';
import { Category } from '../../categories/entities/category.entity';
import { Event } from '../../events/entities/event.entity';
import { User } from '../../users/entities/user.entity';

@Entity('gift_records')
@Check('CHK_amount_positive', 'amount > 0')
export class GiftRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Index('idx_record_contact')
  @Column({ type: 'int', nullable: false })
  contactId: number;

  @ManyToOne(() => Contact, { nullable: false })
  @JoinColumn({ name: 'contactId' })
  contact: Contact;

  @Column({ type: 'int', nullable: true })
  familyMemberId: number | null;

  @ManyToOne(() => FamilyMember, { nullable: true })
  @JoinColumn({ name: 'familyMemberId' })
  familyMember: FamilyMember | null;

  @Index('idx_record_category')
  @Column({ type: 'int', nullable: false })
  categoryId: number;

  @ManyToOne(() => Category, { nullable: false })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column({ type: 'int', nullable: true })
  eventId: number | null;

  @ManyToOne(() => Event, { nullable: true })
  @JoinColumn({ name: 'eventId' })
  event: Event | null;

  @Column({ type: 'int', nullable: false })
  amount: number;

  @Index('idx_record_direction')
  @Column({ type: 'enum', enum: Direction, nullable: false })
  direction: Direction;

  @Index('idx_record_occurred')
  @Column({ type: 'date', nullable: false })
  occurredAt: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  remark: string | null;

  @Index('idx_record_created_by')
  @Column({ type: 'int', nullable: false })
  createdBy: number;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'createdBy' })
  creator: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date | null;
}

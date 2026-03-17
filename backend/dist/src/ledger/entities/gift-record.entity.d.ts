import { Direction } from '../../common/enums';
import { Contact } from '../../contacts/entities/contact.entity';
import { FamilyMember } from '../../family-members/entities/family-member.entity';
import { Category } from '../../categories/entities/category.entity';
import { Event } from '../../events/entities/event.entity';
import { User } from '../../users/entities/user.entity';
export declare class GiftRecord {
    id: number;
    contactId: number;
    contact: Contact;
    familyMemberId: number | null;
    familyMember: FamilyMember | null;
    categoryId: number;
    category: Category;
    eventId: number | null;
    event: Event | null;
    amount: number;
    direction: Direction;
    occurredAt: string;
    remark: string | null;
    createdBy: number;
    creator: User;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}

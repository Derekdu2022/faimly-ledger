import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LedgerController } from './ledger.controller';
import { LedgerService } from './ledger.service';
import { ImportService } from './import.service';
import { ExportService } from './export.service';
import { GiftRecord } from './entities/gift-record.entity';
import { Contact } from '../contacts/entities/contact.entity';
import { Category } from '../categories/entities/category.entity';
import { Event } from '../events/entities/event.entity';
import { FamilyMember } from '../family-members/entities/family-member.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([GiftRecord, Contact, Category, Event, FamilyMember]),
  ],
  controllers: [LedgerController],
  providers: [LedgerService, ImportService, ExportService],
  exports: [LedgerService],
})
export class LedgerModule {}

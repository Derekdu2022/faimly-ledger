import { Repository } from 'typeorm';
import { FamilyMember } from './entities/family-member.entity';
import { CreateFamilyMemberDto } from './dto/create-family-member.dto';
import { UpdateFamilyMemberDto } from './dto/update-family-member.dto';
import { UpdateFamilyMemberStatusDto } from './dto/update-family-member-status.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
export declare class FamilyMembersService {
    private readonly familyMemberRepository;
    constructor(familyMemberRepository: Repository<FamilyMember>);
    findAll(pagination: PaginationDto): Promise<PaginatedResponse<FamilyMember>>;
    findOne(id: number): Promise<FamilyMember>;
    create(dto: CreateFamilyMemberDto): Promise<FamilyMember>;
    update(id: number, dto: UpdateFamilyMemberDto): Promise<FamilyMember>;
    updateStatus(id: number, dto: UpdateFamilyMemberStatusDto): Promise<FamilyMember>;
}

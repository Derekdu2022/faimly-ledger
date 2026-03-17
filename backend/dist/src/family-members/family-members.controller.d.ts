import { FamilyMembersService } from './family-members.service';
import { CreateFamilyMemberDto } from './dto/create-family-member.dto';
import { UpdateFamilyMemberDto } from './dto/update-family-member.dto';
import { UpdateFamilyMemberStatusDto } from './dto/update-family-member-status.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
export declare class FamilyMembersController {
    private readonly familyMembersService;
    constructor(familyMembersService: FamilyMembersService);
    findAll(pagination: PaginationDto): Promise<import("../common").PaginatedResponse<import("./entities/family-member.entity").FamilyMember>>;
    create(dto: CreateFamilyMemberDto): Promise<import("./entities/family-member.entity").FamilyMember>;
    update(id: number, dto: UpdateFamilyMemberDto): Promise<import("./entities/family-member.entity").FamilyMember>;
    updateStatus(id: number, dto: UpdateFamilyMemberStatusDto): Promise<import("./entities/family-member.entity").FamilyMember>;
}

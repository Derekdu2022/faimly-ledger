import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FamilyMember } from './entities/family-member.entity';
import { CreateFamilyMemberDto } from './dto/create-family-member.dto';
import { UpdateFamilyMemberDto } from './dto/update-family-member.dto';
import { UpdateFamilyMemberStatusDto } from './dto/update-family-member-status.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';

@Injectable()
export class FamilyMembersService {
  constructor(
    @InjectRepository(FamilyMember)
    private readonly familyMemberRepository: Repository<FamilyMember>,
  ) {}

  async findAll(pagination: PaginationDto): Promise<PaginatedResponse<FamilyMember>> {
    const { page, pageSize } = pagination;
    const [data, total] = await this.familyMemberRepository.findAndCount({
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { data, total, page, pageSize };
  }

  async findOne(id: number): Promise<FamilyMember> {
    const member = await this.familyMemberRepository.findOne({ where: { id } });
    if (!member) {
      throw new NotFoundException('家庭成员不存在');
    }
    return member;
  }

  async create(dto: CreateFamilyMemberDto): Promise<FamilyMember> {
    const member = this.familyMemberRepository.create(dto);
    return this.familyMemberRepository.save(member);
  }

  async update(id: number, dto: UpdateFamilyMemberDto): Promise<FamilyMember> {
    const member = await this.findOne(id);
    Object.assign(member, dto);
    return this.familyMemberRepository.save(member);
  }

  async updateStatus(id: number, dto: UpdateFamilyMemberStatusDto): Promise<FamilyMember> {
    const member = await this.findOne(id);
    member.status = dto.status;
    return this.familyMemberRepository.save(member);
  }
}

import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { FamilyMembersService } from './family-members.service';
import { CreateFamilyMemberDto } from './dto/create-family-member.dto';
import { UpdateFamilyMemberDto } from './dto/update-family-member.dto';
import { UpdateFamilyMemberStatusDto } from './dto/update-family-member-status.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { PaginationDto } from '../common/dto/pagination.dto';

@Controller('family-members')
@Roles(Role.ADMIN)
export class FamilyMembersController {
  constructor(private readonly familyMembersService: FamilyMembersService) {}

  @Get()
  findAll(@Query() pagination: PaginationDto) {
    return this.familyMembersService.findAll(pagination);
  }

  @Post()
  create(@Body() dto: CreateFamilyMemberDto) {
    return this.familyMembersService.create(dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFamilyMemberDto,
  ) {
    return this.familyMembersService.update(id, dto);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFamilyMemberStatusDto,
  ) {
    return this.familyMembersService.updateStatus(id, dto);
  }
}

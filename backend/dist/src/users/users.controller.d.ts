import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<Omit<import("./entities/user.entity").User, "passwordHash">[]>;
    create(dto: CreateUserDto): Promise<Omit<import("./entities/user.entity").User, "passwordHash">>;
    update(id: number, dto: UpdateUserDto): Promise<Omit<import("./entities/user.entity").User, "passwordHash">>;
    updateStatus(id: number, dto: UpdateUserStatusDto): Promise<Omit<import("./entities/user.entity").User, "passwordHash">>;
}

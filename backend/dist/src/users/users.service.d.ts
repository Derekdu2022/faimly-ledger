import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RefreshToken } from '../auth/entities/refresh-token.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';
export declare class UsersService {
    private readonly userRepository;
    private readonly refreshTokenRepository;
    constructor(userRepository: Repository<User>, refreshTokenRepository: Repository<RefreshToken>);
    findAll(): Promise<Omit<User, 'passwordHash'>[]>;
    create(dto: CreateUserDto): Promise<Omit<User, 'passwordHash'>>;
    update(id: number, dto: UpdateUserDto): Promise<Omit<User, 'passwordHash'>>;
    updateStatus(id: number, dto: UpdateUserStatusDto): Promise<Omit<User, 'passwordHash'>>;
}

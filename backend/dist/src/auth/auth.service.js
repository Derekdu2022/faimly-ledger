"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const crypto_1 = require("crypto");
const user_entity_1 = require("../users/entities/user.entity");
const refresh_token_entity_1 = require("./entities/refresh-token.entity");
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MINUTES = 15;
const ACCESS_TOKEN_EXPIRES_IN = 3600;
const REFRESH_TOKEN_EXPIRES_DAYS = 7;
let AuthService = class AuthService {
    userRepository;
    refreshTokenRepository;
    jwtService;
    constructor(userRepository, refreshTokenRepository, jwtService) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.jwtService = jwtService;
    }
    async validateUser(username, password) {
        const user = await this.userRepository.findOne({ where: { username } });
        if (!user) {
            return null;
        }
        if (user.status === 'DISABLED') {
            throw new common_1.HttpException('账户已被禁用', common_1.HttpStatus.UNAUTHORIZED);
        }
        if (user.lockedUntil && user.lockedUntil > new Date()) {
            throw new common_1.HttpException('账户已锁定，请15分钟后重试', common_1.HttpStatus.LOCKED);
        }
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            await this.handleFailedLogin(user);
            return null;
        }
        await this.userRepository.update(user.id, {
            failedLoginAttempts: 0,
            lockedUntil: null,
        });
        return user;
    }
    async handleFailedLogin(user) {
        const newAttempts = user.failedLoginAttempts + 1;
        if (newAttempts >= MAX_FAILED_ATTEMPTS) {
            const lockedUntil = new Date();
            lockedUntil.setMinutes(lockedUntil.getMinutes() + LOCK_DURATION_MINUTES);
            await this.userRepository.update(user.id, {
                failedLoginAttempts: newAttempts,
                lockedUntil,
            });
        }
        else {
            await this.userRepository.update(user.id, {
                failedLoginAttempts: newAttempts,
            });
        }
    }
    async login(user) {
        const payload = { sub: user.id, role: user.role };
        const accessToken = this.jwtService.sign(payload, {
            expiresIn: ACCESS_TOKEN_EXPIRES_IN,
        });
        const refreshTokenValue = (0, crypto_1.randomUUID)();
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_EXPIRES_DAYS);
        const refreshToken = this.refreshTokenRepository.create({
            userId: user.id,
            token: refreshTokenValue,
            expiresAt,
            revoked: false,
        });
        await this.refreshTokenRepository.save(refreshToken);
        return {
            accessToken,
            refreshToken: refreshTokenValue,
            expiresIn: ACCESS_TOKEN_EXPIRES_IN,
        };
    }
    async refreshToken(token) {
        const refreshToken = await this.refreshTokenRepository.findOne({
            where: { token },
            relations: ['user'],
        });
        if (!refreshToken) {
            throw new common_1.UnauthorizedException('无效的刷新令牌');
        }
        if (refreshToken.revoked) {
            throw new common_1.UnauthorizedException('刷新令牌已撤销');
        }
        if (refreshToken.expiresAt < new Date()) {
            throw new common_1.UnauthorizedException('刷新令牌已过期');
        }
        const user = refreshToken.user;
        if (user.status === 'DISABLED') {
            throw new common_1.UnauthorizedException('账户已被禁用');
        }
        const payload = { sub: user.id, role: user.role };
        const accessToken = this.jwtService.sign(payload, {
            expiresIn: ACCESS_TOKEN_EXPIRES_IN,
        });
        return { accessToken };
    }
    async logout(userId, token) {
        await this.refreshTokenRepository.update({ userId, token }, { revoked: true });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(refresh_token_entity_1.RefreshToken)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map
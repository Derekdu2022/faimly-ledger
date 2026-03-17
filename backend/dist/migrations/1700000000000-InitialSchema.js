"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialSchema1700000000000 = void 0;
class InitialSchema1700000000000 {
    name = 'InitialSchema1700000000000';
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`users\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`username\` VARCHAR(50) NOT NULL,
        \`passwordHash\` VARCHAR(255) NOT NULL,
        \`role\` ENUM('ADMIN', 'MEMBER') NOT NULL DEFAULT 'MEMBER',
        \`status\` ENUM('ACTIVE', 'DISABLED') NOT NULL DEFAULT 'ACTIVE',
        \`failedLoginAttempts\` INT NOT NULL DEFAULT 0,
        \`lockedUntil\` DATETIME NULL,
        \`createdAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        PRIMARY KEY (\`id\`),
        UNIQUE INDEX \`IDX_users_username\` (\`username\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`family_members\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`name\` VARCHAR(50) NOT NULL,
        \`relation\` VARCHAR(50) NOT NULL,
        \`phone\` VARCHAR(20) NULL,
        \`status\` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
        \`createdAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`contacts\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`name\` VARCHAR(100) NOT NULL,
        \`relationTag\` VARCHAR(50) NULL,
        \`phone\` VARCHAR(20) NULL,
        \`remark\` TEXT NULL,
        \`createdAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        PRIMARY KEY (\`id\`),
        INDEX \`idx_contact_name\` (\`name\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`categories\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`name\` VARCHAR(50) NOT NULL,
        \`icon\` VARCHAR(100) NULL,
        \`status\` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
        \`isDefault\` TINYINT NOT NULL DEFAULT 0,
        \`sortOrder\` INT NOT NULL DEFAULT 0,
        \`createdAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`events\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`name\` VARCHAR(100) NOT NULL,
        \`eventDate\` DATE NOT NULL,
        \`location\` VARCHAR(200) NULL,
        \`remark\` TEXT NULL,
        \`status\` ENUM('ACTIVE', 'ARCHIVED') NOT NULL DEFAULT 'ACTIVE',
        \`createdAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        PRIMARY KEY (\`id\`),
        INDEX \`idx_event_date\` (\`eventDate\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`gift_records\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`contactId\` INT NOT NULL,
        \`familyMemberId\` INT NULL,
        \`categoryId\` INT NOT NULL,
        \`eventId\` INT NULL,
        \`amount\` INT NOT NULL,
        \`direction\` ENUM('INCOME', 'EXPENSE') NOT NULL,
        \`occurredAt\` DATE NOT NULL,
        \`remark\` VARCHAR(500) NULL,
        \`createdBy\` INT NOT NULL,
        \`createdAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        \`deletedAt\` DATETIME(6) NULL,
        PRIMARY KEY (\`id\`),
        INDEX \`idx_record_contact\` (\`contactId\`),
        INDEX \`idx_record_category\` (\`categoryId\`),
        INDEX \`idx_record_occurred\` (\`occurredAt\`),
        INDEX \`idx_record_direction\` (\`direction\`),
        INDEX \`idx_record_created_by\` (\`createdBy\`),
        CONSTRAINT \`CHK_amount_positive\` CHECK (\`amount\` > 0),
        CONSTRAINT \`FK_gift_records_contact\` FOREIGN KEY (\`contactId\`) REFERENCES \`contacts\` (\`id\`) ON DELETE RESTRICT ON UPDATE CASCADE,
        CONSTRAINT \`FK_gift_records_family_member\` FOREIGN KEY (\`familyMemberId\`) REFERENCES \`family_members\` (\`id\`) ON DELETE SET NULL ON UPDATE CASCADE,
        CONSTRAINT \`FK_gift_records_category\` FOREIGN KEY (\`categoryId\`) REFERENCES \`categories\` (\`id\`) ON DELETE RESTRICT ON UPDATE CASCADE,
        CONSTRAINT \`FK_gift_records_event\` FOREIGN KEY (\`eventId\`) REFERENCES \`events\` (\`id\`) ON DELETE SET NULL ON UPDATE CASCADE,
        CONSTRAINT \`FK_gift_records_creator\` FOREIGN KEY (\`createdBy\`) REFERENCES \`users\` (\`id\`) ON DELETE RESTRICT ON UPDATE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`audit_logs\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`operatorId\` INT NOT NULL,
        \`operatorName\` VARCHAR(50) NOT NULL,
        \`action\` VARCHAR(50) NOT NULL,
        \`entityType\` VARCHAR(50) NOT NULL,
        \`entityId\` INT NOT NULL,
        \`details\` JSON NULL,
        \`createdAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        PRIMARY KEY (\`id\`),
        INDEX \`idx_audit_time\` (\`createdAt\`),
        CONSTRAINT \`FK_audit_logs_operator\` FOREIGN KEY (\`operatorId\`) REFERENCES \`users\` (\`id\`) ON DELETE RESTRICT ON UPDATE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`system_configs\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`configKey\` VARCHAR(100) NOT NULL,
        \`configValue\` VARCHAR(500) NOT NULL,
        \`updatedAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        PRIMARY KEY (\`id\`),
        UNIQUE INDEX \`IDX_system_configs_configKey\` (\`configKey\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`refresh_tokens\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`userId\` INT NOT NULL,
        \`token\` VARCHAR(500) NOT NULL,
        \`expiresAt\` DATETIME NOT NULL,
        \`revoked\` TINYINT NOT NULL DEFAULT 0,
        \`createdAt\` DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        PRIMARY KEY (\`id\`),
        UNIQUE INDEX \`IDX_refresh_tokens_token\` (\`token\`),
        CONSTRAINT \`FK_refresh_tokens_user\` FOREIGN KEY (\`userId\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE ON UPDATE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE IF EXISTS \`refresh_tokens\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`audit_logs\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`gift_records\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`system_configs\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`events\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`categories\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`contacts\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`family_members\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`users\``);
    }
}
exports.InitialSchema1700000000000 = InitialSchema1700000000000;
//# sourceMappingURL=1700000000000-InitialSchema.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedAdminUser1700000000002 = void 0;
class SeedAdminUser1700000000002 {
    name = 'SeedAdminUser1700000000002';
    async up(queryRunner) {
        await queryRunner.query(`
      INSERT INTO \`users\` (\`username\`, \`passwordHash\`, \`role\`, \`status\`, \`failedLoginAttempts\`, \`createdAt\`, \`updatedAt\`) 
      VALUES ('admin', '$2b$10$.kKCXuI81peqxPcYqs.bZeTG1rBbhJorK5It4ranobP7FgqlMDrBa', 'ADMIN', 'ACTIVE', 0, NOW(), NOW())
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`
      DELETE FROM \`users\` WHERE \`username\` = 'admin'
    `);
    }
}
exports.SeedAdminUser1700000000002 = SeedAdminUser1700000000002;
//# sourceMappingURL=1700000000002-SeedAdminUser.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedData1700000000001 = void 0;
class SeedData1700000000001 {
    name = 'SeedData1700000000001';
    async up(queryRunner) {
        await queryRunner.query(`
      INSERT INTO \`categories\` (\`name\`, \`isDefault\`, \`sortOrder\`, \`status\`) VALUES
        ('份子钱', 1, 1, 'ACTIVE'),
        ('新年红包', 1, 2, 'ACTIVE'),
        ('压岁钱', 1, 3, 'ACTIVE'),
        ('生日礼金', 1, 4, 'ACTIVE'),
        ('探病慰问', 1, 5, 'ACTIVE'),
        ('其他', 1, 6, 'ACTIVE')
    `);
        await queryRunner.query(`
      INSERT INTO \`system_configs\` (\`configKey\`, \`configValue\`) VALUES
        ('currency_unit', 'CNY'),
        ('system_name', '家庭人情记账'),
        ('page_size', '20')
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`
      DELETE FROM \`system_configs\` WHERE \`configKey\` IN ('currency_unit', 'system_name', 'page_size')
    `);
        await queryRunner.query(`
      DELETE FROM \`categories\` WHERE \`isDefault\` = 1
    `);
    }
}
exports.SeedData1700000000001 = SeedData1700000000001;
//# sourceMappingURL=1700000000001-SeedData.js.map
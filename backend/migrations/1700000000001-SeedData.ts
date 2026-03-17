import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedData1700000000001 implements MigrationInterface {
  name = 'SeedData1700000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Seed 6 default categories
    await queryRunner.query(`
      INSERT INTO \`categories\` (\`name\`, \`isDefault\`, \`sortOrder\`, \`status\`) VALUES
        ('份子钱', 1, 1, 'ACTIVE'),
        ('新年红包', 1, 2, 'ACTIVE'),
        ('压岁钱', 1, 3, 'ACTIVE'),
        ('生日礼金', 1, 4, 'ACTIVE'),
        ('探病慰问', 1, 5, 'ACTIVE'),
        ('其他', 1, 6, 'ACTIVE')
    `);

    // Seed 3 default system config items
    await queryRunner.query(`
      INSERT INTO \`system_configs\` (\`configKey\`, \`configValue\`) VALUES
        ('currency_unit', 'CNY'),
        ('system_name', '家庭人情记账'),
        ('page_size', '20')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove seeded system configs
    await queryRunner.query(`
      DELETE FROM \`system_configs\` WHERE \`configKey\` IN ('currency_unit', 'system_name', 'page_size')
    `);

    // Remove seeded default categories
    await queryRunner.query(`
      DELETE FROM \`categories\` WHERE \`isDefault\` = 1
    `);
  }
}

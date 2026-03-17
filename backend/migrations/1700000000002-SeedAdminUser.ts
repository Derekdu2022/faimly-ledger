import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedAdminUser1700000000002 implements MigrationInterface {
  name = 'SeedAdminUser1700000000002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Check if admin user already exists
    const result = await queryRunner.query(`
      SELECT COUNT(*) as count FROM \`users\` WHERE \`username\` = 'admin'
    `);
    
    const adminExists = result && result[0] && result[0].count > 0;
    
    // Only create admin user if it doesn't exist
    if (!adminExists) {
      // Create default admin user
      // Username: admin
      // Password: admin (bcrypt hash with 10 rounds)
      // ⚠️ WARNING: Change this password immediately after first login in production!
      await queryRunner.query(`
        INSERT INTO \`users\` (\`username\`, \`passwordHash\`, \`role\`, \`status\`, \`failedLoginAttempts\`, \`createdAt\`, \`updatedAt\`) 
        VALUES ('admin', '$2b$10$.kKCXuI81peqxPcYqs.bZeTG1rBbhJorK5It4ranobP7FgqlMDrBa', 'ADMIN', 'ACTIVE', 0, NOW(), NOW())
      `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove default admin user
    await queryRunner.query(`
      DELETE FROM \`users\` WHERE \`username\` = 'admin'
    `);
  }
}

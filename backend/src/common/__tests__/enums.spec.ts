import { Direction } from '../enums/direction.enum';
import { Role } from '../enums/role.enum';

describe('Direction enum', () => {
  it('should have INCOME and EXPENSE values', () => {
    expect(Direction.INCOME).toBe('INCOME');
    expect(Direction.EXPENSE).toBe('EXPENSE');
  });

  it('should have exactly 2 members', () => {
    expect(Object.keys(Direction)).toHaveLength(2);
  });
});

describe('Role enum', () => {
  it('should have ADMIN and MEMBER values', () => {
    expect(Role.ADMIN).toBe('ADMIN');
    expect(Role.MEMBER).toBe('MEMBER');
  });

  it('should have exactly 2 members', () => {
    expect(Object.keys(Role)).toHaveLength(2);
  });
});

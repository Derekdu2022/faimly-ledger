import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { PaginationDto } from '../dto/pagination.dto';

describe('PaginationDto', () => {
  function toDto(plain: Record<string, unknown>): PaginationDto {
    return plainToInstance(PaginationDto, plain);
  }

  it('should use default values when no input provided', async () => {
    const dto = toDto({});
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(1);
    expect(dto.pageSize).toBe(20);
  });

  it('should accept valid page and pageSize', async () => {
    const dto = toDto({ page: 3, pageSize: 50 });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(3);
    expect(dto.pageSize).toBe(50);
  });

  it('should reject page less than 1', async () => {
    const dto = toDto({ page: 0 });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('page');
  });

  it('should reject pageSize greater than 100', async () => {
    const dto = toDto({ pageSize: 101 });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('pageSize');
  });

  it('should reject pageSize less than 1', async () => {
    const dto = toDto({ pageSize: 0 });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('pageSize');
  });

  it('should transform string values to numbers', async () => {
    const dto = toDto({ page: '2', pageSize: '30' });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(2);
    expect(dto.pageSize).toBe(30);
  });

  it('should accept pageSize of exactly 100', async () => {
    const dto = toDto({ pageSize: 100 });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });
});

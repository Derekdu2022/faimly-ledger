import { AllExceptionsFilter } from '../filters/all-exceptions.filter';
import { ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';

describe('AllExceptionsFilter', () => {
  let filter: AllExceptionsFilter;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;
  let mockHost: ArgumentsHost;

  beforeEach(() => {
    filter = new AllExceptionsFilter();
    mockJson = jest.fn();
    mockStatus = jest.fn().mockReturnValue({ json: mockJson });
    mockHost = {
      switchToHttp: () => ({
        getResponse: () => ({ status: mockStatus }),
        getRequest: () => ({}),
      }),
    } as unknown as ArgumentsHost;
  });

  it('should handle HttpException with string response', () => {
    const exception = new HttpException('Not Found', HttpStatus.NOT_FOUND);
    filter.catch(exception, mockHost);

    expect(mockStatus).toHaveBeenCalledWith(404);
    const body = mockJson.mock.calls[0][0];
    expect(body.statusCode).toBe(404);
    expect(body.timestamp).toBeDefined();
  });

  it('should handle HttpException with object response', () => {
    const exception = new HttpException(
      { message: '参数错误', error: 'Bad Request' },
      HttpStatus.BAD_REQUEST,
    );
    filter.catch(exception, mockHost);

    expect(mockStatus).toHaveBeenCalledWith(400);
    const body = mockJson.mock.calls[0][0];
    expect(body.statusCode).toBe(400);
    expect(body.message).toBe('参数错误');
    expect(body.error).toBe('Bad Request');
    expect(body.timestamp).toBeDefined();
  });

  it('should handle unknown exceptions as 500', () => {
    const exception = new Error('unexpected');
    filter.catch(exception, mockHost);

    expect(mockStatus).toHaveBeenCalledWith(500);
    const body = mockJson.mock.calls[0][0];
    expect(body.statusCode).toBe(500);
    expect(body.message).toBe('服务器内部错误');
    expect(body.error).toBe('Internal Server Error');
    expect(body.timestamp).toBeDefined();
  });

  it('should include ISO timestamp in response', () => {
    filter.catch(new Error(), mockHost);
    const body = mockJson.mock.calls[0][0];
    expect(() => new Date(body.timestamp)).not.toThrow();
  });
});

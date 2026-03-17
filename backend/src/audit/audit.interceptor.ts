import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuditService } from './audit.service';

const METHOD_ACTION_MAP: Record<string, string> = {
  POST: 'CREATE',
  PUT: 'UPDATE',
  PATCH: 'UPDATE',
  DELETE: 'DELETE',
};

/**
 * Extracts a PascalCase entity type from a URL path segment.
 * e.g. /api/gift-records/1 → GiftRecord
 *      /api/categories/5/status → Category
 */
function extractEntityType(url: string): string {
  // Remove query string
  const path = url.split('?')[0];
  // Split by '/' and filter empty segments
  const segments = path.split('/').filter(Boolean);

  // Find the first non-'api' segment that looks like a resource name (not a number)
  const resourceSegment = segments.find(
    (s) => s !== 'api' && !/^\d+$/.test(s),
  );

  if (!resourceSegment) return 'Unknown';

  // Convert kebab-case to PascalCase and singularize naively
  const pascal = resourceSegment
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  // Simple singularization: remove trailing 's' if present
  return pascal.endsWith('s') ? pascal.slice(0, -1) : pascal;
}

/**
 * Extracts the entity ID from route params or response body.
 */
function extractEntityId(
  params: Record<string, string>,
  body: any,
): number {
  // Prefer route param 'id'
  if (params?.id && !isNaN(Number(params.id))) {
    return Number(params.id);
  }
  // Fall back to response body id
  if (body?.id && !isNaN(Number(body.id))) {
    return Number(body.id);
  }
  return 0;
}

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private readonly auditService: AuditService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const method: string = request.method?.toUpperCase();

    // Only intercept write operations
    if (!METHOD_ACTION_MAP[method]) {
      return next.handle();
    }

    const action = METHOD_ACTION_MAP[method];
    const user = request.user as
      | { userId: number; role: string; username?: string }
      | undefined;

    // Skip if no authenticated user (e.g. public endpoints)
    if (!user?.userId) {
      return next.handle();
    }

    const entityType = extractEntityType(request.url as string);
    const params: Record<string, string> = request.params ?? {};

    return next.handle().pipe(
      tap((responseBody) => {
        const entityId = extractEntityId(params, responseBody);
        const operatorName =
          (user as any).username ?? String(user.userId);

        this.auditService
          .log({
            operatorId: user.userId,
            operatorName,
            action,
            entityType,
            entityId,
            details: null,
          })
          .catch(() => {
            // Audit logging should never break the main flow
          });
      }),
    );
  }
}

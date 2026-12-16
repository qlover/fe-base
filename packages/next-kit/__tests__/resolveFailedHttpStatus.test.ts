import { describe, expect, it } from 'vitest';
import { API_SERVER_ERROR } from '../src/common/config/i18nIdentifiers';
import { resolveFailedHttpStatus } from '../src/server/utils/resolveFailedHttpStatus';

describe('resolveFailedHttpStatus', () => {
  it('keeps an explicit status', () => {
    expect(resolveFailedHttpStatus('api:login_required', 302)).toBe(302);
  });

  it('maps login, permission, and server ids', () => {
    expect(resolveFailedHttpStatus('api:login_required', undefined)).toBe(401);
    expect(resolveFailedHttpStatus('api:not_authorized', undefined)).toBe(401);
    expect(resolveFailedHttpStatus('api:cli_token_invalid', undefined)).toBe(
      401
    );
    expect(resolveFailedHttpStatus('api:permission_denied', undefined)).toBe(
      403
    );
    expect(resolveFailedHttpStatus('api:server__error', undefined)).toBe(500);
    expect(resolveFailedHttpStatus(API_SERVER_ERROR, undefined)).toBe(500);
  });

  it('leaves other stable ids at 400', () => {
    expect(resolveFailedHttpStatus('api:otp_code_invalid', undefined)).toBe(
      400
    );
    expect(resolveFailedHttpStatus(undefined, undefined)).toBe(400);
  });
});

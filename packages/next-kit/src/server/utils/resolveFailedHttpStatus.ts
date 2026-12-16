import { API_SERVER_ERROR } from '../../common/config/i18nIdentifiers';

/**
 * 业务错误 id 到 HTTP 状态。未列入的稳定 id 仍是 400（校验失败、业务拒绝）。
 * 调用方若已写入 `serverContext.httpStatus`（如 OAuth 错误自带 status），以该值为准。
 */
const HTTP_STATUS_BY_ERROR_ID: Readonly<Record<string, number>> = {
  'api:login_required': 401,
  'api:not_authorized': 401,
  'api:cli_token_invalid': 401,
  'api:permission_denied': 403,
  'api:server__error': 500,
  [API_SERVER_ERROR]: 500
};

/**
 * 失败 JSON 的 HTTP 状态。
 *
 * @param errorId - 信封上的稳定错误 id
 * @param explicitStatus - 路由或 OAuth 错误已经指定的状态
 * @returns 4xx/5xx；没有更具体映射时为 400
 */
export function resolveFailedHttpStatus(
  errorId: string | undefined,
  explicitStatus: number | undefined
): number {
  if (typeof explicitStatus === 'number') {
    return explicitStatus;
  }
  if (errorId && HTTP_STATUS_BY_ERROR_ID[errorId] != null) {
    return HTTP_STATUS_BY_ERROR_ID[errorId];
  }
  return 400;
}

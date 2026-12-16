/**
 * Server / Node / Next.js route-handler layer.
 *
 * Rules:
 * - May import from `../common`
 * - Must NOT import from `../client`
 * - May use Node APIs, `next/server`, cookies, headers, etc.
 */

export { NEXT_KIT_COMMON } from '../common/markers';
export { NEXT_KIT_SERVER } from './markers';

export type { UserLoginContext } from './interfaces/UserLoginContext';
export type {
  BootstrapServerRoot,
  BootstrapServerContextOptions,
  BootstrapServerPlugin,
  BootstrapServerContext,
  BootstrapServerInterface
} from './interfaces/BootstrapServerInterface';
export type {
  ServerState,
  ServerContextResetParams,
  ServerContextInterface
} from './interfaces/ServerContextInterface';
export type { ServerAuthInterface } from './interfaces/ServerAuthInterface';
export type {
  SiteSettingsStoreInterface,
  SiteSettingStoreRowType,
  SiteSettingUpsertInputType
} from './interfaces/SiteSettingsStoreInterface';
export type {
  SiteSettingsServiceInterface,
  SiteSettingPrimitiveType
} from './interfaces/SiteSettingsServiceInterface';
export type { ApiCorsConfigLoaderInterface } from './interfaces/ApiCorsConfigLoaderInterface';
export type { PermissionGuardInterface } from './interfaces/PermissionGuardInterface';
export {
  RequirePermissionPlugin,
  type RequirePermissionResolveGuardType
} from './plugins/RequirePermissionPlugin';
export {
  Operators,
  type WhereOperation,
  type Where,
  type OperatorType,
  type FilterTriple,
  type RepoSearchParams,
  type RepoSearchInterface,
  type RepoInsertParams,
  type RepoInsertGetParams,
  type RepositoryInterface
} from './interfaces/DBBridgeInterface';

export {
  BootstrapServer,
  type BootstrapServerDeps
} from './BootstrapServer';
export {
  ApiServer,
  isApiServerContext,
  type ApiServerContext,
  type ApiServerDeps,
  type BinaryApiPayload
} from './ApiServer';

export { BaseRepository } from './repositorys/BaseRepository';
export {
  SupabaseRepo,
  type SupabaseRepoDeps
} from './repositorys/SupabaseRepo';
export {
  RequestLogsRepository,
  type RequestLogsRepositoryDeps,
  type HttpRequestLogParams
} from './repositorys/RequestLogsRepository';

export {
  PasswordEncrypt
} from './utils/PasswordEncrypt';
export { TokenEncryption } from './utils/TokenEncryption';
export {
  isApiCorsEnabled,
  findMatchingCorsRule,
  buildApiCorsHeaders,
  apiCorsPreflightResponse,
  type ApiCorsConfig,
  type ApiCorsRule,
  type ApiCorsHeaderOptions
} from './utils/apiCors';
export {
  buildRuntimeCorsConfig,
  type RuntimeCorsConfigType
} from './utils/resolveRuntimeCorsConfig';
export {
  ApiCorsPlugin,
  type ApiCorsPluginOptionsType
} from './plugins/ApiCorsPlugin';
export {
  AbstractSiteSettingsService,
  type SiteSettingsSnapshotType,
  type SiteSettingsCachedSnapshotType,
  type SiteSettingsKvCacheType
} from './services/AbstractSiteSettingsService';
export { createLogger, type ServerLoggerConfig } from './utils/createLogger';
export {
  NextApiHandler,
  ResultContext,
  type ResultHandlerContext,
  type ResultHandlerInterface
} from './utils/NextApiHandler';
export {
  isApiErrorDiagnosticsEnabled,
  isStableApiErrorId,
  toClientFacingExecutorError,
  toStableApiExecutorError
} from './utils/normalizeApiExecutorError';
export { resolveFailedHttpStatus } from './utils/resolveFailedHttpStatus';
export {
  createApiAuditMatcher,
  type ApiAuditMatcher,
  type ApiAuditRule
} from './utils/createApiAuditMatcher';
export {
  extractPostgrestError,
  isPostgrestRangeNotSatisfiable,
  parsePostgrestRowCount,
  type PostgrestErrorShape
} from './utils/postgrestError';
export { getClientIpFromRequest } from './utils/getClientIpFromRequest';
export {
  MemoryKvCacheService,
  type KvCacheInterface,
  type KvCacheSetOptions,
  type MemoryKvListEntry
} from './services/MemoryKvCacheService';
export {
  OtpSendRateLimitService,
  OTP_SEND_COOLDOWN_MS,
  type OtpSendRateLimitServiceOptions
} from './services/OtpSendRateLimitService';

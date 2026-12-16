import { ExecutorError } from '@qlover/fe-corekit/executor';
import { isI18nKey, type TranslateFn } from '@qlover/next-kit/common';

/**
 * 把接口错误收成一句给用户看的话。
 *
 * 优先翻译稳定 id；词条缺失或译文仍是 id 本身时用调用方准备好的句子，
 * 避免页面上出现 `api:…`。
 *
 * @param err - 捕获到的异常
 * @param fallback - 没有可展示译文时的句子
 * @param t - 当前语言的翻译函数
 */
export function describeApiError(
  err: unknown,
  fallback: string,
  t: TranslateFn
): string {
  const key =
    err instanceof ExecutorError && isI18nKey(err.id)
      ? err.id
      : err instanceof Error && isI18nKey(err.message)
        ? err.message
        : '';
  if (key) {
    const text = t(key);
    return !text || text === key ? fallback : text;
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return fallback;
}

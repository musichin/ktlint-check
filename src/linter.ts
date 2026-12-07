import type { Options } from './types.js';

function buildArguments(options?: Options): string[] {
  const args: string[] = [];
  if (options === undefined) {
    return args;
  }

  const {
    patterns,
    format,
    ignoreAutocorrectFailures,
    limit,
    relative,
    reporter,
    ruleset,
    editorconfig,
    baseline,
    logLevel,
  } = options;

  if (logLevel !== undefined) {
    args.push(`--log-level=${logLevel}`);
  }

  if (format === true) {
    args.push('--format');
  }

  if (ignoreAutocorrectFailures === true) {
    args.push('--ignore-autocorrect-failures');
  }

  if (limit !== undefined) {
    args.push(`--limit=${limit.toFixed()}`);
  }

  if (relative === true) {
    args.push('--relative');
  }

  if (reporter !== undefined) {
    reporter.forEach((r) => void args.push(`--reporter=${r}`));
  }

  if (ruleset !== undefined) {
    args.push(`--ruleset=${ruleset}`);
  }

  if (editorconfig !== undefined) {
    args.push(`--editorconfig=${editorconfig}`);
  }

  if (baseline !== undefined) {
    args.push(`--baseline=${baseline}`);
  }

  if (patterns !== undefined) {
    patterns.forEach((pattern) => void args.push(pattern));
  }

  return args;
}

export { buildArguments };

import { buildArguments } from '../src/linter';
import type { Options } from '../src/types';

describe('#linter', () => {
  describe('#buildArguments', () => {
    test('undefined arguments', () => {
      const args = buildArguments(undefined);
      expect(args.length).toStrictEqual(0);
    });
    test('empty arguments', () => {
      const options: Options = {};
      const args = buildArguments(options);
      expect(args.length).toStrictEqual(0);
    });
    test('all arguments', () => {
      const options: Options = {
        format: true,
        limit: 10,
        ignoreAutocorrectFailures: true,
        relative: true,
        reporter: ['testReporter'],
        ruleset: 'testRuleset',
        editorconfig: 'testEditorconfig',
        baseline: 'testBaseline',
        logLevel: 'info',
        patterns: ['testPattern'],
      };
      const args = buildArguments(options);

      expect(args.length).toStrictEqual(10);
      expect(args).toContain('testPattern');
      expect(args).toContain('--format');
      expect(args).toContain('--limit=10');
      expect(args).toContain('--ignore-autocorrect-failures');
      expect(args).toContain('--relative');
      expect(args).toContain('--reporter=testReporter');
      expect(args).toContain('--ruleset=testRuleset');
      expect(args).toContain('--editorconfig=testEditorconfig');
      expect(args).toContain('--baseline=testBaseline');
      expect(args).toContain('--log-level=info');
    });
  });
});

import { install } from '../src/setup-reporter';

describe('#setup-reporter', () => {
  describe('#install', () => {
    test.each([
      ['1.0.0', '3.5.0'],
      ['1.8.0', '3.5.0'],
      ['2.0.0', '4.0.0'],
      ['2.0.0-ALPHA-5', '4.0.0'],
    ])(
      'ktlint %s uses reporter %s',
      async (ktlintVersion, reporterVersion) => {
        const tool = await install(ktlintVersion);
        expect(tool).toBeTruthy();
        expect(tool.name).toStrictEqual('ktlint-github-reporter');
        expect(tool.version).toStrictEqual(reporterVersion);
      },
      60_000,
    );

    test('unsupported ktlint version', async () => {
      await expect(install('0.50.0')).rejects.toThrow('No ktlint-github-reporter available for ktlint 0.50.0');
    });
  });
});

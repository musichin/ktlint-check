import semver from 'semver';
import { getOrDownload } from './tool-provisioner.js';
import type { Tool } from './types.js';

const TOOL_NAME = 'ktlint-github-reporter';
const TOOL_FILENAME = `${TOOL_NAME}.jar`;

const TOOL_RELEASES = [
  {
    version: '4.0.0',
    sha256: '7bbe97247d059b65b6e9b4bb6251811502e82bc11d20e87e80bb726c89d0b26f',
    requiredKtlintVersion: '>=2.x',
  },
  {
    version: '3.5.0',
    sha256: '79b1991c86420dbdd6d9e40fe45adf1c89069e79a37cb6d6dfbae8fa83a5e410',
    requiredKtlintVersion: '1.x',
  },
];

function selectRelease(ktlintVersion: string) {
  const release = TOOL_RELEASES.find(({ requiredKtlintVersion }) =>
    semver.satisfies(ktlintVersion, requiredKtlintVersion, { includePrerelease: true }),
  );
  if (release === undefined) {
    throw new Error(`No ${TOOL_NAME} available for ktlint ${ktlintVersion}`);
  }
  return release;
}

function buildDownloadUrl(version: string): string {
  return `https://github.com/musichin/ktlint-github-reporter/releases/download/${version}/${TOOL_FILENAME}`;
}

async function install(ktlintVersion: string): Promise<Tool> {
  const { version, sha256 } = selectRelease(ktlintVersion);
  return getOrDownload(TOOL_NAME, version, buildDownloadUrl(version), TOOL_FILENAME, sha256);
}

export { install };

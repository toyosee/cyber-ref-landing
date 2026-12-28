// Everything that changes when a new version of CyberRef ships.
// The sha256 is the "digest" GitHub shows beside the file on the release page.
const repo = 'https://github.com/toyosee/cyberref-releases'
const version = '0.4.0'

export const release = {
  version,
  date: '4 October 2026',
  size: '7.4 MB',
  sha256: '44f2e7ee7c993c498c4542213dcbf8c382b8c7ec777bb80b4fed88608a5f5977',
  download: `${repo}/releases/download/v${version}/cyberref.exe`,
  page: `${repo}/releases/tag/v${version}`,
  all: `${repo}/releases`,
  issues: `${repo}/issues`,
}

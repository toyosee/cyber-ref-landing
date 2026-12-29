// Everything that changes when a new version of CyberRef ships.
// Each sha256 is the "digest" GitHub shows beside the file on the release page.
const repo = 'https://github.com/toyosee/cyberref-releases'
const version = '0.7.1'
// The version of the macOS and Linux files. If a release has only the Windows
// file, set this to the last version that had them, with its sizes and checksums.
const otherVersion = version

const files = [
  { system: 'Windows (64-bit)', version, name: 'cyberref.exe', size: '8.0 MB', sha256: 'ad4d65c0bdab18c07cd7628566466c8b24ba2cffee06c1438adda811e051b9b1' },
  { system: 'macOS (Apple silicon)', version: otherVersion, name: 'cyberref_darwin_arm64', size: '7.9 MB', sha256: 'd11ace6300eebda44304844bcac6bfc0e9e74889f1c21648835517d502d42d27' },
  { system: 'macOS (Intel)', version: otherVersion, name: 'cyberref_darwin_amd64', size: '8.5 MB', sha256: '903ce5d10080ad250fe0a8457c9b273c26d93e69852b1ed2e8c12184d8ab4ab2' },
  { system: 'Linux (64-bit)', version: otherVersion, name: 'cyberref_linux_amd64', size: '8.4 MB', sha256: '454232b8281986508692c0d7eb2d79f9b7598179867a4014a563f7c431364bc8' },
  { system: 'Linux (ARM64)', version: otherVersion, name: 'cyberref_linux_arm64', size: '7.8 MB', sha256: '9f486e0a97fd42d6ca49bb891cfa65b86429d6c2b34d8c7cec53399f77881e72' },
].map((file) => ({ ...file, url: `${repo}/releases/download/v${file.version}/${file.name}` }))

export const release = {
  version,
  files,
  windows: files[0],
  otherVersion,
  page: `${repo}/releases/tag/v${version}`,
  all: `${repo}/releases`,
  issues: `${repo}/issues`,
}

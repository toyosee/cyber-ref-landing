// Everything that changes when a new version of CyberRef ships.
// Each sha256 is the "digest" GitHub shows beside the file on the release page.
const repo = 'https://github.com/toyosee/cyberref-releases'
const version = '0.5.0'

const files = [
  { system: 'Windows (64-bit)', name: 'cyberref.exe', size: '7.6 MB', sha256: 'f8d219441136825b4eb09a6109da9c59cc4a37d73072c1996e8d15183eafabc6' },
  { system: 'macOS (Apple silicon)', name: 'cyberref_darwin_arm64', size: '7.6 MB', sha256: '2180c740d109c5bc0ac67d8f397fcf9c980e72a40b2416c1ec0b163935d80a19' },
  { system: 'macOS (Intel)', name: 'cyberref_darwin_amd64', size: '8.1 MB', sha256: 'd07183563080aa6923b808ca8c1f5c9e0bb5581ecf3dc3029294c1f782fa86ea' },
  { system: 'Linux (64-bit)', name: 'cyberref_linux_amd64', size: '8.0 MB', sha256: '210d5f36338ad38bc1c9d05c303e08cc625502a99c2434af1c0793821d5d479e' },
  { system: 'Linux (ARM64)', name: 'cyberref_linux_arm64', size: '7.4 MB', sha256: '601a52c296a8b6118a9e21ee60549f0af392518f6e8b1c66c996c7ef06b585aa' },
].map((file) => ({ ...file, url: `${repo}/releases/download/v${version}/${file.name}` }))

export const release = {
  version,
  files,
  windows: files[0],
  page: `${repo}/releases/tag/v${version}`,
  all: `${repo}/releases`,
  issues: `${repo}/issues`,
}

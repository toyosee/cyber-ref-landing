import { useEffect, useState } from 'react'
import { TrendingUp } from 'lucide-react'

const releases = 'https://api.github.com/repos/toyosee/cyberref-releases/releases?per_page=100'

// Counts the app files of every version, and leaves out files such as checksums.txt.
const total = (list) =>
  list
    .flatMap((r) => r.assets)
    .filter((a) => /^cyberref(\.exe|_)/.test(a.name))
    .reduce((sum, a) => sum + a.download_count, 0)

let loading // shared, so moving between pages asks GitHub only once

// Shows nothing until GitHub answers, or if it can't be reached.
export function DownloadCount() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let shown = true
    loading ??= fetch(releases)
      .then((r) => (r.ok ? r.json() : []))
      .then(total)
      .catch(() => 0)
    loading.then((n) => shown && setCount(n))
    return () => { shown = false }
  }, [])

  return count > 0 && (
    <p className="downloaded">
      <TrendingUp className="icon" />
      <strong>{count.toLocaleString('en')}</strong> {count === 1 ? 'download' : 'downloads'}
    </p>
  )
}

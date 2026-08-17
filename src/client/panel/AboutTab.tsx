/**
 * About tab: versions, upstream links, the Host-header technical note, and
 * the migration pointer for legacy dsh-web-search-wigolo users.
 */

import css from './panel.module.css'

const LINKS = [
  { label: 'wigolo (upstream daemon)', href: 'https://github.com/KnockOutEZ/wigolo' },
  { label: 'wigolo docs', href: 'https://knockoutez.github.io/wigolo/docs/' },
]

export function AboutTab(): React.JSX.Element {
  return (
    <div>
      <div className={css.kv} style={{ marginBottom: 14 }}>
        <span className={css.kvKey}>Plugin</span><span>dsh-wigolo 1.0.0</span>
        <span className={css.kvKey}>Providers</span><span>search + fetch (id: wigolo)</span>
        <span className={css.kvKey}>Tools</span><span>wigolo_search / crawl / extract / research / find_similar / cache / watch</span>
      </div>

      <div className={css.field}>
        <span className={css.label}>Links</span>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {LINKS.map((l) => (
            <li key={l.href}><a className={css.link} href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
          ))}
        </ul>
      </div>

      <div className={css.field}>
        <span className={css.label}>Why a Host header?</span>
        <p className={css.hint}>
          wigolo guards against DNS-rebinding by allowlisting Host values (localhost, loopback literals, and its own
          bind host). A daemon bound to 0.0.0.0 on a LAN machine therefore accepts requests whose Host header is
          0.0.0.0. Browsers/fetch refuse to set Host — the plugin uses node:http, which allows it. The default
          "auto" mode sends no custom header for local daemons and the bind-host trick for remote ones.
        </p>
      </div>

      <div className={css.field}>
        <span className={css.label}>Migrating from dsh-web-search-wigolo</span>
        <p className={css.hint}>
          Uninstall the old package, install this one, and point the cordis patch entry at dsh-wigolo. Env vars
          (WIGOLO_HOST_IP / WIGOLO_PORT) and the existing token file are imported automatically on first run.
          Provider ids stay "wigolo", so any existing searchProvider routing keeps working.
        </p>
      </div>
    </div>
  )
}

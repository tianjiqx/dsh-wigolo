/**
 * The Wigolo panel shell: header, four-tab bar, active tab content. The
 * summary is fetched once and passed down; saves propagate the fresh copy
 * back up through onSaved.
 */

import { useEffect, useState } from 'react'
import type { WigoloApi, ConfigUpdateResult } from '../api.ts'
import type { PanelController } from '../controller.ts'
import type { WigoloConfigSummary } from '../../protocol.ts'
import { AboutTab } from './AboutTab.tsx'
import { CacheTab } from './CacheTab.tsx'
import { ConnectionTab } from './ConnectionTab.tsx'
import { TakeoverTab } from './TakeoverTab.tsx'
import css from './panel.module.css'

/** The panel's tab identifiers. */
export type WigoloTab = 'connection' | 'takeover' | 'cache' | 'about'

const TABS: ReadonlyArray<{ id: WigoloTab; label: string }> = [
  { id: 'connection', label: 'Connection' },
  { id: 'takeover', label: 'Takeover & Tools' },
  { id: 'cache', label: 'Cache & Watch' },
  { id: 'about', label: 'About' },
]

export interface WigoloPanelProps {
  controller: PanelController
  api: WigoloApi
}

export function WigoloPanel({ controller, api }: WigoloPanelProps) {
  const [activeTab, setActiveTab] = useState<WigoloTab>('connection')
  const [summary, setSummary] = useState<WigoloConfigSummary | undefined>(undefined)
  const [loadErr, setLoadErr] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    api.getConfig()
      .then((s) => { if (!cancelled) setSummary(s) })
      .catch((err) => { if (!cancelled) setLoadErr(err instanceof Error ? err.message : String(err)) })
    return () => { cancelled = true }
  }, [api])

  const onSaved = (result: ConfigUpdateResult | WigoloConfigSummary): void => {
    setSummary((prev) => ({ ...(result as WigoloConfigSummary), ...(prev !== undefined ? { migratedFromLegacy: prev.migratedFromLegacy } : {}) }))
  }

  return (
    <div className={css.panel}>
      <div className={css.panelHeader}>
        <h2 className={css.panelTitle}>Wigolo</h2>
        <button type="button" className={css.iconButton} aria-label="Close" onClick={() => { controller.closePanel() }}>x</button>
      </div>
      <div className={css.tabBar} role="tablist">
        {TABS.map((tab) => (
          <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} data-active={activeTab === tab.id ? '' : undefined} className={css.tab} onClick={() => { setActiveTab(tab.id) }}>
            {tab.label}
          </button>
        ))}
      </div>
      <div className={css.panelContent}>
        {loadErr !== null && <p className={css.statusErr}>Failed to load config: {loadErr}</p>}
        {activeTab === 'connection' && (
          <ConnectionTab api={api} summary={summary} onSaved={onSaved} />
        )}
        {activeTab === 'takeover' && summary !== undefined && (
          <TakeoverTab api={api} summary={summary} onSaved={onSaved} />
        )}
        {activeTab === 'takeover' && summary === undefined && loadErr === null && <p className={css.hint}>Loading…</p>}
        {activeTab === 'cache' && <CacheTab api={api} />}
        {activeTab === 'about' && <AboutTab />}
      </div>
    </div>
  )
}

/**
 * Takeover tab: the three-state segmented control (both/search/none) plus
 * the per-tool exposure switches with their default-parameter hints.
 */

import { useState } from 'react'
import type { WigoloApi, ConfigUpdateResult } from '../api.ts'
import type { WigoloConfigSummary, TakeoverMode } from '../../protocol.ts'
import css from './panel.module.css'

const MODES: ReadonlyArray<{ id: TakeoverMode; label: string; desc: string }> = [
  { id: 'both', label: 'Both', desc: 'wigolo drives web_search + web_fetch.' },
  { id: 'search', label: 'Search only', desc: 'wigolo drives web_search only.' },
  { id: 'none', label: 'Off', desc: 'Never register into the web seam — wigolo_* tools only. Coexists safely with the official provider.' },
]

const TOOL_ORDER = ['wigolo_search', 'wigolo_crawl', 'wigolo_extract', 'wigolo_research', 'wigolo_find_similar', 'wigolo_cache', 'wigolo_watch'] as const

const TOOL_DESCS: Record<string, string> = {
  wigolo_search: 'scoped/freshness search',
  wigolo_crawl: 'site crawl into cache',
  wigolo_extract: 'structured extraction',
  wigolo_research: 'multi-step research',
  wigolo_find_similar: 'related content',
  wigolo_cache: 'local cache search/stats',
  wigolo_watch: 'URL change monitoring',
}

export interface TakeoverTabProps {
  api: WigoloApi
  summary: WigoloConfigSummary
  onSaved: (result: ConfigUpdateResult | WigoloConfigSummary) => void
}

export function TakeoverTab({ api, summary, onSaved }: TakeoverTabProps) {
  const [takeover, setTakeover] = useState<TakeoverMode>(summary.takeover)
  const [switching, setSwitching] = useState(false)
  const [takeoverMsg, setTakeoverMsg] = useState<string | null>(null)
  const [tools, setTools] = useState(summary.tools)
  const [toolsMsg, setToolsMsg] = useState<string | null>(null)

  const switchMode = async (mode: TakeoverMode): Promise<void> => {
    if (switching || mode === takeover) return
    setSwitching(true)
    setTakeoverMsg(null)
    try {
      const result = await api.setTakeover(mode)
      setTakeover(mode)
      setTakeoverMsg(result.message)
      onSaved({ ...summary, takeover: mode })
    } catch (err) {
      setTakeoverMsg('Error: ' + (err instanceof Error ? err.message : String(err)))
    } finally {
      setSwitching(false)
    }
  }

  const toggleTool = (id: string): void => {
    setTools((prev) => ({ ...prev, [id]: { ...(prev[id] ?? { enabled: true }), enabled: !(prev[id]?.enabled ?? true) } }))
  }

  const saveTools = async (): Promise<void> => {
    setToolsMsg(null)
    try {
      const result = await api.updateTools(tools)
      setToolsMsg('Saved. ' + (result.restartHint ?? ''))
      onSaved(result)
    } catch (err) {
      setToolsMsg('Error: ' + (err instanceof Error ? err.message : String(err)))
    }
  }

  return (
    <div>
      <div className={css.field}>
        <span className={css.label}>Provider takeover</span>
        <div className={css.segmented}>
          {MODES.map((m) => (
            <button key={m.id} type="button" data-on={takeover === m.id ? '' : undefined} disabled={switching} onClick={() => { void switchMode(m.id) }}>{m.label}</button>
          ))}
        </div>
        <p className={css.hint}>{MODES.find((m) => m.id === takeover)?.desc}</p>
        {takeoverMsg !== null && <p className={css.hint}>{takeoverMsg}</p>}
      </div>

      <div className={css.field}>
        <span className={css.label}>Agent tools</span>
      </div>
      {TOOL_ORDER.map((id) => (
        <div key={id} className={css.toolRow}>
          <div>
            <div className={css.toolName}>{id}</div>
            <div className={css.toolDesc}>{TOOL_DESCS[id]}</div>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <input type="checkbox" checked={tools[id]?.enabled ?? true} onChange={() => { toggleTool(id) }} />
          </label>
        </div>
      ))}
      <button type="button" className={css.button + ' ' + css.buttonPrimary} onClick={() => { void saveTools() }}>Save tools</button>
      {toolsMsg !== null && <p className={css.hint}>{toolsMsg}</p>}
    </div>
  )
}

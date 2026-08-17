/**
 * Cache & watch tab: read-only cache stats (refreshable), a clear button
 * (destructive, confirm-guarded), and the watch job list with delete.
 */

import { useState } from 'react'
import type { WigoloApi } from '../api.ts'
import css from './panel.module.css'

interface StatsShape { [key: string]: unknown }

export interface CacheTabProps {
  api: WigoloApi
}

export function CacheTab({ api }: CacheTabProps) {
  const [stats, setStats] = useState<StatsShape | null>(null)
  const [loading, setLoading] = useState(false)
  const [statsErr, setStatsErr] = useState<string | null>(null)
  const [clearing, setClearing] = useState(false)
  const [clearMsg, setClearMsg] = useState<string | null>(null)
  const [jobs, setJobs] = useState<Array<Record<string, unknown>>>([])
  const [jobsErr, setJobsErr] = useState<string | null>(null)

  const refresh = async (): Promise<void> => {
    setLoading(true)
    setStatsErr(null)
    try {
      const result = await api.cacheStats()
      setStats(result.stats ?? null)
    } catch (err) {
      setStatsErr(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }

  const refreshJobs = async (): Promise<void> => {
    setJobsErr(null)
    try {
      const result = await api.watchList()
      const raw = result.jobs
      // the daemon returns { jobs: [...] } or a bare array depending on shape
      const list = Array.isArray(raw) ? raw : Array.isArray((raw as { jobs?: unknown })?.jobs) ? ((raw as { jobs: Array<Record<string, unknown>> }).jobs) : []
      setJobs(list)
    } catch (err) {
      setJobsErr(err instanceof Error ? err.message : String(err))
    }
  }

  const clear = async (confirmed: boolean): Promise<void> => {
    if (!confirmed) {
      setClearMsg('Click again to confirm wiping the cache.')
      return
    }
    setClearing(true)
    setClearMsg(null)
    try {
      const result = await api.cacheClear()
      setClearMsg(result.ok ? 'Cache cleared.' : 'Failed: ' + (result.error ?? '?'))
    } catch (err) {
      setClearMsg('Error: ' + (err instanceof Error ? err.message : String(err)))
    } finally {
      setClearing(false)
    }
  }

  const removeJob = async (jobId: string): Promise<void> => {
    try {
      await api.watchDelete(jobId)
      await refreshJobs()
    } catch (err) {
      setJobsErr(err instanceof Error ? err.message : String(err))
    }
  }

  const rows = stats === null ? [] : Object.entries(stats).slice(0, 10)

  return (
    <div>
      <div className={css.field}>
        <span className={css.label}>Cache stats</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className={css.button} disabled={loading} onClick={() => { void refresh() }}>{loading ? 'Loading…' : 'Refresh'}</button>
          <button type="button" className={css.button + ' ' + css.buttonDanger} disabled={clearing} onClick={(e) => { void clear(e.nativeEvent.detail > 1) }}>{clearing ? 'Clearing…' : 'Clear cache'}</button>
        </div>
        {clearMsg !== null && <p className={css.hint}>{clearMsg}</p>}
        {statsErr !== null && <p className={css.statusErr}>{statsErr}</p>}
        {rows.length > 0 && (
          <div className={css.kv} style={{ marginTop: 8 }}>
            {rows.map(([key, value]) => (
              <span key={key} className={css.kvKey}>{key}</span>
            ))}
          </div>
        )}
      </div>

      <div className={css.field}>
        <span className={css.label}>Watch jobs</span>
        <button type="button" className={css.button} onClick={() => { void refreshJobs() }}>List jobs</button>
        {jobsErr !== null && <p className={css.statusErr}>{jobsErr}</p>}
        {jobs.map((job, i) => (
          <div key={i} className={css.toolRow}>
            <div>
              <div className={css.mono}>{String(job.url ?? job.job_id ?? i)}</div>
              {typeof job.interval_seconds === 'number' && <div className={css.toolDesc}>every {job.interval_seconds}s</div>}
            </div>
            <button type="button" className={css.button} onClick={() => {
              const id = typeof job.job_id === 'string' ? job.job_id : ''
              if (id !== '') { void removeJob(id) }
            }}>Remove</button>
          </div>
        ))}
      </div>
      <p className={css.hint}>Watch jobs run inside the wigolo daemon (lazy checks). To act on diffs, pair with a scheduled agent task running wigolo_watch check.</p>
    </div>
  )
}

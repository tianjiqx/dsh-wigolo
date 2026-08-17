/**
 * Connection tab: host/port/hostHeader/token-file form, test button with
 * latency + daemon version, and failure diagnostics pointing at the wigolo
 * install docs.
 */

import { useState } from 'react'
import type { WigoloApi, ConfigUpdateResult } from '../api.ts'
import type { WigoloConfigSummary, ConnectionTestResult } from '../../protocol.ts'
import css from './panel.module.css'

const WIGOLO_DOCS = 'https://knockoutez.github.io/wigolo/docs/'

export interface ConnectionTabProps {
  api: WigoloApi
  summary: WigoloConfigSummary | undefined
  onSaved: (result: ConfigUpdateResult) => void
}

export function ConnectionTab({ api, summary, onSaved }: ConnectionTabProps) {
  const conn = summary?.connection
  const [host, setHost] = useState(conn?.host ?? '127.0.0.1')
  const [port, setPort] = useState(String(conn?.port ?? 3333))
  const [hostHeader, setHostHeader] = useState<string>(conn?.hostHeader ?? 'auto')
  const [tokenFile, setTokenFile] = useState(conn?.tokenFile ?? '')
  const [saving, setSaving] = useState(false)
  const [testing, setTesting] = useState(false)
  const [saveMsg, setSaveMsg] = useState<string | null>(null)
  const [testResult, setTestResult] = useState<ConnectionTestResult | null>(null)
  const [token, setToken] = useState('')
  const [writingToken, setWritingToken] = useState(false)
  const [tokenMsg, setTokenMsg] = useState<string | null>(null)

  const save = async (): Promise<void> => {
    setSaving(true)
    setSaveMsg(null)
    try {
      const result = await api.updateConnection({
        host, port: Number(port), hostHeader, tokenFile,
      })
      setSaveMsg('Saved. ' + (result.restartHint ?? ''))
      onSaved(result)
    } catch (err) {
      setSaveMsg('Error: ' + (err instanceof Error ? err.message : String(err)))
    } finally {
      setSaving(false)
    }
  }

  const saveToken = async (): Promise<void> => {
    setWritingToken(true)
    setTokenMsg(null)
    try {
      const result = await api.writeToken(token)
      setTokenMsg(result.ok ? 'Token written (0600). Restart dsh to activate providers/tools.' : 'Failed: ' + (result.error ?? '?'))
      setToken('')
    } catch (err) {
      setTokenMsg('Error: ' + (err instanceof Error ? err.message : String(err)))
    } finally {
      setWritingToken(false)
    }
  }

  const test = async (): Promise<void> => {
    setTesting(true)
    setTestResult(null)
    try {
      setTestResult(await api.testConnection())
    } catch (err) {
      setTestResult({ ok: false, error: err instanceof Error ? err.message : String(err) })
    } finally {
      setTesting(false)
    }
  }

  return (
    <div>
      {summary?.migratedFromLegacy === true && (
        <div className={css.notice}>Settings imported from the legacy dsh-web-search-wigolo env vars.</div>
      )}
      <div className={css.field}>
        <label className={css.label} htmlFor="wg-host">Host</label>
        <input id="wg-host" className={css.input} value={host} onChange={(e) => { setHost(e.target.value) }} placeholder="127.0.0.1" />
      </div>
      <div className={css.field}>
        <label className={css.label} htmlFor="wg-port">Port</label>
        <input id="wg-port" className={css.input} value={port} inputMode="numeric" onChange={(e) => { setPort(e.target.value) }} placeholder="3333" />
      </div>
      <div className={css.field}>
        <label className={css.label} htmlFor="wg-hh">Host header</label>
        <select id="wg-hh" className={css.select} value={hostHeader === 'auto' || hostHeader === 'none' ? hostHeader : 'custom'} onChange={(e) => {
          const v = e.target.value
          setHostHeader(v === 'custom' ? '' : v)
        }}>
          <option value="auto">auto (recommended — no trick for local daemons)</option>
          <option value="none">none (let node:http pick)</option>
          <option value="custom">custom…</option>
        </select>
        {hostHeader !== 'auto' && hostHeader !== 'none' && (
          <input className={css.input} value={hostHeader} onChange={(e) => { setHostHeader(e.target.value) }} placeholder="e.g. 0.0.0.0 (bind-host allowlist trick)" />
        )}
      </div>
      <div className={css.field}>
        <label className={css.label} htmlFor="wg-tokenfile">Token file</label>
        <input id="wg-tokenfile" className={css.input} value={tokenFile} onChange={(e) => { setTokenFile(e.target.value) }} placeholder="~/.dsh/wigolo-token (default)" />
        <p className={css.hint}>{summary?.hasToken === true ? 'Token file present.' : 'No token yet — paste it below or write the file yourself (first line, 0600).'}</p>
      </div>
      <div className={css.field}>
        <label className={css.label} htmlFor="wg-token">{summary?.hasToken === true ? 'Replace token' : 'Set token'}</label>
        <div style={{ display: 'flex', gap: 8 }}>
          <input id="wg-token" className={css.input} type="password" autoComplete="off" value={token} onChange={(e) => { setToken(e.target.value) }} placeholder="paste the daemon bearer token" />
          <button type="button" className={css.button} disabled={token.trim() === '' || writingToken} onClick={() => { void saveToken() }}>{writingToken ? 'Writing…' : 'Write'}</button>
        </div>
        {tokenMsg !== null && <p className={css.hint}>{tokenMsg}</p>}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" className={css.button + ' ' + css.buttonPrimary} disabled={saving} onClick={() => { void save() }}>{saving ? 'Saving…' : 'Save'}</button>
        <button type="button" className={css.button} disabled={testing} onClick={() => { void test() }}>{testing ? 'Testing…' : 'Test connection'}</button>
      </div>
      {saveMsg !== null && <p className={css.hint}>{saveMsg}</p>}
      {testResult !== null && (
        <div style={{ marginTop: 12 }}>
          {testResult.ok
            ? <p className={css.statusOk}>Connected · {testResult.latencyMs}ms{testResult.serverVersion !== undefined ? ' · daemon ' + testResult.serverVersion : ''}</p>
            : <div>
                <p className={css.statusErr}>Failed: {testResult.error}</p>
                <p className={css.hint}>Check the daemon is running and the token is right — install/setup guide: <a className={css.link} href={WIGOLO_DOCS} target="_blank" rel="noreferrer">wigolo docs</a></p>
              </div>}
        </div>
      )}
    </div>
  )
}

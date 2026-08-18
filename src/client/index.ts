/**
 * dsh-wigolo — browser half entry (runs inside the dsh web GUI).
 *
 * Exports the cordis-plugin-shaped module (apply/inject) the web shell's
 * ModuleLoader consumes, and self-registers when loaded as a plain script.
 * DOM mounting failures are logged, never thrown — the web shell fails the
 * whole boot when a plugin apply throws, and an external plugin must not
 * take the GUI down.
 */

import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import { makeApi } from './api.ts'
import { mountPanel } from './mount.tsx'
import { PanelController } from './controller.ts'
import { mountSidebarEntry } from './sidebar-entry.ts'
import css from './panel/panel.module.css'
import { zh, en } from './locales.ts'

/** Type-only surface (export discipline: no value exports beyond the plugin contract). */
export type { PanelSnapshot } from './controller.ts'

/** Required services (the runtime must be up before mounting). */
export const inject = ['slots', 'locale']

/**
 * Mount the Wigolo panel surfaces.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  const controller = new PanelController()
  const api = makeApi()

  // Register locale dictionaries through ctx.effect so they auto-unregister on
  // dispose; inject declares 'locale'. Uses the single-locale
  // register(ns, locale, dict) form (dsh-better-sidebar precedent), so the
  // typed bind below returns the wide Translate compatible with the panels.
  ctx.effect(() => {
    const offZh = ctx.locale.register('dsh-wigolo', 'zh', zh)
    const offEn = ctx.locale.register('dsh-wigolo', 'en', en)
    return () => { offZh(); offEn() }
  }, 'dsh-wigolo: dictionaries')
  const translate: (key: string) => string = ctx.locale.bind('dsh-wigolo')

  const disposers: Array<() => void> = []
  try {
    disposers.push(mountSidebarEntry(controller, css as unknown as Record<string, string>, translate))
    disposers.push(mountPanel(controller, api, translate))
  } catch (error) {
    // DOM failures degrade the panel, never the GUI.
    console.warn('[dsh-wigolo] mount failed:', error)
  }
  ctx.effect((): (() => void) => {
    return () => {
      for (const dispose of disposers.splice(0)) dispose()
    }
  }, 'dsh-wigolo: ui mounts')
}

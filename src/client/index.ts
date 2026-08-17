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

/** Type-only surface (export discipline: no value exports beyond the plugin contract). */
export type { PanelSnapshot } from './controller.ts'

/** Required services (the runtime must be up before mounting). */
export const inject = ['slots']

/**
 * Mount the Wigolo panel surfaces.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  const controller = new PanelController()
  const api = makeApi()
  const disposers: Array<() => void> = []
  try {
    disposers.push(mountSidebarEntry(controller, css as unknown as Record<string, string>))
    disposers.push(mountPanel(controller, api))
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

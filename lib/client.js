window.__ModuleLoader__.load({ id: "@tianjiqx/dsh-wigolo", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
let react_dom_client = require("react-dom/client");
let react = require("react");
let react_jsx_runtime = require("react/jsx-runtime");
let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

//#region src/client/api.ts
const API = {
	config: "/api/dsh-wigolo/config",
	token: "/api/dsh-wigolo/token",
	tools: "/api/dsh-wigolo/tools",
	test: "/api/dsh-wigolo/test",
	takeover: "/api/dsh-wigolo/takeover",
	guide: "/api/dsh-wigolo/guide"
};
/** Error carrying the route's JSON error message. */
var WigoloApiError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "WigoloApiError";
	}
};
async function readJson$1(response) {
	let body;
	try {
		body = await response.json();
	} catch {
		throw new WigoloApiError("HTTP " + response.status + ": invalid JSON response");
	}
	if (!response.ok) {
		const message = typeof body === "object" && body !== null && typeof body.error === "string" ? body.error : "HTTP " + response.status;
		throw new WigoloApiError(message);
	}
	return body;
}
function makeApi() {
	return {
		async getConfig() {
			return readJson$1(await fetch(API.config, { method: "GET" }));
		},
		async writeToken(token) {
			return readJson$1(await fetch(API.token, {
				method: "PUT",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ token })
			}));
		},
		async updateConnection(payload) {
			return readJson$1(await fetch(API.config, {
				method: "PUT",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(payload)
			}));
		},
		async updateTools(tools) {
			return readJson$1(await fetch(API.tools, {
				method: "PUT",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ tools })
			}));
		},
		async testConnection(params) {
			return readJson$1(await fetch(API.test, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(params ?? {})
			}));
		},
		async setTakeover(takeover) {
			return readJson$1(await fetch(API.takeover, {
				method: "PUT",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ takeover })
			}));
		},
		async setCacheTab(enabled) {
			return readJson$1(await fetch(API.config, {
				method: "PUT",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ cacheTab: enabled })
			}));
		},
		async getGuide(locale) {
			return readJson$1(await fetch(API.guide + (locale !== void 0 ? "?lang=" + encodeURIComponent(locale) : ""), { method: "GET" }));
		}
	};
}

//#endregion
//#region \0dsh-css:/mnt/disk2/dsh-ws/dsh-wigolo/src/client/panel/panel.module.css.mjs
const css = ".UyvTyG_view{z-index:40;background:var(--dsh-bg,#fff);display:none;position:absolute;inset:0}.UyvTyG_view>*{height:100%}.UyvTyG_panel{background:var(--dsh-bg,#fff);height:100%;min-height:0;color:var(--dsh-fg,#222);flex-direction:column;font-size:13px;display:flex}.UyvTyG_panelHeader{border-bottom:1px solid var(--dsh-border,#e2e2e2);justify-content:space-between;align-items:center;padding:10px 14px;display:flex}.UyvTyG_panelTitle{margin:0;font-size:14px;font-weight:600}.UyvTyG_iconButton{cursor:pointer;color:inherit;background:0 0;border:none;border-radius:4px;padding:4px 8px;font-size:15px;line-height:1}.UyvTyG_iconButton:hover{background:var(--dsh-hover,#7f7f7f1f)}.UyvTyG_tabBar{border-bottom:1px solid var(--dsh-border,#e2e2e2);gap:2px;padding:6px 10px 0;display:flex}.UyvTyG_tab{cursor:pointer;color:inherit;opacity:.75;background:0 0;border:none;border-radius:6px 6px 0 0;padding:6px 12px;font-size:13px}.UyvTyG_tab[data-active]{opacity:1;background:var(--dsh-hover,#7f7f7f1a);box-shadow:inset 0 -2px 0 var(--dsh-accent,#4a7dcc);font-weight:600}.UyvTyG_panelContent{flex:1;min-height:0;padding:14px;overflow-y:auto}.UyvTyG_field{flex-direction:column;gap:4px;margin-bottom:12px;display:flex}.UyvTyG_label{opacity:.75;font-size:12px}.UyvTyG_input,.UyvTyG_select{border:1px solid var(--dsh-border,#ccc);background:var(--dsh-input-bg,#fff);color:inherit;border-radius:6px;padding:6px 8px;font-size:13px}.UyvTyG_input[data-invalid]{border-color:var(--dsh-danger,#e5484d)}.UyvTyG_input:focus-visible,.UyvTyG_select:focus-visible,.UyvTyG_button:focus-visible,.UyvTyG_tab:focus-visible,.UyvTyG_iconButton:focus-visible{outline:2px solid var(--dsh-accent,#4a7dcc);outline-offset:1px}.UyvTyG_button{border:1px solid var(--dsh-border,#ccc);background:var(--dsh-button-bg,#f5f5f5);color:inherit;cursor:pointer;border-radius:6px;padding:6px 14px;font-size:13px}.UyvTyG_button:hover{background:var(--dsh-hover,#7f7f7f1f)}.UyvTyG_button:disabled{opacity:.5;cursor:default;transition:opacity .15s}.UyvTyG_buttonPrimary{background:var(--dsh-accent,#4a7dcc);border-color:var(--dsh-accent,#4a7dcc);color:#fff}.UyvTyG_buttonDanger{color:#c33;border-color:#c33}.UyvTyG_cacheTabRoot{flex-direction:column;height:100%;min-height:0;display:flex}.UyvTyG_cacheTabPage{flex:1;min-height:0;padding:12px;overflow-y:auto}.UyvTyG_cacheTabToolbar{align-items:center;gap:12px;margin-bottom:10px;display:flex}.UyvTyG_cacheTabList{flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;display:flex}.UyvTyG_cacheTabRow{border:1px solid var(--dsh-border,#e2e2e2);background:var(--dsh-input-bg,transparent);width:100%;color:inherit;cursor:pointer;text-align:left;-webkit-user-select:text;user-select:text;border-radius:6px;flex-direction:column;align-items:flex-start;gap:2px;padding:8px 10px;font-size:13px;display:flex}.UyvTyG_cacheTabRow:hover{background:var(--dsh-hover,#7f7f7f1a)}.UyvTyG_cacheTabRow[data-open]{border-color:var(--dsh-accent,#4a7dcc)}.UyvTyG_cacheTabRowTitle{text-overflow:ellipsis;white-space:nowrap;-webkit-user-select:text;user-select:text;max-width:100%;font-weight:600;overflow:hidden}.UyvTyG_cacheTabRowUrl{opacity:.7;text-overflow:ellipsis;white-space:nowrap;-webkit-user-select:text;user-select:text;max-width:100%;font-size:11px;overflow:hidden}.UyvTyG_cacheTabRowTime{opacity:.6;-webkit-user-select:text;user-select:text;font-size:11px}.UyvTyG_cacheTabDetail{border:1px dashed var(--dsh-border,#ccc);border-radius:6px;margin-top:4px;padding:10px}.UyvTyG_cacheTabDetailHeader{justify-content:flex-end;align-items:center;gap:6px;margin-bottom:6px;display:flex}.UyvTyG_cacheTabActionBtn{border:1px solid var(--dsh-border,#ccc);background:var(--dsh-button-bg,#f5f5f5);color:inherit;cursor:pointer;opacity:.8;border-radius:4px;padding:2px 8px;font-size:11px}.UyvTyG_cacheTabActionBtn:hover{opacity:1;background:var(--dsh-hover,#7f7f7f1f)}.UyvTyG_cacheTabActionBtn:focus-visible{outline:2px solid var(--dsh-accent,#4a7dcc);outline-offset:1px}.UyvTyG_cacheTabModeBtn[data-active]{opacity:1;background:var(--dsh-hover,#7f7f7f33);font-weight:600}.UyvTyG_cacheTabCopyBtn{}.UyvTyG_cacheTabMarkdownPreview{-webkit-user-select:text;user-select:text;max-height:420px;font-size:12px;line-height:1.55;overflow-y:auto}.UyvTyG_cacheTabMarkdownPreview pre{font-size:11.5px}.UyvTyG_cacheTabMarkdown{white-space:pre-wrap;word-break:break-word;-webkit-user-select:text;user-select:text;max-height:420px;margin:0;font-size:12px;line-height:1.55;overflow-y:auto}.UyvTyG_cacheTabWatchRow{border:1px solid var(--dsh-border,#e2e2e2);border-radius:6px;justify-content:space-between;align-items:center;gap:10px;padding:8px 10px;display:flex}.UyvTyG_cacheTabOffline{text-align:center;padding:24px 0}.UyvTyG_hint{opacity:.65;margin:4px 0 0;font-size:12px}.UyvTyG_statusOk{color:#2a8;font-weight:600}.UyvTyG_statusErr{color:#c33;font-weight:600}.UyvTyG_toolRow{border:1px solid var(--dsh-border,#e2e2e2);border-radius:8px;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;padding:8px 10px;display:flex}.UyvTyG_toolName{font-family:ui-monospace,monospace;font-size:12.5px}.UyvTyG_toolDesc{opacity:.6;margin-top:2px;font-size:11.5px}.UyvTyG_kv{grid-template-columns:minmax(90px,auto) 1fr;gap:4px 12px;font-size:12.5px;display:grid}.UyvTyG_kvKey{opacity:.65}.UyvTyG_mono{word-break:break-all;font-family:ui-monospace,monospace;font-size:12px}.UyvTyG_notice{background:var(--dsh-hover,#7f7f7f14);border-radius:8px;margin-bottom:12px;padding:8px 10px;font-size:12px}.UyvTyG_link{color:var(--dsh-accent,#4a7dcc);text-decoration:none}.UyvTyG_link:hover{text-decoration:underline}.UyvTyG_entry{width:100%;color:inherit;cursor:pointer;text-align:left;background:0 0;border:none;align-items:center;gap:8px;padding:7px 12px;font-size:13px;display:flex}.UyvTyG_entry:hover{background:var(--dsh-hover,#7f7f7f1a)}.UyvTyG_entry[data-active]{background:var(--dsh-hover,#7f7f7f29);font-weight:600}.UyvTyG_entryIcon{opacity:.85;justify-content:center;align-items:center;width:16px;display:inline-flex}.UyvTyG_entryLabel{white-space:nowrap}.UyvTyG_segmented{gap:4px;display:flex}.UyvTyG_segmented button{border:1px solid var(--dsh-border,#ccc);color:inherit;cursor:pointer;background:0 0;border-radius:6px;flex:1;padding:7px 4px;font-size:12.5px}.UyvTyG_segmented button:first-child{border-radius:6px 0 0 6px}.UyvTyG_segmented button:last-child{border-radius:0 6px 6px 0}.UyvTyG_segmented button[data-on]{background:var(--dsh-accent,#4a7dcc);border-color:var(--dsh-accent,#4a7dcc);color:#fff;font-weight:600}.UyvTyG_helpContent{-webkit-user-select:text;user-select:text;max-height:calc(100vh - 180px);padding-right:4px;font-size:12.5px;line-height:1.6;overflow-y:auto}.UyvTyG_helpContent h1{border-bottom:1px solid var(--dsh-border,#e2e2e2);margin:0 0 12px;padding-bottom:6px;font-size:18px}.UyvTyG_helpContent h2{margin:18px 0 8px;font-size:15px}.UyvTyG_helpContent h3{margin:14px 0 6px;font-size:13.5px}.UyvTyG_helpContent pre{border-radius:4px;font-size:11.5px}.UyvTyG_helpContent blockquote{border-left:3px solid var(--dsh-accent,#4a7dcc);opacity:.85;margin:8px 0;padding:4px 12px}";
const tagId = "dsh-wigolo/panel.module.css";
if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
	const tag = document.createElement("style");
	tag.dataset.plugin = "@tianjiqx/dsh-wigolo";
	tag.dataset.pluginCss = tagId;
	tag.textContent = css;
	document.head.appendChild(tag);
}
var panel_module_css_default = {
	"button": "UyvTyG_button",
	"buttonDanger": "UyvTyG_buttonDanger",
	"buttonPrimary": "UyvTyG_buttonPrimary",
	"cacheTabActionBtn": "UyvTyG_cacheTabActionBtn",
	"cacheTabCopyBtn": "UyvTyG_cacheTabCopyBtn",
	"cacheTabDetail": "UyvTyG_cacheTabDetail",
	"cacheTabDetailHeader": "UyvTyG_cacheTabDetailHeader",
	"cacheTabList": "UyvTyG_cacheTabList",
	"cacheTabMarkdown": "UyvTyG_cacheTabMarkdown",
	"cacheTabMarkdownPreview": "UyvTyG_cacheTabMarkdownPreview",
	"cacheTabModeBtn": "UyvTyG_cacheTabModeBtn",
	"cacheTabOffline": "UyvTyG_cacheTabOffline",
	"cacheTabPage": "UyvTyG_cacheTabPage",
	"cacheTabRoot": "UyvTyG_cacheTabRoot",
	"cacheTabRow": "UyvTyG_cacheTabRow",
	"cacheTabRowTime": "UyvTyG_cacheTabRowTime",
	"cacheTabRowTitle": "UyvTyG_cacheTabRowTitle",
	"cacheTabRowUrl": "UyvTyG_cacheTabRowUrl",
	"cacheTabToolbar": "UyvTyG_cacheTabToolbar",
	"cacheTabWatchRow": "UyvTyG_cacheTabWatchRow",
	"entry": "UyvTyG_entry",
	"entryIcon": "UyvTyG_entryIcon",
	"entryLabel": "UyvTyG_entryLabel",
	"field": "UyvTyG_field",
	"helpContent": "UyvTyG_helpContent",
	"hint": "UyvTyG_hint",
	"iconButton": "UyvTyG_iconButton",
	"input": "UyvTyG_input",
	"kv": "UyvTyG_kv",
	"kvKey": "UyvTyG_kvKey",
	"label": "UyvTyG_label",
	"link": "UyvTyG_link",
	"mono": "UyvTyG_mono",
	"notice": "UyvTyG_notice",
	"panel": "UyvTyG_panel",
	"panelContent": "UyvTyG_panelContent",
	"panelHeader": "UyvTyG_panelHeader",
	"panelTitle": "UyvTyG_panelTitle",
	"segmented": "UyvTyG_segmented",
	"select": "UyvTyG_select",
	"statusErr": "UyvTyG_statusErr",
	"statusOk": "UyvTyG_statusOk",
	"tab": "UyvTyG_tab",
	"tabBar": "UyvTyG_tabBar",
	"toolDesc": "UyvTyG_toolDesc",
	"toolName": "UyvTyG_toolName",
	"toolRow": "UyvTyG_toolRow",
	"view": "UyvTyG_view"
};

//#endregion
//#region src/client/panel/AboutTab.tsx
/**
* About tab: versions, upstream links, the Host-header technical note, and
* the migration pointer for legacy users.
*/
function AboutTab({ t }) {
	const LINKS = [
		{
			label: t("about.linkDaemon"),
			href: "https://github.com/KnockOutEZ/wigolo"
		},
		{
			label: t("about.linkDocs"),
			href: "https://knockoutez.github.io/wigolo/docs/"
		},
		{
			label: t("about.linkGuide"),
			href: "https://github.com/tianjiqx/dsh-wigolo/blob/main/GUIDE.zh.md"
		}
	];
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.kv,
			style: { marginBottom: 14 },
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: panel_module_css_default.kvKey,
					children: t("about.plugin")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "dsh-wigolo 1.3.0" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: panel_module_css_default.kvKey,
					children: t("about.providers")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "search + fetch (id: wigolo)" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: panel_module_css_default.kvKey,
					children: t("about.tools")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "wigolo_search / crawl / extract / research / find_similar / cache / watch" })
			]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: panel_module_css_default.label,
				children: t("about.links")
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
				style: {
					margin: 0,
					paddingLeft: 18
				},
				children: LINKS.map((l) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
					className: panel_module_css_default.link,
					href: l.href,
					target: "_blank",
					rel: "noreferrer",
					children: l.label
				}) }, l.href))
			})]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: panel_module_css_default.label,
				children: t("about.hostHeader")
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: panel_module_css_default.hint,
				children: t("about.hostHeaderText")
			})]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: panel_module_css_default.label,
				children: t("about.migration")
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: panel_module_css_default.hint,
				children: t("about.migrationText")
			})]
		})
	] });
}

//#endregion
//#region src/client/panel/ConnectionTab.tsx
/**
* Connection tab: host/port/hostHeader/token-file form, test button with
* latency + daemon version, and failure diagnostics pointing at the wigolo
* install docs.
*/
const WIGOLO_DOCS = "https://knockoutez.github.io/wigolo/docs/";
function ConnectionTab({ api, summary, onSaved, t, onDirtyChange }) {
	const conn = summary.connection;
	const [host, setHost] = (0, react.useState)(conn?.host ?? "127.0.0.1");
	const [port, setPort] = (0, react.useState)(String(conn?.port ?? 3333));
	const [hostHeader, setHostHeader] = (0, react.useState)(conn?.hostHeader ?? "auto");
	const [tokenFile, setTokenFile] = (0, react.useState)(conn?.tokenFile ?? "");
	const [saving, setSaving] = (0, react.useState)(false);
	const [testing, setTesting] = (0, react.useState)(false);
	const [saveMsg, setSaveMsg] = (0, react.useState)(null);
	const [testResult, setTestResult] = (0, react.useState)(null);
	const [token, setToken] = (0, react.useState)("");
	const [writingToken, setWritingToken] = (0, react.useState)(false);
	const [tokenMsg, setTokenMsg] = (0, react.useState)(null);
	const portNum = Number(port);
	const portValid = port === "" ? true : Number.isInteger(portNum) && portNum >= 1 && portNum <= 65535;
	const dirty = host !== (conn?.host ?? "127.0.0.1") || port !== String(conn?.port ?? 3333) || hostHeader !== (conn?.hostHeader ?? "auto") || tokenFile.trim() !== (conn?.tokenFile ?? "");
	/** Any form edit invalidates a stale test result. */
	const onFormChange = (fn) => {
		fn();
		setTestResult(null);
	};
	(0, react.useEffect)(() => {
		onDirtyChange?.(dirty);
	}, [dirty, onDirtyChange]);
	const save = async () => {
		if (!portValid) {
			setSaveMsg(t("conn.port.invalid"));
			return;
		}
		setSaving(true);
		setSaveMsg(null);
		try {
			const result = await api.updateConnection({
				host,
				port: portNum,
				hostHeader,
				tokenFile
			});
			setSaveMsg(t("common.saved") + (result.restartHint !== void 0 ? " " + t("conn.restarts.tools") : ""));
			onSaved(result);
		} catch (err) {
			setSaveMsg(t("common.error") + " " + (err instanceof Error ? err.message : String(err)));
		} finally {
			setSaving(false);
		}
	};
	const saveToken = async () => {
		setWritingToken(true);
		setTokenMsg(null);
		try {
			const result = await api.writeToken(token);
			setTokenMsg(result.ok ? t("conn.token.success") : t("conn.token.failed") + ": " + (result.error ?? "?"));
			setToken("");
		} catch (err) {
			setTokenMsg(t("common.error") + " " + (err instanceof Error ? err.message : String(err)));
		} finally {
			setWritingToken(false);
		}
	};
	const test = async () => {
		if (!portValid) {
			setTestResult({
				ok: false,
				error: t("conn.port.invalid")
			});
			return;
		}
		setTesting(true);
		setTestResult(null);
		try {
			setTestResult(await api.testConnection({
				host,
				port: portNum,
				hostHeader,
				tokenFile
			}));
		} catch (err) {
			setTestResult({
				ok: false,
				error: err instanceof Error ? err.message : String(err)
			});
		} finally {
			setTesting(false);
		}
	};
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
		summary?.migratedFromLegacy === true && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: panel_module_css_default.notice,
			children: t("conn.migrated")
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
				className: panel_module_css_default.label,
				htmlFor: "wg-host",
				children: t("conn.host")
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
				id: "wg-host",
				className: panel_module_css_default.input,
				value: host,
				onChange: (e) => {
					onFormChange(() => {
						setHost(e.target.value);
					});
				},
				placeholder: "127.0.0.1"
			})]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
					className: panel_module_css_default.label,
					htmlFor: "wg-port",
					children: t("conn.port")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					id: "wg-port",
					className: panel_module_css_default.input,
					value: port,
					inputMode: "numeric",
					"aria-invalid": !portValid ? true : void 0,
					"data-invalid": !portValid ? "" : void 0,
					onChange: (e) => {
						onFormChange(() => {
							setPort(e.target.value);
						});
					},
					placeholder: "3333"
				}),
				!portValid && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: panel_module_css_default.hint,
					style: { color: "var(--dsh-danger, #e5484d)" },
					children: t("conn.port.invalid")
				})
			]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
					className: panel_module_css_default.label,
					htmlFor: "wg-hh",
					children: t("conn.hostHeader")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
					id: "wg-hh",
					className: panel_module_css_default.select,
					value: hostHeader === "auto" || hostHeader === "none" ? hostHeader : "custom",
					onChange: (e) => {
						const v = e.target.value;
						onFormChange(() => {
							setHostHeader(v === "custom" ? "" : v);
						});
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "auto",
							children: t("conn.hostHeader.auto")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "none",
							children: t("conn.hostHeader.none")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "custom",
							children: t("conn.hostHeader.custom")
						})
					]
				}),
				hostHeader !== "auto" && hostHeader !== "none" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					className: panel_module_css_default.input,
					value: hostHeader,
					onChange: (e) => {
						onFormChange(() => {
							setHostHeader(e.target.value);
						});
					},
					placeholder: t("conn.hostHeader.customPlaceholder")
				})
			]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
					className: panel_module_css_default.label,
					htmlFor: "wg-tokenfile",
					children: t("conn.tokenFile")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					id: "wg-tokenfile",
					className: panel_module_css_default.input,
					value: tokenFile,
					onChange: (e) => {
						onFormChange(() => {
							setTokenFile(e.target.value);
						});
					},
					placeholder: t("conn.tokenFile.placeholder")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: panel_module_css_default.hint,
					children: summary?.hasToken === true ? t("conn.tokenFile.present") : t("conn.tokenFile.absent")
				})
			]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
					className: panel_module_css_default.label,
					htmlFor: "wg-token",
					children: summary?.hasToken === true ? t("conn.token.replace") : t("conn.token.set")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						gap: 8
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						id: "wg-token",
						className: panel_module_css_default.input,
						type: "password",
						autoComplete: "off",
						value: token,
						onChange: (e) => {
							setToken(e.target.value);
						},
						placeholder: t("conn.token.placeholder")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: panel_module_css_default.button,
						disabled: token.trim() === "" || writingToken,
						onClick: () => {
							saveToken();
						},
						children: writingToken ? t("conn.token.writing") : t("conn.token.write")
					})]
				}),
				tokenMsg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: panel_module_css_default.hint,
					children: tokenMsg
				})
			]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			style: {
				display: "flex",
				gap: 8,
				alignItems: "center"
			},
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: panel_module_css_default.button + " " + panel_module_css_default.buttonPrimary,
					disabled: saving || !portValid,
					onClick: () => {
						save();
					},
					children: saving ? t("conn.saving") : t("conn.save")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: panel_module_css_default.button,
					disabled: testing || !portValid,
					onClick: () => {
						test();
					},
					children: testing ? t("conn.testing") : t("conn.test")
				}),
				dirty && !saving && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: panel_module_css_default.hint,
					style: { color: "var(--dsh-warning, #f5a524)" },
					children: ["● ", t("conn.dirty")]
				})
			]
		}),
		saveMsg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: panel_module_css_default.hint,
			children: saveMsg
		}),
		testResult !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			style: { marginTop: 12 },
			children: testResult.ok ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				className: panel_module_css_default.statusOk,
				children: [
					t("conn.testSuccess"),
					" · ",
					testResult.latencyMs,
					"ms",
					testResult.serverVersion !== void 0 ? " · daemon " + testResult.serverVersion : ""
				]
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				className: panel_module_css_default.statusErr,
				children: [
					t("conn.testFailed"),
					": ",
					testResult.error
				]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				className: panel_module_css_default.hint,
				children: [
					t("conn.testHint"),
					": ",
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
						className: panel_module_css_default.link,
						href: WIGOLO_DOCS,
						target: "_blank",
						rel: "noreferrer",
						children: t("conn.docs")
					})
				]
			})] })
		})
	] });
}

//#endregion
//#region src/client/cache-filter.ts
/** Parse a daemon fetched_at ("YYYY-MM-DD HH:mm:ss", daemon-local) to ms epoch; 0 when unparseable/empty. */
function parseFetchedMs(s) {
	if (s === "") return 0;
	const t = Date.parse(s.replace(" ", "T"));
	return Number.isNaN(t) ? 0 : t;
}
/**
* Compute the ms-epoch floor for a preset time range.
* Returns 0 for 'all' (no filter) and 'session' (handled separately).
*/
function timeRangeToSinceMs(range, sessionStartedAt) {
	if (range === "all" || range === "session") return 0;
	const now = Date.now();
	if (range === "today") {
		const d = new Date(now);
		d.setHours(0, 0, 0, 0);
		return d.getTime();
	}
	if (range === "7d") return now - 10080 * 60 * 1e3;
	if (range === "30d") return now - 720 * 60 * 60 * 1e3;
	return 0;
}
/** Client-side filter over cached-metadata rows (design §3: front-end filtering). */
function filterCacheEntries(entries, opts) {
	const q = opts.query.trim().toLowerCase();
	const isSessionRange = opts.timeRange === "session";
	const floor = opts.sinceMs > 0 ? opts.sinceMs : opts.timeRange && !isSessionRange && opts.timeRange !== "all" ? timeRangeToSinceMs(opts.timeRange) : 0;
	const ceiling = isSessionRange && floor > 0 && opts.untilMs !== void 0 && opts.untilMs > 0 ? opts.untilMs : 0;
	return entries.filter((e) => {
		if (q !== "" && !(e.url.toLowerCase().includes(q) || e.title.toLowerCase().includes(q))) return false;
		if (floor > 0 && parseFetchedMs(e.fetched_at) < floor) return false;
		if (ceiling > 0 && parseFetchedMs(e.fetched_at) > ceiling) return false;
		return true;
	});
}

//#endregion
//#region src/client/CacheTabView.tsx
/**
* Wigolo 缓存 tab (conversation.view entry): a read-only browser over the
* daemon's cache snapshot library and watch jobs. Two sub-pages navigated
* in-tab. All data flows through /api/dsh-wigolo/cache-tab/* host routes
* (loopback-fenced, module-gated); markdown details are lazy-loaded per
* entry; keyword/time filtering happens client-side on the already-fetched
* metadata (design: docs/CACHE-TAB.md).
*/
function CacheTabView({ t, api, sessionId, useSession }) {
	const [sessionStartedAt, setSessionStartedAt] = (0, react.useState)(void 0);
	(0, react.useEffect)(() => {
		setSessionStartedAt(void 0);
		if (sessionId === void 0) return;
		let alive = true;
		api.sessionInfo(sessionId).then((info) => {
			if (alive) setSessionStartedAt(info.createdAt);
		}).catch(() => {
			if (alive) setSessionStartedAt(void 0);
		});
		return () => {
			alive = false;
		};
	}, [api, sessionId]);
	const sessionBounds = useSession?.((s) => {
		if (s.running) return {
			blank: s.blank,
			endedAt: void 0
		};
		if (s.blank) return {
			blank: true,
			endedAt: void 0
		};
		let last = void 0;
		for (const timing of s.turnTimings.values()) if (timing.endTime !== void 0 && (last === void 0 || timing.endTime > last)) last = timing.endTime;
		return {
			blank: false,
			endedAt: last
		};
	}) ?? {
		blank: false,
		endedAt: void 0
	};
	const sessionEndedAt = sessionBounds.endedAt;
	const blankSession = sessionBounds.blank;
	const [page, setPage] = (0, react.useState)("browse");
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: panel_module_css_default.cacheTabRoot,
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.tabBar,
			role: "tablist",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				role: "tab",
				"aria-selected": page === "browse",
				"data-active": page === "browse" ? "" : void 0,
				className: panel_module_css_default.tab,
				onClick: () => {
					setPage("browse");
				},
				children: t("cacheTab.sub.browse")
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				role: "tab",
				"aria-selected": page === "watch",
				"data-active": page === "watch" ? "" : void 0,
				className: panel_module_css_default.tab,
				onClick: () => {
					setPage("watch");
				},
				children: t("cacheTab.sub.watch")
			})]
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: panel_module_css_default.cacheTabPage,
			children: page === "browse" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BrowseSubPage, {
				t,
				api,
				sessionStartedAt,
				sessionEndedAt,
				blankSession,
				sessionIdKnown: sessionId !== void 0
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WatchSubPage, {
				t,
				api
			})
		})]
	});
}
/** Detail pane renderer: loading → empty → preview/raw toggle. Extracted to
*  avoid a deeply nested ternary in the list JSX (ocr review finding). */
function renderDetail(t, detail, loading, mode, setMode) {
	if (loading) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: panel_module_css_default.hint,
		children: t("cacheTab.detail.loading")
	});
	if (detail === null || detail.markdown === "") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: panel_module_css_default.hint,
		children: t("cacheTab.detail.empty")
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: panel_module_css_default.cacheTabDetailHeader,
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: `${panel_module_css_default.cacheTabActionBtn} ${panel_module_css_default.cacheTabModeBtn}`,
				"data-active": mode === "preview" ? "" : void 0,
				onClick: () => {
					setMode("preview");
				},
				children: t("cacheTab.detail.preview")
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: `${panel_module_css_default.cacheTabActionBtn} ${panel_module_css_default.cacheTabModeBtn}`,
				"data-active": mode === "raw" ? "" : void 0,
				onClick: () => {
					setMode("raw");
				},
				children: t("cacheTab.detail.raw")
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: `${panel_module_css_default.cacheTabActionBtn} ${panel_module_css_default.cacheTabCopyBtn}`,
				onClick: () => {
					navigator.clipboard.writeText(detail.markdown).catch(() => {});
				},
				children: t("cacheTab.detail.copy")
			})
		]
	}), mode === "preview" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		className: panel_module_css_default.cacheTabMarkdownPreview,
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.MarkdownText, {
			text: detail.markdown,
			codeLabels: {
				copyLabel: t("cacheTab.detail.copy"),
				copiedLabel: t("cacheTab.detail.copied")
			}
		})
	}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
		className: panel_module_css_default.cacheTabMarkdown,
		children: detail.markdown
	})] });
}
function BrowseSubPage({ t, api, sessionStartedAt, sessionEndedAt, blankSession, sessionIdKnown }) {
	const [entries, setEntries] = (0, react.useState)(null);
	const [stats, setStats] = (0, react.useState)(null);
	const [offline, setOffline] = (0, react.useState)(false);
	const [query, setQuery] = (0, react.useState)("");
	const [timeRange, setTimeRange] = (0, react.useState)("session");
	const [limit, setLimit] = (0, react.useState)(50);
	const [openUrl, setOpenUrl] = (0, react.useState)(null);
	const [detail, setDetail] = (0, react.useState)(null);
	const [detailLoading, setDetailLoading] = (0, react.useState)(false);
	const [detailMode, setDetailMode] = (0, react.useState)("preview");
	const load = (0, react.useCallback)(() => {
		setEntries(null);
		setOffline(false);
		Promise.all([api.list(limit), api.stats().catch(() => ({ stats: {} }))]).then(([l, s]) => {
			setEntries(l.entries);
			setStats(s.stats ?? null);
		}).catch(() => {
			Promise.all([api.list(limit), api.stats().catch(() => ({ stats: {} }))]).then(([l, s]) => {
				setEntries(l.entries);
				setStats(s.stats ?? null);
			}).catch(() => {
				setOffline(true);
				setEntries([]);
			});
		});
	}, [api, limit]);
	(0, react.useEffect)(() => {
		load();
	}, [load]);
	(0, react.useEffect)(() => {
		setDetailMode("preview");
		if (openUrl === null) {
			setDetail(null);
			return;
		}
		setDetailLoading(true);
		api.entry(openUrl).then((d) => {
			setDetail({
				url: d.url,
				markdown: d.markdown
			});
		}).catch(() => {
			setDetail({
				url: openUrl,
				markdown: ""
			});
		}).finally(() => {
			setDetailLoading(false);
		});
	}, [openUrl, api]);
	const filtered = (0, react.useMemo)(() => filterCacheEntries(entries ?? [], {
		query,
		sinceMs: timeRange === "session" && sessionStartedAt !== void 0 ? sessionStartedAt : 0,
		untilMs: timeRange === "session" && !blankSession && sessionStartedAt !== void 0 ? sessionEndedAt : void 0,
		timeRange
	}), [
		entries,
		query,
		timeRange,
		sessionStartedAt,
		sessionEndedAt,
		blankSession
	]);
	if (offline) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: panel_module_css_default.cacheTabOffline,
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: panel_module_css_default.statusErr,
			children: t("cacheTab.offline")
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: panel_module_css_default.hint,
			children: t("cacheTab.offlineHint")
		})]
	});
	if (entries === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: panel_module_css_default.hint,
		children: t("cacheTab.loading")
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
		stats !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
			className: panel_module_css_default.hint,
			children: [
				stats.total_urls,
				" URL · ",
				stats.total_size_mb,
				"MB",
				stats.oldest !== void 0 ? " · " + stats.oldest.slice(0, 10) + " ~ " + (stats.newest ?? "").slice(0, 10) : ""
			]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.cacheTabToolbar,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					className: panel_module_css_default.input,
					value: query,
					placeholder: t("cacheTab.filter.placeholder"),
					onChange: (e) => {
						setQuery(e.target.value);
					},
					style: {
						flex: 1,
						minWidth: 120
					}
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
					className: panel_module_css_default.select,
					value: sessionStartedAt === void 0 && timeRange === "session" ? "all" : timeRange,
					onChange: (e) => {
						setTimeRange(e.target.value);
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "all",
							children: t("cacheTab.filter.range.all")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "today",
							children: t("cacheTab.filter.range.today")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "7d",
							children: t("cacheTab.filter.range.7d")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "30d",
							children: t("cacheTab.filter.range.30d")
						}),
						sessionStartedAt !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: "session",
							children: t("cacheTab.filter.session")
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
					className: panel_module_css_default.select,
					value: limit,
					onChange: (e) => {
						setLimit(Number(e.target.value));
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: 20,
							children: t("cacheTab.filter.limit.n20")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: 50,
							children: t("cacheTab.filter.limit.n50")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: 100,
							children: t("cacheTab.filter.limit.n100")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: 200,
							children: t("cacheTab.filter.limit.n200")
						})
					]
				})
			]
		}),
		timeRange === "session" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: panel_module_css_default.hint,
			children: t("cacheTab.filter.sessionHint")
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("ul", {
			className: panel_module_css_default.cacheTabList,
			children: [filtered.map((e) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: panel_module_css_default.cacheTabRow,
				"data-open": openUrl === e.url ? "" : void 0,
				onClick: () => {
					setOpenUrl(openUrl === e.url ? null : e.url);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: panel_module_css_default.cacheTabRowTitle,
						children: e.title !== "" ? e.title : e.url
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: panel_module_css_default.cacheTabRowUrl,
						children: e.url
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: panel_module_css_default.cacheTabRowTime,
						children: e.fetched_at
					})
				]
			}), openUrl === e.url && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: panel_module_css_default.cacheTabDetail,
				children: renderDetail(t, detail, detailLoading, detailMode, setDetailMode)
			})] }, e.url)), filtered.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", {
				className: panel_module_css_default.hint,
				children: t("cacheTab.empty")
			})]
		})
	] });
}
function WatchSubPage({ t, api }) {
	const [jobs, setJobs] = (0, react.useState)(null);
	const [offline, setOffline] = (0, react.useState)(false);
	const [busy, setBusy] = (0, react.useState)(null);
	const [msg, setMsg] = (0, react.useState)(null);
	const load = (0, react.useCallback)(() => {
		setJobs(null);
		setOffline(false);
		api.watchList().then((r) => {
			setJobs(r.jobs ?? []);
		}).catch(() => {
			setOffline(true);
			setJobs([]);
		});
	}, [api]);
	(0, react.useEffect)(() => {
		load();
	}, [load]);
	const act = (action, job) => {
		if (busy !== null) return;
		setBusy(job.id);
		setMsg(null);
		api.watchAction(action, job.id).then(() => {
			setMsg(t("cacheTab.watch.done"));
			load();
		}).catch((err) => {
			setMsg(t("common.error") + " " + String(err instanceof Error ? err.message : err));
		}).finally(() => {
			setBusy(null);
		});
	};
	if (offline) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: panel_module_css_default.statusErr,
		children: t("cacheTab.offline")
	}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: panel_module_css_default.hint,
		children: t("cacheTab.offlineHint")
	})] });
	if (jobs === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: panel_module_css_default.hint,
		children: t("cacheTab.loading")
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
		jobs.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: panel_module_css_default.hint,
			children: t("cacheTab.watch.empty")
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
			className: panel_module_css_default.cacheTabList,
			children: jobs.map((j) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
				className: panel_module_css_default.cacheTabWatchRow,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: panel_module_css_default.cacheTabRowTitle,
					children: j.url
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: panel_module_css_default.hint,
					children: [
						j.status,
						j.next_check_in !== void 0 ? " · " + j.next_check_in : "",
						" · " + Math.round(j.interval_seconds / 60) + "m"
					]
				})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						gap: 6
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: panel_module_css_default.button,
						disabled: busy !== null,
						onClick: () => {
							act("check", j);
						},
						children: t("cacheTab.watch.check")
					}), j.status === "paused" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: panel_module_css_default.button,
						disabled: busy !== null,
						onClick: () => {
							act("resume", j);
						},
						children: t("cacheTab.watch.resume")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: panel_module_css_default.button,
						disabled: busy !== null,
						onClick: () => {
							act("pause", j);
						},
						children: t("cacheTab.watch.pause")
					})]
				})]
			}, j.id))
		}),
		msg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: panel_module_css_default.hint,
			children: msg
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: panel_module_css_default.hint,
			children: t("cacheTab.watch.manageHint")
		})
	] });
}

//#endregion
//#region src/client/cache-tab-slot.ts
/** Panel-saved toggle notification (fired from WigoloPanel after persist). */
const CACHE_TAB_TOGGLED_EVENT = "dsh-wigolo:cache-tab-toggled";
/** Backstop poll for hand-edited config (slow; the event is the fast path). */
const CONFIG_POLL_MS = 1e4;
/**
* Register the cache tab while enabled.
*
* The "this session" filter anchor comes from the slot-injected sessionId
* (SessionStandardProps): the view resolves the real session creation time
* through the host route (header.createdAt). The old PAGE_LOADED_AT module
* constant was wrong across page refreshes, resumed sessions, and multi-tab
* (docs/CACHE-TAB.md §1, revised).
* @returns disposer unregistering the slot and all listeners.
*/
function registerCacheTab(ctx, t, makeApi) {
	let disposeTab;
	let lastEnabled;
	const register = () => {
		disposeTab?.();
		disposeTab = void 0;
		if (lastEnabled !== true) return;
		const stableApi = makeApi();
		disposeTab = ctx.slots.inject("conversation.view", () => ctx.slots.register({
			name: "conversation.view",
			id: "wigolo-cache",
			order: 40,
			label: () => String(t("cacheTab.label"))
		}, (props) => CacheTabView({
			...props,
			t,
			api: stableApi
		})));
	};
	const sync = (enabled) => {
		if (enabled === lastEnabled) return;
		lastEnabled = enabled;
		register();
	};
	const pull = () => {
		fetch("/api/dsh-wigolo/config").then(async (r) => r.ok ? await r.json() : void 0).then((cfg) => {
			if (cfg?.cacheTab !== void 0) sync(cfg.cacheTab.enabled === true);
		}).catch(() => {});
	};
	const onToggled = () => {
		pull();
	};
	window.addEventListener(CACHE_TAB_TOGGLED_EVENT, onToggled);
	const timer = window.setInterval(pull, CONFIG_POLL_MS);
	pull();
	return () => {
		window.removeEventListener(CACHE_TAB_TOGGLED_EVENT, onToggled);
		window.clearInterval(timer);
		disposeTab?.();
		disposeTab = void 0;
	};
}

//#endregion
//#region src/client/panel/TakeoverTab.tsx
/**
* Takeover tab: a simple toggle switch for provider takeover plus
* the per-tool exposure switches with their default-parameter hints.
*/
const TOOL_ORDER = [
	"wigolo_search",
	"wigolo_crawl",
	"wigolo_extract",
	"wigolo_research",
	"wigolo_find_similar",
	"wigolo_cache",
	"wigolo_watch"
];
const TOOL_DESC_KEYS = {
	wigolo_search: "tool.search",
	wigolo_crawl: "tool.crawl",
	wigolo_extract: "tool.extract",
	wigolo_research: "tool.research",
	wigolo_find_similar: "tool.findSimilar",
	wigolo_cache: "tool.cache",
	wigolo_watch: "tool.watch"
};
function TakeoverTab({ api, summary, onSaved, t }) {
	const [takeover, setTakeover] = (0, react.useState)(summary.takeover);
	const [switching, setSwitching] = (0, react.useState)(false);
	const [takeoverMsg, setTakeoverMsg] = (0, react.useState)(null);
	const [tools, setTools] = (0, react.useState)(summary.tools);
	const [toolsMsg, setToolsMsg] = (0, react.useState)(null);
	const [cacheTab, setCacheTab] = (0, react.useState)(summary.cacheTab.enabled);
	const [cacheTabSwitching, setCacheTabSwitching] = (0, react.useState)(false);
	const [cacheTabMsg, setCacheTabMsg] = (0, react.useState)(null);
	const switchCacheTab = async (enabled) => {
		if (cacheTabSwitching || enabled === cacheTab) return;
		setCacheTabSwitching(true);
		setCacheTabMsg(null);
		try {
			await api.setCacheTab(enabled);
			setCacheTab(enabled);
			setCacheTabMsg(t("takeover.cacheTab.applied"));
			onSaved({
				...summary,
				cacheTab: { enabled }
			});
			window.dispatchEvent(new Event(CACHE_TAB_TOGGLED_EVENT));
		} catch (err) {
			setCacheTabMsg(t("common.error") + " " + (err instanceof Error ? err.message : String(err)));
		} finally {
			setCacheTabSwitching(false);
		}
	};
	const switchTakeover = async (enabled) => {
		if (switching || enabled === takeover) return;
		setSwitching(true);
		setTakeoverMsg(null);
		try {
			const result = await api.setTakeover(enabled);
			setTakeover(enabled);
			setTakeoverMsg(result.message);
			onSaved({
				...summary,
				takeover: enabled
			});
		} catch (err) {
			setTakeoverMsg(t("common.error") + " " + (err instanceof Error ? err.message : String(err)));
		} finally {
			setSwitching(false);
		}
	};
	const toggleTool = (id) => {
		setTools((prev) => ({
			...prev,
			[id]: {
				...prev[id] ?? { enabled: true },
				enabled: !(prev[id]?.enabled ?? true)
			}
		}));
	};
	const saveTools = async () => {
		setToolsMsg(null);
		try {
			const result = await api.updateTools(tools);
			setToolsMsg(t("common.saved") + (result.restartHint !== void 0 ? " " + t("conn.restarts.tools") : ""));
			onSaved(result);
		} catch (err) {
			setToolsMsg(t("common.error") + " " + (err instanceof Error ? err.message : String(err)));
		}
	};
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: panel_module_css_default.label,
					children: t("takeover.title")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: 10,
						cursor: switching ? "wait" : "pointer",
						marginTop: 8,
						opacity: switching ? .6 : 1,
						transition: "opacity .15s ease"
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: takeover,
						disabled: switching,
						onChange: (e) => {
							switchTakeover(e.target.checked);
						},
						style: {
							width: 18,
							height: 18
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: { fontSize: 14 },
						children: switching ? t("takeover.switching") : takeover ? t("takeover.enabled") : t("takeover.disabled")
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: panel_module_css_default.hint,
					children: takeover ? t("takeover.hintEnabled") : t("takeover.hintDisabled")
				}),
				takeoverMsg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: panel_module_css_default.hint,
					children: takeoverMsg
				})
			]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.field,
			style: { marginTop: 18 },
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: panel_module_css_default.label,
					children: t("takeover.cacheTab")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: 10,
						cursor: cacheTabSwitching ? "wait" : "pointer",
						marginTop: 8,
						opacity: cacheTabSwitching ? .6 : 1,
						transition: "opacity .15s ease"
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: cacheTab,
						disabled: cacheTabSwitching,
						onChange: (e) => {
							switchCacheTab(e.target.checked);
						},
						style: {
							width: 18,
							height: 18
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: { fontSize: 14 },
						children: cacheTabSwitching ? t("takeover.switching") : cacheTab ? t("takeover.cacheTab.on") : t("takeover.cacheTab.off")
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: panel_module_css_default.hint,
					children: t("takeover.cacheTab.hint")
				}),
				cacheTabMsg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: panel_module_css_default.hint,
					children: cacheTabMsg
				})
			]
		}),
		/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: panel_module_css_default.field,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: panel_module_css_default.label,
				children: t("takeover.tools")
			})
		}),
		TOOL_ORDER.map((id) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: panel_module_css_default.toolRow,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: panel_module_css_default.toolName,
				children: id
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: panel_module_css_default.toolDesc,
				children: t(TOOL_DESC_KEYS[id])
			})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 6,
					cursor: "pointer"
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: tools[id]?.enabled ?? true,
					onChange: () => {
						toggleTool(id);
					}
				})
			})]
		}, id)),
		/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
			type: "button",
			className: panel_module_css_default.button + " " + panel_module_css_default.buttonPrimary,
			onClick: () => {
				saveTools();
			},
			children: t("takeover.saveTools")
		}),
		toolsMsg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: panel_module_css_default.hint,
			children: toolsMsg
		})
	] });
}

//#endregion
//#region src/client/panel/HelpTab.tsx
/**
* The help tab: renders the bundled usage guide (zh or en, matching the DSH
* locale) using the official MarkdownText renderer (same pipeline as the
* chat's AssistantMarkdown). Content is fetched lazily from the host route
* on first mount and re-fetched when the locale changes.
*/
function HelpTab({ api, t, locale }) {
	const [markdown, setMarkdown] = (0, react.useState)(null);
	const [error, setError] = (0, react.useState)(null);
	(0, react.useEffect)(() => {
		let cancelled = false;
		setMarkdown(null);
		setError(null);
		api.getGuide(locale).then((res) => {
			if (!cancelled) setMarkdown(res.markdown);
		}).catch((err) => {
			if (!cancelled) setError(err instanceof Error ? err.message : String(err));
		});
		return () => {
			cancelled = true;
		};
	}, [api, locale]);
	if (error !== null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
		className: panel_module_css_default.statusErr,
		children: [
			t("help.loadError"),
			": ",
			error
		]
	});
	if (markdown === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: panel_module_css_default.hint,
		children: t("panel.loading")
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		className: panel_module_css_default.helpContent,
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.MarkdownText, {
			text: markdown,
			codeLabels: {
				copyLabel: t("common.copy") ?? "Copy",
				copiedLabel: t("common.copied") ?? "Copied"
			}
		})
	});
}

//#endregion
//#region src/client/panel/WigoloPanel.tsx
/**
* The Wigolo panel shell: header, four-tab bar, active tab content. The
* summary is fetched once and passed down; saves propagate the fresh copy
* back up through onSaved.
*/
function WigoloPanel({ controller, api, t, locale }) {
	const [activeTab, setActiveTab] = (0, react.useState)("connection");
	const [summary, setSummary] = (0, react.useState)(void 0);
	const [loadErr, setLoadErr] = (0, react.useState)(null);
	/** Latest unsaved-changes flag reported by ConnectionTab (ref, not state — no rerender needed). */
	const dirtyRef = (0, react.useRef)(false);
	const reportDirty = (v) => {
		dirtyRef.current = v;
	};
	(0, react.useEffect)(() => {
		let cancelled = false;
		api.getConfig().then((s) => {
			if (!cancelled) setSummary(s);
		}).catch((err) => {
			if (!cancelled) setLoadErr(err instanceof Error ? err.message : String(err));
		});
		return () => {
			cancelled = true;
		};
	}, [api]);
	const onSaved = (result) => {
		setSummary((prev) => ({
			...result,
			...prev !== void 0 ? { migratedFromLegacy: prev.migratedFromLegacy } : {}
		}));
	};
	const TABS = [
		{
			id: "connection",
			label: t("tab.connection")
		},
		{
			id: "takeover",
			label: t("tab.takeover")
		},
		{
			id: "help",
			label: t("tab.help")
		},
		{
			id: "about",
			label: t("tab.about")
		}
	];
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: panel_module_css_default.panel,
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: panel_module_css_default.panelHeader,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
					className: panel_module_css_default.panelTitle,
					children: t("panel.title")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: panel_module_css_default.iconButton,
					"aria-label": t("panel.close"),
					onClick: () => {
						if (dirtyRef.current && !window.confirm(t("conn.dirty") + " — " + t("panel.close") + "?")) return;
						controller.closePanel();
					},
					children: "✕"
				})]
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: panel_module_css_default.tabBar,
				role: "tablist",
				children: TABS.map((tab) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": activeTab === tab.id,
					"data-active": activeTab === tab.id ? "" : void 0,
					className: panel_module_css_default.tab,
					onClick: () => {
						if (dirtyRef.current && activeTab === "connection" && tab.id !== "connection") {
							if (!window.confirm(t("conn.dirty") + " — " + t("tab.takeover") + "?")) return;
						}
						setActiveTab(tab.id);
					},
					children: tab.label
				}, tab.id))
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: panel_module_css_default.panelContent,
				children: [
					loadErr !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: panel_module_css_default.statusErr,
						children: [
							t("panel.loadError"),
							": ",
							loadErr
						]
					}),
					activeTab === "connection" && summary !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConnectionTab, {
						api,
						summary,
						onSaved,
						t,
						onDirtyChange: reportDirty
					}),
					activeTab === "connection" && summary === void 0 && loadErr === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: panel_module_css_default.hint,
						children: t("panel.loading")
					}),
					activeTab === "takeover" && summary !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TakeoverTab, {
						api,
						summary,
						onSaved,
						t
					}),
					activeTab === "takeover" && summary === void 0 && loadErr === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: panel_module_css_default.hint,
						children: t("panel.loading")
					}),
					activeTab === "help" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HelpTab, {
						api,
						t,
						locale
					}),
					activeTab === "about" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AboutTab, { t })
				]
			})
		]
	});
}

//#endregion
//#region src/client/mount.tsx
/**
* Panel view mounting (dsh-ssh precedent): the panel takes over the center
* column at the DOM level — a container appended inside the center column
* as an extra trailing child React never manages, and a stylesheet rule
* hides the conversation content while the panel is active. Toggling is a
* data attribute on <html>; cross-panel mutex rides the dsh-panel-activate
* event so ssh / task-board / wigolo panels never overlap visually.
*/
const CONVERSATION_COLUMN_SELECTOR = "[data-pane=\"conversation\"], [class*=\"centerCol\"]";
const ACTIVE_ATTR = "data-dsh-wigolo-active";
/** Sibling panels' activation attributes, removed when this panel opens. */
const OTHER_ACTIVE_ATTRS = ["data-dsh-taskboard-active", "data-dsh-ssh-active"];
/** Cross-plugin activation event; detail is the activating panel name. */
const ACTIVATE_EVENT = "dsh-panel-activate";
const PANEL_NAME = "wigolo";
/** Find the center column, or undefined while the frame is not mounted. */
function conversationColumn() {
	return document.querySelector(CONVERSATION_COLUMN_SELECTOR) ?? void 0;
}
/**
* Mount the panel React tree into the center column and bind its visibility
* to the controller's panelOpen state.
* @returns disposer unmounting the tree and restoring the column.
*/
function mountPanel(controller, api, t, locale, subscribeLocale) {
	let root;
	let container;
	/** Locale-change subscriptions for the current root; cleared on remount. */
	const rootLocaleDisposers = [];
	const ensure = () => {
		if (container !== void 0) {
			if (container.isConnected) return;
			for (const off of rootLocaleDisposers.splice(0)) off();
			root?.unmount();
			root = void 0;
			container.remove();
			container = void 0;
		}
		const column = conversationColumn();
		if (column === void 0) return;
		container = document.createElement("div");
		container.dataset.dshWigoloView = "";
		container.className = panel_module_css_default.view;
		column.appendChild(container);
		root = (0, react_dom_client.createRoot)(container);
		const render = () => {
			root?.render(/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WigoloPanel, {
				controller,
				api,
				t,
				locale: locale()
			}));
		};
		render();
		const offLocale = subscribeLocale(render);
		rootLocaleDisposers.push(offLocale);
	};
	const activate = (open) => {
		const html = document.documentElement;
		if (open) {
			window.dispatchEvent(new CustomEvent(ACTIVATE_EVENT, { detail: PANEL_NAME }));
			for (const attr of OTHER_ACTIVE_ATTRS) html.removeAttribute(attr);
			html.setAttribute(ACTIVE_ATTR, "");
		} else html.removeAttribute(ACTIVE_ATTR);
	};
	const onOtherActivate = (event) => {
		if (event.detail !== PANEL_NAME) controller.closePanel();
	};
	const sync = () => {
		const open = controller.getSnapshot().panelOpen;
		if (open) ensure();
		activate(open);
		if (container !== void 0) container.style.display = open ? "block" : "none";
	};
	const unsubscribe = controller.subscribe(sync);
	const offAllLocale = subscribeLocale(sync);
	window.addEventListener(ACTIVATE_EVENT, onOtherActivate);
	sync();
	return () => {
		unsubscribe();
		offAllLocale();
		for (const off of rootLocaleDisposers.splice(0)) off();
		window.removeEventListener(ACTIVATE_EVENT, onOtherActivate);
		activate(false);
		root?.unmount();
		container?.remove();
	};
}

//#endregion
//#region src/client/controller.ts
/** Subscribable panel controller. */
var PanelController = class {
	listeners = /* @__PURE__ */ new Set();
	open = false;
	getSnapshot() {
		return { panelOpen: this.open };
	}
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	emit() {
		for (const listener of this.listeners) listener();
	}
	openPanel() {
		if (!this.open) {
			this.open = true;
			this.emit();
		}
	}
	closePanel() {
		if (this.open) {
			this.open = false;
			this.emit();
		}
	}
	toggle() {
		this.open = !this.open;
		this.emit();
	}
};

//#endregion
//#region src/client/sidebar-entry.ts
/** Find the sidebar shell root element, or undefined while not yet mounted. */
function sidebarRoot() {
	const column = document.querySelector("[data-pane=\"sidebar\"], [class*=\"sidebarCol\"]");
	if (column === null) return void 0;
	return column.querySelector("[class*=\"logoRow\"]")?.parentElement ?? column.firstElementChild;
}
/** The New Session button: nested in the logo row on current shells, a direct child on legacy shells. */
function newSessionButton(root) {
	const nested = root.querySelector("button[class*=\"newSession\"]");
	if (nested !== null) return nested;
	for (const child of root.children) if (child.tagName === "BUTTON") return child;
}
/** Build the entry row (a detached button). */
function createEntry(controller, css, t) {
	const entry = document.createElement("button");
	entry.type = "button";
	entry.dataset.dshWigoloEntry = "";
	entry.className = css.entry;
	entry.setAttribute("aria-label", t("panel.title"));
	entry.setAttribute("title", t("panel.title"));
	entry.innerHTML = "<span class=\"" + css.entryIcon + "\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"6.5\" cy=\"6.5\" r=\"4\"/><path d=\"M13.5 13.5l-3.8-3.8\"/><path d=\"M2 14h8\" opacity=\".45\"/></svg></span><span class=\"" + css.entryLabel + "\">" + t("panel.title") + "</span>";
	entry.addEventListener("click", () => {
		controller.toggle();
	});
	return entry;
}
/** Re-insert the entry inside the family block (after task-board/ssh entries). */
function placeEntry(root, entry) {
	const button = newSessionButton(root);
	if (button === void 0) return false;
	if (entry.parentElement !== root) {
		const row = button.closest("[class*=\"logoRow\"]");
		const base = row !== null && row.parentElement === root ? row : button;
		const family = Array.from(root.children).filter((el) => el instanceof HTMLElement && el.matches("[data-dsh-taskboard-entry], [data-dsh-ssh-entry], [data-dsh-wigolo-entry]"));
		const anchor = family.length > 0 ? family[family.length - 1].nextElementSibling : base.nextElementSibling;
		root.insertBefore(entry, anchor);
	}
	return true;
}
/**
* Mount the sidebar entry, waiting for the shell and self-healing on re-renders.
* @returns disposer removing the entry and its observers.
*/
function mountSidebarEntry(controller, css, t) {
	const entry = createEntry(controller, css, t);
	let root;
	let placed = false;
	const tryPlace = () => {
		if (root !== void 0 && !root.isConnected) {
			rootObserver.disconnect();
			root = void 0;
			placed = false;
		}
		if (placed) {
			if (document.body.contains(entry)) return;
			rootObserver.disconnect();
			root = void 0;
			placed = false;
		}
		root ??= sidebarRoot();
		if (root === void 0) return;
		placed = placeEntry(root, entry);
		if (placed) rootObserver.observe(root, {
			childList: true,
			subtree: true
		});
	};
	const waitObserver = new MutationObserver(() => {
		tryPlace();
	});
	waitObserver.observe(document.body, {
		childList: true,
		subtree: true
	});
	const rootObserver = new MutationObserver(() => {
		if (root === void 0 || !root.isConnected) {
			placed = false;
			tryPlace();
			return;
		}
		if (!root.contains(entry)) placed = placeEntry(root, entry);
	});
	const syncActive = () => {
		if (controller.getSnapshot().panelOpen) entry.dataset.active = "true";
		else delete entry.dataset.active;
	};
	const unsubscribe = controller.subscribe(syncActive);
	syncActive();
	tryPlace();
	return () => {
		waitObserver.disconnect();
		rootObserver.disconnect();
		unsubscribe();
		entry.remove();
	};
}

//#endregion
//#region src/client/locales.ts
/**
* Wigolo panel locale dictionaries (zh/en).
* Registered under the "dsh-wigolo" namespace.
*/
const zh = {
	"panel.title": "Wigolo",
	"panel.close": "关闭",
	"panel.loadError": "加载配置失败",
	"panel.loading": "加载中…",
	"common.saved": "已保存。",
	"common.error": "出错：",
	"conn.port.invalid": "端口必须是 1–65535 的整数",
	"tab.connection": "连接配置",
	"tab.takeover": "接管与工具",
	"tab.about": "关于",
	"tab.help": "使用指南",
	"conn.host": "主机地址",
	"conn.port": "端口",
	"conn.hostHeader": "Host 头",
	"conn.hostHeader.auto": "自动（本地守护进程推荐）",
	"conn.hostHeader.none": "无（让 node:http 决定）",
	"conn.hostHeader.custom": "自定义…",
	"conn.hostHeader.customPlaceholder": "例如 0.0.0.0（绑定主机白名单技巧）",
	"conn.tokenFile": "Token 文件",
	"conn.tokenFile.placeholder": "~/.dsh/wigolo-token（默认）",
	"conn.tokenFile.present": "Token 文件已存在。",
	"conn.tokenFile.absent": "尚未配置 Token — 在下方粘贴或自行写入文件（首行，权限 0600）。",
	"conn.token.replace": "替换 Token",
	"conn.token.set": "设置 Token",
	"conn.token.placeholder": "粘贴守护进程 bearer token",
	"conn.token.write": "写入",
	"conn.token.writing": "写入中…",
	"conn.token.success": "Token 已写入（权限 0600）。agent 工具已即时生效；仅 web_search/web_fetch 提供商接管需重启 DSH。",
	"conn.token.failed": "失败",
	"conn.save": "保存",
	"conn.saving": "保存中…",
	"conn.test": "测试连接",
	"conn.testing": "测试中…",
	"conn.testSuccess": "连接成功",
	"conn.testFailed": "连接失败",
	"conn.testHint": "请检查守护进程是否运行以及 Token 是否正确 — 安装指南",
	"conn.docs": "wigolo 文档",
	"conn.migrated": "已从旧版环境变量导入配置。",
	"conn.restarts.tools": "已保存。工具暴露变更需重启 DSH 后生效。",
	"conn.dirty": "有未保存的修改",
	"takeover.title": "搜索接管",
	"takeover.enabled": "使用 wigolo 接管 web_search 和 web_fetch",
	"takeover.disabled": "使用官方搜索提供商",
	"takeover.hintEnabled": "wigolo 将接管 web_search 和 web_fetch。重启 DSH 后生效。",
	"takeover.hintDisabled": "官方提供商处理 web_search 和 web_fetch。wigolo_* 工具仍可使用。",
	"takeover.switching": "切换中…",
	"takeover.cacheTab": "缓存 Tab",
	"takeover.cacheTab.on": "「Wigolo 缓存」tab 已启用（会话顶部）",
	"takeover.cacheTab.off": "「Wigolo 缓存」tab 已关闭",
	"takeover.cacheTab.hint": "只读浏览 daemon 缓存快照库与监控任务；即时生效，无需重启。",
	"takeover.cacheTab.applied": "已生效。",
	"takeover.tools": "Agent 工具",
	"takeover.saveTools": "保存工具配置",
	"tool.search": "范围/时效搜索",
	"tool.crawl": "站点爬取入缓存",
	"tool.extract": "结构化数据提取",
	"tool.research": "多步深度研究",
	"tool.findSimilar": "相似内容查找",
	"tool.cache": "本地缓存搜索/统计",
	"tool.watch": "URL 变更监控",
	"cacheTab.label": "Wigolo 缓存",
	"cacheTab.sub.browse": "缓存浏览",
	"cacheTab.sub.watch": "监控任务",
	"cacheTab.loading": "加载中…",
	"cacheTab.offline": "daemon 离线",
	"cacheTab.offlineHint": "无法连接 wigolo daemon — 请在侧边栏 Wigolo 面板检查连接配置。",
	"cacheTab.filter.placeholder": "关键词过滤 URL / 标题…",
	"cacheTab.filter.session": "仅看本会话期间",
	"cacheTab.filter.sessionHint": "按当前会话创建时间起筛选抓取记录（时间近似，可能含同期其他客户端的抓取）。",
	"cacheTab.filter.range.all": "全部时间",
	"cacheTab.filter.range.today": "今天",
	"cacheTab.filter.range.7d": "近 7 天",
	"cacheTab.filter.range.30d": "近 30 天",
	"cacheTab.filter.limit.n20": "20 条",
	"cacheTab.filter.limit.n50": "50 条",
	"cacheTab.filter.limit.n100": "100 条",
	"cacheTab.filter.limit.n200": "200 条",
	"cacheTab.empty": "没有匹配的缓存条目",
	"cacheTab.detail.loading": "加载原文…",
	"cacheTab.detail.empty": "（此条目无 markdown 内容）",
	"cacheTab.detail.copy": "复制",
	"cacheTab.detail.copied": "已复制",
	"cacheTab.detail.preview": "预览",
	"cacheTab.detail.raw": "原始",
	"cacheTab.watch.empty": "暂无监控任务 — 通过对话让 agent 用 wigolo_watch 创建。",
	"cacheTab.watch.check": "立即检查",
	"cacheTab.watch.pause": "暂停",
	"cacheTab.watch.resume": "恢复",
	"cacheTab.watch.done": "操作已执行。",
	"cacheTab.watch.manageHint": "创建与删除监控任务请通过 agent 对话（wigolo_watch）。",
	"about.plugin": "插件",
	"about.providers": "提供商",
	"about.tools": "工具",
	"about.links": "相关链接",
	"about.linkDaemon": "wigolo（上游守护进程）",
	"about.linkDocs": "wigolo 文档",
	"about.linkGuide": "使用指南（中文）",
	"about.hostHeader": "为什么需要 Host 头？",
	"about.hostHeaderText": "wigolo 通过白名单机制防止 DNS 重绑定攻击（允许 localhost、回环地址及其自身绑定主机）。绑定到 0.0.0.0 的局域网守护进程因此接受 Host 头为 0.0.0.0 的请求。浏览器/fetch 拒绝设置 Host —— 本插件使用 node:http，允许此操作。默认的\"自动\"模式对本地守护进程不发送自定义头，对远程守护进程使用绑定主机技巧。",
	"about.migration": "从旧版迁移",
	"about.migrationText": "环境变量（WIGOLO_HOST_IP / WIGOLO_PORT）和现有 token 文件会在首次运行时自动导入。",
	"help.loadError": "加载使用指南失败",
	"common.copy": "复制",
	"common.copied": "已复制"
};
const en = {
	"panel.title": "Wigolo",
	"panel.close": "Close",
	"panel.loadError": "Failed to load config",
	"panel.loading": "Loading…",
	"common.saved": "Saved.",
	"common.error": "Error:",
	"conn.port.invalid": "Port must be an integer in 1–65535",
	"tab.connection": "Connection",
	"tab.takeover": "Takeover & Tools",
	"tab.about": "About",
	"tab.help": "Guide",
	"conn.host": "Host",
	"conn.port": "Port",
	"conn.hostHeader": "Host header",
	"conn.hostHeader.auto": "auto (recommended for local daemons)",
	"conn.hostHeader.none": "none (let node:http pick)",
	"conn.hostHeader.custom": "custom…",
	"conn.hostHeader.customPlaceholder": "e.g. 0.0.0.0 (bind-host allowlist trick)",
	"conn.tokenFile": "Token file",
	"conn.tokenFile.placeholder": "~/.dsh/wigolo-token (default)",
	"conn.tokenFile.present": "Token file present.",
	"conn.tokenFile.absent": "No token yet — paste it below or write the file yourself (first line, 0600).",
	"conn.token.replace": "Replace token",
	"conn.token.set": "Set token",
	"conn.token.placeholder": "paste the daemon bearer token",
	"conn.token.write": "Write",
	"conn.token.writing": "Writing…",
	"conn.token.success": "Token written (0600). Agent tools are live immediately; only the web_search/web_fetch provider takeover needs a DSH restart.",
	"conn.token.failed": "Failed",
	"conn.save": "Save",
	"conn.saving": "Saving…",
	"conn.test": "Test connection",
	"conn.testing": "Testing…",
	"conn.testSuccess": "Connected",
	"conn.testFailed": "Failed",
	"conn.testHint": "Check the daemon is running and the token is correct — install/setup guide",
	"conn.docs": "wigolo docs",
	"conn.migrated": "Settings imported from legacy env vars.",
	"conn.restarts.tools": "Saved. Tool exposure changes apply after a DSH restart.",
	"conn.dirty": "Unsaved changes",
	"takeover.title": "Provider takeover",
	"takeover.enabled": "Use wigolo for web_search and web_fetch",
	"takeover.disabled": "Use official providers",
	"takeover.hintEnabled": "wigolo drives both web_search and web_fetch. Restart DSH to apply.",
	"takeover.hintDisabled": "Official providers handle web_search and web_fetch. wigolo_* tools are still available.",
	"takeover.switching": "Switching…",
	"takeover.cacheTab": "Cache tab",
	"takeover.cacheTab.on": "\"Wigolo Cache\" tab enabled (top of the session)",
	"takeover.cacheTab.off": "\"Wigolo Cache\" tab off",
	"takeover.cacheTab.hint": "Read-only browsing of the daemon cache snapshot library and watch jobs; applies immediately, no restart.",
	"takeover.cacheTab.applied": "Applied.",
	"takeover.tools": "Agent tools",
	"takeover.saveTools": "Save tools",
	"tool.search": "scoped/freshness search",
	"tool.crawl": "site crawl into cache",
	"tool.extract": "structured extraction",
	"tool.research": "multi-step research",
	"tool.findSimilar": "related content",
	"tool.cache": "local cache search/stats",
	"tool.watch": "URL change monitoring",
	"cacheTab.label": "Wigolo Cache",
	"cacheTab.sub.browse": "Browse",
	"cacheTab.sub.watch": "Watch jobs",
	"cacheTab.loading": "Loading…",
	"cacheTab.offline": "daemon offline",
	"cacheTab.offlineHint": "Cannot reach the wigolo daemon — check the connection settings in the Wigolo sidebar panel.",
	"cacheTab.filter.placeholder": "Filter by keyword (URL / title)…",
	"cacheTab.filter.session": "This session only",
	"cacheTab.filter.sessionHint": "Entries fetched since this session was created (time-based; may include other clients fetches).",
	"cacheTab.filter.range.all": "All time",
	"cacheTab.filter.range.today": "Today",
	"cacheTab.filter.range.7d": "Last 7 days",
	"cacheTab.filter.range.30d": "Last 30 days",
	"cacheTab.filter.limit.n20": "20 items",
	"cacheTab.filter.limit.n50": "50 items",
	"cacheTab.filter.limit.n100": "100 items",
	"cacheTab.filter.limit.n200": "200 items",
	"cacheTab.empty": "No matching cache entries",
	"cacheTab.detail.loading": "Loading markdown…",
	"cacheTab.detail.empty": "(no markdown content for this entry)",
	"cacheTab.detail.copy": "Copy",
	"cacheTab.detail.copied": "Copied",
	"cacheTab.detail.preview": "Preview",
	"cacheTab.detail.raw": "Raw",
	"cacheTab.watch.empty": "No watch jobs — ask the agent to create one via wigolo_watch.",
	"cacheTab.watch.check": "Check now",
	"cacheTab.watch.pause": "Pause",
	"cacheTab.watch.resume": "Resume",
	"cacheTab.watch.done": "Done.",
	"cacheTab.watch.manageHint": "Create/delete watch jobs through the agent (wigolo_watch).",
	"about.plugin": "Plugin",
	"about.providers": "Providers",
	"about.tools": "Tools",
	"about.links": "Links",
	"about.linkDaemon": "wigolo (upstream daemon)",
	"about.linkDocs": "wigolo docs",
	"about.linkGuide": "Usage guide (中文)",
	"about.hostHeader": "Why a Host header?",
	"about.hostHeaderText": "wigolo guards against DNS-rebinding by allowlisting Host values (localhost, loopback literals, and its own bind host). A daemon bound to 0.0.0.0 on a LAN machine therefore accepts requests whose Host header is 0.0.0.0. Browsers/fetch refuse to set Host — the plugin uses node:http, which allows it. The default \"auto\" mode sends no custom header for local daemons and the bind-host trick for remote ones.",
	"about.migration": "Legacy migration",
	"about.migrationText": "Legacy env vars (WIGOLO_HOST_IP / WIGOLO_PORT) and the existing token file are imported automatically on first run.",
	"help.loadError": "Failed to load guide",
	"common.copy": "Copy",
	"common.copied": "Copied"
};

//#endregion
//#region src/protocol.ts
const WIGOLO_API = {
	config: "/api/dsh-wigolo/config",
	token: "/api/dsh-wigolo/token",
	test: "/api/dsh-wigolo/test",
	tools: "/api/dsh-wigolo/tools",
	takeover: "/api/dsh-wigolo/takeover",
	cacheTabList: "/api/dsh-wigolo/cache-tab/list",
	cacheTabStats: "/api/dsh-wigolo/cache-tab/stats",
	cacheTabEntry: "/api/dsh-wigolo/cache-tab/entry",
	cacheTabWatch: "/api/dsh-wigolo/cache-tab/watch",
	/** Session creation-time lookup for the "this session" filter (host reads ctx.sessions). */
	cacheTabSession: "/api/dsh-wigolo/cache-tab/session",
	guide: "/api/dsh-wigolo/guide"
};

//#endregion
//#region src/client/index.ts
/** Same-origin JSON fetch with error extraction (panel api.ts shape). */
async function readJson(response) {
	let body;
	try {
		body = await response.json();
	} catch {
		throw new Error("HTTP " + response.status + ": invalid JSON response");
	}
	if (!response.ok) {
		const message = typeof body === "object" && body !== null && typeof body.error === "string" ? body.error : "HTTP " + response.status;
		throw new Error(message);
	}
	return body;
}
/** Required services (the runtime must be up before mounting). */
const inject = ["slots", "locale"];
/**
* Mount the Wigolo panel surfaces.
* @param ctx - client root context.
*/
function apply(ctx) {
	const controller = new PanelController();
	const api = makeApi();
	ctx.effect(() => {
		const offZh = ctx.locale.register("dsh-wigolo", "zh", zh);
		const offEn = ctx.locale.register("dsh-wigolo", "en", en);
		return () => {
			offZh();
			offEn();
		};
	}, "dsh-wigolo: dictionaries");
	const translate = ctx.locale.bind("dsh-wigolo");
	const locale = () => ctx.locale.getLocale().active;
	const subscribeLocale = (fn) => ctx.locale.subscribe(() => {
		fn();
	});
	const disposers = [];
	try {
		disposers.push(mountSidebarEntry(controller, panel_module_css_default, translate));
		disposers.push(mountPanel(controller, api, translate, locale, subscribeLocale));
	} catch (error) {
		console.warn("[dsh-wigolo] mount failed:", error);
	}
	disposers.push(registerCacheTab(ctx, translate, () => ({
		list: async (limit) => readJson(await fetch(WIGOLO_API.cacheTabList + (limit !== void 0 ? "?limit=" + limit : ""))),
		stats: async () => readJson(await fetch(WIGOLO_API.cacheTabStats)),
		entry: async (url) => readJson(await fetch(WIGOLO_API.cacheTabEntry + "?url=" + encodeURIComponent(url))),
		watchList: async () => readJson(await fetch(WIGOLO_API.cacheTabWatch)),
		watchAction: async (action, jobId) => readJson(await fetch(WIGOLO_API.cacheTabWatch, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				action,
				job_id: jobId
			})
		})),
		sessionInfo: async (sessionId) => readJson(await fetch(WIGOLO_API.cacheTabSession + "?sessionId=" + encodeURIComponent(sessionId)))
	})));
	ctx.effect(() => {
		return () => {
			for (const dispose of disposers.splice(0)) dispose();
		};
	}, "dsh-wigolo: ui mounts");
}

//#endregion
exports.apply = apply;
exports.inject = inject;
return module.exports; } });
/**
 * Minimal stand-in for the `obsidian` package, which ships typings only and has
 * no runtime entry. Aliased in vitest.config.ts. Extend as tests need it.
 */
export class Plugin {}

export class PluginSettingTab {
	refreshDomState(): void {}
}

import metadata from "./template/boxjs.panel.json" with { type: "json" };
import { defineConfig } from "@nsnanocat/arguments-builder";
import { moduleArgs } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		surge: {
			path: "./dist/DualSubs.Spotify.sgmodule",
			transformEgern: {
				path: "./dist/DualSubs.Spotify.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.Spotify.lpx"
		},
		customItems: [
			{
				path: "./dist/DualSubs.Spotify.snippet",
				template: "./template/quantumultx.handlebars"
			},
			{
				path: "./dist/DualSubs.Spotify.stoverride",
				template: "./template/stash.handlebars"
			}
		],
		boxjs: {
			path: "./dist/boxjs.settings.json",
			scope: "@DualSubs.Spotify.Settings"
		},
		preferencePanes: [{ path: "./dist/DualSubs.Spotify.PreferencePanes.json", scope: "@DualSubs.Spotify.Settings", app: metadata }],
	},
	args: moduleArgs,
});

import metadata from "./template/boxjs.panel.json" with { type: "json" };
import { defineConfig } from "@nsnanocat/arguments-builder";
import { moduleArgs } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		dts: { isExported: true, path: "./src/types.d.ts" },
		preferencePanes: [{ path: "./dist/DualSubs.Spotify.PreferencePanes.json", scope: "@DualSubs.Spotify.Settings", app: metadata }],
		surge: {
			path: "./dist/DualSubs.Spotify.dev.sgmodule",
			template: "./template/surge.dev.handlebars",
			transformEgern: {
				path: "./dist/DualSubs.Spotify.dev.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.Spotify.dev.lpx",
			template: "./template/loon.dev.handlebars"
		},
		customItems: [
			{
				path: "./dist/DualSubs.Spotify.dev.snippet",
				template: "./template/quantumultx.dev.handlebars"
			},
			{
				path: "./dist/DualSubs.Spotify.dev.stoverride",
				template: "./template/stash.dev.handlebars"
			}
		],
	},
	args: moduleArgs,
});

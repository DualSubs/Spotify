import metadata from "./template/boxjs.panel.dev.json" with { type: "json" };
import { defineConfig } from "@nsnanocat/arguments-builder";
import { moduleArgs } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		preferencePanes: [{ path: "./dist/DualSubs.Spotify.dev.PreferencePanes.json", scope: "@DualSubs.Spotify.Settings", app: { ...metadata, id: "DualSubs.Spotify" } }],
		surge: {
			path: "./dist/DualSubs.Spotify.dev.sgmodule",
			template: "./template/surge.dev.handlebars",
			transformEgern: {
				path: "./dist/DualSubs.Spotify.dev.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.Spotify.dev.plugin",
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
		boxjs: {
			path: "./dist/DualSubs.Spotify.dev.boxjs.json",
			scope: "@DualSubs.Spotify.Settings"
		}
	},
	args: moduleArgs,
});

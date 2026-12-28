import { fileURLToPath } from "node:url";
import adapter from "@sveltejs/adapter-auto";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vitest/config";

export default defineConfig({
	resolve: {
		alias: { $lib: fileURLToPath(new URL("./src/lib", import.meta.url)) },
	},
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter(),
		}),
	],
	test: {
		include: ["tests/**/*.test.ts"],
		environment: "node",
	},
});

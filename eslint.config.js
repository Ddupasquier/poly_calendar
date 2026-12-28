import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import svelte from "eslint-plugin-svelte";
import globals from "globals";
import typescript from "typescript-eslint";

export default defineConfig(
	globalIgnores([
		".svelte-kit/**",
		".vercel/**",
		"build/**",
		"node_modules/**",
		"src/lib/types/database.types.ts",
	]),
	js.configs.recommended,
	typescript.configs.recommended,
	svelte.configs.recommended,
	svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			"@typescript-eslint/no-unused-vars": [
				"error",
				{ argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
			],
			eqeqeq: ["error", "always", { null: "ignore" }],
			"svelte/no-navigation-without-resolve": "off",
		},
	},
	{
		files: ["**/*.svelte", "**/*.svelte.ts"],
		languageOptions: {
			parserOptions: {
				extraFileExtensions: [".svelte"],
				parser: typescript.parser,
			},
		},
	},
);

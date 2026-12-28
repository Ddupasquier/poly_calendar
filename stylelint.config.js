export default {
	extends: ["stylelint-config-recommended-scss"],
	rules: {
		"scss/load-partial-extension": null,
		"selector-pseudo-class-no-unknown": [
			true,
			{ ignorePseudoClasses: ["global"] },
		],
		"selector-class-pattern": [
			"^[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?$",
			{
				message: "Use kebab-case or BEM-style class names.",
				resolveNestedSelectors: true,
			},
		],
	},
};

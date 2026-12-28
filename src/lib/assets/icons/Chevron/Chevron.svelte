<script lang="ts">
	import type { ChevronProps } from "./types";

	let { direction }: ChevronProps = $props();
</script>

<svg viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true">
	<path
		d={direction === "left" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"}
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>

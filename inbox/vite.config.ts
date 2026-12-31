import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

/** The build lands beside the server's other static output, served by server.ts at /inbox. */
export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({ pages: "../dist/inbox", assets: "../dist/inbox", fallback: "index.html", strict: true }),
			paths: { base: "/inbox" },
			// No background polling for a new build: SvelteKit 3 turned it on by default.
			version: { pollInterval: 0 },
		}),
	],
});

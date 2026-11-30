import { defineConfig } from "@vispero/cora/config";

export default defineConfig({
  // The app's address, where its dev server listens. Targets given as paths resolve against it.
  baseUrl: "http://localhost:3000",
  // The app's dev server, which cora scan starts before it scans and stops once it has. To
  // scan one you keep running, turn on server.reuseExistingServer in your user config.
  server: {
    command: "npm run dev",
    url: "http://localhost:3000",
  },
  // The pages cora scan scans when the command line names none: a crawl from the home page
  // along the app's links, up to maxPages pages and maxDepth links away. exclude skips links it
  // matches, case-sensitively by their full URL, here common sign-out paths such as /logout:
  // add your app's own, or the crawl may sign itself out.
  targets: [
    {
      crawl: "/",
      maxPages: 25,
      maxDepth: 2,
      exclude: ["(?<!/)/(?:[Ll]og|[Ss]ign)[-_]?(?:[Oo]ut|[Oo]ff)(?:[/?#.]|$)"],
    },
  ],
  // To scan a few of a route's pages, such as one per order, rather than each of them, cap it:
  // routes: [{ pattern: '^/orders/\\d+(?:[/?]|$)', crawl: { maxPages: 8 } }],
});

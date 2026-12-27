import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

function matchesFor(path: string) {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return router.matchRoutes(path);
}

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    expect(matchesFor("/").at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the account page linked from the home page", () => {
    expect(matchesFor("/compte").at(-1)?.routeId).toBe("/compte");
  });
});

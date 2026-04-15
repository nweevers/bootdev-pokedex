import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("Cache", () => {
  test.concurrent.each([
    {
      name: "keeps value before interval elapses",
      intervalMs: 50,
      waitMs: 10,
      expected: "pikachu",
    },
    {
      name: "removes value after interval elapses",
      intervalMs: 25,
      waitMs: 60,
      expected: undefined,
    },
  ])("$name", async ({ intervalMs, waitMs, expected }) => {
    const cache = new Cache(intervalMs);
    cache.add("pokemon", "pikachu");

    await sleep(waitMs);
    expect(cache.get("pokemon")).toBe(expected);

    cache.stopReapLoop();
  });
});

import { describe, expect, test } from "vitest";
import { cleanInput } from "./repl.js";

describe.each([
    {
      input: "  hello  world  ",
      expected: ["hello", "world"],
    },
  ])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        console.log(input);
      const actual = cleanInput(input);
      console.log(actual);
      console.log(expected);
      expect(actual).toHaveLength(expected.length);

      for (const i in expected) {
        expect(actual[i]).toBe(expected[i]);
      }
    });
  });

import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
    {
        input: " hello world ",
        expected: ["hello", "world"],
    },
    // TODO: Add more tests for cleanInput() here
    {
        input: "Charmander Bulbasaur PIKACHU",
        expected: ["charmander", "bulbasaur", "pikachu"],
    },
    {
        input: "     Charmander    Squirtle",
        expected: ["charmander", "squirtle"],
    },
    {
        input: "",
        expected: [],
    }
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        // TODO: Call cleanInput() with the input here
        var actual = cleanInput(input);

        // The `expect` and `toHaveLength` functions are from vitest
        // They will fail the test if the condition is not met.
        expect(actual).toHaveLength(expected.length);
        for (const i in expected) {
            // Likewise, the `toBe` function will fail the test if the values are not equal
            expect(actual[i]).toBe(expected[i]);
        }
    });
});

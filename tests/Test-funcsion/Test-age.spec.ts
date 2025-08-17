import { test, expect } from "@playwright/test";
import { canVote } from "./Module/fuction";

test("can vote at 18", () => {
  expect(canVote(18)).toBe("Ви можете голосувати.");
});

test("can vote at 25", () => {
  expect(canVote(25)).toBe("Ви можете голосувати.");
});

test("cannot vote at 17", () => {
  expect(canVote(17)).toBe("Ви ще не можете голосувати.");
});

test("negative age throws", () => {
  expect(() => canVote(-5)).toThrow("Invalid age");
});

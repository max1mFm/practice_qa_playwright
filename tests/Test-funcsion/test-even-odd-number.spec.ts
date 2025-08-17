import { test, expect } from "@playwright/test";
import { isEven } from "./Module/fuction";

test("even number", () => {
  expect(isEven(4)).toBeTruthy();
});

test("odd number", () => {
  expect(isEven(7)).toBeFalsy();
});

test("zero is even", () => {
  expect(isEven(0)).toBeTruthy();
});

test("throws on non-number", () => {
  expect(() => isEven("text")).toThrow("Input must be a number");
});

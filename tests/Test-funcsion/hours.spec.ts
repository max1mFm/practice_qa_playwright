import { test, expect } from "@playwright/test";
import { getGreeting } from "./Module/fuction";

test("morning greeting", () => {
  expect(getGreeting(8)).toBe("Доброго ранку!");
});

test("afternoon greeting", () => {
  expect(getGreeting(15)).toBe("Доброго дня!");
});

test("evening greeting", () => {
  expect(getGreeting(20)).toBe("Доброго вечора!");
});

test("invalid hour throws", () => {
  expect(() => getGreeting(25)).toThrow("Invalid hour");
});

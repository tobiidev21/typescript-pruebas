import { test, expect } from "vitest";
import { sum } from "./index.ts"

// sum(a: number, b: number) => number debería dar error, sin embargo el test se cumple y pasa. 
test('useless test', () => expect(sum(3,"")).toBe("3"))
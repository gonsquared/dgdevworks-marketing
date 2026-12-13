import { describe, it, expect } from "vitest";
import { travelFaq, contactFaq } from "@/data/faq";

describe("src/data/faq.ts (backs FAQPage JSON-LD)", () => {
  it("travelFaq and contactFaq are non-empty arrays of well-formed FAQItems", () => {
    for (const list of [travelFaq, contactFaq]) {
      expect(list.length).toBeGreaterThan(0);
      for (const item of list) {
        expect(item.question.trim().length).toBeGreaterThan(0);
        expect(item.answer.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("has no duplicate questions within a single FAQ list", () => {
    for (const list of [travelFaq, contactFaq]) {
      const questions = list.map((item) => item.question);
      expect(new Set(questions).size).toBe(questions.length);
    }
  });
});

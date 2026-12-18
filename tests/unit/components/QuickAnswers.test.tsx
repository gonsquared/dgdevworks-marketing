import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { QuickAnswers } from "@/components/QuickAnswers";
import { formatReviewedDate } from "@/data/brandBrief";

const items = [
  { question: "When is the best time to visit?", answer: "November to May." },
  { question: "How do you get there?", answer: "Fly to Lio Airport." },
];

describe("QuickAnswers", () => {
  it("renders every question and answer visibly, with no toggle", () => {
    render(<QuickAnswers items={items} />);
    for (const item of items) {
      expect(screen.getByText(item.question)).toBeVisible();
      expect(screen.getByText(item.answer)).toBeVisible();
    }
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("labels the section by its heading and shows the review date", () => {
    render(<QuickAnswers items={items} heading="El Nido: quick answers" intro="Asked most." />);
    expect(screen.getByRole("region", { name: "El Nido: quick answers" })).toBeInTheDocument();
    expect(screen.getByText(`Last reviewed ${formatReviewedDate()}`)).toBeInTheDocument();
  });

  it("has no axe violations", async () => {
    const { container } = render(<QuickAnswers items={items} />);
    const results = await axe(container);
    expect(results.violations).toEqual([]);
  });
});

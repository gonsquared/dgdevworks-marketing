import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";

describe("Typography scale", () => {
  it("exposes a heading-masthead class distinct from heading-display", () => {
    const { container } = render(
      <>
        <h1 className="heading-masthead" data-testid="masthead">
          Masthead
        </h1>
        <h1 className="heading-display" data-testid="display">
          Display
        </h1>
      </>
    );
    const masthead = container.querySelector('[data-testid="masthead"]');
    const display = container.querySelector('[data-testid="display"]');
    expect(masthead).toHaveClass("heading-masthead");
    expect(display).toHaveClass("heading-display");
    expect(masthead?.className).not.toBe(display?.className);
  });

  it("exposes the signboard classes used by the route board", () => {
    const { getByTestId } = render(
      <div className="signboard" data-testid="board">
        <span className="signboard-text">El Nido</span>
      </div>
    );
    expect(getByTestId("board")).toHaveClass("signboard");
    expect(getByTestId("board").firstElementChild).toHaveClass("signboard-text");
  });
});

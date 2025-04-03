import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import sinon from "sinon";
import NonProfit from "../nonprofits/NonProfit";
import "@testing-library/jest-dom";

describe("NonProfit Sorting", () => {
  let fetchStub;
  beforeEach(() => {
    const fakeNonprofits = {
      "nonprofits:": [
        // Two sample records
        [1, "", "Alpha Charity", "", "", true, "Description A", "", "CityA, TX", "NTEE1", "", "", "imgA", "", "http://alpha.com", "causeA"],
        [2, "", "Beta Charity", "", "", true, "Description B", "", "CityB, TX", "NTEE2", "", "", "imgB", "", "http://beta.com", "causeB"],
      ],
    };
    fetchStub = sinon.stub(global, "fetch").callsFake((url) => {
      if (url.includes("/api/nonprofits")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(fakeNonprofits),
        });
      }
      return Promise.reject(new Error("Unknown URL"));
    });
  });
  afterEach(() => {
    fetchStub.restore();
  });

  it("sorts nonprofits by name ascending and descending", async () => {
    render(
      <MemoryRouter>
        <NonProfit />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(
        screen.getByText((content) =>
          content.toLowerCase().includes("alpha charity")
        )
      ).to.exist;
      expect(
        screen.getByText((content) =>
          content.toLowerCase().includes("beta charity")
        )
      ).to.exist;
    });

    // Find the sort dropdown – we assume the text "Sort by Name:" is rendered and its next sibling is the select.
    const sortDropdown = screen.getByText(/sort by name/i).nextSibling;
    // Initially, assume ascending so "Alpha Charity" should be first.
    let nonprofitCards = screen.getAllByText((content) =>
      content.toLowerCase().includes("charity")
    );
    expect(nonprofitCards[0].textContent.toLowerCase()).to.contain("alpha charity");

    fireEvent.change(sortDropdown, { target: { value: "-1" } });
    await waitFor(() => {
      nonprofitCards = screen.getAllByText(/charity/i, { exact: false });
      expect(nonprofitCards[0].textContent.toLowerCase()).to.contain("beta charity");
    });
  });
});

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import sinon from "sinon";
import FoodBank from "../support/FoodBank";
import "@testing-library/jest-dom";

describe("FoodBank Filtering", () => {
  let fetchStub;
  beforeEach(() => {
    const fakeFoodBanks = {
      "foodbank:": [
        // Two sample records: [id, name, ?, distance, ?, ?, city, state, zip, ...]
        [1, "Food Bank A", "", "5", "", "", "CityA", "TX", "12345"],
        [2, "Food Bank B", "", "15", "", "", "CityB", "LA", "67890"],
      ],
    };
    fetchStub = sinon.stub(global, "fetch").callsFake((url) => {
      if (url.includes("/api/foodbank")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(fakeFoodBanks),
        });
      }
      return Promise.reject(new Error("Unknown URL"));
    });
  });
  afterEach(() => {
    fetchStub.restore();
  });

  it("filters food banks by state", async () => {
    render(
      <MemoryRouter>
        <FoodBank />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(screen.getByText(/Food Bank A/i, { exact: false })).to.exist;
      expect(screen.getByText(/Food Bank B/i, { exact: false })).to.exist;
    });

    // Use getByLabelText for the "Filter by State:" select element.
    const stateFilter = screen.getByLabelText(/filter by state/i);
    fireEvent.change(stateFilter, { target: { value: "TX" } });
    await waitFor(() => {
      expect(screen.getByText(/Food Bank A/i, { exact: false })).to.exist;
      expect(screen.queryByText(/Food Bank B/i, { exact: false })).to.be.null;
    });
  });
});

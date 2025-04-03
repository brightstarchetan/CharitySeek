import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom"; // Import MemoryRouter
import sinon from "sinon";
import Search from "../search/Search";
import "@testing-library/jest-dom";

describe("Search Component", () => {
  let fetchStub;

  beforeEach(() => {
    fetchStub = sinon.stub(global, "fetch").callsFake((url) => {
      if (url.includes("/api/nonprofits")) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              "nonprofits:": [
                [
                  1,
                  "",
                  "Test Nonprofit",
                  "",
                  "",
                  true,
                  "A great charity",
                  "",
                  "Austin, TX",
                  "NTEE123",
                  "",
                  "",
                  "test-image-url",
                  "",
                  "http://testwebsite.com",
                  "health",
                ],
              ],
            }),
        });
      } else if (url.includes("/api/volunteer")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ "volunteer:": [] }),
        });
      } else if (url.includes("/api/foodbank")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ "foodbank:": [] }),
        });
      }
      return Promise.reject(new Error("Unknown URL"));
    });
  });

  afterEach(() => {
    fetchStub.restore();
  });

  it("renders search input and button", () => {
    render(
      <MemoryRouter>
        <Search />
      </MemoryRouter>
    );
    expect(
      screen.getByPlaceholderText(
        /search for nonprofits, volunteer opportunities, or food banks/i
      )
    ).to.exist;
    expect(screen.getByRole("button", { name: /search/i })).to.exist;
  });

  it("performs search and displays nonprofit result", async () => {
    const { container } = render(
      <MemoryRouter>
        <Search />
      </MemoryRouter>
    );
    const searchInput = screen.getByPlaceholderText(
      /search for nonprofits, volunteer opportunities, or food banks/i
    );
    const searchButton = screen.getByRole("button", { name: /search/i });
  
    fireEvent.change(searchInput, { target: { value: "Test" } });
    fireEvent.click(searchButton);
  
    // Wait until the card is rendered, then check its complete text content.
    await waitFor(() => {
      // Normalize the text by removing extra whitespace and converting to lowercase.
      const normalizedText = container.textContent.replace(/\s+/g, " ").toLowerCase();
      expect(normalizedText).to.include("test nonprofit");
    });
  });
  
  it("shows 'No results found' when search term does not match", async () => {
    render(
      <MemoryRouter>
        <Search />
      </MemoryRouter>
    );
    const searchInput = screen.getByPlaceholderText(
      /search for nonprofits, volunteer opportunities, or food banks/i
    );
    const searchButton = screen.getByRole("button", { name: /search/i });

    fireEvent.change(searchInput, { target: { value: "Nonexistent" } });
    fireEvent.click(searchButton);

    // Wait for the "No results found" message.
    const noResults = await screen.findByText(/no results found/i);
    expect(noResults).to.exist;
  });
});

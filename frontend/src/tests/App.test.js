// src/App.test.js
const React = require('react');
const { render, screen, fireEvent } = require('@testing-library/react');
const { MemoryRouter } = require('react-router-dom');
const { expect } = require('chai');

// Import components (App already includes its own Router)
const App = require('../App').default;
const Navbar = require('../Navbar').default;
const Home = require('../Home').default;

describe('App Component', function() {
  it('renders the App component and displays the Navbar brand', function() {
    // Do NOT wrap App in MemoryRouter since it already contains a Router
    render(<App />);
    const brandElement = screen.getByText(/CharitySeek/i);
    expect(brandElement).to.exist;
  });
});

describe('Navbar Component', function() {
  it('renders Navbar with brand link', function() {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    const brandLink = screen.getByText(/CharitySeek/i);
    expect(brandLink).to.exist;
  });

  it('dropdown is not visible initially', function() {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    const dropdown = screen.queryByText(/Home/i, { selector: '.dropdown-menu' });
    expect(dropdown).to.be.null;
  });

  it('dropdown appears after clicking the menu button', function() {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    const menuButton = screen.getByRole('button');
    fireEvent.click(menuButton);
    const dropdownItem = screen.getByText(/Home/i);
    expect(dropdownItem).to.exist;
  });

  it('dropdown closes when clicking a link', function() {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    const menuButton = screen.getByRole('button');
    fireEvent.click(menuButton);
    const homeLink = screen.getByText(/Home/i);
    fireEvent.click(homeLink);
    const nonExistent = screen.queryByText(/Nonprofits/i, { selector: '.dropdown-menu' });
    expect(nonExistent).to.be.null;
  });

  it('dropdown closes when clicking outside', function() {
    const { container } = render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    const menuButton = screen.getByRole('button');
    fireEvent.click(menuButton);
    // Simulate clicking outside by firing mouseDown on the container
    fireEvent.mouseDown(container);
    const dropdown = screen.queryByText(/Nonprofits/i, { selector: '.dropdown-menu' });
    expect(dropdown).to.be.null;
  });
});

describe('Home Component', function() {
  it('renders Home component with a heading', function() {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    // Look for the main heading (<h1>) only
    const heading = screen.getByRole('heading', { level: 1, name: /CharitySeek/i });
    expect(heading).to.exist;
  });

  it('renders four charity cards', function() {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    const cardTitles = screen.getAllByRole('heading', { level: 5 });
    expect(cardTitles.length).to.equal(4);
  });  

  it('each charity card has a valid link', function() {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    const links = screen.getAllByRole('link');
    links.forEach(link => {
      expect(link.getAttribute('href')).to.match(/^\/(nonprofit|volunteer|support|search|foodbank)$/);
    });
  });

  // NEW: Check that each charity card's image has an alt attribute
  it('each charity card image has a non-empty alt attribute', function() {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    const images = screen.getAllByRole('img');
    images.forEach(img => {
      const altText = img.getAttribute('alt');
      expect(altText).to.be.a('string').and.not.to.be.empty;
    });
  });
});

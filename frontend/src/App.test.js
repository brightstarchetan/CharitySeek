// src/App.test.js
import React from 'react';
import { expect } from 'chai';
import { mount } from 'enzyme';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import NonProfit from './nonprofits/NonProfit';
import NonProfitDetails from './nonprofits/NonProfitDetails';
import Volunteer from './volunteer/Volunteer';
import VolunteerDetails from './volunteer/VolunteerDetails';
import Support from './support/Support';
import SupportDetails from './support/SupportDetails';

// Ensure our Enzyme adapter is configured
import './setupTests';

describe('App Routing and Component Rendering', () => {
  it('renders Navbar in App', () => {
    const wrapper = mount(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    // Check that Navbar component exists in App
    expect(wrapper.find(Navbar).exists()).to.be.true;
  });

  it("renders Home component for '/' route", () => {
    const wrapper = mount(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );
    expect(wrapper.text().toLowerCase()).to.include('welcome');
  });

  it("renders About component for '/about' route", () => {
    const wrapper = mount(
      <MemoryRouter initialEntries={['/about']}>
        <Routes>
          <Route path="/about" element={<About />} />
        </Routes>
      </MemoryRouter>
    );
    expect(wrapper.text().toLowerCase()).to.include('about');
  });

  it("renders NonProfit component for '/nonprofit' route", () => {
    const wrapper = mount(
      <MemoryRouter initialEntries={['/nonprofit']}>
        <Routes>
          <Route path="/nonprofit" element={<NonProfit />} />
        </Routes>
      </MemoryRouter>
    );
    expect(wrapper.text().toLowerCase()).to.include('nonprofit');
  });

  it("renders NonProfitDetails component for '/nonprofit/:id' route", () => {
    const wrapper = mount(
      <MemoryRouter initialEntries={['/nonprofit/1']}>
        <Routes>
          <Route path="/nonprofit/:id" element={<NonProfitDetails />} />
        </Routes>
      </MemoryRouter>
    );
    expect(wrapper.text().toLowerCase()).to.include('details');
  });

  it("renders Volunteer component for '/volunteer' route", () => {
    const wrapper = mount(
      <MemoryRouter initialEntries={['/volunteer']}>
        <Routes>
          <Route path="/volunteer/*" element={<Volunteer />} />
        </Routes>
      </MemoryRouter>
    );
    expect(wrapper.text().toLowerCase()).to.include('volunteer');
  });

  it("renders VolunteerDetails component for '/volunteer/:id' route", () => {
    const wrapper = mount(
      <MemoryRouter initialEntries={['/volunteer/1']}>
        <Routes>
          <Route path="/volunteer/:id" element={<VolunteerDetails />} />
        </Routes>
      </MemoryRouter>
    );
    expect(wrapper.text().toLowerCase()).to.include('volunteer details');
  });

  it("renders Support component for '/Support' route", () => {
    const wrapper = mount(
      <MemoryRouter initialEntries={['/Support']}>
        <Routes>
          <Route path="/Support/*" element={<Support />} />
        </Routes>
      </MemoryRouter>
    );
    expect(wrapper.text().toLowerCase()).to.include('support');
  });

  it("renders SupportDetails component for '/support/:id' route", () => {
    const wrapper = mount(
      <MemoryRouter initialEntries={['/support/1']}>
        <Routes>
          <Route path="/support/:id" element={<SupportDetails />} />
        </Routes>
      </MemoryRouter>
    );
    expect(wrapper.text().toLowerCase()).to.include('support details');
  });

  it("App renders all expected navigation links in Navbar", () => {
    const wrapper = mount(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    const text = wrapper.text().toLowerCase();
    expect(text).to.include('home');
    expect(text).to.include('about');
    expect(text).to.include('nonprofit');
    expect(text).to.include('volunteer');
    expect(text).to.include('support');
  });
});

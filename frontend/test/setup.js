// Ignore style imports (CSS, SCSS, etc.)
require('ignore-styles');

// Ignore image and other static asset imports
['.jpg', '.jpeg', '.png', '.svg', '.gif'].forEach(ext => {
  require.extensions[ext] = () => {};
});

// Setup jsdom so that 'document' and 'window' are defined.
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.navigator = { userAgent: 'node.js' };

// Setup Chai for assertions.
const chai = require('chai');
global.expect = chai.expect;

// Polyfill for expect.extend so that jest-dom can extend matchers.
global.expect.extend = function (matchers) {
  Object.assign(global.expect, matchers);
};

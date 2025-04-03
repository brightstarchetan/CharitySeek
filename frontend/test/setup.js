// frontend/test/setup.js

// Ignore style and static asset imports
require('ignore-styles');
// Also ignore images and other assets
['.css', '.scss', '.jpg', '.jpeg', '.png', '.svg', '.gif'].forEach(ext => {
  require.extensions[ext] = () => {};
});

// Setup jsdom so that 'document' and 'window' are defined.
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.navigator = { userAgent: 'node.js' };

// Use Chai for assertions.
const chai = require('chai');
global.expect = chai.expect;

// Polyfill for expect.extend so that jest-dom can extend matchers.
global.expect.extend = function (matchers) {
  Object.assign(global.expect, matchers);
};

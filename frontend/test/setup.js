// frontend/test/setup.js

// Tell Node to ignore CSS imports.
require('ignore-styles');

// Setup jsdom so that 'document' and 'window' are defined.
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.navigator = {
  userAgent: 'node.js'
};

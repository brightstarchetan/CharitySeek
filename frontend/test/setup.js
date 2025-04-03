// frontend/test/setup.js

// Register Babel to transpile JSX and ES6+ syntax
require('@babel/register')({
  extensions: ['.js', '.jsx'],
  ignore: [/node_modules/], // prevent slowing down by transpiling node_modules
});

// Ignore styles and static assets during test imports
require('ignore-styles');
['.css', '.scss', '.jpg', '.jpeg', '.png', '.svg', '.gif'].forEach(ext => {
  require.extensions[ext] = () => {};
});

// Setup a minimal DOM environment with jsdom
const { JSDOM } = require('jsdom');

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost', // ✅ Fix opaque origin
});

global.window = dom.window;
global.document = dom.window.document;

if (!global.navigator) {
  global.navigator = {};
}
Object.defineProperty(global.navigator, 'userAgent', {
  value: 'node.js',
  configurable: true
});


// Optional fallback to prevent issues with some libraries
global.localStorage = window.localStorage;
global.sessionStorage = window.sessionStorage;

// Propagate window keys to global
Object.keys(dom.window).forEach(key => {
  if (!(key in global)) {
    global[key] = dom.window[key];
  }
});


// Setup Chai
const chai = require('chai');
global.expect = chai.expect;

// Patch expect to allow .extend used by jest-dom
global.expect.extend = function (matchers) {
  Object.assign(global.expect, matchers);
};

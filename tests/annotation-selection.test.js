const assert = require('node:assert/strict');
const test = require('node:test');
const loadModule = require('./helpers/load-source.cjs')();

const {
  getContainedSelectionRange,
} = loadModule('src/services/annotationSelection.js');

test('collapsed or missing selections do not keep an annotation action open', () => {
  const container = {contains: () => true};

  assert.equal(getContainedSelectionRange(null, container), null);
  assert.equal(getContainedSelectionRange({
    isCollapsed: true,
    rangeCount: 1,
    getRangeAt: () => ({commonAncestorContainer: {}}),
  }, container), null);
  assert.equal(getContainedSelectionRange({
    isCollapsed: false,
    rangeCount: 0,
  }, container), null);
});

test('only a non-collapsed selection inside the article is retained', () => {
  const insideNode = {};
  const outsideNode = {};
  const insideRange = {commonAncestorContainer: insideNode};
  const insideSelection = {
    isCollapsed: false,
    rangeCount: 1,
    getRangeAt: () => insideRange,
  };
  const outsideSelection = {
    isCollapsed: false,
    rangeCount: 1,
    getRangeAt: () => ({commonAncestorContainer: outsideNode}),
  };
  const container = {contains: (node) => node === insideNode};

  assert.strictEqual(
    getContainedSelectionRange(insideSelection, container),
    insideRange,
  );
  assert.equal(getContainedSelectionRange(outsideSelection, container), null);
});

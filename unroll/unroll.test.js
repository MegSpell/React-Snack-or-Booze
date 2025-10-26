// const unroll = require("./unroll");

// describe("#unroll", function () {

//   it("is a function", function () {
//     expect(typeof unroll).toEqual("function");
//   });

// });


/////// starter code above was all they gave us///////

// =====================================================
// unroll.test.js
// -----------------------------------------------------
// This file contains a suite of tests for the unroll()
// function. We use Jest to verify that the function
// behaves correctly for various input cases.
// =====================================================

const unroll = require("./unroll");

describe("#unroll", function () {

  // ---------------------------------------------------
  // ✅ TEST 1 — Sanity check
  // ---------------------------------------------------
  // Make sure that `unroll` is actually a function.
  // This helps confirm that the export and import work.
  it("is a function", function () {
    expect(typeof unroll).toEqual("function");
  });

  // ---------------------------------------------------
  // ✅ TEST 2 — 1x1 matrix
  // ---------------------------------------------------
  // A single value should just return that one element.
  // [[42]] → [42]
  it("handles 1x1", function () {
    const m = [[42]];
    expect(unroll(m)).toEqual([42]);
  });

  // ---------------------------------------------------
  // ✅ TEST 3 — 2x2 matrix
  // ---------------------------------------------------
  // Expected spiral path:
  // [1, 2, 4, 3]
  // (right → down → left)
  it("handles 2x2", function () {
    const m = [
      [1, 2],
      [3, 4],
    ];
    expect(unroll(m)).toEqual([1, 2, 4, 3]);
  });

  // ---------------------------------------------------
  // ✅ TEST 4 — 3x3 example (from instructions)
  // ---------------------------------------------------
  // Traversal path:
  //  "a" → "b" → "c"
  //                   ↓
  //  "d"   "e"   "f"
  //  ↑
  //  "g" ← "h" ← "i"
  //
  // Result: ["a", "b", "c", "f", "i", "h", "g", "d", "e"]
  it("handles 3x3 example", function () {
    const m = [
      ["a", "b", "c"],
      ["d", "e", "f"],
      ["g", "h", "i"],
    ];
    expect(unroll(m)).toEqual(["a", "b", "c", "f", "i", "h", "g", "d", "e"]);
  });

  // ---------------------------------------------------
  // ✅ TEST 5 — 4x4 example (from instructions)
  // ---------------------------------------------------
  // Spiral path around the grid:
  // → right: [1, 2, 3, 4]
  // ↓ down: [8, 12, 16]
  // ← left: [15, 14, 13]
  // ↑ up: [9, 5]
  // repeat inner ring → [6, 7, 11, 10]
  //
  // Final result: [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
  it("handles 4x4 example", function () {
    const m = [
      [1, 2, 3, 4],
      [5, 6, 7, 8],
      [9, 10, 11, 12],
      [13, 14, 15, 16],
    ];
    expect(unroll(m)).toEqual([
      1, 2, 3, 4,
      8, 12, 16,
      15, 14, 13,
      9, 5,
      6, 7, 11, 10
    ]);
  });

  // ---------------------------------------------------
  // ✅ TEST 6 — Empty array
  // ---------------------------------------------------
  // An empty array should just return [] with no error.
  it("returns [] for empty matrix", function () {
    expect(unroll([])).toEqual([]);
  });

  // ---------------------------------------------------
  // ✅ TEST 7 — Invalid input (non-square)
  // ---------------------------------------------------
  // The function should throw an error when given an
  // array that isn’t square (ex: 2x3 or 3x2).
  it("throws for non-square input", function () {
    const bad = [
      [1, 2, 3],
      [4, 5, 6],
    ];
    expect(() => unroll(bad)).toThrow();
  });

});

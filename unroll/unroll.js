// function unroll(squareArray) {

// }

// module.exports = unroll;


///////// starter code above was all they gave us)

// =====================================================
// unroll.js
// -----------------------------------------------------
// This function takes a square array (n x n grid)
// and returns all its elements in a SPIRAL order.
//
// Example:
// const square = [
//   [1, 2, 3, 4],
//   [5, 6, 7, 8],
//   [9, 10, 11, 12],
//   [13, 14, 15, 16]
// ];
// unroll(square); // => [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
// =====================================================

function unroll(squareArray) {
  // -------------------------------
  // ✅ Step 1: Input validation
  // -------------------------------
  // Ensure the input is actually an array
  if (!Array.isArray(squareArray)) {
    throw new TypeError("unroll expects an array of arrays");
  }

  const n = squareArray.length;

  // Handle the simplest case: empty array
  if (n === 0) return [];

  // Make sure it's a square grid (n x n)
  for (let row of squareArray) {
    if (!Array.isArray(row) || row.length !== n) {
      throw new TypeError("unroll expects a square n x n array");
    }
  }

  // -------------------------------
  // ✅ Step 2: Initialize variables
  // -------------------------------
  const result = []; // This will hold our spiral result

  // Boundaries of the current "ring" we are traversing
  let top = 0;           // index of the first unvisited row
  let bottom = n - 1;    // index of the last unvisited row
  let left = 0;          // index of the first unvisited column
  let right = n - 1;     // index of the last unvisited column

  // -------------------------------
  // ✅ Step 3: Spiral traversal loop
  // -------------------------------
  // Continue looping as long as the boundaries haven't crossed
  while (top <= bottom && left <= right) {

    // 1️⃣ Move LEFT ➡ RIGHT across the top row
    // Example (first pass): grabs [1, 2, 3, 4]
    for (let col = left; col <= right; col++) {
      result.push(squareArray[top][col]);
    }
    top++; // Move the top boundary down (row 0 is now complete)

    // 2️⃣ Move TOP ➡ BOTTOM down the right column
    // Example: grabs [8, 12, 16]
    for (let row = top; row <= bottom; row++) {
      result.push(squareArray[row][right]);
    }
    right--; // Move the right boundary left

    // 3️⃣ Move RIGHT ➡ LEFT across the bottom row
    // Only if we're still within valid bounds
    if (top <= bottom) {
      // Example: grabs [15, 14, 13]
      for (let col = right; col >= left; col--) {
        result.push(squareArray[bottom][col]);
      }
      bottom--; // Move the bottom boundary up
    }

    // 4️⃣ Move BOTTOM ➡ TOP up the left column
    // Only if we're still within valid bounds
    if (left <= right) {
      // Example: grabs [9, 5]
      for (let row = bottom; row >= top; row--) {
        result.push(squareArray[row][left]);
      }
      left++; // Move the left boundary right
    }
  }

  // -------------------------------
  // ✅ Step 4: Return the final result
  // -------------------------------
  return result;
}

// Export for testing with Jest
module.exports = unroll;

// Longest palindromic substring length, one answer per input line.
//
// Input lines are printable ASCII (kit guarantee), so a character is a
// byte and the whole computation runs on the raw file bytes. Characters
// compare exactly: case, spaces and punctuation all count as written.
//
// Algorithm: Manacher's algorithm in its two-radii form, linear time.
//   d1[i] = number of odd-length palindromes centred at i, so the
//           longest odd palindrome centred there has length 2*d1[i]-1.
//   d2[i] = number of even-length palindromes centred between i-1 and
//           i, so the longest even one there has length 2*d2[i].
// Working with radii on the original bytes (instead of building a
// transformed string with sentinel/separator markers) matters here:
// the input may itself contain characters such as ^, # and $, which
// would collide with the usual markers and corrupt the result.
//
// Grader I/O: read the only file in $MAKEFUN_INPUT_DIR (fallback
// /input), write $MAKEFUN_OUTPUT_DIR/<id>.out (fallback /output).
// Every input line ends with LF, the last one too; an empty line is a
// line whose answer is 0, and nothing after the last LF is a line.

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Radii scratch space, reused across lines and grown to the longest
// line seen, so the 20,000-line test allocates it once. The same
// array serves both passes: in each pass the mirror index read for
// centre i is always < i (the left edge l is set by an earlier centre,
// so l < i whenever i <= r), hence it already holds this pass's value
// and never a stale one from the previous pass or line.
let radii = new Int32Array(1024);

function longestPalindrome(buf, start, end) {
  const n = end - start;
  if (n === 0) return 0;
  if (radii.length < n) radii = new Int32Array(n);
  const d = radii;
  let best = 1;

  // Odd lengths.
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // The whole line is a palindrome; nothing can beat it. This is the
  // common case in the all-one-character and whole-line tests.
  if (best === n) return best;

  // Even lengths.
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (best === n) break;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

function solve(buf) {
  const answers = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) {
      // LF: the line is buf[start..i), possibly empty.
      answers.push(longestPalindrome(buf, start, i));
      start = i + 1;
    }
  }
  // The kit guarantees a final LF, so start === buf.length here and
  // the empty piece after it is not a line. A final line without LF
  // (outside the guarantee) is still answered rather than dropped.
  if (start < buf.length) {
    answers.push(longestPalindrome(buf, start, buf.length));
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (existsSync(inputDir)) {
  const names = readdirSync(inputDir).sort();
  const inputName = names.find((name) => name.endsWith(".in")) || names[0];
  const outputName = inputName
    ? inputName.replace(/\.in$/, ".out")
    : "output.out";
  const data = inputName ? readFileSync(join(inputDir, inputName)) : Buffer.alloc(0);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, outputName), solve(data));
} else {
  // Manual run outside the grader: stdin lines to stdout answers.
  // Inert under the grader, where the input directory always exists.
  process.stdout.write(solve(readFileSync(0)));
}

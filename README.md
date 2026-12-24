# First to Pass: Longest Palindromic Substring

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/lixiong8703/palindrome-dec24/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/lixiong8703/palindrome-dec24/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for [make.fun](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

`main.ts` (Node 22, built-in modules only) reads the only file in
`$MAKEFUN_INPUT_DIR` (fallback `/input`) and writes one integer per
input line to `$MAKEFUN_OUTPUT_DIR/<id>.out` (fallback `/output`): the
length of the longest palindromic substring of that line. Characters
compare exactly as written — case, spaces and punctuation count — and
an empty line answers 0.

The algorithm is Manacher's in its two-radii form (odd and even radii
over the raw bytes), linear in the line length. Radii on the original
bytes avoid the usual transformed-string markers (`^`, `#`, `$`),
which the input itself may contain.

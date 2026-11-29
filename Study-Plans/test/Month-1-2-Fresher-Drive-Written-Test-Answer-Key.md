# Fresher Drive — Written Assessment: Answer Key & Evaluator Guide

**For the evaluator only.** Do not share this file before the candidate finishes. The candidate paper is [Month-1-2-Fresher-Drive-Written-Test.md](./Month-1-2-Fresher-Drive-Written-Test.md).

## Scope and design notes

- **Covers:** all of Month 1 and Month 2 Weeks 1–3, matching the [Month 1 plan](../Month-1/Month_1_Week_Wise_Plan.md) and the [Month 2 plan](../Month-2/Month_2_Week_Wise_Plan.md).
- **Deliberately excluded (Month 2 Week 4):** backtracking (permutations, combinations, N-Queens, rat in a maze); recursion problems 8–10; `Promise.all`/`allSettled`/`race`; `map` vs `forEach` and `slice` vs `splice` comparisons; prototypal inheritance; debounce/throttle; Singleton/Factory/Observer/Strategy patterns; Redux Toolkit, MUI, and React Testing Library; `useMemo`/`useCallback`; CSR vs SSR; and Weather-app publishing.
- **Format basis:** The structure follows publicly reported patterns from recent drives: sectional aptitude/verbal (TCS NQT, Wipro, Accenture), pseudocode MCQs (Infosys, Accenture), two coding problems scored on hidden test cases (TCS NQT Advanced, Accenture, Wipro), sectional cutoffs and no negative marking. Companies change exact question counts and weightage each year and do not publish official cutoffs, so the marks and cutoffs here are a realistic composite rather than a copy of a single company's paper.
- **Assessment adjustment:** Section F is excluded at the evaluator's request, not scored zero. Total marks are **130**, duration is **145 minutes**, and the overall cutoff is **78/130** (the original 60% threshold). The A–E sectional cutoffs are unchanged. React questions in C and D remain.

## Coverage map

| Syllabus area | Where it is tested |
|---|---|
| Aptitude: number system, percentages, profit/loss, SI, time & work, ratio, averages, series | A1–A20 |
| English: grammar, vocabulary, sentence order | B1–B10 |
| Java basics, OOP, access, `static`/`final`, constructors | C1–C7, D2 |
| Collections, `HashMap`, exceptions | C8–C11, D3, D4 |
| Sorting, binary search on answer, recursion, sliding window, Kadane | C12–C18, D1, E2 |
| Strings and classic programs (string compression) | E1 |
| HTML, CSS, Flexbox, positioning, Git | C19–C22 |
| JS types, equality, TDZ, hoisting, closures, shallow copy, Promises, event loop, async/await, CORS | C23–C27, D5–D9 |
| React keys, effects, Context, state batching | C28–C30, D10 |

---

## SECTION A — Numerical Ability (20)

| Q | Ans | Working |
|---|---|---|
| 1 | C | 12 = 2²·3, 18 = 2·3², 30 = 2·3·5 → 2²·3²·5 = 180 |
| 2 | B | 1024 = 7 × 146 + 2 |
| 3 | C | Digit sum 22; next multiple of 9 is 27 → add 5 |
| 4 | C | 1.2 × 0.8 = 0.96 → 4% decrease |
| 5 | A | 25 / 125 × 100 = 20% |
| 6 | C | 120 / 800 × 100 = 15% |
| 7 | B | 1.4 × 0.9 = 1.26 → 26% |
| 8 | C | CPs: 900 and 1100 (total 2000); SP 1980 → loss 20 = 1% |
| 9 | B | 5000 × 8 × 3 / 100 = 1200 |
| 10 | C | Interest = principal in 8 years → 100 / 8 = 12.5% |
| 11 | A | 1/12 + 1/18 = 5/36 → 36/5 = 7.2 days |
| 12 | B | A:B = 8:12, B:C = 12:15 → 8:12:15 |
| 13 | C | 1560 × 7/12 = 910 |
| 14 | C | 120 − 88 = 32 |
| 15 | C | 31 × 16 − 30 × 15 = 496 − 450 = 46 |
| 16 | B | n(n + 1): 6 × 7 = 42 |
| 17 | C | ×2 + 1 → 127 |
| 18 | C | ×2 + 1 → 191 |
| 19 | C | n² + 1: 2, 5, 10, 17, 26, **37**, 50 |
| 20 | B | Milk 30, water 10; for 3:2, water must be 20 → add 10 L |

## SECTION B — Verbal Ability (10)

| Q | Ans | Reason |
|---|---|---|
| 1 | B | "Each" takes a singular verb |
| 2 | C | "since" with a point in time |
| 3 | B | "honest" begins with a vowel sound |
| 4 | B | Simple past active → "was + past participle" |
| 5 | C | With neither/nor, the verb agrees with the nearer subject ("developers") → "were informed" |
| 6 | A | |
| 7 | B | |
| 8 | C | "depends on" |
| 9 | B | Q → S → P → R |
| 10 | C | Past perfect for the earlier of two past actions |

## SECTION C — Technical MCQ (30)

| Q | Ans | Q | Ans | Q | Ans |
|---|---|---|---|---|---|
| 1 | C | 11 | C | 21 | C* |
| 2 | B | 12 | B | 22 | C |
| 3 | B | 13 | C | 23 | C |
| 4 | B | 14 | C | 24 | B |
| 5 | C | 15 | B | 25 | C |
| 6 | B | 16 | C | 26 | D |
| 7 | B | 17 | B | 27 | A |
| 8 | C | 18 | B | 28 | B |
| 9 | C | 19 | C | 29 | B |
| 10 | B | 20 | B | 30 | C |

\*C21: if no ancestor is positioned, the element is positioned relative to the initial containing block. C is still the best answer.

## SECTION D — Pseudocode & Output Prediction (20)

| Q | Ans | Explanation |
|---|---|---|
| 1 | A | 7 + 5 + 3 + f(1) = 7 + 5 + 3 + 1 = 16 |
| 2 | C | Constructors run from parent to child: A → B → C |
| 3 | B | `finally` prints `F ` before the method returns 1, then `println` prints 1 |
| 4 | D | Duplicate key `"a"` replaces the value; size remains 2 |
| 5 | C | Synchronous code first (1, 4), then microtasks (3), then macrotasks (2) |
| 6 | B | `var` is function-scoped; all callbacks share one `i`, which is 3 when they run |
| 7 | C | `var a` is hoisted and initialized to `undefined`; function declarations are fully hoisted |
| 8 | B | `run` prints A synchronously; code after `await` runs as a microtask after D |
| 9 | C | Spread makes a shallow copy: `x` is copied, but `inner` is shared |
| 10 | B | All three calls use the same `count` value from that render (0) → 1. `setCount(c => c + 1)` would give 3. |

---

## SECTION E — Coding Round (50)

Run each test case mentally or in an editor after the test. Award test-case marks only if the code would produce the exact output. If the code fails to compile because of a small typo and the logic is clearly right, deduct 2 marks once rather than failing every test case. This mirrors manual review in a written round.

### Problem 1 — Compress the Log (20 marks)

| # | Input | Expected | Marks | What it checks |
|---|---|---|---:|---|
| 1 | `"aaabccdddd"` | `"a3bc2d4"` | 2 | Sample |
| 2 | `"abc"` | `"abc"` | 2 | No repeats; no `1`s added |
| 3 | `""` | `""` | 2 | Empty input; no index error |
| 4 | `"a"` | `"a"` | 2 | Single character |
| 5 | `"aaaaaaaaaaaa"` (12 × `a`) | `"a12"` | 3 | Counts with multiple digits |
| 6 | `"aabbaa"` | `"a2b2a2"` | 3 | Only **consecutive** runs are merged (rejects frequency-map solutions) |
| 7 | `"abzzzzz"` | `"abz5"` | 2 | Final run is written after the loop |
| 8 | 10⁵ characters | Correct, fast | 2 | `StringBuilder` / array join rather than repeated `String +=` in Java |
| — | Complexity stated | O(n) time, O(n) output space | 2 | |

**Reference — Java**
```java
static String compress(String s) {
    StringBuilder result = new StringBuilder();
    int i = 0;
    while (i < s.length()) {
        char current = s.charAt(i);
        int runStart = i;
        while (i < s.length() && s.charAt(i) == current) {
            i++;
        }
        result.append(current);
        int runLength = i - runStart;
        if (runLength > 1) {
            result.append(runLength);
        }
    }
    return result.toString();
}
// Time O(n), space O(n) for the output.
```

**Reference — JavaScript**
```js
function compress(s) {
  const parts = [];
  let i = 0;
  while (i < s.length) {
    const current = s[i];
    const runStart = i;
    while (i < s.length && s[i] === current) i++;
    const runLength = i - runStart;
    parts.push(runLength > 1 ? current + runLength : current);
  }
  return parts.join("");
}
// Time O(n), space O(n) for the output.
```

### Problem 2 — Minimum Ship Capacity (30 marks)

| # | Input | Expected | Marks | What it checks |
|---|---|---|---:|---|
| 1 | `[1..10]`, D = 5 | 15 | 3 | Sample 1 |
| 2 | `[3,2,2,4,1,4]`, D = 3 | 6 | 3 | Sample 2 |
| 3 | `[1,2,3,1,1]`, D = 4 | 3 | 3 | Sample 3 |
| 4 | `[10]`, D = 1 | 10 | 2 | Single package |
| 5 | `[5,5,5,5]`, D = 4 | 5 | 3 | Lower bound must be `max(weights)`, not 1 or 0 |
| 6 | `[5,5,5,5]`, D = 1 | 20 | 3 | Upper bound is `sum(weights)` |
| 7 | `[7,2,5,10,8]`, D = 2 | 18 | 3 | `[7,2,5] [10,8]` |
| 8 | n = 5 × 10⁴, weights up to 500, small D | Correct within time | 5 | Binary search rather than a linear scan of capacities |
| — | Approach and complexity | O(n log S) time, O(1) space, where S = sum of weights | 5 | Must explain the monotonic property: if capacity c works, every capacity > c also works |

**Partial credit:** A correct linear scan (`for cap = max ... sum`) passes tests 1–7 (20 marks) but fails test 8. Award at most 2 of the final 5 marks if the candidate states its O(n · S) complexity correctly.

**Reference — Java**
```java
static int minCapacity(int[] weights, int D) {
    int low = 0;
    int high = 0;
    for (int weight : weights) {
        low = Math.max(low, weight);
        high += weight;
    }
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (daysNeeded(weights, mid) <= D) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }
    return low;
}

static int daysNeeded(int[] weights, int capacity) {
    int days = 1;
    int load = 0;
    for (int weight : weights) {
        if (load + weight > capacity) {
            days++;
            load = 0;
        }
        load += weight;
    }
    return days;
}
// Time O(n log S), space O(1).
```

**Reference — JavaScript**
```js
function minCapacity(weights, D) {
  let low = Math.max(...weights);
  let high = weights.reduce((sum, w) => sum + w, 0);

  const daysNeeded = (capacity) => {
    let days = 1;
    let load = 0;
    for (const weight of weights) {
      if (load + weight > capacity) {
        days++;
        load = 0;
      }
      load += weight;
    }
    return days;
  };

  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (daysNeeded(mid) <= D) high = mid;
    else low = mid + 1;
  }
  return low;
}
// Time O(n log S), space O(1).
```

---

## Score sheet

| Section | Max | Cutoff | Score | Cleared? |
|---|---:|---:|---:|---|
| A — Numerical Ability | 20 | 10 | | |
| B — Verbal Ability | 10 | 5 | | |
| C — Technical MCQ | 30 | 15 | | |
| D — Pseudocode & Output | 20 | 8 | | |
| E — Coding | 50 | 20 | | |
| **Total** | **130** | **78** | | |

## Result bands

| Score (all cutoffs cleared) | Mock assessment outcome | Action |
|---|---|---|
| **104–130** | Strong performance (80%+) | Proceed to the oral interview. |
| **91–103** | Comfortable pass (70%+) | Proceed to the oral interview and revise the weakest section. |
| **78–90** | Borderline pass (60%+) | Take the oral interview, but plan targeted revision before real drives. |
| **Below 78, or any cutoff missed** | Not cleared | Revise the failed section(s), then retake a fresh paper. Run the oral interview anyway for practice and feedback. |

These bands retain the original percentage thresholds after removing F; they do not predict a particular company's shortlist, role, or salary.

## Hard retest triggers (regardless of total)

- Section E: Problem 1 fails test 6 (merging non-consecutive characters) **and** test 3 (empty string). This shows edge cases are not being considered.
- Section E: Problem 2 is not attempted, or the candidate cannot explain why the answer range starts at `max(weights)`.
- Section D: Questions 5 and 8 are both wrong (event loop and microtasks are not understood).
- Section A below 10: aptitude is an elimination round in every service-company drive. Add a timed 25-minute daily aptitude set until the score improves.

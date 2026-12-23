# Fresher Drive Retest — Focused Written Assessment: Answer Key and Evaluator Sheet

**Candidate paper:** [Month-1-2-Retest-Focused-Written-Test.md](./Month-1-2-Retest-Focused-Written-Test.md)  
**First-attempt evidence:** [written result](./Month-1-2-Written-Assessment-Result.md) · [oral result](./Month-1-2-Oral-Round-1-Result.md)

> Evaluator only. Do not share with the candidate before the test.

## Why each section exists

| Section | First-attempt gap it re-tests |
|---|---|
| A — Java/OOP MCQ | Java C1–C11 was 3/11. In the oral, abstract class vs interface, static hiding, SOLID, `HashMap`, `Comparator`, and exceptions scored 0 or partial. |
| B — DSA/coding MCQ | DSA group was 4/11; oral DSA concepts were 1/5. Covers complexity, stacks, prefix sums, Kadane, binary search, two pointers, matrices, and sliding windows. |
| C — JS/React MCQ | JS/React group was 3/8; oral JavaScript was 0/15. |
| D — Output prediction | 0/20. Every snippet is a **fresh variant** of a missed rule. Java is weighted most heavily. |
| E — Coding | Easy problem solved; medium Ship Capacity 0/30. Problem 1 tests stack and edge-case discipline. Problem 2 uses the same binary-search-on-answer pattern as the problem he missed. |

Aptitude and verbal are excluded by design for this technical retest.

## Section A — Java, OOP, Collections, and Exceptions (1 mark each)

| Q | Ans | Key point |
|---|---|---|
| 1 | B | Abstract classes can have constructors and state. Interface fields are constants. Java has no multiple class inheritance. An abstract class may have zero abstract methods. |
| 2 | C | Static methods are **hidden**, not overridden. They are resolved by reference type at compile time. |
| 3 | A | Calculation, PDF generation, and persistence are three reasons to change. |
| 4 | D | `HashMap` uses `hashCode()` to choose the bucket, then `equals()` inside it. Equal objects must have equal hash codes. |
| 5 | A | `Comparator.compare(o1, o2)`; `Comparable.compareTo(o)` is the natural-order method. |
| 6 | C | `IOException` must be caught or declared. The other options are runtime exceptions. |
| 7 | D | `throws` declares; `throw` raises; `catch` handles; `finally` always runs. |
| 8 | B | The compiler inserts `super()`, so parent constructors always run first. |
| 9 | D | Overloading needs different parameter lists. Return type or modifiers alone do not overload, and A/B/C are compile errors. |
| 10 | A | `String` is immutable; `+=` creates new objects. `StringBuilder` is mutable but not synchronized (`StringBuffer` is). |
| 11 | C | `LinkedHashSet` is unique and keeps insertion order. `HashSet` has no guaranteed order; `TreeSet` is sorted. |
| 12 | B | A `final` class cannot be extended, for example `String`. |

## Section B — DSA and Coding (1 mark each)

| Q | Ans | Key point |
|---|---|---|
| 1 | B | Merge sort. Quick sort is O(n²) in the worst case. Selection and heap sort are not stable. |
| 2 | C | The predicate must be monotonic. The array does not need to be sorted. |
| 3 | C | The outer loop runs log n times and the inner loop runs n times. |
| 4 | A | n + (n−1) + … + 1 = n(n+1)/2. |
| 5 | D | Push opening brackets; on a closing bracket, pop and match. |
| 6 | B | Sum of `a[l..r]` = `prefix[r+1] − prefix[l]`. |
| 7 | A | The best subarray is `[-1]`. An implementation that resets to 0 and returns 0 is a common bug. |
| 8 | D | `low + high` can exceed `Integer.MAX_VALUE`. |
| 9 | C | n stack frames. |
| 10 | B | Each step moves one pointer, so at most n steps. |
| 11 | A | Swapping every pair twice restores the original matrix. |
| 12 | D | Windows: 8, 7, 9, 6, so the maximum is **9** (`5 + 1 + 3`). |

## Section C — JavaScript and React (1 mark each)

| Q | Ans | Key point |
|---|---|---|
| 1 | C | `const` blocks reassignment of the variable. It does not freeze the object, so line 4 throws `TypeError`. |
| 2 | A | A closure keeps its lexical environment alive. |
| 3 | C | `fetch` rejects only on network failure. The code must check `response.ok`. |
| 4 | B | One parent listener handles child events as they bubble up; use `event.target`. |
| 5 | D | Keys identify items for reconciliation. Index keys move state onto the wrong row after a delete or reorder. |
| 6 | C | The state is the single source of truth for the input value. |

## Section D — Pseudocode and Output Prediction (2 marks each)

| Q | Ans | Trace |
|---|---|---|
| 1 | B | Sum of digits: 3 + 9 + 0 + 4 = **16**. |
| 2 | D | Prefix sums in place: `[2, 6, 7, 10]`, so `a[3] = 10`. |
| 3 | A | mid = 3 (7 < 11) → low = 4; mid = 5 (11) → found. Output `5 2`. |
| 4 | A | Prints `C `. The return value 20 is **saved** before `finally` runs, which prints `F `. Changing `x` afterward does not change the returned primitive. |
| 5 | C | Static `type()` uses the reference type → `Animal`. Instance `sound()` uses runtime dispatch → `Bark`. |
| 6 | C | Identity equality gives two separate keys, and a third new object matches neither → `2 null`. |
| 7 | B | `concat` returns a new string that is ignored, so `s` is unchanged. `append` mutates the builder. |
| 8 | D | Literals share the string pool (`true`); `new` creates a separate object (`false`); `equals` compares content (`true`). |
| 9 | A | `static` is shared by all objects → 3. Each object has its own `mine` → 1. |
| 10 | C | Exact type match wins: `int`, `long`, then `String` → `Object`. |
| 11 | B | `remove(1)` removes **index** 1 (20) → `[10, 30]`. `remove(Integer.valueOf(10))` removes the **value** 10 → `[30]`. |
| 12 | A | Each `makeCounter()` call has its own `count`. The third `c1()` gives 3; the first `c2()` gives 1. |
| 13 | D | `user.greet()` → `Hi Ravi`. A bound function's `this` cannot be changed by `call` → `Hi Asha`. |
| 14 | C | Synchronous: 1, 3, 6. Microtasks in queue order: 4, 5. Timer: 2. |
| 15 | C | Starting at 0: `c + 1` → 1; replace with `count + 5` from the snapshot 0 → 5; `c * 2` → **10**. |

All JavaScript and pseudocode answers were checked in Node. The Java answers were traced by hand because no JDK was available on the authoring machine; compile and run them once before the test if you need extra certainty.

## Section E — Coding references and rubrics

### Problem 1 — Valid Bracket Sequence (15 marks)

**Java**
```java
static boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') {
            stack.push(c);
        } else {
            if (stack.isEmpty()) return false;
            char open = stack.pop();
            if ((c == ')' && open != '(') || (c == ']' && open != '[') || (c == '}' && open != '{'))
                return false;
        }
    }
    return stack.isEmpty();
}
// Time: O(n). Space: O(n) for the stack.
```

**JavaScript**
```js
function isValid(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const c of s) {
    if (c === "(" || c === "[" || c === "{") stack.push(c);
    else if (stack.length === 0 || stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}
// Time: O(n). Space: O(n).
```

| Criterion | Marks |
|---|---:|
| Uses a stack: push opening brackets, pop on closing brackets | 4 |
| Detects a wrong bracket type and a closing bracket on an empty stack | 3 |
| Returns `false` when opening brackets remain at the end | 2 |
| Passes the hidden test cases | 4 |
| Correct complexity stated: O(n) time, O(n) space | 2 |
| **Total** | **15** |

**Partial credit:** counting brackets only, without a stack, fails `"([)]"`; award at most 5. In Java, using `Stack<Character>` instead of `ArrayDeque` is acceptable.

| Hidden input | Expected | Checks |
|---|---|---|
| `"{[()]}"` | `true` | Nested brackets |
| `"()[]{}"` | `true` | Sequential brackets |
| `"([)]"` | `false` | Wrong order; the counting trap |
| `"(("` | `false` | Leftover opening brackets |
| `"]"` | `false` | Closing bracket on an empty stack |
| `""` | `true` | Empty input |
| `"{[]}("` | `false` | Leftover after valid prefix |

### Problem 2 — Minimum Download Speed (25 marks)

**Approach**

1. **Bounds:** the lowest possible speed is `1`; the highest needed is `max(sizes)`, because at that speed each file takes exactly 1 hour.
2. **Feasibility:** hours at speed `s` = Σ ⌈size / s⌉. Integer form: `(size + s - 1) / s`.
3. **Monotonic:** if speed `s` finishes in time, any faster speed also does. Binary-search the first speed that works.
4. **Overflow:** at `s = 1` the hour total can reach 10⁴ × 10⁹ = 10¹³, so Java must use `long`.

**Java**
```java
static int minSpeed(int[] sizes, int h) {
    int lo = 1, hi = 0;
    for (int size : sizes) hi = Math.max(hi, size);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (hoursNeeded(sizes, mid) <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

static long hoursNeeded(int[] sizes, int speed) {
    long hours = 0;
    for (int size : sizes) hours += (size + (long) speed - 1) / speed;
    return hours;
}
// Time: O(n log M), M = max(sizes). Space: O(1).
```

**JavaScript**
```js
function minSpeed(sizes, h) {
  let lo = 1;
  let hi = Math.max(...sizes);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let hours = 0;
    for (const size of sizes) hours += Math.ceil(size / mid);
    if (hours <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
// Time: O(n log M), M = max(sizes). Space: O(1).
```

| Criterion | Marks |
|---|---:|
| Correct feasibility function (ceiling division, one file per hour) | 6 |
| Correct bounds: `1` and `max(sizes)` | 3 |
| Correct binary search that returns the **minimum** feasible speed (no off-by-one) | 7 |
| Passes the hidden test cases | 5 |
| Large values handled safely (`long` in Java; no `int` overflow) | 2 |
| Correct complexity stated: O(n log M) time, O(1) space | 2 |
| **Total** | **25** |

**Partial credit:** a correct linear scan (`s = 1, 2, 3, …` until feasible) earns up to **12/25**: feasibility 6 + small tests 4 + complexity stated as O(n·M) 2. It times out at the stated limits. If the candidate only explains the binary-search idea without working code, award at most 5.

| Hidden input | Expected | Checks |
|---|---:|---|
| `[3,6,7,11], 8` | 4 | Given example |
| `[30,11,23,4,20], 5` | 30 | `h == n` → `max` |
| `[30,11,23,4,20], 6` | 23 | Given example |
| `[5], 1` | 5 | Single file |
| `[7,7,7], 21` | 1 | Lower bound |
| `[1000000000], 2` | 500000000 | Large values and overflow |

All hidden cases for both problems were verified with the JavaScript reference in Node.

## Score sheet

| Section | Max | Cutoff | Score | First attempt (comparable area) | Improved? |
|---|---:|---:|---:|---|---|
| A — Java/OOP MCQ | 12 | 6 | | Java C1–C11: 3/11 (27%) | |
| B — DSA/coding MCQ | 12 | 6 | | DSA/HTML/Git C12–C22: 4/11 (36%) | |
| C — JS/React MCQ | 6 | 3 | | JS/React C23–C30: 3/8 (38%) | |
| D — Output prediction | 30 | 12 | | 0/20 (0%) | |
| E — Coding, Problem 1 | 15 | — | | Easy problem: 18–20/20 | |
| E — Coding, Problem 2 | 25 | — | | Medium problem: 0/30 | |
| E — Coding total | 40 | 15 | | 18–20/50 | |
| **Total** | **100** | **60** | | 47–49/130 (36–38%) | |

### Topic diagnostic

Record wrong question numbers. This tells the candidate what remains, instead of only a total.

| Topic | Questions | Wrong |
|---|---|---|
| OOP and design | A1–A3, A8–A9, A12, D5, D9–D10 | |
| Strings | A10, D7–D8 | |
| Collections and `HashMap` | A4–A5, A11, D6, D11 | |
| Exceptions | A6–A7, D4 | |
| Complexity | B3–B4, B8–B10 | |
| Arrays, prefix sum, Kadane, matrix, window | B6–B7, B11–B12, D2 | |
| Searching, recursion, stack | B1–B2, B5, D1, D3, E1, E2 | |
| JavaScript | C1–C4, D12–D14 | |
| React | C5–C6, D15 | |

## Decision bands

| Total and cutoffs | Result |
|---|---|
| 75–100, with all cutoffs cleared | **Strong:** technical written readiness demonstrated for fresher drives |
| 60–74, with all cutoffs cleared | **Cleared:** ready to start applying; keep daily timed practice |
| 50–59 with all cutoffs cleared, or 50+ with only A, B, or C missed by 1 mark | **Borderline:** fix the missed topics and retest that section only |
| Below 50, or D or E below cutoff, or A/B/C missed by more than 1 mark | **Not cleared:** not ready yet; return to the recovery plan for the failed topics |

These are mock-assessment thresholds, not published company cutoffs. Combine this result with the [focused oral retest](./Month-1-2-Retest-Focused-Oral-Interview-Examiner-Script.md#final-readiness-decision) before deciding whether he is interview-ready.

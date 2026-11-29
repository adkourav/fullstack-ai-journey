# Written Assessment — Result and Retake Preparation

**Paper:** [Month-1-2-Fresher-Drive-Written-Test.md](./Month-1-2-Fresher-Drive-Written-Test.md)  
**Rubric:** [Month-1-2-Fresher-Drive-Written-Test-Answer-Key.md](./Month-1-2-Fresher-Drive-Written-Test-Answer-Key.md)  
**Related oral result:** [Round 1 result: 17/80](./Month-1-2-Oral-Round-1-Result.md)  
**Scope:** all of [Month 1](../Month-1/Month_1_Week_Wise_Plan.md) and [Month 2 Weeks 1–3](../Month-2/Month_2_Week_Wise_Plan.md). Month 2 Week 4 remains excluded.

## Scoring notes

- Section F is **excluded**, not failed or scored zero. The test is now **130 marks / 145 minutes**. Its overall cutoff is **78/130**, retaining the original 60%; A–E sectional cutoffs are unchanged.
- Section C has **11 Java**, **11 DSA/HTML/CSS/Git**, and **8 JavaScript/React** questions. The evaluator confirmed the DSA/HTML score as **4/11**, correcting the initial denominator of 10.
- Problem 1 was reported correct and able to run the rubric tests. Its **18 test-case marks** are recorded from that report, not from an independent code review. The remaining **2 complexity marks are unconfirmed**; they are not silently counted as zero or awarded.
- Problem 2 was not solved and is recorded as **0/30**.
- Therefore the current recorded subtotal is **47**, with a final total of **47–49/130 (36.2%–37.7%)** depending on Problem 1's complexity marks. If O(n) time and O(n) output space were stated correctly, record **49/130**.

## Section-wise score

| Section | Max | Reported / recorded score | Percentage | Cutoff | Status |
|---|---:|---:|---:|---:|---|
| A — Numerical ability | 20 | 11 | 55.0% | 10 | Cleared, but little margin |
| B — Verbal ability | 10 | 8 | 80.0% | 5 | Cleared; strongest measured written section |
| C — Technical MCQ | 30 | 10 | 33.3% | 15 | Not cleared |
| D — Pseudocode/output prediction | 20 | 0 | 0.0% | 8 | Not cleared; highest-priority practice gap |
| E — Coding | 50 | 18–20 | 36.0%–40.0% | 20 | Cutoff depends on the unconfirmed 2 marks |
| **Total** | **130** | **47–49** | **36.2%–37.7%** | **78** | **Not cleared, regardless of pending marks** |

### Section C and coding breakdown

| Group | Questions / problem | Score | Interpretation |
|---|---|---:|---|
| Java, OOP, Collections, exceptions | C1–C11 | 3/11 (27.3%) | Relearn core concepts and demonstrate them in runnable Java. |
| DSA, HTML/CSS, Git | C12–C22 | 4/11 (36.4%) | Needs concept revision plus practice. The combined score does not reveal which individual topics were wrong. |
| JavaScript and React | C23–C30 | 3/8 (37.5%) | Needs focused study and code/output exercises. This is not a JavaScript-only score. |
| Compress the Log | E1 | 18 test marks; 2 pending | Encouraging evidence on one easy string task; verify complexity and retention with a fresh variant. |
| Minimum Ship Capacity | E2 | 0/30 | Learn feasibility checks and binary search on the answer, then practise independently. |
| React practical | F | Excluded | No written practical score or failure is inferred. React study is still needed based on C/D and the oral round. |

## Result

| Check | Required | Current result |
|---|---|---|
| Overall written cutoff | 78/130 | 47–49/130; 29–31 marks short |
| Technical MCQ cutoff | 15/30 | 10/30; 5 marks short |
| Output/pseudocode cutoff | 8/20 | 0/20; 8 marks short |
| Oral technical cutoff | 48/80 | 17/80; 31 marks short |

**Current mock-assessment decision: not cleared.** Adding the pending 2 marks cannot change that. This identifies what to practise; it is not a prediction of a particular company's hiring decision.

## What is okay, what needs revision, and what needs complete study

The individual wrong question numbers were not supplied for A–C. Do not assume that every topic in a low-scoring group is completely unknown. Diagnose each missed question before deciding how much to relearn.

| Area | Evidence | Recommended action | What successful preparation looks like |
|---|---|---|---|
| **Written verbal ability** | 8/10 | **Maintain and revise mistakes**, rather than restart the whole course. | Correct the two missed items; score at least 8/10 on fresh grammar/vocabulary sets. Oral confidence and pronunciation still need daily practice. |
| **Aptitude** | 11/20; cutoff just cleared | **Focused revision and timed practice.** Relearn only the concepts behind missed questions. | Improve to at least 14/20 in 25 minutes, with written workings and no lucky guesses. |
| **Easy string coding** | Problem 1 reported correct | **Maintain, verify edge cases, and practise a fresh variant.** | Explain the run-counting approach, write it from a blank editor, pass empty/single/long-run inputs, and state complexity. One correct task is not proof of broad coding readiness. |
| **Java/OOP/Collections/exceptions** | C 3/11; related oral answers weak | **Complete concept-and-code study for the missed areas.** | Explain each rule, show a small program, and predict its output without a compiler. |
| **DSA** | Combined C group 4/11; oral DSA 5/15; E2 not solved | **Concept revision plus repeated independent implementation.** | Explain sorting trade-offs, identify a monotonic search predicate, solve a search/window task, and state time/space correctly. |
| **HTML/CSS/Git** | Combined C group low; oral rapid round 1/5 | **Hands-on refresh and precise explanations.** | Build an accessible responsive card, explain the box model and axes, and demonstrate add/commit/push in a practice repository. |
| **JavaScript** | JS/React C group 3/8; oral JS 0/15 | **Rebuild foundations before memorizing interview answers.** | Correctly predict scope, hoisting, closures, `this`, shallow-copy, and Promise/timer behavior with reasons. |
| **React** | Combined C group 3/8; oral 2/10; D10 in zero-scoring section | **Focused concept study backed by small components.** | Demonstrate state snapshots versus functional updates, stable keys, controlled inputs, effect dependencies/cleanup, Context, and basic routing. |
| **Code tracing/output prediction** | D 0/20 | **Highest-priority daily deliberate practice.** | Trace first, predict an exact output/error, run it afterward, explain the difference, and pass fresh mixed snippets. |
| **Medium coding/search on answer** | E2 0/30 | **Learn the pattern step by step; do not jump directly to a memorized solution.** | Derive bounds, implement the feasibility scan, prove monotonicity, binary-search the minimum, and test boundaries. |

## Section-by-section concept, code, and practice tasks

### A — Aptitude: strengthen accuracy and speed

| Concepts to revise | Practice | Completion check |
|---|---|---|
| LCM/HCF, divisibility, remainders; percentages; profit/loss and discounts; simple interest; work rates; ratio/proportion and mixtures; averages; number series | Rework the nine missed items without the answer key. For each, write the formula and why it applies; then solve two fresh questions of that type. Take two fresh 20-question / 25-minute sets. | At least 14/20 on both sets; explain the method for every incorrect or guessed answer. |

**Recommendation:** Treat 11/20 as a narrow pass, not mastery. Separate concept errors, arithmetic errors, and running-out-of-time errors; fix the relevant cause instead of merely doing more questions.

### B — Verbal: maintain the strength

Revise the two missed questions and their rules: subject–verb agreement, articles, prepositions, tense/passive voice, technical vocabulary, or sentence ordering as applicable. Practise a fresh 10-question set twice per week. Keep a separate daily 60-second spoken introduction: written grammar success does not establish spoken confidence.

### C — Technical concepts: explain, demonstrate, then answer MCQs

| Group | Study | Code / hands-on exercise | Completion check |
|---|---|---|---|
| Java/OOP | Primitive vs reference types; constructors/chaining; access modifiers; `static`/`final`; interfaces vs abstract classes; overriding vs overloading | Model a bank account and a shape hierarchy; invoke an overridden method through a parent reference; demonstrate static hiding with a differently named instance method so the examples compile. | Explain each result; correctly reject invalid overrides rather than guessing. |
| Collections/exceptions | List/Set/Map behavior; HashMap buckets, collisions, key equality, insertion order; natural vs custom ordering; checked/unchecked exceptions; `throw`/`throws`/`finally` | Replace a map value using the same key; test equivalent custom keys with correct `equals`/`hashCode`; sort employees using `Comparable` and `Comparator`; throw and catch a custom exception. | Predict size/value/order and control flow before running; explain why. |
| Sorting/search/recursion/window | Bubble, selection, insertion, merge, quick sort; stability and average/worst-case complexity; binary-search preconditions and monotonic answers; subsets/base cases; fixed windows; Kadane | Implement the weakest sort, first-occurrence binary search, recursive sum, fixed-window maximum sum, and maximum-subarray sum. | Dry-run mixed, duplicate, and boundary inputs; correctly handle all-negative input for Kadane. |
| HTML/CSS/Git | Semantic elements/labels; box model; Flexbox main/cross axes; positioned ancestors; Grid vs Flexbox; Git staging/commit/push | Build a labelled contact card with responsive layout and visible keyboard focus; inspect its computed width; make a meaningful commit in a dedicated practice repository. | Show no mobile overflow; explain `border-box`, positioning, and the Git workflow. |
| JavaScript | Types, `typeof null`, coercion/equality, scope/TDZ, functions/closures/`this`, shallow copy, Promise states, event loop, Fetch/CORS | Write a closure counter; compare normal/arrow `this`; use `call`/`apply`/`bind`; mutate a nested shallow copy; fetch JSON with visible errors and an HTTP status check. | Predict output/errors and explain them without notes; do not claim `const` makes objects immutable. |
| React | JSX/components, props/state, stable keys, state batching, effect dependencies/cleanup, Context/lifting state, Router params/protected-route concept | Build a controlled filter, state counter, timer with cleanup, small Context provider, and a route guard. | Explain why repeated `setCount(count + 1)` differs from functional updates; explain that frontend route guards are not server-side authorization. |

### D — Output prediction: mandatory daily tracing

For every snippet: **write the exact output/error → draw the execution state → run it → compare → explain the rule → change one detail and predict again**. Running code before predicting does not count as a tracing attempt.

| Original question | Topic to rebuild | Fresh practice variation |
|---|---|---|
| D1 | Recursion and base cases | Change the starting value and decrement; draw return values for every stack frame. |
| D2 | Constructor order | Trace a different three-class hierarchy; mark parent constructor execution before child output. |
| D3 | Return and `finally` flow | Put logging in try/catch/finally; identify which exception is caught and when the return completes. |
| D4 | Map key replacement | Add two distinct keys, overwrite one, then predict size and value; do not rely on HashMap iteration order. |
| D5 | Synchronous work, microtasks, timers | Use two Promise callbacks and one timer; trace the stack and queues in the given order. |
| D6 | `var` loop closure | Compare the same timer loop using `var` and `let`; explain shared versus per-iteration bindings. |
| D7 | Variable/function hoisting | Contrast `var`, `let`, and a function declaration; identify `undefined` versus `ReferenceError`. |
| D8 | `await` continuation | Log before/after an await and around the function call; remember that await pauses that function, not all JavaScript. |
| D9 | Shallow-copy references | Copy an object with spread, change top-level and nested properties, and draw the shared nested object. |
| D10 | React state snapshots/batching | Compare replacement updates with three functional updates after one click. |

**Progress gate:** First reach 5/10 correct fresh mixed snippets, then 7/10 (14/20) in 20 minutes on two separate sets. Use reasoning, not recollection of this paper's option letters.

### E — Coding: preserve the easy task and build the missing pattern

**Problem 1 — maintenance checklist**

- Re-code compression without the model answer. Explain why a frequency map would incorrectly merge separated runs.
- Test `""`, `"a"`, `"abc"`, `"aabbaa"`, a final repeated run, a 12-character run, and a large input.
- State **O(n) time and O(n) output space** for the provided linear approach. These are the 2 marks still awaiting confirmation in this sitting.
- Solve one fresh variant, such as returning the runs as character/count pairs. Do not spend all practice time repeating the already-solved example.

**Problem 2 — complete-study sequence**

1. Preserve package order. Show manually how a fixed capacity loads consecutive packages and count the days.
2. Derive the bounds: the capacity must be at least the maximum package weight; the sum can ship everything in one day.
3. Write and test `daysNeeded(weights, capacity)` before adding binary search.
4. Explain monotonicity: if a capacity works within D days, a larger capacity also works.
5. Binary-search the first feasible capacity. When feasible, search smaller capacities; when infeasible, search larger ones.
6. Test one package, D = 1, D = number of packages, repeated weights, and a mixed case. Explain **O(n log S)** time and **O(1)** extra space for the iterative solution, where S is the sum of weights.
7. Attempt a fresh search-on-answer exercise with the same reasoning, such as the minimum rate to finish piles within a given number of hours.

**Practical target:** Be able to produce a correct feasibility scan and bounds independently, then complete the search without hints. A copied implementation is not completion.

## Combined study plan for the next attempt

Use this as the **single current recovery schedule** alongside the oral question-wise feedback; do not stack it on top of the earlier two-week plan. Plan approximately **three weeks**, extending any failed checkpoint instead of promising readiness on a fixed date.

**Daily study-day budget: 4 focused hours**

| Activity | Minutes |
|---|---:|
| Aptitude practice | 20 |
| Verbal mistake revision | 10 |
| Predict-and-check code tracing | 30 |
| Main concept study | 50 |
| Independent coding / project work | 90 |
| Explain code and answer oral questions | 25 |
| Mistake log and next-day targets | 15 |
| **Total** | **240** |

The timed mock days replace this routine. During practice, use compiler/browser errors to learn; during the formal mock, follow the paper's no-hints/no-search rules.

### Week 1 — Foundations and tracing

| Day | Concept focus | Code / practice | Exit check |
|---|---|---|---|
| 1 | Review wrong/guessed answers; Java types, methods, loops, and recursion flow | Rework missed Java basics and draw a recursive call stack; start the error log. | Explain why each wrong choice was wrong; identify concept vs careless errors. |
| 2 | OOP pillars, abstract classes/interfaces, constructors, overriding/static/private rules | Small account/shape hierarchy; constructor/dispatch output variations. | Correct explanations plus runnable examples; do not label static hiding as overriding. |
| 3 | Collections, hashing/key equality, ordering, exceptions | Map overwrite/equivalent-key tests; employee sorts; checked exception and finally examples. | Predict the outputs and answer the related oral questions without notes. |
| 4 | JS declarations, scope, TDZ, equality, shallow copy | Predict and run short snippets; draw object references; change `var` to `let`. | Explain each output or error rather than memorizing it. |
| 5 | Closures and normal/arrow `this`; `call`/`apply`/`bind` | Closure counter and invocation examples; timer-loop trace. | Demonstrate each context of `this` and explain closure retention. |
| 6 | Promise states, microtasks/timers, async/await, Fetch errors, CORS | Trace fresh async snippets; write fetch/status/error handling; take a mixed 10-snippet checkpoint. | At least 5/10 mixed snippets correct with reasoning; repeat gaps. |
| 7 | Rest / catch-up | Review mistakes briefly; no new topics. | Carry only unresolved topics into Week 2. |

### Week 2 — Algorithms, accuracy, and frontend fundamentals

| Day | Concept focus | Code / practice | Exit check |
|---|---|---|---|
| 8 | Sorting time/space/stability; fixed-window sums | Implement the weakest covered sort; trace merge/quick partitions and a fixed window. | Explain average vs worst case and account for recursion/output space. |
| 9 | Binary-search invariants, bounds, first occurrence | Write ordinary and first-occurrence search; test absent/duplicate/boundary targets. | Correct results and O(log n) reasoning without hints. |
| 10 | Search on answer and monotonic feasibility | Implement ship-day counting, then minimum capacity; run the E2 edge cases. | Derive bounds and the feasible/infeasible update directions independently. |
| 11 | Recursion/base cases, subsets, prefix sums/Kadane, two pointers | Small recursive/subset task; all-negative Kadane case; a sorted-array two-pointer task. | Dry-run each and state correct complexity; no Week 4 backtracking tasks. |
| 12 | Sliding window and string coding maintenance | Minimum-size positive-sum window; fresh compression variant; one timed easy task. | Complete the window task, test no-solution/one-element inputs, and explain positivity. |
| 13 | Semantic HTML/forms, CSS box model/layout, Git | Responsive labelled card; inspect width/layout; fresh C questions and a mixed tracing checkpoint. | At least 7/10 fresh traces; identify any remaining technical knowledge gaps. |
| 14 | Rest / catch-up | Revisit missed checkpoints, not additional problem volume. | Able to explain and re-code the weakest algorithm. |

### Week 3 — React, project evidence, and retests

| Day | Concept focus | Code / practice | Exit check |
|---|---|---|---|
| 15 | React props/state, keys, controlled inputs, state batching | Counter snapshot/functional-update comparison; controlled filter with stable ids. | Predict the next rendered value and explain keys correctly. |
| 16 | Effects/dependencies/cleanup; custom hooks; storage/events | Timer effect with cleanup; delegated list listener; localStorage load/save; small reusable hook. | Demonstrate behavior and explain when setup/cleanup run. |
| 17 | Todo project | Implement add/read/update/delete, filter and persistence; test refresh and empty input. | Show code personally written and describe state/data flow. |
| 18 | Weather project and API states | Implement controlled city input, request/status handling and loading/error/success displays. | Verify all three paths; label mocked responses if a live API is unavailable. |
| 19 | Context/lifting state and Router/protected-route basics | Theme Context and a small params route/guard; explain storage/CORS; rehearse project descriptions. | Accurate explanation, honest project status, and no claim that a UI guard secures an API. |
| 20 | Written mock | Fresh A–E paper: **145 minutes / 130 marks**, no F. Grade and inspect every wrong/guessed answer afterward. | At least 78/130 and every sectional cutoff cleared; see the higher practice targets below. |
| 21 | Oral mock and recovery decision | Fresh 45-minute technical oral using the original 80-mark structure; review projects and one live coding task. | At least 48/80; extend focused study where checks fail. |

**Project work is learning evidence, not the excluded written Section F.** Continue it for the in-syllabus oral/project questions. If a project needs extra time, complete the relevant behavior before claiming hands-on readiness.

## Retest targets and tracking

The **pass rules** are the paper's rules. The higher targets below are preparation recommendations, not company cutoffs.

| Area | Current | Mock pass requirement | Recommended next-practice target |
|---|---|---|---|
| A | 11/20 | 10/20 | 14/20 |
| B | 8/10 | 5/10 | Maintain 8/10 or higher |
| C | 10/30 | 15/30 | 20/30 |
| D | 0/20 | 8/20 | 14/20 |
| E | 18–20/50 | 20/50 | 30/50 with independently earned marks on Problem 2 |
| Written total | 47–49/130 | 78/130 and all cutoffs | 86/130 (the section targets above) |
| Oral technical | 17/80 | 48/80 | 60/80 |

### Mistake and mastery log

Use one entry per missed or guessed question. Reattempt without answers the next day, then after three days.

| Question / concept | Wrong reasoning / actual cause | Correct rule in own words | Code or fresh exercise tested | Next-day result | Three-day result |
|---|---|---|---|---|---|
| | | | | | |

### Before claiming readiness

- [ ] Confirm the 2 complexity marks for Problem 1 and finalize this sitting's total.
- [ ] Rework missed aptitude/verbal/technical questions; explain why distractors are wrong.
- [ ] Reach 7/10 fresh mixed output questions on two separate timed sets, with explanations.
- [ ] Derive and implement a search-on-answer feasibility check without copying a solution.
- [ ] Re-code the easy string task and pass edge cases with correct complexity.
- [ ] Demonstrate the in-syllabus React behaviors and honestly state project completion.
- [ ] Clear all A–E cutoffs and 78/130 overall in a fresh written mock.
- [ ] Reach 48/80 in a fresh oral technical mock; keep practising spoken clarity despite the good written verbal score.

**Recommendation:** Prioritize code tracing and Java/JavaScript foundations first, medium coding next, and keep aptitude/verbal in short daily maintenance. The goal is to explain, implement, test, and reuse concepts on unfamiliar questions, not reproduce this assessment's answer key.

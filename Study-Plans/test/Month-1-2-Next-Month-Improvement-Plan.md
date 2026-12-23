# My Improvement Plan — Next Month (Month 1 + Month 2, Weeks 1–3)

**For:** the candidate, to follow every day and tick off.  
**Based on:** [retest result](./Month-1-2-Retest-Result.md) · earlier [written](./Month-1-2-Written-Assessment-Result.md) and [oral](./Month-1-2-Oral-Round-1-Result.md) results  
**Goal:** clear the next month's written and oral test with a margin, with **no section below 50%**, and be ready to start applying to fresher drives.

> This plan replaces the two-week plan in the retest result. Weeks 1–2 below include everything from that plan, plus coding practice and two more weeks of consolidation and mock tests.

---

## 1. Feedback from the retest

### Where you stand

| | First attempt | Retest | Change |
|---|---:|---:|---|
| Written (without coding) | 36–38% | **41/60 (68%)**, cleared | Failing → cleared |
| Output prediction | 0/20 | 18/30 (60%) | Biggest improvement |
| Oral technical | 17/80 (21%) | **37/76 (49%)**, not cleared | More than doubled |
| React (oral) | 2/10 | **0/12** | Not improved |

**The preparation is working.** Keep the same discipline. What's missing now is mainly **explaining** concepts aloud and **React**.

### What the examiner said, topic by topic

| Topic | Examiner's note | What it means for you |
|---|---|---|
| Introduction, Todo app | Full marks | ✅ Strong. Keep it fresh. |
| HTML, CSS, Git | 4/5 | ✅ Good. Light revision only. |
| Java MCQs | 10/12 | ✅ You recognise the right answer… |
| Java OOP aloud | Interfaces unclear; no idea on static methods; SOLID unclear; no idea on composition | …but you can't **explain** it yet. Interviewers ask "why?" and "give an example". |
| Collections | Little idea on lists and sorting; `HashMap` partial | Learn `Comparator` and `hashCode`/`equals` with code. |
| Exceptions | Has not studied `try`/`catch` | ❌ **Study from the beginning.** |
| Recursion | No knowledge of recursive functions | Learn base case, call stack, and dry runs. |
| Live coding | Half solved, with a hint | Practise one problem a day **without hints**. |
| JavaScript | Code answers needed hints; no idea on cookies or CORS | Write `this`/`bind`, async `fetch`, and closures yourself. |
| React | No idea on state, Context, `useEffect`, or keys | ❌ **Study from the beginning**, using your own Todo app. |
| Coding round | Excluded; problems felt too hard | Build up with syllabus programs first (Section 5). |

### My three biggest gaps

1. **React concepts (0/12).** I built the Todo app but can't explain the code I wrote.
2. **Explaining, not just recognising.** I pick the right MCQ option but can't say why aloud.
3. **Exceptions and recursion.** Not studied yet.

---

## 2. Goals for the next month's test

These are targets for this mock assessment, not official company cutoffs.

| Area | Retest | Target next month |
|---|---:|---:|
| Written technical MCQ (Java, DSA, JS/React) | 23/30 (77%) | **25/30 (83%)** |
| Output prediction | 18/30 (60%) | **24/30 (80%)** |
| Coding (two syllabus-level problems) | Not assessed | **Both solved, no hints, within 45 minutes** |
| Oral technical total | 49% | **75% (60/80)** |
| Java OOP (oral) | 50% | **75%** |
| Collections and exceptions (oral) | 40% | **70%** |
| JavaScript (oral) | 50% | **70%**, with no hints on code |
| React (oral) | 0% | **60%** |
| Lowest oral section | 0% | **50% or higher** |
| HR and communication | Not scored | **14/20** |

---

## 3. Daily routine (about 3 hours)

| Block | Time | What to do |
|---|---:|---|
| Concept | 50 min | Learn the day's topic from the syllabus resource |
| Code | 50 min | Write the day's code **from a blank file**. No copying. |
| DSA problem | 40 min | One problem from Section 5, no hints for the first 25 minutes |
| Output tracing | 15 min | 5 snippets: write the answer **first**, then run it |
| Speak aloud | 15 min | Answer 2 interview questions aloud; record one and listen back |
| Mistake log | 10 min | Write every mistake in Section 7 |

**Rules**
- **Explain every answer like this:** definition → how it works → small example → when to use it.
- **A topic is done only when you can explain it aloud without notes and write its code without help.** Reading about it is not enough.
- **Saturday:** catch up on anything unfinished. **Sunday:** weekly checkpoint (Section 6) and rest.

---

## 4. Four-week plan

Tick each box when its exit check is passed, not just when you've studied it.

### Week 1 — React, learned from my own Todo app

| Day | Concept | Code | Exit check (aloud, no notes) | Done |
|---|---|---|---|---|
| 1 | Props vs state; what happens when state changes (re-render, virtual DOM, reconciliation) | In the Todo app, point to every `useState` and prop and say why each is state or a prop | "What happens when I call `setTodos`?" | [ ] |
| 2 | Keys; why index keys break inputs | Add an input to each row, use index keys, delete the first row, see the bug, fix it with `id` | "Why do we need keys? Why not the index?" | [ ] |
| 3 | `useEffect`: no array, `[]`, `[value]`; cleanup | Timer with cleanup; effect that runs when a value changes; explain the Todo `localStorage` effect | "Explain the three `useEffect` forms" | [ ] |
| 4 | Rules of hooks; controlled vs uncontrolled inputs | Controlled search box; uncontrolled input with `useRef` | "Why can't hooks go inside an `if`?" | [ ] |
| 5 | Lifting state; prop drilling | Two sibling components sharing a cart count through the parent | "Two siblings need the same data. Where does it live?" | [ ] |
| 6 | Context; Router, `useParams`, protected route idea | Theme Context; `/users/:id` page; `<Navigate>` guard | "When would you use Context?" | [ ] |
| 7 | Checkpoint | Explain the whole Todo app line by line in 5 minutes | Section 6, Week 1 | [ ] |

### Week 2 — Exceptions and Java OOP explanation

| Day | Concept | Code | Exit check | Done |
|---|---|---|---|---|
| 8 | What an exception is; `try`/`catch`/`finally`; exception hierarchy | Catch divide-by-zero, `parseInt("abc")`, and an array index error; `finally` that always prints | "What happens if there is no `catch`?" | [ ] |
| 9 | Checked vs unchecked; `throw` vs `throws`; custom exceptions; `finally` with `return` | `readAge(String)` throwing `InvalidAgeException`; trace a `catch` that returns | "Checked vs unchecked, with one example each" | [ ] |
| 10 | Interface vs abstract class: constructors, fields, `default` methods, many interfaces | `Payment` interface with `Card`/`Upi`; abstract `Shape` with a constructor | "When abstract class, when interface?" | [ ] |
| 11 | Overriding rules: static hiding, private, final, runtime dispatch | `Parent p = new Child()` with a static and an instance method: predict, then run | "Can we override a static method? A private one?" | [ ] |
| 12 | SOLID (S and O with examples); composition vs inheritance | Split an `Employee` class doing three jobs; `Car` has an `Engine` | "Why is composition preferred?" | [ ] |
| 13 | Four OOP pillars in one real system | One small `BankAccount`/`Payment` program that shows all four | "Show me the four pillars in one example" | [ ] |
| 14 | Checkpoint | Answer all Week 2 exit checks aloud in 15 minutes | Section 6, Week 2 | [ ] |

### Week 3 — Collections, JavaScript, and recursion

| Day | Concept | Code | Exit check | Done |
|---|---|---|---|---|
| 15 | `List`/`Set`/`Map`; `ArrayList` vs `LinkedList`; `HashSet` vs `LinkedHashSet` vs `TreeSet` | Add duplicates and check order in each set; remove by index vs by value in a list | "Which collection for unique items in insertion order?" | [ ] |
| 16 | `HashMap` internals; `hashCode` and `equals` contract | Key class without `hashCode`, then with it: predict `get()` each time | "What breaks if only `equals` is overridden?" | [ ] |
| 17 | `Comparable` vs `Comparator`; sorting with a tie-break | Sort students by marks descending, then name ascending, both ways | "Why `Comparator` here, not `Comparable`?" | [ ] |
| 18 | Recursion: base case, call stack, dry run; recursion vs loop | Factorial, digit sum, reverse a string, power, binary search, all recursive; draw the stack for each | "What happens without a base case?" | [ ] |
| 19 | `this` in four places; `call`/`apply`/`bind`; closures | `once(fn)`, private counter, a bound method passed as a callback, **without hints** | "What is `this` in an arrow function?" | [ ] |
| 20 | Promises, `async`/`await`, event loop; `fetch` and `response.ok` | `getUser(id)` with loading, `response.ok` check, and `try`/`catch`; 10 event-loop snippets | "Does `fetch` reject on 404?" | [ ] |
| 21 | Cookies vs `localStorage` vs `sessionStorage`; CORS; event delegation; checkpoint | Save and read from each storage; one delegated click listener; draw the CORS flow | Section 6, Week 3 | [ ] |

### Week 4 — Coding consolidation, mocks, and repair

| Day | Focus | Task | Done |
|---|---|---|---|
| 22 | Timed coding | Two Section 5 problems in 45 minutes, no hints | [ ] |
| 23 | Repair | Re-study the two weakest topics from the mistake log | [ ] |
| 24 | Output prediction mock | 15 mixed snippets (Java, pseudocode, JS, React) in 25 minutes; target 12/15 | [ ] |
| 25 | Oral mock, part 1 | Java, OOP, Collections, exceptions aloud in 20 minutes; record it | [ ] |
| 26 | Oral mock, part 2 | JavaScript and React aloud in 20 minutes; explain the Todo app | [ ] |
| 27 | HR practice | Introduction, strengths and weakness, "what did you improve", teamwork answer; record and re-record | [ ] |
| 28 | Full mock | Written MCQ + output + two coding problems, then a 45-minute oral; compare with Section 2 targets | [ ] |

---

## 5. Coding practice track (syllabus programs)

The coding problems in the retest were excluded because they felt too hard. Build up from programs already in the [Month 1 syllabus](../Month-1/Month_1_Week_Wise_Plan.md), then move to slightly harder versions. Do **one a day** in the DSA block.

For every problem:
1. Say the brute-force approach and its complexity.
2. Write the better solution from a blank file.
3. Test empty, single-element, and boundary inputs.
4. State time and space complexity.

| # | Level | Problem | Pattern | Done without hints |
|---|---|---|---|---|
| 1 | Easy | Reverse a string; check palindrome (string and number) | Two pointers | [ ] |
| 2 | Easy | Character frequency; most frequent character | HashMap | [ ] |
| 3 | Easy | Valid anagram (sorting and frequency map) | HashMap | [ ] |
| 4 | Easy | Second largest element in one pass | Array scan | [ ] |
| 5 | Easy | Move all zeros to the end, keeping order | Two pointers | [ ] |
| 6 | Easy | Remove duplicates from a sorted array | Two pointers | [ ] |
| 7 | Easy | Longest common prefix | Strings | [ ] |
| 8 | Easy | Binary search, iterative and recursive; first occurrence | Binary search | [ ] |
| 9 | Easy | Matrix transpose and diagonal sum | 2D arrays | [ ] |
| 10 | Medium | Rotate a matrix by 90° | 2D arrays | [ ] |
| 11 | Medium | Spiral matrix traversal | 2D arrays | [ ] |
| 12 | Medium | Range-sum queries with a prefix sum array | Prefix sum | [ ] |
| 13 | Medium | Maximum subarray sum (Kadane), including all-negative input | Kadane | [ ] |
| 14 | Medium | Maximum sum of a window of size `k` | Sliding window | [ ] |
| 15 | Medium | Longest subarray with sum ≤ K (positive numbers) | Sliding window | [ ] |
| 16 | Medium | Pair with a target sum in a sorted array | Two pointers | [ ] |
| 17 | Medium | Subarray sum equals K | Prefix sum + HashMap | [ ] |
| 18 | Medium | Set matrix zeroes | 2D arrays | [ ] |
| 19 | Medium | Search in a row-and-column-sorted matrix | Matrix search | [ ] |
| 20 | Medium | Recursion: power, digit sum, reverse, all recursive | Recursion | [ ] |

**Coding goal by the end of the month:** solve any two problems from #8–#20 in 45 minutes, with no hints, and explain them aloud.

---

## 6. Weekly checkpoints

Every Sunday, answer these **aloud without notes**, then write a score. If you score below 70%, repeat the weak days before moving on.

| Week | Questions to answer | Target | My score |
|---|---|---:|---:|
| 1 — React | Props vs state; what a re-render is; keys vs index; three `useEffect` forms and cleanup; rules of hooks; controlled input; lifting state; Context; protected route | 7/9 | |
| 2 — Exceptions and OOP | Checked vs unchecked; `throw` vs `throws`; `finally` with `return`; custom exception; interface vs abstract class; static/private/final overriding; SOLID S and O; composition vs inheritance; four pillars with one example | 7/9 | |
| 3 — Collections, JS, recursion | `HashMap` put/get; `hashCode` contract; `Comparable` vs `Comparator`; recursion base case and stack; `this` and `bind`; closure use; event-loop order; `fetch` and 404; cookies vs storage vs CORS | 7/9 | |
| 4 — Full mock | Written + coding + oral (Week 4, Day 28) | Section 2 targets | |

---

## 7. Mistake log

Write every mistake here: from MCQs, tracing, coding, or speaking. Re-test each one after 2 days and after 7 days.

| Date | Topic | My answer | Correct answer and why | Re-tested after 2 days | Re-tested after 7 days |
|---|---|---|---|---|---|
| | | | | [ ] | [ ] |
| | | | | [ ] | [ ] |
| | | | | [ ] | [ ] |

---

## 8. Communication practice (daily, 15 minutes)

- **Introduction:** 60 seconds, skills mentioned once, ending with the Todo app and what you learned.
- **One concept a day**, using definition → how it works → example → when to use it.
- **Record and listen:** check pronunciation, filler words ("basically", "like"), and long pauses. Re-record once.
- **Be honest about projects:** say what is built, what is planned, and what isn't started. Never claim something you haven't built.

---

## 9. Ready for the next test when…

- [ ] Week 1–3 checkpoints each scored 7/9 or more.
- [ ] Can explain the Todo app's state, props, keys, `useEffect`, and controlled input line by line.
- [ ] Can write a custom exception and explain `try`/`catch`/`finally`, `throw`/`throws`, and checked vs unchecked.
- [ ] Can answer interface vs abstract class, static hiding, SOLID, and composition **with an example each**.
- [ ] Can sort with a `Comparator` and tie-break, and explain `hashCode`/`equals`, without help.
- [ ] Can write `once(fn)`, a `bind` example, and an async `fetch` with error handling **without hints**.
- [ ] Can solve and explain a recursive function with its call stack.
- [ ] Solved at least 15 of the 20 coding problems without hints, including two medium ones in 45 minutes.
- [ ] Day 28 full mock reached the Section 2 targets.

**Scope:** this plan stays within Month 1 and Month 2 Weeks 1–3. Month 2 Week 4 (including the Weather app's API and error states) is not included. If you start it this month, the next test should add it.

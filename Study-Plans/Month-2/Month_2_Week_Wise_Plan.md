# MONTH 2 — WEEK-WISE PLAN
### JavaScript + React Core + DSA Acceleration + Interview Readiness

**Duration:** 4 weeks (6 study days + 1 rest/catch-up day each week)  
**Daily commitment:** about 4–5 focused hours on study days  
**Project commitment:** 20 hours total (about 5 hours per week)  
**Month goal:** JavaScript fundamentals and async concepts · React core · 40 DSA problems · two React projects · 40 JavaScript and 35 React interview questions · OOP bank expanded to 50 · 20 additional classic programs · 2 timed coding tests

> **Golden rule:** explain every DSA problem aloud in English before writing code. State the time and space complexity after solving it.

---

## MONTH 2 AT A GLANCE

| Week | JavaScript | React | DSA | Interview layer | Project |
|------|------------|-------|-----|-----------------|---------|
| **1** | Language fundamentals, functions, arrays/objects, modules | Vite, JSX, components, props, events, conditional rendering, lists/keys | Sorting (8) | Begin JS bank; OOP four pillars | Todo app setup and CRUD |
| **2** | DOM, events, forms, callbacks, Promise foundations, event loop | `useState`, `useEffect`, cleanup, controlled forms, validation | Binary search (8) + two pointers (3) | JS bank; begin React bank | Todo filtering, localStorage, README |
| **3** | Promises, async/await, Fetch, Axios, browser storage, CORS | Custom hooks, Context, Router, params, protected routes | Recursion (7) + two pointers/sliding window (3) | JS/React banks; SOLID and composition | Weather app and API states |
| **4** | Consolidation and interview comparisons | Finish routing/API integration; awareness-only libraries | Recursion (3) + backtracking (8) | Complete JS (40), React (35), OOP (50); timed tests | Complete and publish both apps |
| | **Full month** | **Core React only** | **40 new problems** | **75 JS/React questions + OOP bank to 50** | **20 hours total** |

---

## STUDY ROUTINE

- Study six days per week. Keep the seventh day for rest or catch-up; avoid routinely adding new topics to it.
- Aim for about 4–5 focused hours per study day. Include 20 minutes of aptitude (ratio, average, profit/loss, number series) and 15 minutes of English conversation/technical vocabulary.
- Divide remaining study time among the week's core topic, DSA, interview/classic-program practice, and project work.
- Reserve approximately 5 project hours each week. If a day runs long, move unfinished tasks to the catch-up day rather than skipping practice or review.
- Explain one JavaScript concept aloud daily. Explain every DSA problem before coding, then state its complexity.

---

## WEEK 1 — JavaScript Foundations + React Basics + Sorting

**Theme:** Establish language fundamentals before moving to browser APIs, asynchronous code, and more complex React state.

### JavaScript

- `var`, `let`, and `const`; data types; operators; conditions; loops.
- Function declarations and expressions, arrow functions, scope, hoisting, closures, and `this`.
- Arrays and `map`, `filter`, `reduce`, `find`, `forEach`, and `sort`.
- Objects, JSON, destructuring, spread/rest, and modules.

### React

- Set up a Vite app; JSX and functional components.
- Props, component events, conditional rendering, lists, and keys.

### DSA — 8 sorting problems

Study and implement bubble, selection, insertion, merge, and quick sort. Include comparator use and note time/space complexity for each problem.

### Interview and classic-program practice

- Start the 40-question JavaScript bank with declarations, types, functions, scope, and arrays.
- Begin the Month 1 OOP-bank expansion by reviewing the four pillars and adding code examples.
- Write 5 of the 20 additional classic programs from scratch. Choose from the named list in the Month 2 targets below.

### Project — Todo app (about 5 hours)

- Set up the app and build the initial component structure and layout.
- Implement creating, displaying, updating, and deleting Todo items.

### Week 1 day-by-day plan

| Day | Focus |
|-----|-------|
| **1** | JS declarations, types, operators, conditions, and loops; sorting problems 1–2; create the Vite Todo app and first functional component. |
| **2** | Functions, arrows, scope, and hoisting; sorting problems 3–4; build the Todo layout and props flow; classic program 1. |
| **3** | Closures and `this`; sorting problems 5–6; start the JS question bank; implement creating and displaying Todo items; classic program 2. |
| **4** | Arrays and array methods; sorting problem 7; implement update/delete; classic program 3. |
| **5** | Objects, JSON, destructuring, spread/rest, and modules; sorting problem 8; review all five sorting algorithms; classic program 4. |
| **6** | React events, conditional rendering, lists/keys; OOP four-pillar review; use project time to make CRUD usable; classic program 5. |
| **7** | Rest or catch up; self-test Week 1 concepts without adding new topics. |

**Week 1 checkpoint:** explain the difference between declarations, functions, arrays, and objects; build and use a basic React component; solve and analyze the 8 sorting problems.

---

## WEEK 2 — DOM + React State + Binary Search

**Theme:** Understand browser events and asynchronous foundations, then apply React state and effects to forms and persistent Todo data.

### JavaScript

- DOM selection, creation, and modification.
- Events, bubbling, capturing, delegation, and forms.
- Synchronous vs asynchronous execution, callbacks, callback hell, and Promise states.
- `try`/`catch`; event loop and microtask vs macrotask distinction.

### React

- `useState`; `useEffect`, dependency arrays, and cleanup.
- Controlled forms, validation, and component events/state updates.

### DSA — 11 problems

- 8 binary-search problems, including search on answer.
- 3 two-pointer problems. Start with sorted-array use cases.

### Interview and classic-program practice

- Continue the JS bank: equality, truthy/falsy values, shallow/deep copy, events, and asynchronous concepts.
- Begin the 35-question React bank: JSX, virtual DOM/reconciliation, props/state, keys, and controlled inputs.
- Write 5 more classic programs (cumulative total: 10).

### Project — finish Todo app (about 5 hours)

- Add filters and localStorage persistence.
- Verify create/read/update/delete and confirm data survives a page refresh.
- Add a README and publish the app on GitHub.

### Week 2 day-by-day plan

| Day | Focus |
|-----|-------|
| **1** | DOM selection and modification; binary-search problems 1–2; add Todo filtering controls; classic program 6. |
| **2** | Events, bubbling/capturing, delegation, and forms; binary-search problems 3–4; classic program 7. |
| **3** | `useState`, `useEffect`, dependencies, and cleanup; binary-search problems 5–6; persist Todo data to localStorage; classic program 8. |
| **4** | Controlled forms and validation; binary-search problems 7–8; test Todo CRUD and persistence; classic program 9. |
| **5** | Synchronous/asynchronous execution, callbacks, Promise states, and `try`/`catch`; two-pointer problems 1–2; recall JS/React questions; classic program 10. |
| **6** | Event loop and microtasks/macrotasks; two-pointer problem 3; review Month 1 OOP questions; finish Todo README and GitHub publication. |
| **7** | Rest or catch up; revisit incorrect binary-search approaches and Todo bugs. |

**Week 2 checkpoint:** explain event bubbling/delegation and Promise states; use React state/effects for a controlled form; solve 8 binary-search and 3 two-pointer problems.

---

## WEEK 3 — Async JavaScript + Reusable React + Recursion

**Theme:** Connect React to APIs, reuse logic with hooks/context, and build the recursion problem-solving pattern.

### JavaScript

- Promises, `async`/`await`, and `.then`.
- Fetch API and Axios; success, loading, and error handling.
- Review event loop; compare browser storage options and understand CORS.

### React

- Write 2–3 custom hooks.
- Context API and lifting state.
- React Router: routes, links, and params; introduce protected routes.

### DSA — 10 problems

- 7 recursion problems involving arrays, strings, subsets, and subsequences.
- 3 additional two-pointer/sliding-window problems.

### Interview and classic-program practice

- Cover closures, `this` in four contexts, `call`/`apply`/`bind`, and async patterns in the JS bank.
- Continue React questions on hooks, Context, routing, and state.
- Add OOP examples for SOLID and composition vs inheritance.
- Write 5 more classic programs (cumulative total: 15).
- Complete timed coding test 1 (60–90 minutes) and review it.

### Project — Weather app (about 5 hours)

- Start a React app that uses a real weather API.
- Implement request flow and visible loading and error states; render successful results.

### Week 3 day-by-day plan

| Day | Focus |
|-----|-------|
| **1** | Recursion problems 1–2 (arrays/strings); Fetch/Promise flow; custom hook 1; start Weather app and inspect API response; classic program 11. |
| **2** | Recursion problems 3–4; `async`/`await` vs `.then`; custom hook 2; implement loading state; classic program 12. |
| **3** | Recursion problems 5–6 (subsets); Axios and error handling; Context/lifting state; implement error state; classic program 13. |
| **4** | Recursion problem 7 (subsequences); Router routes/links/params; two-pointer/sliding-window problems 1–2; classic program 14. |
| **5** | Two-pointer/sliding-window problem 3; protected-route concept; review event loop, storage, and CORS; add Weather results UI; classic program 15. |
| **6** | OOP SOLID and composition vs inheritance; timed coding test 1 and review; verify Weather success/loading/error paths. |
| **7** | Rest or catch up; consolidate recursion patterns and project tasks. |

**Week 3 checkpoint:** explain async/await and event-loop behavior; build reusable hooks and Context; solve the week's recursion and two-pointer targets; review the first timed test.

---

## WEEK 4 — Backtracking + Integration + Interview Readiness

**Theme:** Finish the DSA targets, complete both apps, and demonstrate recall of the interview banks.

### JavaScript

- Consolidate all Month 2 topics.
- Compare `map`/`forEach`, `slice`/`splice`, `Promise.all`/`allSettled`/`race`, and localStorage/sessionStorage/cookies.
- Review prototypal inheritance, debounce/throttle, and CORS.

### React

- Complete Router params and protected routes.
- Complete API integration with loading/error states; review hook rules and core React topics.
- **Awareness only:** Redux Toolkit (know what a store/slice is), Material UI, and React Testing Library. **Do not build with them.**

### DSA — 11 problems

- 3 final recursion problems.
- 8 backtracking problems covering permutations, combinations, N-Queens, and rat in a maze.
- Review all 6 two-pointer/sliding-window problems.

### Interview and classic-program practice

- Finish the 40-question JS and 35-question React banks; answer them from memory.
- Bring the Month 1 OOP bank to 50 questions. Include the four pillars with code, SOLID examples, composition vs inheritance, and Singleton, Factory, Observer, and Strategy patterns.
- Write the final 5 classic programs (cumulative total: 20 additional, 40 overall).
- Complete timed coding test 2 (60–90 minutes) and review both tests.

### Project — complete Weather app (about 5 hours)

- Finish API integration and manually verify success, loading, and error paths.
- Add a README and publish the app on GitHub. Confirm both React apps are published with READMEs.

### Week 4 day-by-day plan

| Day | Focus |
|-----|-------|
| **1** | Backtracking problems 1–2 (permutations/combinations); recursion problem 8; review React hooks/Context; finish Weather API integration; classic program 16. |
| **2** | Backtracking problems 3–4; recursion problem 9; Router params/protected routes; classic program 17. |
| **3** | Backtracking problems 5–6 (N-Queens/rat in a maze); recursion problem 10; JS bank recall; classic program 18. |
| **4** | Backtracking problems 7–8; review all 6 two-pointer/sliding-window problems; React bank recall; classic program 19. |
| **5** | Timed coding test 2 (60–90 minutes) and review; classic program 20; finish/publish Weather app and README. |
| **6** | Complete JS/React bank gaps; OOP bank to 50; awareness-only Redux Toolkit/MUI/RTL; verbal review of closures, Promises, event loop, and `this`; finalize both project READMEs. |
| **7** | Rest or catch up; use the exit checklist to identify any missed target before considering Month 2 complete. |

**Week 4 checkpoint:** finish all 40 DSA problems, both timed tests, both projects, the question banks, and the OOP target. Reschedule any missed item rather than marking it complete prematurely.

---

## MONTH 2 INTERVIEW AND PRACTICE TARGETS

### JavaScript — 40 questions

Cover `var`/`let`/`const`, hoisting, TDZ, scope, closures, `this` in four contexts, arrow vs normal functions, `call`/`apply`/`bind`, `==` vs `===`, truthy/falsy, shallow vs deep copy, spread vs rest, event bubbling vs capturing, event delegation, debounce vs throttle, synchronous vs asynchronous execution, callback hell, Promise states, `Promise.all` vs `allSettled` vs `race`, async/await vs `.then`, event loop and microtask vs macrotask, `map` vs `forEach`, `slice` vs `splice`, prototypal inheritance, localStorage vs sessionStorage vs cookies, and CORS. Use remaining questions to deepen these areas.

### React — 35 questions

Cover JSX, virtual DOM and reconciliation, props vs state, controlled vs uncontrolled inputs, keys, `useState` batching, `useEffect` dependency array and cleanup, effects vs lifecycle methods, custom hooks and hook rules, prop drilling and Context, `useMemo` vs `useCallback`, React Router basics, protected routes, lifting state, conditional rendering, CSR vs SSR, and when Redux is appropriate. Use remaining questions to deepen these topics.

### OOP — 50 total questions

Expand the Month 1 bank to 50: four pillars with code, SOLID with examples, composition vs inheritance, and Singleton, Factory, Observer, and Strategy patterns.

### Classic programs — 20 additional

Complete the 10 named programs:

1. Array rotation
2. Two-sum
3. Anagram check
4. String compression
5. Missing number
6. Majority element
7. Matrix spiral
8. Binary search by hand
9. Merge two sorted arrays
10. Frequency map

Choose 10 additional array/string/matrix programs based on weak areas. Write all 20 from scratch; together with Month 1, the target is 40 classic programs.

### Other targets

- **DSA:** 40 this month — sorting (8), binary search/search on answer (8), recursion (10), backtracking (8), two pointers/sliding window (6). Month 1 + Month 2 target: **80 total**.
- **Projects:** Todo app (CRUD, filter, localStorage) and Weather app (real API, loading/error states); both with READMEs and on GitHub. Total project time: 20 hours.
- **Timed coding tests:** 2 tests of 60–90 minutes, both reviewed.
- **Aptitude:** 20 minutes per study day — ratio, average, profit/loss, number series.
- **English:** daily conversation and technical vocabulary; explain one JavaScript concept aloud each study day.
- **Verbalization:** explain every DSA problem aloud before coding; state complexity.

---

## MONTH 2 EXIT CHECKLIST

- [ ] 40 new DSA problems complete; 80 total with Month 1.
- [ ] Todo and Weather apps published on GitHub with READMEs.
- [ ] JavaScript question bank (40) answered from memory.
- [ ] React question bank (35) answered from memory.
- [ ] OOP bank expanded to 50 questions.
- [ ] 20 additional classic programs written from scratch; 40 total with Month 1.
- [ ] 2 timed coding tests completed and reviewed.
- [ ] 20 project hours completed across both apps.
- [ ] Can explain closures, Promises, event loop, and `this` verbally in English.
- [ ] Every DSA solution was explained aloud before coding, with complexity stated.

# Fresher Drive — Oral Assessment: Technical + HR Interview (Examiner Script)

**Scope:** Month 1 (all weeks) and Month 2 Weeks 1–3. **Do not ask** Month 2 Week 4 topics: backtracking, recursion problems 8–10, `Promise.all`/`allSettled`/`race`, prototypal inheritance, debounce/throttle, design patterns (Singleton/Factory/Observer/Strategy), Redux Toolkit/MUI/RTL, `useMemo`/`useCallback`, or CSR vs SSR. If the candidate brings one up voluntarily, you may listen, but do not score it.

**Format modeled on:** the Technical Round (TR) and HR/Managerial Round (MR) used in TCS, Infosys, Wipro, and Accenture fresher drives, with the React/JavaScript depth a startup frontend interviewer would expect. Real panels score each parameter on a rating sheet and record Select / Hold / Reject. This script converts those ratings into marks so progress can be tracked.

| Round | Duration | Marks | Minimum to clear |
|---|---:|---:|---:|
| Round 1 — Technical Interview | 45 min | 80 | 48 |
| Round 2 — HR / Managerial | 15 min | 20 | 12 (60%) |
| **Total** | **60 min** | **100** | **65 and both rounds cleared** |

**Before starting:** Run the interview in English. Keep it conversational, like a real panel. Use a notepad or plain editor for coding. Do not allow an IDE, AI tools, or notes.

### How to conduct and score

- Ask the main question and let the candidate answer without help. Then use the follow-ups as an interviewer would: probe "why," ask for an example, or change one condition.
- **Full marks:** correct, clear, and supported by an example. **Half marks:** core idea is correct but incomplete, or needs one nudge. **Zero:** wrong, memorized words without understanding, or no answer.
- **One hint rule:** you may give one hint per question. A hinted answer can earn at most half marks.
- If the candidate says "I don't know," note it and move on. An honest "I don't know" is better than a confident wrong answer; mention this in feedback.
- Each section has a time box. When it ends, move on even if questions remain.

### Knockout criteria (Reject regardless of marks)

Real panels reject immediately for these, so treat them as automatic fails:

1. Cannot explain code or work they claim as their own when asked a simple follow-up.
2. Cannot write any working logic in the live-coding question, even with one hint.
3. Cannot explain the four OOP pillars at a basic level.
4. Communication is so unclear that the interviewer cannot follow the explanation, even after a request to repeat.

---

# ROUND 1 — TECHNICAL INTERVIEW (45 min · 80 marks)

## 1. Introduction and Projects (6 min · 10 marks)

**Q1. "Tell me about yourself."** *(3 marks)*  
Listen for a structured 60–90 second answer covering education, skills actually learned (Java, DSA, HTML/CSS, JavaScript, React), projects, and a goal.
- 3: Structured, confident, accurate, and within time.
- 2: Reasonable content with fillers or poor order.
- 1: Reads like a résumé or runs over 2 minutes.

**Q2. "Walk me through your Todo app."** *(4 marks)*  
Follow-ups, in order:
- "How is the todo list stored in state? Show me how you update one item."
- "Why does the data survive a page refresh?"
- "What did you use as the `key` for each todo, and why?"

✅ Listen for:
- State is an array of objects with a stable `id`. Updates are immutable, for example `setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))`. *(1)*
- Persistence: `localStorage.setItem("todos", JSON.stringify(todos))` inside a `useEffect` that depends on `[todos]`; initial load uses `JSON.parse` (ideally lazy initial state: `useState(() => JSON.parse(localStorage.getItem("todos")) ?? [])`). *(1)*
- Keys use a stable `id`, not the array index, because the index changes on delete or reorder and can attach state to the wrong row. *(1)*
- Filtering is derived from state during rendering instead of being stored as a duplicate list. *(1)*

**Q3. "In your Weather app, what happens from the moment I type a city until I see the result?"** *(3 marks)*  
✅ Listen for: controlled input → submit handler → set loading → `fetch`/Axios call with the city → check `response.ok` → set data or error → clear loading → conditional rendering for loading, error, and success.  
Follow-up: "Where is your API key? Is it secret?" → It might be in a Vite `.env` file (`VITE_` prefix), but anything bundled into frontend code is visible to users. It is not truly secret; a backend proxy is the proper fix. Award full marks only if they know it is exposed.

> Weather-app publishing and README are Week 4 tasks. Do not penalize an unpublished app.
> If the candidate has not built either Month 2 app yet, keep these syllabus questions but invite them to explain how they would implement the described behavior. Score their technical reasoning, and record the missing hands-on project separately; do not treat an unfinished project as a knockout or as a claim of completed work.

## 2. Java and OOP (8 min · 15 marks)

**Q4. "Explain the four pillars of OOP with one real example."** *(5 marks)*  
✅ 1 mark per pillar, plus 1 mark for a coherent example (for example, a `BankAccount` with a private balance and `deposit()`; an abstract `Account` with `SavingsAccount` and `CurrentAccount` overriding `calculateInterest()`).  
Follow-up: "What is the difference between abstraction and encapsulation?" → Abstraction hides *complexity* by exposing only what is needed (what an object does). Encapsulation hides *data* and controls access through methods (how state is protected).

**Q5. "Abstract class or interface: how do you choose?"** *(4 marks)*  
✅ Listen for:
- An abstract class can have state, constructors, and concrete methods; a class can extend only one. *(1)*
- An interface defines a capability or contract; a class can implement many; since Java 8, interfaces can have `default` and `static` methods. *(1)*
- Use an abstract class for an "is-a" family that shares code; use an interface for a capability shared by unrelated classes. *(1)*
- Follow-up: "Why doesn't Java allow multiple inheritance of classes?" → The diamond problem creates ambiguity about which parent implementation or state to inherit. *(1)*

**Q6. "Overloading versus overriding. Can you override a `static` or `private` method?"** *(3 marks)*  
✅ Overloading means the same name with different parameters, resolved at compile time. Overriding means a subclass provides the same signature, resolved at runtime. *(1)*  
`static` methods are hidden, not overridden. *(1)* `private` methods are not inherited, so they cannot be overridden. *(1)*

**Q7. "Explain any two SOLID principles with an example. When would you prefer composition over inheritance?"** *(3 marks)*  
✅ Two correctly explained principles, such as Single Responsibility ("a class should have one reason to change") or Open/Closed ("extend behavior without modifying tested code"). *(2)*  
Prefer composition for a "has-a" relationship or when behavior must change independently, for example `Car` has an `Engine`; inheritance couples a child tightly to parent internals. *(1)*

## 3. Collections and Exceptions (5 min · 10 marks)

**Q8. "How does a `HashMap` work internally?"** *(4 marks)*  
✅ Listen for:
- `hashCode()` of the key is used to calculate a bucket index. *(1)*
- Collisions are stored in the same bucket as a linked list; `equals()` finds the exact key. *(1)*
- Since Java 8, a bucket is converted to a balanced tree when it holds more than 8 entries (if table capacity is at least 64). *(1)*
- Default capacity is 16 and load factor is 0.75; when size exceeds capacity × load factor, the table doubles and entries are rehashed. *(1)*

**Q9. "`ArrayList` vs `LinkedList`, and `Comparable` vs `Comparator`."** *(3 marks)*  
✅ `ArrayList` has O(1) indexed access and amortized O(1) append; inserting in the middle is O(n). `LinkedList` has O(n) indexed access but O(1) insert/remove at a known node or its ends. *(1)*  
`Comparable` defines a natural order inside the class (`compareTo`). `Comparator` defines external, multiple orders (`compare`), for example `list.sort((a, b) -> a.getAge() - b.getAge())`. *(2)*

**Q10. "Checked vs unchecked exceptions, `throw` vs `throws`, and when does `finally` not run?"** *(3 marks)*  
✅ Checked exceptions must be caught or declared (`IOException`); unchecked exceptions extend `RuntimeException` (`NullPointerException`). *(1)*  
`throw` raises one exception object; `throws` declares exceptions in a method signature. *(1)*  
`finally` runs whether or not an exception occurs, but not if the JVM exits (`System.exit`) or crashes. *(1)*

## 4. DSA and Problem Solving (11 min · 15 marks)

**Q11. Concept check** *(5 marks)*
- **(a)** "Compare bubble, insertion, merge, and quick sort for time, space, and stability. When does quick sort become O(n²)?" *(2)*  
  ✅ Bubble and insertion are O(n²) time, O(1) space, and stable; insertion is O(n) on nearly sorted input. Merge is O(n log n) in all cases, O(n) space, and stable. Quick is O(n log n) on average, O(log n) stack space, and not stable. It becomes O(n²) when pivots are consistently poor, such as choosing the first element of an already-sorted array.
- **(b)** "How do you find the *first* occurrence of a value with binary search? Why write `mid = low + (high - low) / 2`?" *(2)*  
  ✅ When `arr[mid] == target`, record `mid` and continue searching left (`high = mid - 1`). The formula avoids integer overflow from `low + high`.
- **(c)** "What makes recursion terminate? How many subsets does a set of size n have, and what is the cost of generating them?" *(1)*  
  ✅ A base case that is always reached; each call is a stack frame, so missing or wrong base cases cause `StackOverflowError`. There are 2ⁿ subsets; generating them costs O(n · 2ⁿ) time and O(n) recursion depth.

**Q12. Live coding** *(10 marks)*  
Say: *"Explain your approach aloud before you write code."* Give the problem verbally:

> Given an array of **positive** integers and a target `S`, return the length of the **smallest contiguous subarray** whose sum is at least `S`. Return 0 if none exists.  
> Example: `[2, 3, 1, 2, 4, 3]`, `S = 7` → `2` (subarray `[4, 3]`).

| Step | Marks | What to look for |
|---|---:|---|
| Clarifies | 1 | Asks about empty arrays, negative numbers, or what to return if none exists |
| Brute force first | 2 | Explains O(n²) nested loops before optimizing |
| Optimized approach | 3 | Sliding window: expand `right`, then shrink `left` while `sum >= S`; explains that this works because values are positive |
| Code | 3 | Correct and readable in Java or JavaScript |
| Dry run and complexity | 1 | Traces the example; states O(n) time and O(1) space |

✅ Reference:
```java
static int minSubarrayLength(int[] nums, int target) {
    int left = 0;
    int sum = 0;
    int best = Integer.MAX_VALUE;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum >= target) {
            best = Math.min(best, right - left + 1);
            sum -= nums[left++];
        }
    }
    return best == Integer.MAX_VALUE ? 0 : best;
}
```
Follow-up (no marks, signal only): "Would this work with negative numbers?" → No. Shrinking the window no longer reliably decreases the sum.

**Backup problem** (use only if the candidate has seen the main problem): *First and last position of a target in a sorted array.* Expected: two binary searches, O(log n). Score with the same rubric.

## 5. JavaScript (7 min · 15 marks)

**Q13. "`var`, `let`, and `const`: explain scope, hoisting, and the TDZ."** *(3 marks)*  
✅ `var` is function-scoped, hoisted, and initialized to `undefined`. `let`/`const` are block-scoped and hoisted but uninitialized until their declaration line (the temporal dead zone), so earlier access throws `ReferenceError`. `const` prevents reassignment, but an object assigned to it can still be mutated.

**Q14. "What is a closure? Give a practical use."** *(3 marks)*  
✅ A function retains access to variables from the scope where it was created, even after that outer function returns. *(1)* Examples: a counter or private state, or an event handler remembering a value. *(1)*  
Follow-up: "Why does `for (var i...)` with `setTimeout` print 3, 3, 3, and how do you fix it?" → One shared `var i`; use `let` (a new binding for each iteration) or an IIFE/closure. *(1)*

**Q15. "Explain `this` in four situations, and `call`, `apply`, and `bind`."** *(3 marks)*  
✅ Method call → the object before the dot. Plain function call → `undefined` in strict mode (or the global object in sloppy mode). `new` → the new instance. Arrow function → no own `this`; it uses the surrounding scope's `this`. *(2)*  
`call(thisArg, a, b)` and `apply(thisArg, [a, b])` invoke immediately; `bind` returns a new function with `this` fixed. *(1)*

**Q16. "Explain the event loop. What are Promise states, and how do async/await and `.then` relate?"** *(3 marks)*  
✅ The call stack runs synchronous code. Async work (timers, network) is handled by browser APIs; callbacks are queued. When the stack is empty, **all microtasks** (Promise callbacks) run before the **next macrotask** (`setTimeout`). *(1)*  
Promise states are pending, fulfilled, and rejected; a settled Promise never changes state. *(1)*  
`async/await` is syntax over Promises; `await` pauses the async function and resumes it as a microtask; errors use `try/catch` instead of `.catch()`. *(1)*  
Optional check: ask for the output of `log 1; setTimeout(log 2); Promise.then(log 3); log 4` → 1, 4, 3, 2.

**Q17. "Rapid round: event delegation, browser storage, and CORS."** *(3 marks, 1 each)*
- **Delegation:** attach one listener to a parent and use `event.target` to handle children, relying on bubbling; works for dynamically added items.
- **Storage:** `localStorage` persists until cleared; `sessionStorage` lasts for the tab session; cookies are small, sent with each HTTP request, and can have expiry and `HttpOnly`/`Secure` flags.
- **CORS:** a browser security policy that blocks reading cross-origin responses unless the server allows the origin through headers such as `Access-Control-Allow-Origin`. It is fixed on the **server**, not in frontend code.

## 6. React (6 min · 10 marks)

**Q18. "What are the virtual DOM and reconciliation? Why shouldn't you use the index as a key?"** *(3 marks)*  
✅ React builds a lightweight tree of elements, compares the new tree with the previous one (diffing), and applies only the minimal DOM changes. *(2)* Index keys change when items are inserted, deleted, or reordered, so React can reuse the wrong component and attach state (such as an input value) to the wrong row. *(1)*

**Q19. "Props vs state, lifting state, prop drilling, and Context. How would you show `/users/:id` only to logged-in users?"** *(3 marks)*  
✅ Props are read-only inputs from a parent; state is data owned and updated by the component. Lifting state moves shared state to the closest common parent. *(1)*  
Prop drilling means passing props through components that do not use them; Context (`createContext`, Provider, `useContext`) shares data such as theme or user without drilling. *(1)*  
Router: define a route with `path="/users/:id"`, read it with `useParams()`, and wrap it in a protected-route component that checks auth and renders `<Navigate to="/login" />` when the user is not logged in. *(1)*

**Q20. "Explain the `useEffect` dependency array and cleanup, the rules of hooks, and controlled vs uncontrolled inputs."** *(4 marks)*
- No array → runs after every render; `[]` → after mount; `[x]` → when `x` changes. Cleanup runs before the next effect and on unmount (for example, clearing a timer or ignoring a stale fetch). *(2)*
- Rules of hooks: call hooks only at the top level of a component or custom hook, never inside conditions or loops, because React tracks hooks by call order. A custom hook is a function starting with `use` that reuses stateful logic. *(1)*
- Controlled input: value comes from state through `value` and `onChange`. Uncontrolled input: the DOM holds the value, read through a `ref`. *(1)*

## 7. HTML, CSS, and Git Rapid Round (2 min · 5 marks, 1 each)

1. **Semantic HTML and accessibility:** use elements such as `header`, `nav`, `main`, and `footer`; add `alt` text and connect labels with `for`/`id`. This helps screen readers and SEO.
2. **Box model:** content + padding + border + margin; `box-sizing: border-box` includes padding and border in the declared width.
3. **Flexbox vs Grid:** Flexbox is one-dimensional (a row or a column); Grid is two-dimensional (rows and columns).
4. **Center a div:** for example, `display: flex; justify-content: center; align-items: center;` on the parent. Accept any working method.
5. **Git:** `git add` → `git commit -m` → `git push`; `.gitignore` excludes files such as `node_modules` and `.env`.

**Round 1 score: ___ / 80** (minimum 48)

---

# ROUND 2 — HR / MANAGERIAL (15 min · 20 marks)

Score both content and English communication. Look for honest, specific answers with examples rather than memorized lines.

| # | Question | Marks | Strong answer looks like |
|---|---|---:|---|
| 1 | "Why do you want to join our company / the IT industry?" | 3 | Specific reasons (learning, training programs, client projects, domain) linked to their own preparation; not just "good package" or "big brand" |
| 2 | "What are your strengths and one weakness?" | 3 | Strength backed by evidence (for example, "I have practised DSA daily and solved a set number of problems"); a real weakness with the steps being taken to improve it |
| 3 | "Tell me about a time you were stuck on a bug. What did you do?" | 4 | STAR format: Situation, Task, Action (reproduced, read the error, used `console.log`/the debugger, isolated the issue), and Result plus what they learned |
| 4 | "Are you open to relocation, rotational shifts, and a service agreement?" | 2 | Clear, honest, and polite; asks a sensible clarification if unsure |
| 5 | "Your feature is due tomorrow and it isn't working. What do you do?" | 3 | Informs the lead early, tells them what works, proposes a reduced scope or new timeline, asks for help, and does not hide the problem |
| 6 | "Where do you see yourself in three years?" | 2 | A realistic growth path such as strong full-stack developer → owning modules → mentoring |
| 7 | "Do you have any questions for us?" | 1 | One thoughtful question about training, the team, or the tech stack |
| — | Overall communication | 2 | Clear English, steady pace, eye contact, and few fillers |

**Round 2 score: ___ / 20** (minimum 12)

---

# FINAL SCORE SHEET

| Section | Max | Score |
|---|---:|---:|
| 1. Introduction and Projects (Q1–Q3) | 10 | |
| 2. Java and OOP (Q4–Q7) | 15 | |
| 3. Collections and Exceptions (Q8–Q10) | 10 | |
| 4. DSA and Problem Solving (Q11–Q12) | 15 | |
| 5. JavaScript (Q13–Q17) | 15 | |
| 6. React (Q18–Q20) | 10 | |
| 7. HTML, CSS, and Git | 5 | |
| **Round 1 — Technical** | **80** | |
| **Round 2 — HR / Managerial** | **20** | |
| **TOTAL** | **100** | |

### Panel rating (record as real panels do)

Rate each 1–5: Technical knowledge ___ · Problem solving ___ · Coding ___ · Communication ___ · Attitude / learnability ___

### Oral decision

| Result | Condition |
|---|---|
| **Select** | Total ≥ 65, Round 1 ≥ 48, Round 2 ≥ 12, and no knockout |
| **Hold (borderline)** | Total 55–64, or one round just below its minimum, with no knockout |
| **Reject** | Total < 55, or any knockout criterion |

---

# OVERALL INTERVIEW-READINESS VERDICT

Combine this result with the written test ([Month-1-2-Fresher-Drive-Written-Test-Answer-Key.md](./Month-1-2-Fresher-Drive-Written-Test-Answer-Key.md)).

| Written (out of 130; Section F excluded) | Oral | Verdict |
|---|---|---|
| ≥ 91, all cutoffs cleared | Select with ≥ 75 | **Ready.** Start applying to service-company and startup drives now. Continue Month 2 Week 4 and Month 3 alongside applications. |
| ≥ 78, all cutoffs cleared | Select | **Ready for service-company drives.** Strengthen the weakest areas for 1–2 weeks before startup or higher-package (Digital/SP) interviews. |
| ≥ 78, all cutoffs cleared | Hold | **Nearly ready.** Do 2 weeks of mock interviews focused on low-scoring oral sections, then retest orally. |
| < 78, or any cutoff missed | Any | **Not ready yet.** Fix the failed written sections first; aptitude and coding are the elimination rounds in real drives. Retest with a fresh paper in 2–3 weeks. |
| Any | Reject (knockout) | **Not ready yet.** Address the specific knockout (project ownership, basic coding, OOP, or communication) before any drive. |

### Feedback to give after the session

1. Name the **top two strengths** with specific evidence from answers.
2. Name the **top three gaps** and map each to a week in the [Month 1](../Month-1/Month_1_Week_Wise_Plan.md) or [Month 2](../Month-2/Month_2_Week_Wise_Plan.md) plan.
3. Ask the candidate to add every missed question to the mistake notebook and answer it again aloud within 48 hours.

# Fresher Drive Retest — Focused Oral Interview: Examiner Script

**Scope:** Month 1 (all weeks) and Month 2 Weeks 1–3. Month 2 Week 4 is excluded.  
**Focus:** the topics the candidate could not demonstrate in [Round 1 (17/80)](./Month-1-2-Oral-Round-1-Result.md). Every question is new, so a memorized Round 1 answer does not score by itself.  
**Duration:** 60 minutes = Technical 45 minutes (80 marks) + HR 15 minutes (20 marks).  
**Written retest:** [paper](./Month-1-2-Retest-Focused-Written-Test.md) · [answer key](./Month-1-2-Retest-Focused-Written-Test-Answer-Key.md)

## Examiner rules

1. Ask **"Can you give an example?"** or **"Why?"** after every definition. Definitions alone earn at most half marks.
2. Give no hints for the first attempt. If a hint is needed, deduct 1 mark from that question and note it.
3. Score "don't know", silence, or an unrelated answer as **0**.
4. **Projects:** if the Todo or Weather app is built, ask him to show the code or the running app. If it is not built, ask how he *would* build it. Score the reasoning, record "not built", and deduct the "demonstrated" marks. Never accept a claim of implementation that he cannot show.
5. Keep strict time. If a question runs over, move on and score what was said.

## Round 1 — Technical (45 minutes · 80 marks)

| Section | Time | Marks | Round 1 score (same area) |
|---|---:|---:|---|
| 1. Introduction and projects | 5 min | 10 | 2/10 |
| 2. Java and OOP | 7 min | 12 | 5/15 |
| 3. Collections and exceptions | 6 min | 10 | 2/10 |
| 4. DSA and live coding | 11 min | 15 | 5/15 |
| 5. JavaScript | 8 min | 16 | 0/15 |
| 6. React | 6 min | 12 | 2/10 |
| 7. HTML, CSS, and Git | 2 min | 5 | 1/5 |
| **Total** | **45 min** | **80** | **17/80** |

### Section 1 — Introduction and projects (5 min · 10 marks)

**Q1. "Introduce yourself in one minute."** *(2 marks)*  
Round 1 issue: low confidence, pronunciation errors, and skills repeated twice.
- 1 — Clear structure (education → skills → projects → goal), and skills are mentioned **once**.
- 1 — Confident pace, clear pronunciation, no reading, within about 60 seconds.

**Q2. "Show me your Todo app. How do you add, toggle, and delete a task, and why does the list survive a page refresh?"** *(4 marks)*  
Round 1: 0/3 (not built).
- 1 — State holds an array of task objects with a stable `id`; a controlled input adds a task.
- 1 — Toggle/delete update state **immutably** (`map`/`filter`), not with `push`/`splice` on existing state.
- 1 — Persistence: `useEffect` writes to `localStorage` when tasks change; initial state reads it back with `JSON.parse`.
- 1 — **Demonstrated:** working code or a running app was shown. Award 0 here if it is only explained.

**Q3. "In your Weather app, I type a wrong city name. Walk me through what the code does and what I see."** *(4 marks)*  
Round 1: 0/3 (not built).
- 1 — Submit handler → loading state is set → `fetch` request with the city.
- 1 — Checks `response.ok`, because a 404 does **not** reject the `fetch` Promise.
- 1 — Shows a readable error message, clears loading in all paths, and handles a network failure in `catch`.
- 1 — **Demonstrated:** code or running app shown. A clearly labelled mock API is acceptable if he says so honestly.

### Section 2 — Java and OOP (7 min · 12 marks)

**Q4. "Pick one real-world system, such as a payment app, and show me all four OOP pillars in it."** *(3 marks)*  
Round 1: 3/5 (needed better examples).
- 1 — Encapsulation (private fields + validated methods) and abstraction (hiding *how*, exposing *what*) are both correct and not confused.
- 1 — Inheritance and polymorphism are shown with the same example (parent reference, child object, overridden method).
- 1 — Communicated clearly in his own words without a memorized script.

**Q5. "You are designing `Payment`. When would you make it an abstract class and when an interface? Can an abstract class have a constructor?"** *(3 marks)*  
Round 1: 0/4.
- 1 — Abstract class: shared state or code and an "is-a" base. Interface: a capability contract; a class can implement many interfaces.
- 1 — Yes. An abstract class has constructors, called through `super()` by subclasses, but cannot be instantiated directly.
- 1 — Mentions that interfaces can have `default`/`static` methods (Java 8+) and constant fields only.

**Q6. "Can we override a static method? A private method? A final method? What happens at runtime with `Parent p = new Child(); p.show();`?"** *(3 marks)*  
Round 1: 2/3 (static/private not known).
- 1 — Static: **hidden**, not overridden; resolved by reference type. Private: not inherited, so it cannot be overridden. Final: compile error if overridden.
- 1 — Instance method calls use runtime dispatch, so `Child.show()` runs.
- 1 — Correct override rules: same signature, the same or a covariant (subtype) return type, access not more restrictive, `@Override` used.

**Q7. "This class calculates salary, sends email, and writes to the database. What is wrong and how would you fix it? Why is composition often preferred over inheritance?"** *(3 marks)*  
Round 1: 0/3.
- 1 — Violates Single Responsibility; split it into `SalaryCalculator`, `EmailService`, and `EmployeeRepository`.
- 1 — Names and briefly explains one more principle correctly, such as Open/Closed with a new payment type added through a new class.
- 1 — Composition ("has-a") is flexible and avoids tight coupling to a parent; gives an example, such as `Car` has an `Engine`.

### Section 3 — Collections and exceptions (6 min · 10 marks)

**Q8. HashMap: predict, fix, and explain** *(4 marks)*  
Round 1: 0/4.

Show him this code and ask three questions, one at a time:

```java
class Employee {
    int id;
    Employee(int id) { this.id = id; }

    @Override
    public boolean equals(Object o) {
        return o instanceof Employee && ((Employee) o).id == this.id;
    }
    // hashCode() is NOT overridden
}

// in main:
Map<Employee, String> map = new HashMap<>();
map.put(new Employee(101), "Ravi");
System.out.println(map.get(new Employee(101)));
```

1. **"What will this most likely print, and why? Is that guaranteed?"**
2. **"How do you fix it?"**
3. **"Two different keys land in the same bucket. What happens? And what happens when the map keeps getting bigger?"**

- 1 — **Predicts `null` as the usual result** and explains why: `HashMap` compares hash codes first and calls `equals()` only for keys with a matching hash in the same bucket. The two `Employee(101)` objects use the default `Object.hashCode()`, which is usually different for different objects, so `get()` normally misses. Full mark only if he also says it is **not guaranteed**: two different objects *can* get the same default hash code, and then `equals()` would match and print `Ravi`. That unreliability is exactly the bug.
- 1 — **Fix:** override `hashCode()` using the same field as `equals()`, for example `return Objects.hash(id);`. States the rule: equal objects must have equal hash codes. With the fix, it always prints `Ravi`.
- 1 — **Collision:** both entries are stored in the same bucket as a list; `equals()` picks the right key. In Java 8+, a very long bucket list becomes a tree for faster lookup.
- 1 — **Resize:** default capacity 16 and load factor 0.75 give a threshold of 16 × 0.75 = 12. When an insertion takes the size **above 12** (the 13th entry), the table doubles to 32 and the entries are redistributed into the new buckets.

**Q9. Sorting: `Comparable` vs `Comparator`** *(2 marks)*  
Round 1: `Comparable` vs `Comparator` not known.

Show him this code and ask two questions, one at a time:

```java
class Student implements Comparable<Student> {
    int roll;
    String name;
    int marks;
    Student(int roll, String name, int marks) {
        this.roll = roll; this.name = name; this.marks = marks;
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(this.roll, other.roll);
    }
}

// in main:
List<Student> list = new ArrayList<>();
list.add(new Student(3, "Ravi", 72));
list.add(new Student(1, "Asha", 91));
list.add(new Student(4, "Meera", 85));
list.add(new Student(2, "Kiran", 85));
Collections.sort(list);
```

1. **"After `Collections.sort(list)`, in what order are the students? Which method decides that?"**
2. **"Now the teacher wants a rank list: highest marks first, and if two students have the same marks, sort them by name (A to Z). You are not allowed to change the `Student` class. Write the line that sorts it. What did you use, and why not `Comparable`?"**

- 1 — **Order is by roll number: Asha (1), Kiran (2), Ravi (3), Meera (4).** `Collections.sort` uses `compareTo` from `Comparable`. Explains that `Comparable` is written **inside** the class and gives **one** natural order.
- 1 — **Writes a working `Comparator`** for marks descending, then name ascending, and explains it is a **separate** object, so the class is unchanged and many orders are possible (marks, name, roll). Any correct form is accepted:
  ```java
  list.sort((a, b) -> a.marks != b.marks
          ? Integer.compare(b.marks, a.marks)   // higher marks first
          : a.name.compareTo(b.name));          // same marks: name A to Z
  // or
  list.sort(Comparator.comparingInt((Student s) -> s.marks).reversed()
          .thenComparing(s -> s.name));
  ```
  Result: Asha (91), **Kiran (85), Meera (85)**, Ravi (72). Meera is added before Kiran, so a marks-only sort leaves them as Meera, Kiran; only a correct name tie-break puts Kiran first. Give 0 for this mark if the code sorts lowest marks first (such as `a.marks - b.marks`) or has no name tie-break.

**Q10. "Write a method that reads an age from a string and throws a custom exception for invalid input. Is your exception checked or unchecked? What is the difference between `throw` and `throws`? Does `finally` run if `catch` returns?"** *(4 marks)*  
Round 1: 0/3.
- 1 — Custom exception class (`extends Exception` or `RuntimeException`) with a message.
- 1 — Checked = verified by the compiler and must be handled or declared (`IOException`). Unchecked = `RuntimeException` subclasses.
- 1 — `throw` raises one exception object; `throws` declares it in the signature.
- 1 — Yes, `finally` runs even when `catch` returns. It is skipped only by events such as `System.exit()`.

### Section 4 — DSA and live coding (11 min · 15 marks)

**Q11. Rapid concepts** *(5 marks; 1 mark each)*  
Round 1: 1/5.
1. "Which sort is stable: merge sort or quick sort? Worst-case time of quick sort?" — Merge sort; O(n²).
2. "What must be true for binary search to work?" — Sorted data, or more generally a monotonic condition.
3. "How do you find the **first** occurrence of a value with binary search?" — On a match, record it and continue searching **left** (`high = mid - 1`).
4. "What happens if a recursive function has no base case?" — Infinite recursion leads to `StackOverflowError`.
5. "Why does the shrinking sliding window work only for positive numbers?" — Adding an element always increases the sum and removing one always decreases it. Negative numbers break that.

**Q12. Live coding — "Longest Subarray with Sum ≤ K"** *(10 marks · about 8 minutes)*  
Round 1: 4/10 (half solved).

> Given an array of **positive** integers and an integer `K`, return the length of the longest contiguous subarray whose sum is at most `K`. Return 0 if none exists.  
> Example: `[3,1,2,1,1,4,2]`, `K = 5` → `4` (`[1,2,1,1]`).

**Reference (Java):**
```java
static int longestAtMostK(int[] a, int k) {
    int left = 0, sum = 0, best = 0;
    for (int right = 0; right < a.length; right++) {
        sum += a[right];
        while (sum > k) sum -= a[left++];
        best = Math.max(best, right - left + 1);
    }
    return best;
}
// Time O(n): each element enters and leaves the window at most once. Space O(1).
```

Verified in Node: `[3,1,2,1,1,4,2], 5 → 4`; `[6,7,8], 5 → 0`; `[], 5 → 0`; `[1,1,1,1], 10 → 4`; `[5,1,4], 5 → 2`.

| Criterion | Marks |
|---|---:|
| States the brute-force approach (O(n²)) before coding | 1 |
| Identifies the sliding window and explains why positive values allow it | 2 |
| Correct expand/shrink logic with no off-by-one in the length | 3 |
| Handles edge cases: empty array, every element > K, whole array fits | 2 |
| Dry-runs the example aloud and states O(n) time / O(1) space with the reason | 2 |
| **Total** | **10** |

**Knockout:** if no working approach is produced after one hint, the round is **Not cleared**, whatever the total.

### Section 5 — JavaScript (8 min · 16 marks)

Round 1 was **0/15** in this section. This is the most important section of the retest.

**Q13. "Predict and explain."** *(3 marks)*
```js
console.log(a);
var a = 1;
console.log(b);
let b = 2;
```
- 1 — First line prints `undefined`: `var` is hoisted and initialized to `undefined`.
- 1 — Third line throws `ReferenceError`: `let` is hoisted but in the temporal dead zone.
- 1 — Explains function scope (`var`) vs block scope (`let`/`const`), and that `const` prevents reassignment but does not freeze an object.

**Q14. "Write a function `once(fn)` that lets `fn` run only the first time it is called. What concept are you using?"** *(3 marks)*
- 1 — Closure: the returned function remembers a `called` flag and the result.
- 1 — Working code, for example:
  ```js
  function once(fn) {
    let called = false, result;
    return function (...args) {
      if (!called) { called = true; result = fn.apply(this, args); }
      return result;
    };
  }
  ```
- 1 — Names one more practical use: a private counter, data hiding, or a function factory.

**Q15. "What does `this` refer to in each case: an object method, a plain function call, an arrow function, and an event handler? When would you use `bind`?"** *(3 marks)*
- 1 — Method → the object before the dot. Plain call → `undefined` in strict mode or the global object otherwise. Arrow → inherits `this` from the surrounding scope.
- 1 — `call` (arguments listed) and `apply` (arguments as an array) invoke immediately; `bind` returns a new function with fixed `this`.
- 1 — Practical `bind` use, such as passing an object method as a callback without losing `this`.

**Q16. "Write an async function that fetches a user and handles every failure. Then tell me the output order of: a `console.log`, a `setTimeout(…, 0)`, and a `Promise.resolve().then(…)`."** *(4 marks)*
- 1 — `async`/`await` with `try`/`catch`; checks `if (!res.ok) throw new Error(...)`; then `await res.json()`.
- 1 — Explains that `fetch` rejects only on network failure, not on 404/500.
- 1 — Order: synchronous log → Promise callback (microtask) → timer (macrotask).
- 1 — Explains the call stack, microtask queue, and task queue in his own words.

**Q17. Rapid round — event delegation, storage, CORS** *(3 marks; 1 each)*
- "A list has 1,000 `<li>` items and new items are added later. How do you handle clicks?" — One listener on the parent; use `event.target`; this works because of bubbling.
- "`localStorage` vs `sessionStorage` vs cookies?" — Persists until cleared / cleared when the tab closes / sent with HTTP requests and small in size.
- "What is a CORS error and who fixes it?" — The browser blocks a cross-origin response; the **server** must send `Access-Control-Allow-Origin`. It is not fixed in frontend code.

### Section 6 — React (6 min · 12 marks)

**Q18. "What happens when state changes? Why can using the index as a key break a list with input fields?"** *(3 marks)*  
Round 1: 1/3.
- 1 — State change → re-render → a new virtual DOM tree is compared with the previous tree (reconciliation) → minimal real DOM updates.
- 1 — Keys identify items between renders.
- 1 — With index keys, deleting the first item moves typed input or state onto the wrong row; use a stable `id`.

**Q19. "Two sibling components need the same `cart` data. Where does the state live? When would you use Context? How would you make `/orders/:id` visible only to logged-in users?"** *(5 marks)*  
Round 1: 0/3.
- 1 — Props are read-only inputs from the parent; state is owned and changed by the component.
- 1 — Lift state to the nearest common parent and pass data and a callback down.
- 1 — Prop drilling through many levels → Context (`createContext`, Provider, `useContext`) for widely shared data, such as auth or theme.
- 1 — Route `/orders/:id`; read the value with `useParams()`.
- 1 — Protected route: a wrapper that checks auth and redirects with `<Navigate to="/login" />`. States that real security must be enforced by the server.

**Q20. "Explain these three effects. Why are hooks not allowed inside an `if`? What is a controlled input?"** *(4 marks)*  
Round 1: 1/4 (knew cleanup only).
```jsx
useEffect(() => { ... });            // A
useEffect(() => { ... }, []);        // B
useEffect(() => { ... }, [userId]);  // C
```
- 1 — A: after every render. B: once after mount. C: after mount and whenever `userId` changes.
- 1 — Cleanup runs before the next effect and on unmount, for example clearing a timer.
- 1 — Hooks must be called at the top level in the same order on every render, because React tracks them by call order.
- 1 — Controlled input: `value={state}` and `onChange={e => setState(e.target.value)}`. Contrasts it with an uncontrolled input that uses a `ref` or `defaultValue`.

### Section 7 — HTML, CSS, and Git (2 min · 5 marks; 1 each)

Round 1: 1/5.
1. "Name three semantic tags and say why they matter." — For example `header`, `nav`, `main`, or `article`; they help accessibility, SEO, and readability.
2. "How do you connect a label to an input?" — `<label for="email">` with `<input id="email">`, or wrap the input inside the label.
3. "What does `box-sizing: border-box` change?" — Width includes padding and border.
4. "Flexbox or Grid for a page layout with rows and columns?" — Grid is two-dimensional; Flexbox is one-dimensional.
5. "Steps to push a change to GitHub?" — `git add` → `git commit -m` → `git push`; mentions `git status`/`git pull` or a branch.

## Round 2 — HR (15 minutes · 20 marks)

Round 1 HR was not scored. Focus on confidence, clarity, and honesty, which were noted as weak in Round 1.

| Q | Question | Marks | What a good answer shows |
|---|---|---:|---|
| H1 | "You did not clear your first mock assessment. What did you change in your preparation?" | 4 | Honest; specific actions (coding daily, output tracing, built projects); no excuses |
| H2 | "What are your strengths and one real weakness?" | 3 | A weakness with an improvement plan, not a disguised strength |
| H3 | "Why should we hire you as a fresher?" | 3 | Links skills and projects to the role; not generic |
| H4 | "Are you comfortable with relocation, shifts, and a service bond?" | 3 | Clear, honest, and positive answer |
| H5 | "Your teammate is not doing their part and the deadline is tomorrow. What do you do?" | 3 | Talks first, offers help, escalates politely if needed |
| H6 | Overall communication: grammar, pronunciation, eye contact, and pace across the round | 4 | Fluent enough to be understood easily, with no long silences |
| | **Total** | **20** | **Cutoff: 12** |

## Score sheet

| Q | Max | Score | Hint used? | Notes |
|---|---:|---:|---|---|
| Q1 | 2 | | | |
| Q2 | 4 | | | Built? Y/N |
| Q3 | 4 | | | Built? Y/N/Mock |
| Q4 | 3 | | | |
| Q5 | 3 | | | |
| Q6 | 3 | | | |
| Q7 | 3 | | | |
| Q8 | 4 | | | |
| Q9 | 2 | | | |
| Q10 | 4 | | | |
| Q11 | 5 | | | |
| Q12 | 10 | | | Knockout? Y/N |
| Q13 | 3 | | | |
| Q14 | 3 | | | |
| Q15 | 3 | | | |
| Q16 | 4 | | | |
| Q17 | 3 | | | |
| Q18 | 3 | | | |
| Q19 | 5 | | | |
| Q20 | 4 | | | |
| HTML/CSS/Git | 5 | | | |
| **Technical total** | **80** | | | Cutoff 48 |
| HR (H1–H6) | 20 | | | Cutoff 12 |
| **Overall** | **100** | | | Select at 65+ |

### Section progress versus Round 1

| Section | Round 1 | Retest | Change |
|---|---:|---:|---|
| Introduction and projects | 2/10 | /10 | |
| Java and OOP | 5/15 | /12 | |
| Collections and exceptions | 2/10 | /10 | |
| DSA and live coding | 5/15 | /15 | |
| JavaScript | 0/15 | /16 | |
| React | 2/10 | /12 | |
| HTML, CSS, and Git | 1/5 | /5 | |

Compare percentages rather than raw marks, because some section maximums changed.

### Oral decision rules

| Condition | Oral result |
|---|---|
| Technical ≥ 48, HR ≥ 12, total ≥ 65, no knockout, and **no section below 40%** | **Cleared** |
| Technical ≥ 48 but one section below 40% | **Conditional:** cleared, but that section must be fixed before real interviews |
| Technical < 48, or Q12 knockout | **Not cleared** |

The 40% section floor exists because real interviewers often reject on one empty area. For example, JavaScript was 0/15 in Round 1.

## Final readiness decision

Use this with the [written retest result](./Month-1-2-Retest-Focused-Written-Test-Answer-Key.md#decision-bands).

| Written retest | Oral retest | Decision |
|---|---|---|
| 75+/100, all cutoffs | Cleared with technical ≥ 60 | **Interview-ready:** start applying to service-company and startup fresher drives now |
| 60+/100, all cutoffs | Cleared | **Ready to start applying.** Keep 1–2 hours of daily practice on the weakest section |
| Cleared | Conditional | **Almost ready.** Fix the weak section for one week, then do a 15-minute oral check on that section only |
| Not cleared, or oral not cleared | — | **Not ready yet.** Re-study only the topics with 0 or partial marks, then retest those sections |

These thresholds belong to this mock assessment. They are not published company cutoffs.

# Fresher Drive Retest — Focused Written Assessment (Month 1 + Month 2, Weeks 1–3)

**Purpose:** Second attempt after the recovery plan. This paper targets the areas the candidate **could not demonstrate** in the first attempt ([written result](./Month-1-2-Written-Assessment-Result.md), [oral result](./Month-1-2-Oral-Round-1-Result.md)): Java/OOP, Collections, exceptions, DSA, output prediction (0/20 last time), and medium coding (0/30 last time). Month 2 Week 4 remains out of scope.

**Format:** Technical online assessment in the style of service-company technical rounds and startup screening tests: technical MCQ, pseudocode and output prediction, and two coding problems. Aptitude and verbal are not included in this retest. The timings, cutoffs, and marks are a mock format, not a published company paper.

| | |
|---|---|
| **Total duration** | 90 minutes. Each section is separately timed. |
| **Total marks** | 100 |
| **Negative marking** | None |
| **Coding language** | Java **or** JavaScript (your choice per problem) |
| **Allowed** | Paper, pen, and a plain text editor (Notepad) |
| **Not allowed** | IDE autocomplete, compiler/browser, Copilot/AI, internet search, or notes |

### Instructions

1. When a section's time ends, move to the next one. You **cannot return** to an earlier section.
2. For MCQs, write only the option letter.
3. For Section D, trace the code on paper. Do not run it.
4. For Section E, write complete functions. Hidden test cases are used for marking. End each solution with a comment stating time and space complexity.
5. **Sectional cutoffs apply.** A high total does not clear the test if any section is below its cutoff.

| Section | Questions | Time | Marks | Cutoff |
|---|---|---:|---:|---:|
| A — Java, OOP, Collections, and Exceptions MCQ | 12 MCQ | 12 min | 12 | 6 |
| B — DSA and Coding MCQ | 12 MCQ | 12 min | 12 | 6 |
| C — JavaScript and React MCQ | 6 MCQ | 6 min | 6 | 3 |
| D — Pseudocode and Output Prediction | 15 MCQ | 25 min | 30 | 12 |
| E — Coding | 2 problems | 35 min | 40 | 15 |
| **Total** | | **90 min** | **100** | **Overall 60** |

---

## SECTION A — Java, OOP, Collections, and Exceptions MCQ
### 12 minutes · 12 marks · 1 mark each

1. Which statement about Java abstract classes and interfaces is correct?  
   A) An interface can have constructors.  
   B) An abstract class can have constructors and instance fields; fields declared in an interface are implicitly `public static final`.  
   C) A class can extend two abstract classes.  
   D) An abstract class must contain at least one abstract method.

2. A subclass declares a `static` method with the same signature as a `static` method in its parent. This is:  
   A) method overriding  B) method overloading  C) method hiding  D) a compile error

3. A class `Invoice` calculates totals, generates a PDF, and saves itself to the database. Which SOLID principle does it mainly violate?  
   A) Single Responsibility  B) Liskov Substitution  C) Interface Segregation  D) Dependency Inversion

4. A class used as a `HashMap` key overrides `equals()` but **not** `hashCode()`. What is the most likely result?  
   A) Compile error  
   B) The map automatically uses `equals()` to choose the bucket  
   C) `put()` throws an exception  
   D) Two equal keys may land in different buckets, so `get()` with an equal key may return `null`

5. Which method must you implement for a `Comparator<T>`?  
   A) `compare(T o1, T o2)`  B) `compareTo(T o)`  C) `equals(T o)`  D) `sort(List<T> list)`

6. Which of these is a **checked** exception?  
   A) `NullPointerException`  B) `ArithmeticException`  C) `IOException`  D) `ArrayIndexOutOfBoundsException`

7. What is the `throws` keyword used for?  
   A) To create and raise an exception object inside a method  
   B) To catch an exception  
   C) To run code that always executes  
   D) To declare in a method signature that the method may pass certain exceptions to its caller

8. `class B extends A`. Neither constructor calls `super(...)` or `this(...)` explicitly. When `new B()` runs:  
   A) only B's constructor runs  
   B) the compiler inserts `super()`, so A's constructor body runs before B's  
   C) B's constructor body runs before A's  
   D) A's constructor runs only if A is abstract

9. Which pair is **valid** method overloading?  
   A) `int sum(int a, int b)` and `long sum(int a, int b)`  
   B) `void show(int a)` and `int show(int b)`  
   C) `static void log(String s)` and `void log(String msg)`  
   D) `void show(int a)` and `void show(String a)`

10. Why is `StringBuilder` preferred over `String +=` inside a loop?  
    A) `String` is immutable, so each `+=` creates a new object; `StringBuilder` modifies one mutable buffer.  
    B) `StringBuilder` is thread-safe and `String` is not.  
    C) `String` cannot store more than 256 characters.  
    D) `StringBuilder` sorts the characters automatically.

11. You need a collection that **rejects duplicates** and **keeps insertion order**. Which one?  
    A) `HashSet`  B) `TreeSet`  C) `LinkedHashSet`  D) `ArrayList`

12. Which keyword makes a class impossible to extend?  
    A) `static`  B) `final`  C) `private`  D) `abstract`

---

## SECTION B — DSA and Coding MCQ
### 12 minutes · 12 marks · 1 mark each

1. Which sorting algorithm is stable and has O(n log n) **worst-case** time?  
   A) Quick sort  B) Merge sort  C) Selection sort  D) Heap sort

2. "Binary search on the answer" (for example, minimum capacity or minimum speed) works only when:  
   A) the input array is sorted  
   B) all values are distinct  
   C) the feasibility check is monotonic: once a value works, every larger value also works  
   D) the answer is always the middle element

3. What is the time complexity?
   ```java
   for (int i = 1; i < n; i *= 2)
       for (int j = 0; j < n; j++)
           count++;
   ```
   A) O(n)  B) O(log n)  C) O(n log n)  D) O(n²)

4. What is the time complexity?
   ```java
   for (int i = 0; i < n; i++)
       for (int j = i; j < n; j++)
           count++;
   ```
   A) O(n²)  B) O(n log n)  C) O(n)  D) O(n³)

5. Which data structure is the natural fit for checking whether brackets like `{[()]}` are balanced?  
   A) Queue  B) Priority queue  C) HashMap  D) Stack

6. `prefix` has length `n + 1` with `prefix[0] = 0` and `prefix[i + 1] = prefix[i] + a[i]`. The sum of `a[l..r]` (inclusive) is:  
   A) `prefix[r] - prefix[l]`  
   B) `prefix[r + 1] - prefix[l]`  
   C) `prefix[r + 1] - prefix[l + 1]`  
   D) `prefix[r] - prefix[l - 1]`

7. A correct Kadane's algorithm returns what for `[-3, -1, -2]`?  
   A) -1  B) 0  C) -6  D) -3

8. Why is `mid = low + (high - low) / 2` preferred over `mid = (low + high) / 2` in Java?  
   A) It is faster.  
   B) It always rounds up.  
   C) It works for unsorted arrays.  
   D) It avoids `int` overflow when `low + high` is very large.

9. What is the **space** complexity of this recursive factorial, counting the call stack?
   ```java
   static long fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }
   ```
   A) O(1)  B) O(log n)  C) O(n)  D) O(n²)

10. On a **sorted** array, finding whether any pair sums to a target with two pointers (one at each end) takes:  
    A) O(n²)  B) O(n)  C) O(n log n)  D) O(1)

11. To transpose a square matrix **in place**, you swap `m[i][j]` with `m[j][i]` for:  
    A) only `j > i` (the upper triangle)  
    B) every `i` and every `j`  
    C) only `i == j`  
    D) only the last row

12. Using a sliding window of size `k = 3`, what is the maximum window sum of `[2, 1, 5, 1, 3, 2]`?  
    A) 8  B) 7  C) 6  D) 9

---

## SECTION C — JavaScript and React MCQ
### 6 minutes · 6 marks · 1 mark each

1. Which line throws an error?
   ```js
   const user = { name: "A" };   // line 1
   user.name = "B";              // line 2
   user.age = 20;                // line 3
   user = { name: "C" };         // line 4
   ```
   A) Line 2  B) Line 3  C) Line 4  D) None

2. A closure is:  
   A) a function that keeps access to variables from the scope where it was created, even after that outer function has returned  
   B) a function that has finished executing  
   C) a way to close a browser tab  
   D) an object that cannot be changed

3. `fetch("/api/users/999")` receives an HTTP **404** response. What happens to the Promise?  
   A) It rejects and goes to `.catch()`.  
   B) It stays pending.  
   C) It resolves, and `response.ok` is `false`.  
   D) It throws a `SyntaxError`.

4. Event delegation relies on which behavior?  
   A) Event capturing only  B) Event bubbling  C) `localStorage`  D) CORS

5. A list lets users delete and reorder items, and each item has an input field. Why is using the array **index** as the `key` risky?  
   A) React throws an error for numeric keys.  
   B) Index keys make rendering O(n²).  
   C) Index keys stop the list from rendering.  
   D) After a delete or reorder, React may match the wrong item to existing component state or input values.

6. An input is **controlled** in React when:  
   A) it has an `id` attribute  
   B) it is read with `document.getElementById`  
   C) its `value` comes from state and every change updates that state through `onChange`  
   D) it uses `defaultValue`

---

## SECTION D — Pseudocode and Output Prediction
### 25 minutes · 30 marks · 2 marks each

Choose the exact output.

### Pseudocode

**1.** (`div` is integer division)
```
function g(n)
    if n == 0
        return 0
    return (n mod 10) + g(n div 10)
end function

print g(4093)
```
A) 4093  B) 16  C) 13  D) 0

**2.**
```
a = [2, 4, 1, 3]
for i = 1 to 3
    a[i] = a[i] + a[i - 1]
end for
print a[3]
```
A) 3  B) 7  C) 4  D) 10

**3.**
```
arr = [1, 3, 5, 7, 9, 11, 13]
target = 11
low = 0, high = 6, steps = 0
while low <= high
    steps = steps + 1
    mid = (low + high) div 2
    if arr[mid] == target
        break
    else if arr[mid] < target
        low = mid + 1
    else
        high = mid - 1
end while
print mid, steps
```
A) `5 2`  B) `5 3`  C) `4 2`  D) `3 1`

### Java

**4.**
```java
static int calc() {
    int x = 10;
    try {
        x = 20;
        throw new RuntimeException("boom");
    } catch (RuntimeException e) {
        System.out.print("C ");
        return x;
    } finally {
        x = 30;
        System.out.print("F ");
    }
}
// in main:
System.out.println(calc());
```
A) `C F 20`  B) `C F 30`  C) `F C 20`  D) `C 20 F`

**5.**
```java
class Animal {
    static String type() { return "Animal"; }
    String sound() { return "..."; }
}
class Dog extends Animal {
    static String type() { return "Dog"; }
    @Override String sound() { return "Bark"; }
}
// in main:
Animal a = new Dog();
System.out.println(a.type() + " " + a.sound());
```
A) `Dog Bark`  B) `Animal ...`  C) `Animal Bark`  D) `Dog ...`

**6.** (`Point` does **not** override `equals()` or `hashCode()`)
```java
class Point {
    int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
}
// in main:
Map<Point, String> m = new HashMap<>();
m.put(new Point(1, 2), "A");
m.put(new Point(1, 2), "B");
System.out.println(m.size() + " " + m.get(new Point(1, 2)));
```
A) `1 B`  B) `2 B`  C) `2 null`  D) `1 A`

**7.**
```java
String s = "Java";
s.concat(" Dev");
StringBuilder sb = new StringBuilder("Java");
sb.append(" Dev");
System.out.println(s + " | " + sb);
```
A) `Java Dev | Java Dev`  B) `Java | Java Dev`  C) `Java | Java`  D) `Java Dev | Java`

**8.**
```java
String a = "hi";
String b = "hi";
String c = new String("hi");
System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));
```
A) `true true true`  B) `false false true`  C) `true false false`  D) `true false true`

**9.**
```java
class Counter {
    static int total = 0;
    int mine = 0;
    Counter() { total++; mine++; }
}
// in main:
Counter x = new Counter();
Counter y = new Counter();
Counter z = new Counter();
System.out.println(Counter.total + " " + z.mine);
```
A) `3 1`  B) `3 3`  C) `1 1`  D) `1 3`

**10.**
```java
static void print(int x)    { System.out.print("int "); }
static void print(long x)   { System.out.print("long "); }
static void print(Object x) { System.out.print("Object "); }
// in main:
print(5);
print(5L);
print("5");
```
A) `int int Object`  B) `long long Object`  C) `int long Object`  D) Compile error

**11.**
```java
List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
list.remove(1);
list.remove(Integer.valueOf(10));
System.out.println(list);
```
A) `[20, 30]`  B) `[30]`  C) `[20]`  D) `IndexOutOfBoundsException`

### JavaScript and React

**12.**
```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c1 = makeCounter();
const c2 = makeCounter();
c1();
c1();
console.log(c1(), c2());
```
A) `3 1`  B) `3 4`  C) `1 1`  D) `2 1`

**13.**
```js
const user = {
  name: "Ravi",
  greet() { return "Hi " + this.name; }
};
const bound = user.greet.bind({ name: "Asha" });
console.log(user.greet());
console.log(bound.call({ name: "Kiran" }));
```
A) `Hi Ravi` then `Hi Kiran`  
B) `Hi Asha` then `Hi Asha`  
C) `Hi Ravi` then `Hi undefined`  
D) `Hi Ravi` then `Hi Asha`

**14.**
```js
console.log("1");
setTimeout(() => console.log("2"), 0);
async function run() {
  console.log("3");
  await Promise.resolve();
  console.log("4");
}
run();
Promise.resolve().then(() => console.log("5"));
console.log("6");
```
A) 1 3 4 5 6 2  B) 1 6 3 4 5 2  C) 1 3 6 4 5 2  D) 1 3 6 2 4 5

**15.** React: the button is clicked **once**. What does it show afterward?
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(c => c + 1);
    setCount(count + 5);
    setCount(c => c * 2);
  }
  return <button onClick={handleClick}>{count}</button>;
}
```
A) 2  B) 5  C) 10  D) 12

---

## SECTION E — Coding
### 35 minutes · 40 marks

Write the complete function in Java or JavaScript. Marks depend on hidden test cases passed, edge cases handled, and the efficiency of your solution. End each solution with a comment stating time and space complexity.

### Problem 1 — Valid Bracket Sequence (Easy · 15 marks · suggested 12 minutes)

A code editor must check whether brackets are correctly balanced before saving a file. Given a string containing only the characters `(`, `)`, `[`, `]`, `{`, and `}`, return `true` if:

- every opening bracket is closed by the **same type** of bracket, and
- brackets are closed in the **correct order**.

An empty string is valid.

**Signature:**  
Java: `static boolean isValid(String s)` · JavaScript: `function isValid(s)`

**Constraints:** `0 ≤ s.length ≤ 10⁵`

| Input | Output |
|---|---|
| `"{[()]}"` | `true` |
| `"()[]{}"` | `true` |
| `"([)]"` | `false` |
| `"(("` | `false` |
| `""` | `true` |

### Problem 2 — Minimum Download Speed (Medium · 25 marks · suggested 23 minutes)

You must download `n` files within `h` hours. `sizes[i]` is the size of file `i` in MB. You choose one fixed speed `s` MB per hour. In each hour you download from **only one** file. If that file has less than `s` MB remaining, it finishes and the rest of that hour is unused. Return the **minimum integer speed** `s` that downloads all files within `h` hours.

**Signature:**  
Java: `static int minSpeed(int[] sizes, int h)` · JavaScript: `function minSpeed(sizes, h)`

**Constraints:** `1 ≤ sizes.length ≤ 10⁴`; `sizes.length ≤ h ≤ 10⁹`; `1 ≤ sizes[i] ≤ 10⁹`

| Input | Output | Explanation |
|---|---|---|
| `sizes = [3,6,7,11]`, `h = 8` | `4` | Hours at speed 4: 1 + 2 + 2 + 3 = 8 |
| `sizes = [30,11,23,4,20]`, `h = 5` | `30` | One file per hour, so the largest file sets the speed |
| `sizes = [30,11,23,4,20]`, `h = 6` | `23` | Hours at speed 23: 2 + 1 + 1 + 1 + 1 = 6 |

> A correct brute-force solution earns partial marks. Full marks require a solution that runs efficiently at the stated limits and handles large totals safely.

---

*End of written assessment. Hand over the paper when the timer ends.*

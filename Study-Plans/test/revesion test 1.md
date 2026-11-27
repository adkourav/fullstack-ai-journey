# Revision Test 1 — Month 1 Full Syllabus

**Duration:** 75 minutes · **Total:** 100 marks · **Pass:** 60 · **Strong:** 75+

This is a closed-book revision test based on the Month 1 syllabus. Do not use Copilot, AI, search, notes, or IDE autocomplete. You may write code on paper or in a plain text editor. Complete the questions first; the answer key is after the test.

**Scoring:** Give full marks for a correct answer or equivalent working solution. Give partial marks for correct reasoning with an incomplete answer. For code, check edge cases and ask the learner to explain its time and space complexity.

## Section 1 — Java and Web Quick Fire
### 12 minutes · 20 marks · 10 questions, 2 marks each

Answer briefly. A substantially correct but incomplete answer earns 1 mark.

1. What are the JDK, JRE, and JVM? Briefly explain how Java source code is run.
2. Name Java's eight primitive types. Give one difference between a primitive and a reference type.
3. What is the difference between implicit and explicit casting? Give an example where a cast can lose information.
4. Explain one difference between method overloading and method overriding.
5. Name the four pillars of OOP.
6. What is the difference between `==` and `.equals()` when comparing Java `String` values?
7. Give one example each of a checked exception and an unchecked exception.
8. Give a suitable use for a `List`, a `Set`, and a `Map`.
9. What is the average lookup complexity of a `HashMap`? What is a hash collision?
10. When would you use CSS Flexbox, and when would you use CSS Grid?

**Section 1 score: ___ / 20**

## Section 2 — Java Coding and Complexity
### 20 minutes · 25 marks

Write Java code. State time and extra-space complexity for each problem.

1. Write `secondLargestDistinct(int[] values)`. It should return the second-largest **distinct** value, or `null` if there are fewer than two distinct values. Do not sort the array. **(8 marks)**
2. Write `maxSubarraySum(int[] values)` using Kadane's algorithm. Assume the input array is non-empty. Your method must work when every value is negative. **(7 marks)**
3. Write `firstNonRepeatingChar(String text)`. Return the first character that occurs once, or `null` if there is none. **(6 marks)**
4. What does this code print? Give its time and extra-space complexity in terms of `n`.

   ```java
   int[][] matrix = {
       {1, 2, 3},
       {4, 5, 6},
       {7, 8, 9}
   };
   int diagonalSum = 0;
   for (int i = 0; i < matrix.length; i++) {
       diagonalSum += matrix[i][i];
   }
   System.out.println(diagonalSum);
   ```

   **(4 marks)**

**Section 2 score: ___ / 25**

## Section 3 — OOP, Exceptions, and Collections
### 15 minutes · 20 marks

1. What is printed? Explain why.

   ```java
   class Animal {
       void speak() {
           System.out.println("animal");
       }
   }

   class Dog extends Animal {
       @Override
       void speak() {
           System.out.println("dog");
       }
   }

   Animal pet = new Dog();
   pet.speak();
   ```

   **(4 marks)**

2. What is printed, and why?

   ```java
   try {
       System.out.print("A");
       int divisor = 0;
       int result = 10 / divisor;
       System.out.print("B");
   } catch (ArithmeticException e) {
       System.out.print("C");
   } finally {
       System.out.print("D");
   }
   ```

   **(4 marks)**

3. Write a `BankAccount` class with a private `balance`, a constructor that sets the starting balance, a `getBalance()` method, and a `deposit(double amount)` method that only accepts positive amounts. **(5 marks)**
4. Explain how a `HashMap` handles two different keys that have the same bucket index. Name the methods used to distinguish keys. **(4 marks)**
5. Explain the difference between `Comparable` and `Comparator`. **(3 marks)**

**Section 3 score: ___ / 20**

## Section 4 — HTML, CSS, and Portfolio JavaScript
### 15 minutes · 20 marks

1. Write a semantic HTML outline for a portfolio page containing a header/navigation area, main content with an About section and Projects section, and a footer. Use appropriate semantic elements. **(4 marks)**
2. Write an accessible email field for a contact form. Include a connected label, browser validation, and a submit button. **(4 marks)**
3. Write CSS for a `.cards` container that displays three equal columns on wide screens, wraps its cards with a gap, and changes to one column at viewport widths of `600px` or less. Use Grid. **(6 marks)**
4. Explain what `box-sizing: border-box` changes. Also state which selector is more specific: `.card` or `#card`. **(4 marks)**
5. Assume `s3` refers to an HTML element. Write a click handler that generates three random integer RGB channels from 0 to 255 and applies the resulting color to `s3`. **(2 marks)**

**Section 4 score: ___ / 20**

## Section 5 — Browser, Tools, Deployment, and Aptitude
### 13 minutes · 15 marks

1. Put these browser rendering stages in a reasonable order: **paint, DOM/CSSOM construction, layout, render tree construction**. **(3 marks)**
2. State one difference between Bootstrap and Tailwind CSS. **(2 marks)**
3. Give a basic Git workflow for publishing a portfolio to GitHub Pages. Include the commands or actions to save and push your work. **(4 marks)**
4. A portfolio course costs ₹800 and is discounted by 15%. What is the discount amount and final price? **(2 marks)**
5. In 30–60 seconds, explain one project you built: its purpose, technologies, one implementation choice, and one improvement you would make. **(4 marks)**

**Section 5 score: ___ / 15**

## Score Sheet

| Section | Score |
| --- | ---: |
| Java and web quick fire | /20 |
| Java coding and complexity | /25 |
| OOP, exceptions, and collections | /20 |
| HTML, CSS, and portfolio JavaScript | /20 |
| Browser, tools, deployment, and aptitude | /15 |
| **Total** | **/100** |

### Result guide

- **85–100:** Strong Month 1 foundation; continue to the next stage and keep revising weak areas.
- **75–84:** Good foundation; review missed topics and retry the coding questions.
- **60–74:** Pass; focus practice on the lowest-scoring section before moving on.
- **Below 60:** Revisit the Month 1 lessons and retake the test after practice.

---

# Answer Key and Solutions

Stop here until the test is complete.

## Section 1 — Quick Fire

1. The **JDK** includes development tools such as the compiler and the runtime; the **JRE** provides the runtime libraries and JVM needed to run Java; the **JVM** executes bytecode. The compiler turns `.java` source into bytecode, which the JVM runs.
2. `byte`, `short`, `int`, `long`, `float`, `double`, `char`, and `boolean`. A primitive stores a simple value directly; a reference variable refers to an object (or is `null`).
3. Implicit casting widens a value automatically, for example `int` to `long`. Explicit casting is written by the programmer, for example `(int) 3.9`; this loses the fractional part.
4. **Overloading:** same method name, different parameter list, usually in the same class; selected at compile time. **Overriding:** subclass supplies a compatible implementation of an inherited instance method; selected at runtime.
5. Encapsulation, abstraction, inheritance, and polymorphism.
6. `==` compares whether two references point to the same object. `.equals()` compares content for `String`. Use `.equals()` when comparing text values.
7. Checked example: `IOException`. Unchecked example: `NullPointerException` or `ArithmeticException`.
8. `List`: ordered items and duplicates; `Set`: unique items; `Map`: key-value associations.
9. Average lookup is **O(1)**. A collision is when different keys map to the same bucket. The map then stores both and uses key equality to identify the requested entry.
10. Flexbox is well suited to arranging items along one axis (row or column). Grid is suited to layouts controlled across rows and columns.

## Section 2 — Java Coding and Complexity

1. One valid single-pass implementation:

   ```java
   static Integer secondLargestDistinct(int[] values) {
       if (values == null || values.length < 2) {
           return null;
       }

       Integer largest = null;
       Integer secondLargest = null;

       for (int value : values) {
           if (largest == null || value > largest) {
               secondLargest = largest;
               largest = value;
           } else if (value != largest
                   && (secondLargest == null || value > secondLargest)) {
               secondLargest = value;
           }
       }

       return secondLargest;
   }
   ```

   **Complexity:** O(n) time and O(1) extra space. The distinct-value check prevents duplicate maximum values from being mistaken for the second-largest value.

2. One valid Kadane implementation:

   ```java
   static int maxSubarraySum(int[] values) {
       int currentSum = values[0];
       int bestSum = values[0];

       for (int i = 1; i < values.length; i++) {
           currentSum = Math.max(values[i], currentSum + values[i]);
           bestSum = Math.max(bestSum, currentSum);
       }

       return bestSum;
   }
   ```

   **Complexity:** O(n) time and O(1) extra space. Starting both values at the first element handles arrays containing only negative values.

3. One valid implementation preserving the order of first appearances:

   ```java
   import java.util.HashMap;
   import java.util.Map;

   static Character firstNonRepeatingChar(String text) {
       Map<Character, Integer> counts = new HashMap<>();

       for (int i = 0; i < text.length(); i++) {
           char current = text.charAt(i);
           counts.put(current, counts.getOrDefault(current, 0) + 1);
       }

       for (int i = 0; i < text.length(); i++) {
           char current = text.charAt(i);
           if (counts.get(current) == 1) {
               return current;
           }
       }

       return null;
   }
   ```

   **Complexity:** O(n) average time and O(k) extra space, where `k` is the number of distinct characters. If `text` may be `null`, a valid solution should also define and handle that case.

4. It prints `15` (`1 + 5 + 9`). The loop takes **O(n)** time for an `n x n` square matrix and uses **O(1)** extra space.

## Section 3 — OOP, Exceptions, and Collections

1. It prints `dog`. The variable is declared as `Animal`, but it refers to a `Dog` object. Runtime method dispatch calls the overridden method on the actual object.
2. It prints `ACD`. `A` prints first; division by zero throws before `B`; the catch prints `C`; `finally` prints `D`.
3. One valid answer:

   ```java
   class BankAccount {
       private double balance;

       BankAccount(double startingBalance) {
           if (startingBalance < 0) {
               throw new IllegalArgumentException("Starting balance cannot be negative");
           }
           balance = startingBalance;
       }

       double getBalance() {
           return balance;
       }

       void deposit(double amount) {
           if (!(amount > 0)) {
               throw new IllegalArgumentException("Deposit must be positive");
           }
           balance += amount;
       }
   }
   ```

   Award marks for private state, initialization in the constructor, a getter, and rejecting non-positive deposits without changing the balance.
4. The entries share a bucket, so the map stores both entries in that bucket. It uses `hashCode()` to locate a bucket and `equals()` to distinguish keys with matching hashes. A good answer notes that collisions do not mean the keys are equal.
5. `Comparable` defines a class's natural ordering via `compareTo`. `Comparator` defines an ordering separately via `compare`, allowing alternate sort orders without changing the class.

## Section 4 — HTML, CSS, and Portfolio JavaScript

1. Example outline:

   ```html
   <header>
     <nav aria-label="Main navigation">
       <!-- navigation links -->
     </nav>
   </header>
   <main>
     <section id="about">
       <h2>About</h2>
     </section>
     <section id="projects">
       <h2>Projects</h2>
       <article>
         <h3>Project name</h3>
       </article>
     </section>
   </main>
   <footer>
     <p>Contact information</p>
   </footer>
   ```

2. Example:

   ```html
   <form>
     <label for="email">Email</label>
     <input id="email" name="email" type="email" required>
     <button type="submit">Send</button>
   </form>
   ```

   The `for` value matches the input `id`; `type="email"` and `required` provide built-in browser validation.

3. Example:

   ```css
   .cards {
     display: grid;
     grid-template-columns: repeat(3, minmax(0, 1fr));
     gap: 1rem;
   }

   @media (max-width: 600px) {
     .cards {
       grid-template-columns: 1fr;
     }
   }
   ```

   Accept other correct Grid solutions that show three columns on wide screens, a gap, and one column at the requested breakpoint.

4. `box-sizing: border-box` makes the declared width include content, padding, and border. `#card` is more specific than `.card`.
5. Example:

   ```javascript
   s3.addEventListener("click", () => {
     const r1 = Math.floor(Math.random() * 256);
     const r2 = Math.floor(Math.random() * 256);
     const r3 = Math.floor(Math.random() * 256);
     s3.style.backgroundColor = `rgb(${r1}, ${r2}, ${r3})`;
   });
   ```

   `Math.random() * 256` with `Math.floor` generates integers from 0 through 255, inclusive.

## Section 5 — Browser, Tools, Deployment, and Aptitude

1. A reasonable sequence is **DOM/CSSOM construction → render tree construction → layout → paint**.
2. Bootstrap provides prebuilt components and a class-based grid/system; Tailwind uses utility classes to compose styles directly in markup. Accept another accurate difference.
3. Example workflow: create/edit the project, run `git status`, stage files with `git add`, save a commit with `git commit`, connect or select the GitHub remote, and push with `git push`. Then enable GitHub Pages for the repository's intended branch/folder and verify the published URL.
4. Discount: `₹800 × 0.15 = ₹120`. Final price: `₹800 − ₹120 = ₹680`.
5. Award up to 4 marks: purpose (1), technologies (1), one explained implementation choice (1), and a realistic improvement (1). Accept a clear, relevant explanation of any actual project.

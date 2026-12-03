## Predictions (Task 1)
| Line | My prediction | Actual |
|---|---|---|
| C1 | 101 | 101 |
| C2 | 102 | 102 |
| C3 | 1 | 1 |
| C4 | true | true |
| C5 | false | false |
| Order of D1 to D5 | D1, D2, D3, D5, D4 | D1, D2, D3, D5, D4 |

Each makeCounter call creates a new private count, so other starts from zero and nextId keeps its own count.
## Hoisting
The declaration can be called before its line because declarations are hoisted. The const arrow function cannot be used before initialization; it gives a ReferenceError.
## this
An arrow function does not create its own this. Use a normal object method so this refers to the object.
## Objects and JSON (Task 2)
1. G2 uses spread to create a new object. G3 assigns another reference to the same object, so both names point to one object.
2. F2 is undefined because arrow functions do not bind this. Write read() { return this.label; }.
3. ?? is better when zero or an empty string is a valid value; || treats falsy values as missing.
4. JSON.parse produced SyntaxError.
5. stringify converts an object to text for storage; parse converts that text back to an object.
## Sorting
Sorting a copy with [...records] keeps the original data order unchanged. Sorting records directly changes the stored array.
## Validation
Regex anchors ^ and $ require the whole course code to match. Without them, extra characters before or after a valid code can pass.
## Storage and security
1. The hostile record failed validation, so it was filtered out when loading.
2. Validating stored data and using textContent rather than innerHTML protect the page.
3. Client-side validation can be bypassed, so a server must validate data too.
## Bug log (Task 7)
| # | Symptom | Cause | Fix |
|---|---|---|---|
| 1 | double returned undefined | block arrow had no return | return n * 2 |
| 2 | numbers sorted like text | sort had no numeric comparator | use (a,b)=>a-b |
| 3 | 50 failed | used > instead of >= | include 50 |
| 4 | total became NaN | loop reached index equal to length | use i < length |
| 5 | empty average crashed | reduce had no initial value | return 0 for empty array and seed reduce |
| 6 | wrong records remained | = assigned instead of comparing | filter item.id !== id |
| 7 | cheapNames returned undefined | forEach returns undefined | use map |
| 8 | original record changed | copied object by reference | use object spread |
| 9 | invalid JSON crashed | parse error was uncaught | try/catch and return [] |
| 10 | CIT3315 was accepted | regex was not anchored | use ^ and $ |
Task 1 function exercises added.
Object, this, destructuring and JSON practice completed.
Task 2 answers: spread copies; arrow functions have lexical this; ?? preserves 0; invalid JSON raises SyntaxError; stringify and parse convert data to and from text.
Array methods and challenge results are shown on analysis.html.
Sorting uses a copy of the records array.
Validation checks fields and marks obtained against total.
Storage validates imported and saved records.
Final testing: debug page should report 10 of 10 tests pass.

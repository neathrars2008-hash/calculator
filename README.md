# Ex.06 JavaScript Calculator

## Date:22-12-2026

## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROJECT STRUCTURE

```text
calculator/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
```

## TECHNOLOGIES USED

- HTML5
- CSS3
- JavaScript

## FEATURES IMPLEMENTED

- Addition, subtraction, multiplication and division
- Decimal number calculations
- Clear and backspace controls
- Parentheses and operator precedence
- Division-by-zero and invalid-expression error messages
- Mouse and keyboard input
- Responsive layout for mobile, tablet and desktop

## PROGRAM
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#111827">
  <title>JavaScript Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="calculator" aria-label="Calculator">
    <h1>Calculator</h1>
    <label class="sr-only" for="display">Calculator display</label>
    <input id="display" class="display" type="text" value="0" readonly aria-live="polite">

    <div class="keys" aria-label="Calculator buttons">
      <button class="key key-clear" type="button" data-action="clear">C</button>
      <button class="key" type="button" data-action="backspace" aria-label="Backspace">&#9003;</button>
      <button class="key key-number" type="button" data-value="(">(</button>
      <button class="key key-number" type="button" data-value=")">)</button>

      <button class="key key-number" type="button" data-value="7">7</button>
      <button class="key key-number" type="button" data-value="8">8</button>
      <button class="key key-number" type="button" data-value="9">9</button>
      <button class="key key-operator" type="button" data-value="/">&#247;</button>

      <button class="key key-number" type="button" data-value="4">4</button>
      <button class="key key-number" type="button" data-value="5">5</button>
      <button class="key key-number" type="button" data-value="6">6</button>
      <button class="key key-operator" type="button" data-value="*">&#215;</button>

      <button class="key key-number" type="button" data-value="1">1</button>
      <button class="key key-number" type="button" data-value="2">2</button>
      <button class="key key-number" type="button" data-value="3">3</button>
      <button class="key key-operator" type="button" data-value="-">&#8722;</button>

      <button class="key key-number key-zero" type="button" data-value="0">0</button>
      <button class="key key-number" type="button" data-value=".">.</button>
      <button class="key key-equals" type="button" data-action="calculate">=</button>
      <button class="key key-operator" type="button" data-value="+">+</button>
    </div>
  </main>
  <script src="script.js"></script>
</body>
</html>
```


## OUTPUT

<img width="424" height="551" alt="{2F158A4D-8894-4576-9DFE-C59683F43D66}" src="https://github.com/user-attachments/assets/ac44ed0e-e010-4b22-8bb1-20f19d81a627" />


## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

## EXECUTE LOCALLY

From the project folder, start a static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## GITHUB REPOSITORY

https://github.com/neathrars2008-hash/calculator

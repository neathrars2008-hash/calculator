# Ex.06 JavaScript Calculator

## Date

2026-12-21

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

The complete application source is organized into:

- `index.html` - calculator structure and controls
- `style.css` - responsive visual design
- `script.js` - safe expression parsing and calculator behavior

The calculator uses a small recursive-descent parser rather than `eval()` for calculations.

## OUTPUT

![Completed calculator interface](images/calculator-preview.png)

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

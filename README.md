# Student_mark_calculator
# Student Marks Calculator

A simple and interactive **Student Marks Calculator** built using HTML, CSS, and JavaScript. This project allows users to enter student details and marks in three subjects and automatically calculates total marks, percentage, and pass/fail results.

## Features

- Enter student name and subject-wise marks.
- Calculate total marks out of 300.
- Calculate percentage automatically.
- Check student results based on passing criteria.
- Display student information dynamically.
- Store student records using JavaScript arrays and objects.
- Reset the form after submission.
- Responsive and clean user interface.

## Technologies Used

- **HTML5** – Structure of the application.
- **CSS3** – Styling and responsive design.
- **JavaScript** – Calculations, DOM manipulation, and event handling.

## JavaScript Concepts Covered

- DOM Manipulation (`getElementById`)
- Event Listeners (`addEventListener`)
- Form Handling (`submit` event)
- Preventing Default Form Behavior (`preventDefault()`)
- Input Value Handling
- Type Conversion (`Number()`)
- Arrays and Objects
- Array Methods (`push()`)
- Conditional Statements (`if-else`)
- Arithmetic Operations
- Template Literals
- Dynamic HTML Rendering (`innerHTML`)
- Form Reset (`reset()`)
- Percentage Calculation (`toFixed()`)

## Result Calculation Logic

- Maximum Marks: 300
- Passing Marks: 35 per subject.
- If a student scores below 35 in any subject, the result is **FAIL**.
- If the total marks are 105 or below, the result is **FAIL**.
- If the student satisfies all passing conditions, the result is **PASS**.

## Project Structure

```text
Student-Marks-Calculator/
│
├── index.html
├── style.css
└── script.js
```

## How to Run the Project

1. Clone this repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. Enter the student's name and marks.
5. Click the Submit button to view the result.

## Learning Objective

The main objective of this project is to improve practical JavaScript skills by working with DOM manipulation, form handling, event listeners, arrays, objects, conditional statements, and dynamic content rendering.

---

**Developed as part of my JavaScript learning journey.** 🚀
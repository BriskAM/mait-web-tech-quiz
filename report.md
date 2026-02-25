# Maharaja Agrasen Institute of Technology - Web Tech Quiz Assignment Report

**Student Name:** Akshit Mehta
**Subject Name:** Web Technologies (Assign-1)
**Subject Code:** CIE-356T
**Class:** 6AIML 6 ABC

## Instructions for Word Document Construction
Since this assignment requires a final printout containing the code, output, and report, here is how you should organize your Word document.

1. **Title Page:** Use the official MAIT front page format.
2. **Problem Statement:** Copy the exact problem statement from the PDF.
3. **Report:** Copy the contents of the "Design Choices & Structure" sections below.
4. **Code Listing:** Copy the content of `index.html`, `admin.html`, `styles.css`, `app.js`, and `admin.js`.
5. **Output (Screenshots):** Take screenshots at these specific moments and paste them in:
    * **Screenshot 1:** Admin Dashboard (`admin.html`) showing the list of questions.
    * **Screenshot 2:** Main Quiz Page (`index.html`) at the Start Screen.
    * **Screenshot 3:** Quiz in progress showing the timer, progress bar, and a selected option.
    * **Screenshot 4:** Instant Feedback displayed after submitting an answer (Correct/Incorrect state).
    * **Screenshot 5:** Final Result Screen showing the score card and "Download Screenshot" button.

---

## Design Choices & Structure

### Structure of the Code
The application is structured into two main interfaces:
1. **User Quiz App (`index.html`, `app.js`):** This is the front-facing component where users take the quiz.
2. **Admin Dashboard (`admin.html`, `admin.js`):** A backend-like interface for managing the questions without directly hardcoding them in the primary JS flow. Data is persisted using the browser's `localStorage`.

Both interfaces share a common stylesheet (`styles.css`) to maintain design consistency.

### Design and Aesthetics
* **Color Palette:** Used modern hex codes with a primary blue (`#2563eb`), correct green (`#10b981`), and error red (`#ef4444`) to provide clear visual feedback.
* **Layout:** Employs CSS Flexbox and CSS Grid to ensure absolute responsiveness across mobile devices and desktop views. The CSS box model handles spacing correctly.
* **Animations:** Integrated CSS Keyframe animations (`fadeIn`, `pulseSelect`, `slideUp`) to make transitions smooth (e.g., when the feedback box appears, or options are selected).

### JavaScript Interactivity & Logic
* **State Management:** `localStorage` is utilized as an immediate database to store custom questions.
* **Quiz Logic:** Questions are randomized utilizing the Fisher-Yates shuffle algorithm. Score and timer states are tracked through scoped variables.
* **Instant Feedback & Timers:** When a choice is submitted or the 15-second timer concludes, instantaneous feedback indicates the correct answer, altering the UI state accordingly before advancing.

### Accessibility (A11y)
* Used HTML5 semantic tags (`<header>`, `<main>`, `<section>`).
* Incorporated ARIA roles (`role="radiogroup"`, `aria-live="polite"`, `aria-checked`, `aria-label`) to ensure screen readers can navigate options easily.
* Implemented keyboard navigation (`Tab` and `Enter/Space` to select alternatives).

### Challenges & Overcoming Them
* **Challenge:** State sync between the admin panel and the quiz frontend.
  * **Solution:** Adopted a robust JSON serialization model within `localStorage` so changes in the admin panel immediately reflect once the main quiz page is reloaded.
* **Challenge:** Implementing proper screenshot saving without a backend server.
  * **Solution:** Used the `html2canvas` library to visually render the results DOM node into a canvas element, converting it to a Base64 image string to force a local download.

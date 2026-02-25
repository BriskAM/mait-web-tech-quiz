# MAIT Web Technologies Quiz Assignment 1

An interactive web-based quiz application that assesses user knowledge regarding Maharaja Agrasen Institute of Technology's history and courses. Built using HTML5, CSS3, and Vanilla JavaScript.

## Features
- **Admin Dashboard (Password Protected):** Access requires the password `admin123`. Add, edit, or delete questions. Changes persist using `localStorage`. Restore to 10 default MAIT questions with one click.
- **Interactive Quiz Flow:** Contains a Start Screen, active Quiz logic, and a Results display.
- **Randomization:** Uses Fisher-Yates array shuffling to randomize questions upon every quiz start.
- **Timer & Progress Bar:** 15 seconds provided per problem, with a dynamic progress bar tracking completion.
- **Instant Feedback:** Validates answers immediately and highlights correct/incorrect selections.
- **Result Sharing:** Captures a high-quality snapshot of the results card using `html2canvas`.
- **Responsive & Accessible:** Built with semantic HTML, ARIA labels, keyboard navigability, and smooth CSS animations.

## Usage
Open `index.html` in any modern web browser to run the application natively without a server. Access the Admin Dashboard via the header navigation link.

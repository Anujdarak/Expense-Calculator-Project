
# 💰 Money Tracker - Personal Finance Manager

## 📌 Project Title & Description

**Money Tracker - Personal Finance Manager** is a simple and interactive web-based application that helps users track their income and expenses. It provides a clear financial overview using summary cards, charts, and transaction history, making it easier for users to manage their personal finances.

The application is built using **HTML, CSS, and Vanilla JavaScript**, focusing on DOM manipulation and real-time UI updates.

---

## ❓ Problem Statement

Managing personal finances manually can be confusing and error-prone. Users often struggle to keep track of income, expenses, and overall balance in one place.

This project solves that problem by providing:

* A centralized system to record transactions
* Automatic calculation of totals and balance
* Visual insights into spending and income patterns

---

## ✅ Features Implemented

* Add income and expense transactions
* Automatic calculation of:

  * Total Income
  * Total Expenses
  * Current Balance
* Transaction history with delete option
* Clear all transactions functionality
* Category-wise breakdown chart
* Income vs Expense comparison chart
* Dynamic category change based on transaction type
* Editable balance with manual adjustment (lock/unlock feature)
* Empty state UI when no transactions exist
* Responsive design for mobile and desktop

---

## 🧩 DOM Concepts Used

The project heavily uses JavaScript DOM manipulation, including:

* `getElementById()` to access HTML elements
* `addEventListener()` for form submit, button clicks, and dropdown changes
* `createElement()` to dynamically create transaction and chart elements
* `innerHTML` to render UI components
* `appendChild()` to add elements to the DOM
* `textContent` to update totals and balance
* `contentEditable` for editable balance feature
* Dynamic class manipulation for styling
* Event handling for delete and clear actions

---

## ▶️ Steps to Run the Project

1. Download or clone the project files
2. Make sure you have these files:

   * `index.html`
   * `style.css`
   * `main.js`
3. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, etc.)
4. Start adding income and expense transactions
5. View summary, charts, and transaction history in real time

---

## ⚠️ Known Limitations

* No data persistence (data is lost on page refresh)
* No authentication or user accounts
* No backend or database integration
* Charts are custom-built using divs (not real chart libraries)
* Currency is fixed to `$` (not configurable)
* No export or import of transaction data

---

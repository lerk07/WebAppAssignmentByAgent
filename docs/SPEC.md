# Project Specification — Student Expense Tracker

**Project:** Student Expense Tracker  
**Target Users:** Diploma / University students  
**Tech Stack:** Plain HTML, CSS, JavaScript (`localStorage`)  
**Formatting Rules:** Currency as `RM 0.00`, Dates as `DD/MM/YYYY`

---

## Feature 1: Add Expense

**Description:**  
Allows students to record a new expense using a form with Title, Amount (RM), Category (`Food`, `Transport`, `Study`, `Entertainment`, `Other`), and Date (`DD/MM/YYYY`).

**Expected Behaviour:**  
- When all fields are valid, the new expense is saved to `localStorage`, appears at the top of the expense list, and updates the dashboard totals.
- When Title is empty, Amount is `<= 0` or not a number, or Date is empty, a friendly error message is shown on the page (no `alert()`).

**Checks:**  
- Check: Entering `"Nasi Lemak"`, `8.50`, `"Food"`, and today's date adds the item to the list as `RM 8.50` and persists after refreshing the page.
- Check: Submitting the form with an empty Title or Amount `0` shows a friendly validation message on the page and does not add an item.

---

## Feature 2: View Expense Records

**Description:**  
Displays all recorded expenses in a clean list sorted by newest date first, showing Title, Category, Date (`DD/MM/YYYY`), and Amount (`RM 0.00`).

**Expected Behaviour:**  
- Expenses are ordered with the newest date at the top.
- If there are no expenses saved, the list displays `"No expenses recorded yet."`.

**Checks:**  
- Check: Adding two expenses with different dates shows the newer date at the top of the list.
- Check: Clearing all expenses displays `"No expenses recorded yet."` in the list area.

---

## Feature 3: Edit or Delete Expenses

**Description:**  
Allows students to edit an expense inline directly inside its list row, or delete an expense with an in-page confirmation (`Confirm Delete` / `Cancel`).

**Expected Behaviour:**  
- Clicking **Edit** turns that row into editable inputs; saving updates the record in `localStorage` and refreshes all totals.
- Clicking **Delete** shows `Confirm Delete` and `Cancel` buttons in that row (no `alert()` or `confirm()`); confirming removes the item from `localStorage` and updates the UI.

**Checks:**  
- Check: Clicking Edit on a row, changing the amount from `RM 10.00` to `RM 12.50`, and saving updates the row and dashboard totals, and persists after refresh.
- Check: Clicking Delete shows `Confirm Delete` / `Cancel`; clicking `Confirm Delete` removes the item and updates the totals.

---

## Feature 4: Monthly Expense Summary

**Description:**  
Displays key summary cards at the top of the dashboard: Total Expenses (all time), This Month's Expenses (current month), and Total Transactions.

**Expected Behaviour:**  
- All money values are formatted as `RM 0.00`.
- This Month's Expenses automatically calculates the sum of expenses matching the current month and year.

**Checks:**  
- Check: Adding an expense in the current month increases both Total Expenses and This Month's Expenses by the exact amount.
- Check: Adding an expense from a previous month increases Total Expenses but does not change This Month's Expenses.

---

## Feature 5: Category-Based Expense Analysis

**Description:**  
Shows a Category Breakdown section with total spending (`RM 0.00`) and percentage bar for each category (`Food`, `Transport`, `Study`, `Entertainment`, `Other`). Clicking a category filters the expense list.

**Expected Behaviour:**  
- Each category displays its total in `RM 0.00` and its percentage of total expenses.
- Clicking a category card filters the expense list to show only that category; clicking `"All"` (or clicking the active category again) shows all expenses.

**Checks:**  
- Check: Adding `RM 20.00` in `Food` and `RM 80.00` in `Transport` shows `Food` at `20%` (`RM 20.00`) and `Transport` at `80%` (`RM 80.00`).
- Check: Clicking the `Food` category card filters the list to show only `Food` expenses, and clicking `"All"` restores the full list.

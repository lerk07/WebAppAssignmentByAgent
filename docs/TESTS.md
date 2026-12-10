# Test Log — Student Expense Tracker

| Test Case | Input | Expected Result | Actual Result | Pass/Fail |
| --- | --- | --- | --- | --- |
| T1: Add valid expense | Title: `"Nasi Lemak"`, Amount: `8.50`, Category: `Food`, Date: today | Expense added to list as `RM 8.50`, green success message shown | Added to list and saved in `localStorage` (`studentExpenses`) | Pass |
| T2: Empty title validation | Title: `""`, Amount: `10.00`, Category: `Food`, Date: today | Friendly red error message `"Please enter an expense title."`, no item added | Red error message displayed on page, no item added | Pass |
| T3: Invalid amount validation | Title: `"Coffee"`, Amount: `0`, Category: `Food`, Date: today | Friendly red error message `"Please enter a valid amount greater than RM 0.00."` | Red error message displayed on page, no item added | Pass |
| T4: Persistence after refresh | Refresh page (`F5`) after adding expenses | All saved expenses remain visible from `localStorage` | All expenses reloaded cleanly from `localStorage` | Pass |
| T5: High expense red highlight | Title: `"Textbooks"`, Amount: `65.00`, Category: `Study`, Date: today | Amount `RM 65.00` displayed in red (`> RM 50.00` rule in `AGENTS.md`) | Displayed in red (`#dc2626`) | Pass |
| T6: Newest date sorting | Add expense for yesterday and today | Today's expense appears at the top of Recent Transactions | Newer date sorted to the top | Pass |
| T7: Inline edit expense | Click `Edit`, change amount to `12.50`, click `Save` | Row updates to `RM 12.50`, totals update, persists after refresh | Row and totals updated and persisted | Pass |
| T8: In-page delete confirmation | Click `Delete`, then `Cancel`; click `Delete`, then `Confirm Delete` | `Cancel` keeps item; `Confirm Delete` removes item without `alert()` | Item removed only after clicking `Confirm Delete` | Pass |
| T9: Monthly summary (Bug fix verified) | Add expense in current month and previous month | Current month updates both Total & This Month; previous month updates Total only | Verified after fixing `now.getMonth() + 1` in `calculateMonthlyExpenses` | Pass |
| T10: Category breakdown & filter | Click `Food` category card, then click `All` | List filters to `Food` only; `All` restores full list; percentages match totals | Category filter and percentages worked as expected | Pass |
| T11: Responsive mobile layout | Resize browser / DevTools to `375px` width | Dashboard stacks cleanly into single column with readable buttons | Clean mobile layout verified at `375px` | Pass |

# Prompt Log: WebAppAssignmentByAgent

Student: Pua Weng Lerk | Student ID: E07260708 | Main tool: Antigravity

The log-prompt skill adds an entry after every task. Check each entry, then fill in the two STUDENT lines yourself.

<!-- Entries start below this line -->


## Entry 01 - 2026-12-10 11:06
- Tool and model: Antigravity (Gemini)
- Goal: Create docs/SPEC.md with 5 core features and test checks.
- Prompt (exact): "开始stage 2"
- What the agent did: Asked 5 questions one by one to clarify the expense tracker requirements and wrote docs/SPEC.md with 5 features and 2 Check statements each.
- Files changed: docs/SPEC.md
- Result: Worked
- What I checked or changed myself:  i answer the Antigravity quetions to let the agent know what i want 
- Commit: "Starter kit and approved spec"

## Entry 02 - 2026-12-10 11:24
- Tool and model: Antigravity (Gemini)
- Goal: Configure AGENTS.md with project info and personal rule.
- Prompt (exact): "- Use red for high expenses (above RM 50.00) or clear error messages.我加了这一个"
- What the agent did: Updated the project name in AGENTS.md and verified the personal rule written by the student.
- Files changed: AGENTS.md
- Result: Worked
- What I checked or changed myself: Written by me - added personal rule in AGENTS.md: "- Use red for high expenses (above RM 50.00) or clear error messages."
- Commit: "Starter kit and approved spec"

## Entry 03 - 2026-12-10 11:42
- Tool and model: Antigravity (Gemini)
- Goal: Plan and build Feature 1 (Add Expense) from docs/SPEC.md.
- Prompt (exact): "/plan Build feature 1 from @docs/SPEC.md" (followed by "build it")
- What the agent did: Created index.html, style.css, and script.js with a responsive dashboard layout, Add Expense form, input validation with red error messages, and localStorage persistence under studentExpenses.
- Files changed: index.html, style.css, script.js
- Result: Worked
- What I checked or changed myself: im testing the new add function and it pass the local Storage is running
- Commit: "Feature 1: add expense form with validation and localStorage"

## Entry 04 - 2026-12-10 11:59
- Tool and model: Antigravity (Gemini)
- Goal: Plan and build Feature 2 (View Expense Records) from docs/SPEC.md.
- Prompt (exact): "/plan Build feature 2 from @docs/SPEC.md" (followed by "build it")
- What the agent did: Added Recent Transactions section in index.html, styled expense rows and high-expense red highlight (> RM 50.00) in style.css, and added sortExpensesByNewest, createExpenseRow, and renderExpenses in script.js.
- Files changed: index.html, style.css, script.js
- Result: Worked
- What I checked or changed myself: let the agents add the highest-expense more than 50 change the color to red and the expense will sort by newest
- Commit: "Feature 2: view expense records sorted by newest date"

## Entry 05 - 2026-12-10 12:04
- Tool and model: Antigravity (Gemini)
- Goal: Plan and build Feature 3 (Edit or Delete Expenses) from docs/SPEC.md.
- Prompt (exact): "/plan Build feature 3 from @docs/SPEC.md" (followed by "build it")
- What the agent did: Added inline editing (startEdit, saveEditedExpense, cancelEdit) and in-page delete confirmation (askDelete, deleteExpenseById, cancelDelete) in script.js, plus button and mobile edit layout styles in style.css.
- Files changed: style.css, script.js
- Result: Worked
- What I checked or changed myself: check the function deletebyid comfirm delete and edit expense and i test it it working
- Commit: "Feature 3: inline edit and in-page delete confirmation"

## Entry 06 - 2026-12-10 12:21
- Tool and model: Antigravity (Gemini)
- Goal: Plan and build Feature 4 (Monthly Expense Summary) and complete personal coding task (calculateTotalExpenses).
- Prompt (exact): "/plan Build feature 4 from @docs/SPEC.md" (followed by student writing calculateTotalExpenses manually)
- What the agent did: Added 3 summary cards in index.html, grid styles in style.css, and calculateMonthlyExpenses + renderSummary in script.js. Reviewed student's calculateTotalExpenses implementation and pointed out const vs let and variable scope.
- Files changed: index.html, style.css, script.js
- Result: Worked
- What I checked or changed myself: Written by me - wrote calculateTotalExpenses(expenses) in script.js to loop through expenses and sum Number(expenses[i].amount); fixed const to let and moved totalAmount inside the function.
- Commit: "Feature 4: monthly expense summary and student-written total calculation"

## Entry 07 - 2026-12-10 12:25
- Tool and model: Antigravity (Gemini)
- Goal: Plan and build Feature 5 (Category-Based Expense Analysis) from docs/SPEC.md.
- Prompt (exact): "/plan Build feature 5 from @docs/SPEC.md" (followed by "build it")
- What the agent did: Added Category Breakdown section and All filter button in index.html, added category card and progress bar styles in style.css, and added calculateCategoryTotals, selectCategory, renderCategoryBreakdown, and category filtering in renderExpenses in script.js.
- Files changed: index.html, style.css, script.js
- Result: Worked
- What I checked or changed myself: agents make the category filtering and calculate category total expense and its working
- Commit: "Feature 5: category breakdown and category filtering"

## Entry 08 - 2026-12-10 12:45
- Tool and model: Antigravity (Gemini)
- Goal: Stage 6 — Student independently reproduces, debugs, and fixes the monthly expense calculation bug.
- Prompt (exact): "开始 stage 6" (followed by student debugging with console.log and fixing getMonth() + 1)
- What the agent did: Guided the student through reproducing the bug in calculateMonthlyExpenses without revealing the answer, and verified the student's fix.
- Files changed: script.js
- Result: Worked
- What I checked or changed myself: Written by me - used console.log to inspect currentMonth in calculateMonthlyExpenses (script.js), found that getMonth() is 0-indexed (off by 1 month), and fixed it to now.getMonth() + 1.
- Commit: "Fix: add +1 to getMonth() in calculateMonthlyExpenses"

## Entry 09 - 2026-12-10 12:47
- Tool and model: Antigravity (Gemini)
- Goal: Stage 7 — Create docs/TESTS.md and generate docs/git-log.txt from real Git history.
- Prompt (exact): "开始 stage 7"
- What the agent did: Created docs/TESTS.md with 11 test cases covering all 5 features, validation, persistence, bug fix, and 375px responsiveness, and generated docs/git-log.txt from git log --oneline (7 real commits).
- Files changed: docs/TESTS.md, docs/git-log.txt, docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: let the agents start the stage 7
- Commit: STUDENT TO FILL IN

## Entry 10 - 2026-12-10 14:04
- Tool and model: Antigravity (Gemini)
- Goal: Generate a structured outline for the AI Usage Declaration PDF based on real project work.
- Prompt (exact): "ai usage declaration的大纲"
- What the agent did: Provided an 8-section outline matching Assignment-Brief.md with placeholders and real facts from this project (student-written calculateTotalExpenses, student-fixed getMonth()+1 bug, AGENTS.md personal rule, and honest Section 7 disclosure).
- Files changed: docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: i told the agents to make me a ai usage declaration blank
- Commit: STUDENT TO FILL IN

## Entry 11 - 2026-12-10 14:22
- Tool and model: Antigravity (Gemini)
- Goal: Use explain-code skill to explain handleAddExpense(event) in script.js for presentation preparation.
- Prompt (exact): "explain-code"
- What the agent did: Used the explain-code skill to explain handleAddExpense(event) in small chunks with everyday analogies and 2 understanding-check questions, without changing any code.
- Files changed: docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: told agent to explain code to me
- Commit: STUDENT TO FILL IN

## Entry 12 - 2026-12-10 14:26
- Tool and model: Antigravity (Gemini)
- Goal: Use explain-code skill to explain saveEditedExpense and deleteExpenseById in script.js.
- Prompt (exact): "1" (requesting explain-code for deleteExpenseById and saveEditedExpense)
- What the agent did: Explained saveEditedExpense and deleteExpenseById in small chunks with everyday analogies and 2 understanding-check questions, without changing any code.
- Files changed: docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: told agent to explain code to me
- Commit: STUDENT TO FILL IN

## Entry 13 - 2026-12-10 14:40
- Tool and model: Antigravity (Gemini)
- Goal: Use explain-code skill to explain renderCategoryBreakdown in script.js.
- Prompt (exact): "2" (requesting explain-code for renderCategoryBreakdown)
- What the agent did: Explained renderCategoryBreakdown in small chunks with everyday analogies and 2 understanding-check questions, without changing any code.
- Files changed: docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: told agent to explain code to me
- Commit: STUDENT TO FILL IN

## Entry 14 - 2026-12-10 14:46
- Tool and model: Antigravity (Gemini)
- Goal: Use explain-code skill to explain localStorage and formatting helper functions in script.js.
- Prompt (exact): "explain-code"
- What the agent did: Explained loadExpenses, saveExpenses, formatMoney, and formatDate in script.js in small chunks with everyday analogies and 2 understanding-check questions, without changing any code.
- Files changed: docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: told agent to explain code to me
- Commit: STUDENT TO FILL IN

## Entry 15 - 2026-12-10 14:58
- Tool and model: Antigravity (Gemini)
- Goal: Perform a final beginner-friendly JavaScript code review of script.js for presentation readiness.
- Prompt (exact): "Please perform a final JavaScript code review of my Student Expense Tracker. ..."
- What the agent did: Reviewed all functions in script.js, explained DOM connections, localStorage flow, CRUD + calculation workflow, potential edge cases, and presentation preparation points without modifying any code.
- Files changed: docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN

## Entry 16 - 2026-12-10 15:07
- Tool and model: Antigravity (Gemini)
- Goal: Redesign the Student Expense Tracker UI using the Warm Minimalist SaaS Dashboard color palette while preserving all existing features.
- Prompt (exact): "I want you to redesign my existing Student Expense Tracker web application using a beautiful, modern, warm-color design system. ..." (followed by "build it")
- What the agent did: Updated index.html with warm sidebar navigation (Dashboard, Transactions, Categories, Settings), welcome header with current date, and CTA button; rewrote style.css using CSS variables for the warm palette and responsive 375px layout; added displayCurrentDate and setupNavigation in script.js without changing any existing business logic.
- Files changed: index.html, style.css, script.js, docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN

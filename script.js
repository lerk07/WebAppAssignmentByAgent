const STORAGE_KEY = "studentExpenses";
const CATEGORIES = ["Food", "Transport", "Study", "Entertainment", "Other"];
let editingExpenseId = null;
let confirmDeleteId = null;
let selectedCategory = "All";

// Load saved expenses from localStorage.
function loadExpenses() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (!savedData) {
    return [];
  }
  return JSON.parse(savedData);
}

// Save the expenses array to localStorage.
function saveExpenses(expenses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

// Format a number as RM 0.00.
function formatMoney(amount) {
  return "RM " + Number(amount).toFixed(2);
}

// Format a YYYY-MM-DD date string as DD/MM/YYYY.
function formatDate(dateString) {
  const parts = dateString.split("-");
  if (parts.length !== 3) {
    return dateString;
  }
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

// Show a feedback message on the form.
function showFormMessage(message, isError) {
  const messageBox = document.getElementById("form-message");
  messageBox.textContent = message;
  messageBox.className = isError ? "form-message error" : "form-message success";
}

// Validate expense form inputs and return an error message if invalid.
function validateExpense(title, amount, dateValue) {
  if (!title.trim()) {
    return "Please enter an expense title.";
  }
  if (isNaN(amount) || amount <= 0) {
    return "Please enter a valid amount greater than RM 0.00.";
  }
  if (!dateValue) {
    return "Please select a date.";
  }
  return "";
}

// Handle the add expense form submission.
function handleAddExpense(event) {
  event.preventDefault();
  const titleInput = document.getElementById("expense-title");
  const amountInput = document.getElementById("expense-amount");
  const categoryInput = document.getElementById("expense-category");
  const dateInput = document.getElementById("expense-date");

  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;
  const dateValue = dateInput.value;

  const errorMessage = validateExpense(title, amount, dateValue);
  if (errorMessage) {
    showFormMessage(errorMessage, true);
    return;
  }

  const expenses = loadExpenses();
  expenses.push({
    id: Date.now(),
    title: title,
    amount: amount,
    category: category,
    date: dateValue
  });
  saveExpenses(expenses);

  showFormMessage("Added: " + title + " (" + formatMoney(amount) + ")", false);
  titleInput.value = "";
  amountInput.value = "";
  renderExpenses();
}

// Sort expenses so the newest date appears first.
function sortExpensesByNewest(expenses) {
  return expenses.slice().sort(function (a, b) {
    if (b.date !== a.date) {
      return b.date.localeCompare(a.date);
    }
    return b.id - a.id;
  });
}

// Build category options HTML with the current category selected.
function buildCategoryOptions(selectedCategory) {
  const categories = ["Food", "Transport", "Study", "Entertainment", "Other"];
  let optionsHtml = "";
  for (let i = 0; i < categories.length; i++) {
    const selected = categories[i] === selectedCategory ? " selected" : "";
    optionsHtml += '<option value="' + categories[i] + '"' + selected + '>' + categories[i] + '</option>';
  }
  return optionsHtml;
}

// Create an inline edit row for an expense.
function createEditRow(expense) {
  const row = document.createElement("div");
  row.className = "expense-item";
  row.innerHTML =
    '<div class="edit-row">' +
    '<div class="edit-fields">' +
    '<input type="text" id="edit-title-' + expense.id + '" value="' + expense.title + '">' +
    '<input type="number" id="edit-amount-' + expense.id + '" step="0.01" min="0" value="' + expense.amount + '">' +
    '<select id="edit-category-' + expense.id + '">' + buildCategoryOptions(expense.category) + '</select>' +
    '<input type="date" id="edit-date-' + expense.id + '" value="' + expense.date + '">' +
    '</div>' +
    '<p id="edit-error-' + expense.id + '" class="edit-error"></p>' +
    '<div class="expense-actions">' +
    '<button type="button" class="btn-small btn-save" onclick="saveEditedExpense(' + expense.id + ')">Save</button>' +
    '<button type="button" class="btn-small" onclick="cancelEdit()">Cancel</button>' +
    '</div>' +
    '</div>';
  return row;
}

// Create action buttons for a normal or confirm-delete expense row.
function buildRowActions(expenseId) {
  if (confirmDeleteId === expenseId) {
    return (
      '<button type="button" class="btn-small btn-danger" onclick="deleteExpenseById(' + expenseId + ')">Confirm Delete</button>' +
      '<button type="button" class="btn-small" onclick="cancelDelete()">Cancel</button>'
    );
  }
  return (
    '<button type="button" class="btn-small" onclick="startEdit(' + expenseId + ')">Edit</button>' +
    '<button type="button" class="btn-small btn-danger" onclick="askDelete(' + expenseId + ')">Delete</button>'
  );
}

// Create a single expense row element for the list.
function createExpenseRow(expense) {
  if (editingExpenseId === expense.id) {
    return createEditRow(expense);
  }

  const row = document.createElement("div");
  row.className = "expense-item";
  const amountClass = expense.amount > 50 ? "expense-amount high-expense" : "expense-amount";

  row.innerHTML =
    '<div class="expense-info">' +
    '<span class="expense-title">' + expense.title + '</span>' +
    '<div class="expense-meta">' +
    '<span class="category-badge">' + expense.category + '</span>' +
    '<span>' + formatDate(expense.date) + '</span>' +
    '</div>' +
    '</div>' +
    '<div class="expense-right">' +
    '<div class="' + amountClass + '">' + formatMoney(expense.amount) + '</div>' +
    '<div class="expense-actions">' + buildRowActions(expense.id) + '</div>' +
    '</div>';

  return row;
}

// Switch a row into inline edit mode.
function startEdit(expenseId) {
  editingExpenseId = expenseId;
  confirmDeleteId = null;
  renderExpenses();
}

// Exit inline edit mode without saving.
function cancelEdit() {
  editingExpenseId = null;
  renderExpenses();
}

// Validate and save changes from an inline edit row.
function saveEditedExpense(expenseId) {
  const title = document.getElementById("edit-title-" + expenseId).value.trim();
  const amount = parseFloat(document.getElementById("edit-amount-" + expenseId).value);
  const category = document.getElementById("edit-category-" + expenseId).value;
  const dateValue = document.getElementById("edit-date-" + expenseId).value;

  const errorMessage = validateExpense(title, amount, dateValue);
  if (errorMessage) {
    document.getElementById("edit-error-" + expenseId).textContent = errorMessage;
    return;
  }

  const expenses = loadExpenses();
  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].id === expenseId) {
      expenses[i].title = title;
      expenses[i].amount = amount;
      expenses[i].category = category;
      expenses[i].date = dateValue;
    }
  }
  saveExpenses(expenses);
  editingExpenseId = null;
  renderExpenses();
}

// Show in-page delete confirmation buttons for a row.
function askDelete(expenseId) {
  confirmDeleteId = expenseId;
  editingExpenseId = null;
  renderExpenses();
}

// Cancel delete confirmation.
function cancelDelete() {
  confirmDeleteId = null;
  renderExpenses();
}

// Delete an expense by its id and refresh the list.
function deleteExpenseById(expenseId) {
  const expenses = loadExpenses().filter(function (item) {
    return item.id !== expenseId;
  });
  saveExpenses(expenses);
  confirmDeleteId = null;
  renderExpenses();
}


// Calculate the total amount of all expenses (Student Task).

function calculateTotalExpenses(expenses) {
  // TODO: Write a loop to add up expense.amount for every item in expenses.
  let totalAmount = 0;

  for (let i = 0; i < expenses.length; i++) {
    totalAmount = totalAmount + Number(expenses[i].amount);
  }
  return totalAmount;
}

// Calculate the total amount of expenses for the current month.
function calculateMonthlyExpenses(expenses) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  let monthlyTotal = 0;

  for (let i = 0; i < expenses.length; i++) {
    const parts = expenses[i].date.split("-");
    if (Number(parts[0]) === currentYear && Number(parts[1]) === currentMonth) {
      monthlyTotal += Number(expenses[i].amount);
    }
  }
  return monthlyTotal;
}

// Update the three dashboard summary cards.
function renderSummary() {
  const expenses = loadExpenses();
  const totalAmount = calculateTotalExpenses(expenses);
  const monthlyAmount = calculateMonthlyExpenses(expenses);

  document.getElementById("total-expenses").textContent = formatMoney(totalAmount);
  document.getElementById("monthly-expenses").textContent = formatMoney(monthlyAmount);
  document.getElementById("total-count").textContent = expenses.length;
}

// Calculate total spending for each category.
function calculateCategoryTotals(expenses) {
  const totals = {};
  for (let i = 0; i < CATEGORIES.length; i++) {
    totals[CATEGORIES[i]] = 0;
  }
  for (let i = 0; i < expenses.length; i++) {
    const cat = expenses[i].category;
    if (totals[cat] !== undefined) {
      totals[cat] += Number(expenses[i].amount);
    }
  }
  return totals;
}

// Switch the active category filter and re-render the list.
function selectCategory(category) {
  if (selectedCategory === category && category !== "All") {
    selectedCategory = "All";
  } else {
    selectedCategory = category;
  }
  renderExpenses();
}

// Render the category breakdown cards with totals and percentage bars.
function renderCategoryBreakdown() {
  const container = document.getElementById("category-breakdown");
  const expenses = loadExpenses();
  const grandTotal = calculateTotalExpenses(expenses);
  const categoryTotals = calculateCategoryTotals(expenses);
  container.innerHTML = "";

  for (let i = 0; i < CATEGORIES.length; i++) {
    const cat = CATEGORIES[i];
    const amount = categoryTotals[cat];
    const percent = grandTotal > 0 ? Math.round((amount / grandTotal) * 100) : 0;
    const activeClass = selectedCategory === cat ? "category-card active" : "category-card";

    const card = document.createElement("div");
    card.className = activeClass;
    card.onclick = function () { selectCategory(cat); };
    card.innerHTML =
      '<div class="category-top">' +
        '<span>' + cat + '</span>' +
        '<span>' + formatMoney(amount) + ' (' + percent + '%)</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width: ' + percent + '%"></div></div>';
    container.appendChild(card);
  }
}

// Render all saved expenses into the transaction list.
function renderExpenses() {
  renderSummary();
  renderCategoryBreakdown();
  const listContainer = document.getElementById("expense-list");
  listContainer.innerHTML = "";

  let expenses = sortExpensesByNewest(loadExpenses());
  if (selectedCategory !== "All") {
    expenses = expenses.filter(function (item) {
      return item.category === selectedCategory;
    });
  }

  if (expenses.length === 0) {
    listContainer.innerHTML = '<p class="empty-message">No expenses recorded yet.</p>';
    return;
  }

  for (let i = 0; i < expenses.length; i++) {
    listContainer.appendChild(createExpenseRow(expenses[i]));
  }
}

// Set today's date as the default value in the date input.
function setDefaultDate() {
  const dateInput = document.getElementById("expense-date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.value = today;
}

// Display today's date as DD/MM/YYYY in the dashboard header.
function displayCurrentDate() {
  const dateElement = document.getElementById("current-date");
  if (!dateElement) {
    return;
  }
  const todayIso = new Date().toISOString().split("T")[0];
  dateElement.textContent = formatDate(todayIso);
}

// Highlight the clicked sidebar navigation link.
function setupNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      for (let j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active");
      }
      this.classList.add("active");
    });
  }
}

// Initialize the app when the page loads.
function initApp() {
  displayCurrentDate();
  setupNavigation();
  setDefaultDate();
  renderExpenses();
  const form = document.getElementById("expense-form");
  form.addEventListener("submit", handleAddExpense);
}

document.addEventListener("DOMContentLoaded", initApp);

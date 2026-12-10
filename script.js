const STORAGE_KEY = "studentExpenses";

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
}

// Set today's date as the default value in the date input.
function setDefaultDate() {
  const dateInput = document.getElementById("expense-date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.value = today;
}

// Initialize the app when the page loads.
function initApp() {
  setDefaultDate();
  const form = document.getElementById("expense-form");
  form.addEventListener("submit", handleAddExpense);
}

document.addEventListener("DOMContentLoaded", initApp);

const demoTransactions = [
  { id: 1, text: "Salary", amount: 5000 },
  { id: 2, text: "Groceries", amount: -1200 },
  { id: 3, text: "Movie Night", amount: -300 },
  { id: 4, text: "Freelance Project", amount: 2000 }
];

const balanceEl = document.getElementById('balance');
const moneyPlusEl = document.getElementById('money-plus');
const moneyMinusEl = document.getElementById('money-minus');
const listEl = document.getElementById('list');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');
const resetBtn = document.getElementById('reset-demo');
const clearBtn = document.getElementById('clear-all');
const addIncomeBtn = document.getElementById('add-income');
const addExpenseBtn = document.getElementById('add-expense');

let transactions = [];

function loadStoredTransactions() {
  const raw = localStorage.getItem('transactions');
  if (raw) {
    transactions = JSON.parse(raw);
  } else {
    transactions = demoTransactions.map((t, i) => ({ ...t, id: Date.now() + i }));
    saveTransactions();
  }
}

function saveTransactions() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(value);
}

function updateValues() {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0);
  const income = amounts.filter(a => a > 0).reduce((acc, val) => acc + val, 0);
  const expense = amounts.filter(a => a < 0).reduce((acc, val) => acc + val, 0) * -1;

  balanceEl.innerText = formatCurrency(total);
  moneyPlusEl.innerText = `+${formatCurrency(income)}`;
  moneyMinusEl.innerText = `-${formatCurrency(expense)}`;
}

function addTransactionDOM(transaction) {
  const li = document.createElement('li');
  li.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
  const sign = transaction.amount < 0 ? '-' : '+';

  li.innerHTML = `
    <span>${transaction.text}</span>
    <div>
      <span class="amount">${sign}${formatCurrency(Math.abs(transaction.amount))}</span>
      <button class="delete-btn" data-id="${transaction.id}">✕</button>
    </div>
  `;
  listEl.appendChild(li);
}

function addTransaction(type) {
  const text = textInput.value.trim();
  const amountVal = parseFloat(amountInput.value);

  if (!text || isNaN(amountVal) || amountVal <= 0) {
    alert("Please enter description and a positive amount.");
    return;
  }

  const amount = type === "income" ? amountVal : -amountVal;

  const transaction = { id: Date.now(), text, amount };

  transactions.push(transaction);
  saveTransactions();
  init();

  textInput.value = "";
  amountInput.value = "";
}

function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveTransactions();
  init();
}

function init() {
  listEl.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

listEl.addEventListener("click", e => {
  if (e.target.classList.contains("delete-btn")) {
    const id = Number(e.target.dataset.id);
    removeTransaction(id);
  }
});

addIncomeBtn.addEventListener("click", () => addTransaction("income"));
addExpenseBtn.addEventListener("click", () => addTransaction("expense"));
resetBtn.addEventListener("click", () => {
  transactions = demoTransactions.map((t, i) => ({ ...t, id: Date.now() + i }));
  saveTransactions();
  init();
});
clearBtn.addEventListener("click", () => {
  transactions = [];
  saveTransactions();
  init();
});

loadStoredTransactions();
init();

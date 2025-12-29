// Storage is handled in storage.js
// Global State
let transactions = Storage.getTransactions();


// DOM Elements
const balanceEl = document.getElementById('balance-display');
const incomeEl = document.getElementById('income-display');
const expenseEl = document.getElementById('expense-display');
const listEl = document.getElementById('transaction-list');
const form = document.getElementById('transaction-form');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');

// Modal Elements
const modal = document.getElementById('modal');
const addBtn = document.getElementById('add-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const clearAllBtn = document.getElementById('clear-all-btn');

// --- Functions ---

function formatCurrency(num) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(num);
}

function updateValues() {
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
    ).toFixed(2);

    balanceEl.innerText = formatCurrency(total);
    incomeEl.innerText = formatCurrency(income);
    expenseEl.innerText = formatCurrency(expense);
}

function addTransactionDOM(transaction) {
    const sign = transaction.amount < 0 ? '-' : '+';
    const itemClass = transaction.amount < 0 ? 'minus' : 'plus';
    const amountAbs = Math.abs(transaction.amount);

    const item = document.createElement('li');
    item.classList.add('transaction-item', itemClass);

    item.innerHTML = `
        <div class="transaction-info">
            <span>${transaction.text}</span>
        </div>
        <div style="display:flex; align-items:center;">
             <span class="amount">${sign}${formatCurrency(amountAbs)}</span>
             <button class="transaction-delete-btn" onclick="removeTransaction(${transaction.id})">
                <i class="ph ph-trash"></i>
             </button>
        </div>
    `;

    listEl.appendChild(item);
}

function init() {
    listEl.innerHTML = '';

    if (transactions.length === 0) {
        listEl.innerHTML = `
             <li class="empty-state">
                <i class="ph ph-receipt"></i>
                <p>No transactions yet.</p>
            </li>
        `;
    } else {
        transactions.forEach(addTransactionDOM);
    }

    updateValues();
}

function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    Storage.saveTransactions(transactions);
    init();
}

// Event Listeners
addBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    textInput.focus();
});

closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// Close modal on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (textInput.value.trim() === '' || amountInput.value.trim() === '') {
        alert('Please add a text and amount');
        return;
    }

    const transaction = {
        id: Math.floor(Math.random() * 100000000),
        text: textInput.value,
        amount: +amountInput.value
    };

    transactions.push(transaction);
    Storage.addTransaction(transaction);

    addTransactionDOM(transaction);
    updateValues();

    // If it was the first transaction, re-init to remove empty state
    if (transactions.length === 1) init();

    textInput.value = '';
    amountInput.value = '';
    modal.classList.add('hidden');
});

clearAllBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all data?')) {
        transactions = [];
        Storage.saveTransactions([]);
        init();
    }
});

// Helper for global access (for the onclick in HTML)
window.removeTransaction = removeTransaction;

init();

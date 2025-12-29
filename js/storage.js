// Storage logic merged into main.js for simplicity in this MVP.
// This file is kept if we decide to modularize later, currently main.js handles everything for immediacy.
// Actually, to be clean, let me move the storage logic here.

const Storage = {
    getKey: () => 'finance_flow_transactions',

    getTransactions: () => {
        const transactions = localStorage.getItem(Storage.getKey());
        return transactions !== null ? JSON.parse(transactions) : [];
    },

    saveTransactions: (transactions) => {
        localStorage.setItem(Storage.getKey(), JSON.stringify(transactions));
    },

    addTransaction: (transaction) => {
        const transactions = Storage.getTransactions();
        transactions.push(transaction);
        Storage.saveTransactions(transactions);
    },

    removeTransaction: (id) => {
        let transactions = Storage.getTransactions();
        transactions = transactions.filter(t => t.id !== id);
        Storage.saveTransactions(transactions);
    }
};

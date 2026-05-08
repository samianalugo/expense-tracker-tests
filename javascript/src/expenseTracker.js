'use strict';

const VALID_CATEGORIES = ['food', 'transport', 'entertainment', 'utilities', 'health', 'other'];

class ExpenseTracker {
  constructor() {
    this._transactions = [];
    this._nextId = 1;
  }
//validation helpers
_validateAmount(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) {
    throw new Error('Amount must be a valid number');
  }
  
  if (amount <= 0) {
    throw new Error('Amount must be greater than zero');

  }
}

_validateString(value, fieldName) {
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} must be a string`);
  }
  if (value.trim() === '') {
    throw new Error(`${fieldName} must be a non-empty string`);
  }
}

_validateCategory(category) {
  if (!VALID_CATEGORIES.includes(category)) {
      throw new Error('Invalid category');
    }
}
//add expense
  /**
   * Records a new expense.
   * @param {number} amount      - Must be a positive number
   * @param {string} category    - Must be one of VALID_CATEGORIES
   * @param {string} description - Must be a non-empty string
   */
  addExpense(amount, category, description) {
    // TODO: validate inputs, then push a transaction object to this._transactions
    // Transaction shape: { id, type: 'expense', amount, category, description, createdAt }
    this._validateAmount(amount);
    this._validateCategory(category);
    this._validateString(description, 'Description');

    const transaction = {
      id: this._nextId++,
      type: 'expense',
      amount,
      category_or_source: category,
      description,
      created_at: new Date()
    };

    this._transactions.push(transaction);
    return transaction;
  }
  //add income

  /**
   * Records a new income entry.
   * @param {number} amount      - Must be a positive number
   * @param {string} source      - Must be a non-empty string (e.g. 'salary')
   * @param {string} description - Must be a non-empty string
   */
  addIncome(amount, source, description) {
    // TODO: validate inputs, then push a transaction object to this._transactions
    // Transaction shape: { id, type: 'income', amount, source, description, createdAt }
    this._validateAmount(amount);
    this._validateString(source, 'Source');
    this._validateString(description, 'Description');

    const transaction = {
      id: this._nextId++,
      type: 'income',
      amount,
      category_or_source: source,
      description,
      created_at: new Date()
    };

    this._transactions.push(transaction);

    return transaction;
  
  }
//get balance
  /**
   * Returns the current balance (total income - total expenses).
   * @returns {number}
   */
  getBalance() {
    // TODO: calculate and return the balance
    return this._transactions.reduce((balance, transaction) => {
      if (transaction.type === 'income') {
        return balance + transaction.amount;
      }
      return balance - transaction.amount;
    }, 0);
  }
//get transactions
  /**
   * Returns all transactions, optionally filtered by type.
   * @param {string|null} type - 'expense', 'income', or null for all
   * @returns {Array}
   */
  getTransactions(type = null) {
    if (type === null) {
      return this._transactions;
    }

    if (type !== 'expense' && type !== 'income') {
      throw new Error('Invalid transaction type');
    }

    return this._transactions.filter((transaction) => transaction.type === type);
  }

  getSummary() {
    const summary = {
      total_income: 0,
      total_expenses: 0,
      balance: 0,
      expenses_by_category: {}
    };
    for (const transaction of this._transactions) {
      if (transaction.type === 'income') {
        summary.total_income += transaction.amount;
      } else {
        summary.total_expenses += transaction.amount;
        const category = transaction.category_or_source;
        if (!summary.expenses_by_category[category]) {
          summary.expenses_by_category[category] = 0;
        }
        summary.expenses_by_category[category] += transaction.amount;
      }
    }
    summary.balance = summary.total_income - summary.total_expenses;
    return summary;
  }
}

module.exports = { ExpenseTracker, VALID_CATEGORIES };

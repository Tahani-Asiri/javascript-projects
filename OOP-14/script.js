'use strict';

// Create an account with an owner and a starting balance
function Account(owner, balance) {
  this.owner = owner;
  this.balance = balance;
}

// Share the deposit method across accounts
Account.prototype.deposit = function (amount) {
  this.balance += amount;
};

const tahaniAccount = new Account('Tahani', 500);
const saraAccount = new Account('Sara', 300);

tahaniAccount.deposit(100);

console.log(tahaniAccount.owner, tahaniAccount.balance);
console.log(saraAccount.owner, saraAccount.balance);
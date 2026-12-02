'use strict';

const movements = [1200, -150, 500, -80];
const get = id => document.getElementById(id);
const format = new Intl.NumberFormat('en-US');
let sorted = false;

// Add the amounts in an array
function sum(values) {
  return values.reduce((total, amount) => total + amount, 0);
}

// Display each transaction
function showMovements() {
  const list = get('movements');
  const rows = [...movements];

  if (sorted) {
    rows.sort((a, b) => a - b);
  } else {
    rows.reverse();
  }

  list.replaceChildren();

  rows.forEach(amount => {
    const row = document.createElement('li');
    const label = document.createElement('span');
    const value = document.createElement('strong');

    row.className = amount > 0 ? 'deposit' : 'withdrawal';
    label.textContent = amount > 0 ? 'Deposit' : 'Withdrawal';
    value.textContent = `${format.format(amount)} SAR`;

    row.append(label, value);
    list.append(row);
  });

  get('sort').textContent = sorted ? 'Show latest' : 'Sort by amount';
}

// Log in and display the account
get('login').addEventListener('submit', function (event) {
  event.preventDefault();

  const username = get('user').value.trim();
  const pin = get('pin').value;

  if (username !== 'ta' || pin !== '1111') {
    get('error').hidden = false;
    return;
  }

  get('error').hidden = true;
  get('login').reset();
  get('entry').hidden = true;
  get('account').hidden = false;
  get('logout').hidden = false;

  const deposits = movements.filter(amount => amount > 0);
  const withdrawals = movements.filter(amount => amount < 0);

  get('total').textContent = format.format(sum(movements));
  get('income').textContent = `${format.format(sum(deposits))} SAR`;
  get('outgoing').textContent = `${format.format(Math.abs(sum(withdrawals)))} SAR`;
  get('today').textContent = new Date().toLocaleDateString('en-GB', {
    dateStyle: 'long'
  });

  sorted = false;
  showMovements();
  get('greeting').focus();
});

// Switch between amount order and latest transactions
get('sort').addEventListener('click', function () {
  sorted = !sorted;
  showMovements();
});

// Log out
get('logout').addEventListener('click', function () {
  get('account').hidden = true;
  get('logout').hidden = true;
  get('entry').hidden = false;
  get('user').focus();
});
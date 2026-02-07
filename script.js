'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES
//Revisiting Map - Practice
//create an array of converted values - euros to dollars
// 1 euro = 1.1 USD

// const converted = account1.movements.map(val => {
//   return (val * 1.1).toFixed(2);
// });

// const converted = [];
// for (const val of account1.movements) {
//   converted.push((val * 1.11).toFixed(2));
// }

// const converted = account1.movements.map(val => (val * 1.11).toFixed(2));
// console.log(converted);

//Movement - the removal or addition of funds inside an account
//function will receive one array of movements and work with that data
//in this function we want to create new 'movement-rows' that display the data

const displayMovements = function (movements) {
  containerMovements.innerHTML = '';
  movements.forEach((amount, index) => {
    const type = amount > 0 ? `deposit` : `withdrawal`;
    const html = `        
        <div class="movements__row">
          <div class="movements__type movements__type--${type}">${index + 1} ${type}</div>
          <div class="movements__value">$${amount}</div>
        </div>`;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

displayMovements(account1.movements);

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

function updateUsername(accountArr) {
  accountArr.forEach(acc => {
    const accOwner = acc.owner.split(' ');
    acc.Username = acc.owner
      .split(' ')
      .map(name => name[0])
      .join('');
  });
}

updateUsername(accounts);

// const userNames = accounts.map(acc => acc.Username);
// console.log(userNames);

/////////////////////////////////////////////////
//create an array of deposits using the filter method

const deposits1 = account1.movements.filter(val => val > 0);
const withdrawals1 = account1.movements.filter(val => val < 0);
// console.log(deposits1);
// console.log(withdrawals1);

const testMovements = [...account1.movements];
console.log(testMovements);
//lets add all the numbers in this array with reduce

//reduce(accumulator , nextValue, )

const reducedArr = testMovements.reduce((acc, current, currentArr) => {
  return acc + current; //gives us the new accumulator
}, 0);

const maxAmount = testMovements.reduce((acc, current) => {
  return Math.max(acc, current);
}, 0);

function calcBalance(move) {
  labelBalance.textContent =
    `$` +
    move.reduce((acc, current) => {
      return acc + current;
    }, 0);
}

calcBalance(movements);
console.log(maxAmount);

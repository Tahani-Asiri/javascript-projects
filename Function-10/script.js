'use strict';

// 1. Default Parameters — حجز رحلة
const bookings = [];

function createBooking(flightNumber, passengers = 1, price = 250) {
  const booking = { flightNumber, passengers, price };
  bookings.push(booking);
  console.log('New booking:', booking);
}

createBooking('SA101');         // يستخدم القيم الافتراضية
createBooking('SA205', 2, 500);

// 2. Callback — نمرّر دالة إلى دالة ثانية
function uppercase(text) {
  return text.toUpperCase();
}

function printMessage(message, formatMessage) {
  console.log(formatMessage(message));
}

printMessage('Welcome on board', uppercase);

// 3. call و apply — نستخدم نفس الدالة مع شركتين
const skyAir = {
  name: 'Sky Air',
  planes: 3,
};

const coastAir = {
  name: 'Coast Air',
  planes: 2,
};

function showFlight(flightNumber, destination) {
  console.log(`${this.name}: flight ${flightNumber} to ${destination}`);
}

showFlight.call(skyAir, 'SA101', 'Riyadh');
showFlight.apply(coastAir, ['CA205', 'Abha']);

// 4. bind — ربط زر شراء الطائرة بالشركة
const buyButton = document.querySelector('.buy');

function buyPlane() {
  this.planes++;
  buyButton.textContent = `Buy new plane 🛩 · Fleet: ${this.planes}`;
  console.log(`${this.name} now has ${this.planes} planes.`);
}

buyButton.addEventListener('click', buyPlane.bind(skyAir));

// 5. Poll Challenge — تصويت على موضوع نراجعه في JavaScript
const poll = {
  question: 'Which JavaScript topic would you like to practice?',
  options: ['Functions', 'Arrays', 'Objects', 'Events'],
  answers: [0, 0, 0, 0],

  registerNewAnswer() {
    const menu = this.options
      .map((option, index) => `${index}: ${option}`)
      .join('\n');

    const input = prompt(`${this.question}\n\n${menu}\n\nEnter 0, 1, 2 or 3:`);

    // إذا ضغط المستخدم Cancel، نخرج بدون تسجيل صوت
    if (input === null) return;

    const choice = Number(input);

    if (
      input.trim() === '' ||
      !Number.isInteger(choice) ||
      choice < 0 ||
      choice >= this.options.length
    ) {
      alert('Please enter a number from 0 to 3.');
      return;
    }

    this.answers[choice]++;
    console.log(`You voted for: ${this.options[choice]}`);
    this.displayResults();
    this.displayResults('string');
  },

  displayResults(type = 'array') {
    if (type === 'array') {
      console.log([...this.answers]);
    } else if (type === 'string') {
      console.log(`Poll results: ${this.answers.join(', ')}`);
    }
  },
};

document
  .querySelector('.poll')
  .addEventListener('click', poll.registerNewAnswer.bind(poll));

// 6. Closure — الدالة الداخلية تتذكر عدد الحجوزات السابقة
function createBookingCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(`Booking number: ${count}`);
  };
}

const countBooking = createBookingCounter();
countBooking(); // Booking number: 1
countBooking(); // Booking number: 2

// 7. IIFE و Closure — تحدي تغيير لون العنوان
(function () {
  const heading = document.querySelector('h1');
  heading.style.color = 'red';

  document.body.addEventListener('click', function () {
    heading.style.color = 'blue';
  });
})();
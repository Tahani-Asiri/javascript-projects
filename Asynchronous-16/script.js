'use strict';

// 1. أحدد مكان البطاقة وأعرض رسالة انتظار
const countriesContainer = document.querySelector('.countries');
countriesContainer.style.opacity = '1';
countriesContainer.textContent = 'Loading Saudi Arabia...';

// 2. أجهّز طلب بيانات السعودية
const request = new XMLHttpRequest();
request.open('GET', 'https://pw-d20261017a29.plainwork-apps.workers.dev/v3.1/alpha/sa');
request.responseType = 'json';

// 3. أحدد وش يصير لما يوصل الرد
request.addEventListener('load', function () {
  if (request.status !== 200 || !request.response?.[0]) {
    countriesContainer.textContent = 'Could not load Saudi Arabia.';
    return;
  }

  //4. البحث بالاسم يرجع Array، وآخذ أول دولة منها
  const country = request.response[0];
  console.log(country);

  const name = country.name.common;
  const flag = country.flags.svg;
  const region = country.region;
  const population = country.population.toLocaleString('en-US');
  const language = country.languages.ara;
  const currency = country.currencies.SAR.name;

  // 5. أستبدل رسالة الانتظار ببطاقة الدولة
  countriesContainer.innerHTML = `
    <article class="country">
      <img class="country__img" src="${flag}" alt="Flag of ${name}" />

      <div class="country__data">
        <h3 class="country__name">Explore ${name}</h3>
        <h4 class="country__region">${region}</h4>

        <p class="country__row">Population: ${population}</p>
        <p class="country__row">Language: ${language}</p>
        <p class="country__row">Currency: ${currency}</p>
      </div>
    </article>
  `;
});

// 6.إذا تعذّر الاتصال، أعرض رسالة داخل الصفحة
request.addEventListener('error', function () {
  countriesContainer.textContent = 'Could not connect to the countries API.';
});

request.send();
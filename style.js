// 1.Створити розмітку з кнопкою та текстовим полем. За допомогою JavaScript отримати доступ до кнопки та текстового поля за їх ідентифікаторами та змінити текст на кнопці на значення текстового поля.

const input = document.getElementById(`textInput`);
const butn = document.getElementById(`butn`);
console.log(input, butn);

butn.textContent = input.value;
console.log(input, butn);

// 2.Створити розмітку з заголовком та зображенням. За допомогою JavaScript отримати доступ до зображення та змінити значення атрибута "src" на шлях до іншого зображення.

const photoRef = document.querySelector(`img`);
photoRef.src = `https://img.atl.ua/storage/editor/fotos/krutye-mashiny_1713365672825.webp`;

// 3.Створити розмітку з посиланням та зображенням. За допомогою JavaScript отримати доступ до посилання та змінити значення атрибута "href" на нову URL-адресу. Також отримати доступ до зображення та додати новий атрибут "alt" з описом зображення.

const linkRef = document.querySelector(`a`);
const photosRef = document.querySelector(`img`);
linkRef.href = `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFfdgzIdDSmx6jSjm2X7AHXVZiyhm2tTMzCZkHrFPequbTxt2k_r1eEQc&s=10`;
photosRef.alt = `cars`;
console.log(linkRef, photosRef);

// 4.Створити розмітку зі списком елементів. За допомогою JavaScript отримати доступ до першого елемента списку та змінити його вміст на новий текст.

const listRef = document.querySelector(`ul`);
const firstLink = listRef.firstElementChild;
firstLink.textContent = `перший`;
console.log(firstLink);
console.log(listRef);



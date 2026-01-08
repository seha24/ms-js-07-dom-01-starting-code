const h1 = document.getElementById('main-title');
h1.textContent = 'New title!';
h1.style.color = 'white';
h1.style.backgroundColor = 'red';

const li = document.querySelector('li:last-of-type');
li.textContent = li.textContent + ' changed!';

// const listItemselements = document.querySelectorAll('li');
const listItemselements = document.getElementsByTagName('li');

for (const listItemEl of listItemselements) {
  console.dir(listItemEl);
}

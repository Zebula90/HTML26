const button = document.querySelector('#addBtn');
const list = document.querySelector('#list');
let kayttaja = 1;

button.addEventListener('click', (e) => {
    e.preventDefault();
    const uusiKayttaja = document.createElement('li');
    uusiKayttaja.textContent = `Käyttäjä ${kayttaja}`;
    list.append(uusiKayttaja);
    kayttaja++;
})
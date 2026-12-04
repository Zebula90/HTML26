const form = document.querySelector('#kyselylomake');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Kenttävalinnat poimitaan //
    const data = new FormData(event.currentTarget);
    const name = data.get('nimi');
    const email = data.get('email');
    const age = data.get('ika');
    const selectedOption = data.get('tilanne');
    const radioOption = data.get('kayttotiheys');
    const checkBox = data.get('kiinnostus');
    const comments = data.get('kommentit');
    // Jonka jälkeen ne tulostetaan konsoliin
    console.log(`Käyttäjän nimi: ${name}`);
    console.log(`Käyttäjän sähköposti: ${email}`);
    console.log(`Käyttäjän ikä: ${age}`);
    console.log(`Elämäntila: ${selectedOption}`);
    console.log(`Käyttää palvelua ${radioOption}`);
    console.log(`Kiinnostuksen kohde: ${checkBox}`);
    console.log(`Käyttäjän kommentit: ${comments}`);
})


const loadBtn = document.querySelector('#loadBtn');
const view = document.querySelector('#view');

const URL = 'https://jsonplaceholder.typicode.com/users';

function render(state, data) {
    view.replaceChildren(); // clear previous content

    if (state === 'loading') {
        view.textContent = 'Ladataan...';
    } else if (state === 'error') {
        view.textContent = `Virhe: ${data}`;
    } else if (state === 'empty') {
        view.textContent = 'Ei tuloksia.';
    } else if (state === 'success') {
        const ul = document.createElement('ul');
        data.forEach((user) => {
            const li = document.createElement('li');
            li.textContent = user.name;
            ul.append(li);
        });
        view.append(ul);
    }
}

async function loadItems() {
    render('loading');
    loadBtn.disabled = true;

    try {
        const response = await fetch(URL);

        // fetch does NOT throw on 404/500, so check this yourself
        if (!response.ok) {
            throw new Error(`Palvelin vastasi ${response.status}`);
        }

        const data = await response.json();

        if (data.length === 0) {
            render('empty');
        } else {
            render('success', data);
        }
    } catch (err) {
        // network failures and the error thrown above both land here
        render('error', err.message);
    } finally {
        loadBtn.disabled = false;
    }
}

loadBtn.addEventListener('click', loadItems);